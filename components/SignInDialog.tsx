"use client";
import { measure } from "@/lib/measurement";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CommerceError, commerceRequest, type AccountState } from "@/lib/commerce";

type Mode = "login" | "connect" | null;
type Action = "google" | "code" | "verify" | "link";

const googleMessages: Record<string, string> = {
  "google-failed": "Google sign-in failed. Try again or use email.",
  "google-verify": "Sign in with an email code first. Then connect Google from your account.",
  "google-mismatch": "Choose a Google account that uses the same email address.",
  "google-conflict": "This Google account is already connected. Try another account.",
};

function post<T>(path: string, payload: object) {
  return commerceRequest<T>(path, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
  });
}

export function SignInDialog({ mode, setMode, account, onSignedIn }: {
  mode: Mode;
  setMode: (mode: Mode) => void;
  account: AccountState | null;
  onSignedIn: (account: AccountState) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const emailInput = useRef<HTMLInputElement>(null);
  const codeInput = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [linkSent, setLinkSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [verifyingConnection, setVerifyingConnection] = useState(false);
  const [connected, setConnected] = useState(false);
  const [busy, setBusy] = useState<Action | null>(null);
  const [error, setError] = useState<{ action: Action; message: string } | null>(null);
  const connect = mode === "connect";
  const emailValue = connect ? account?.user?.email ?? "" : email;

  useEffect(() => {
    const panel = dialog.current;
    if (mode && panel && !panel.open) panel.showModal();
    if (!mode && panel?.open) panel.close();
  }, [mode]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const result = url.searchParams.get("auth");
    if (!result) return;
    url.searchParams.delete("auth");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    const saved = sessionStorage.getItem("headcanon-google-pending");
    sessionStorage.removeItem("headcanon-google-pending");
    if (result === "google-success") {
      if (saved) sessionStorage.setItem("headcanon-returned-google", "yes");
      return;
    }
    queueMicrotask(() => {
      let pending: { email?: string; mode?: Mode } = {};
      try { if (saved) pending = JSON.parse(saved) || {}; } catch { /* An old draft can be discarded. */ }
      if (pending.email) setEmail(pending.email);
      if (result === "google-connected") {
        setConnected(true);
        setMode("connect");
      } else if (result === "signin" || Object.hasOwn(googleMessages, result)) {
        setMode(pending.mode === "connect" ? "connect" : "login");
        if (result !== "signin") setError({ action: "google", message: googleMessages[result] });
      }
    });
  }, [setMode]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown(value => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => { if (sent && mode) codeInput.current?.focus(); }, [sent, mode]);

  useEffect(() => {
    if (!linkSent || mode !== "login") return;
    let active = true;
    const checkSession = () => {
      void commerceRequest<AccountState>("/api/state").then(state => {
        if (active && state.user?.email === email.trim().toLowerCase()) {
          onSignedIn(state);
          measure("login", "email_link");
          setCode("");
          setSent(false);
          setLinkSent(false);
          setCooldown(0);
          setMode(null);
        }
      }).catch(() => {});
    };
    const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel("headcanon-auth") : null;
    channel?.addEventListener("message", checkSession);
    window.addEventListener("focus", checkSession);
    return () => {
      active = false;
      channel?.close();
      window.removeEventListener("focus", checkSession);
    };
  }, [email, linkSent, mode, onSignedIn, setMode]);

  function resetCode() {
    setCode("");
    setSent(false);
    setLinkSent(false);
    setCooldown(0);
    setError(null);
  }

  function dismiss() {
    resetCode();
    setVerifyingConnection(false);
    setConnected(false);
    setMode(null);
  }

  async function handle(action: Action) {
    if (busy) return;
    if (action !== "google" && !emailInput.current?.reportValidity()) return;
    setError(null);
    setBusy(action);
    let redirecting = false;
    try {
      const returnTo = location.pathname + location.search + location.hash;
      if (action === "google") {
        const result = await post<{ url: string }>("/api/auth/google/start", { mode: connect ? "link" : "login", returnTo });
        sessionStorage.setItem("headcanon-google-pending", JSON.stringify({ email, mode }));
        const destination = new URL(result.url, location.origin);
        const localReview = process.env.NODE_ENV === "development" && destination.origin === location.origin && destination.pathname === "/api/review-google";
        if (!localReview && destination.origin !== "https://accounts.google.com") throw new Error("Google sign-in is unavailable. You can still use email.");
        location.assign(destination.href);
        redirecting = true;
      } else if (action === "code") {
        await post("/api/auth/request", { email: emailValue });
        setCode("");
        setSent(true);
        setCooldown(60);
      } else if (action === "link") {
        await post("/api/auth/link/request", { email: emailValue, returnTo });
        setLinkSent(true);
      } else {
        const result = await post<AccountState>("/api/auth/verify", { email: emailValue, code });
        onSignedIn(result);
        if (!connect && result.user) measure("login", "email_code");
        if (connect) { resetCode(); setVerifyingConnection(false); }
        else dismiss();
      }
    } catch (cause) {
      if (action === "google" && connect && cause instanceof CommerceError && cause.status === 401) {
        setVerifyingConnection(true);
      } else {
        const message = action === "verify" && cause instanceof CommerceError && cause.status === 401
          ? "That code is incorrect or expired. Try again or request a new one."
          : cause instanceof Error ? cause.message : "Sign-in could not be completed. Try again.";
        setError({ action, message });
      }
    } finally {
      if (!redirecting) setBusy(null);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sent && /^\d{6}$/.test(code)) void handle("verify");
  }

  const googleButton = mode && <button type="button" disabled={busy !== null} onClick={() => void handle("google")}
    className="relative flex min-h-11 w-full items-center justify-center rounded-lg border border-[#747775] bg-white px-9 text-sm font-medium text-[#1f1f1f] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-60">
    <span className="absolute left-3.5 grid size-[18px] place-content-center overflow-hidden">
      <Image className="max-w-none" src="/google-sign-in.png" width={36} height={36} alt="" />
    </span>
    {busy === "google" ? "Opening Google..." : "Continue with Google"}
  </button>;
  const errorAt = (action: Action) => error?.action === action &&
    <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">{error.message}</p>;

  return <dialog ref={dialog} aria-labelledby="signin-title"
    onCancel={event => { event.preventDefault(); if (!busy) dismiss(); }}
    className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-lg border border-slate-200 bg-white p-6 text-slate-900 shadow-xl backdrop:bg-black/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
    <div className="mb-2 flex items-center justify-between gap-2">
      <div id="signin-title" className="text-xl font-semibold">{connect ? "Connect Google" : "Sign in"}</div>
      <button type="button" aria-label="Close sign-in" title="Close" onClick={dismiss} disabled={busy !== null}
        className="flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"><X className="size-5" /></button>
    </div>
    {connect && !verifyingConnection ? <div className="space-y-4">
      <p className="text-sm wrap-anywhere">{connected ? "Google is connected to your account." : "Connect Google to your current account."}
        {emailValue && <strong className="mt-1 block">{emailValue}</strong>}</p>
      {connected ? <Button className="min-h-11 w-full" variant="primary" onClick={dismiss}>Done</Button> : <>
        {googleButton}{errorAt("google")}
        <Button className="min-h-11 w-full underline" variant="link" onClick={dismiss} disabled={busy !== null}>Not now</Button>
      </>}
    </div> : <>
      {connect ? <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Verify your email with a code to connect Google.</p> : <>
        {googleButton}{errorAt("google")}
        <div className="my-3 flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />or<span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>
      </>}
      <form action="?" onSubmit={submit} className="space-y-3">
        <div>
          <label htmlFor="account-email" className="mb-2 block text-sm font-medium">Email</label>
          <Input ref={emailInput} id="account-email" type="email" autoComplete="email" required maxLength={320}
            value={emailValue} readOnly={connect || busy !== null} className="h-11"
            onChange={event => { resetCode(); setEmail(event.target.value); }} />
        </div>
        <div>
          <label htmlFor="account-code" className="mb-2 block text-sm font-medium">6-digit code</label>
          <div className="grid grid-cols-[minmax(0,1fr)_6.125rem] gap-2">
            <Input ref={codeInput} id="account-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6}
              disabled={!sent || busy !== null} placeholder="000000" value={code} aria-invalid={error?.action === "verify" || undefined}
              className="h-11 aria-invalid:border-red-600" onChange={event => setCode(event.target.value.replace(/\D/g, ""))} />
            <Button type="button" variant="secondary" disabled={busy !== null || cooldown > 0} className="h-11 px-1"
              onClick={() => void handle("code")}>{busy === "code" ? "Sending..." : cooldown > 0 ? `Retry in ${cooldown}s` : sent ? "Resend code" : "Send code"}</Button>
          </div>
          {errorAt("code")}{errorAt("verify")}
          {sent && !error && <p role="status" className="mt-2 text-sm text-slate-600 dark:text-slate-300">Code sent. It expires in 10 minutes.</p>}
        </div>
        <Button type="submit" variant="primary" disabled={busy !== null || !sent || code.length !== 6} className="min-h-11 w-full disabled:bg-indigo-50 disabled:text-indigo-900 disabled:opacity-100 disabled:shadow-none dark:disabled:bg-indigo-950 dark:disabled:text-indigo-300">
          {busy === "verify" ? "Verifying..." : connect ? "Verify email" : "Sign in"}
        </Button>
        {!connect && <>
          <div className="text-center">
            {linkSent ? <p role="status" className="py-2 text-sm text-emerald-700 dark:text-emerald-400">Link sent. Check your email within 10 minutes.</p>
              : <Button type="button" variant="link" className="min-h-11 px-0 underline" onClick={() => void handle("link")} disabled={busy !== null}>
                {busy === "link" ? "Sending link..." : "Email me a sign-in link"}
              </Button>}
            {errorAt("link")}
          </div>
          <p className="text-xs leading-relaxed text-slate-500">By continuing, you agree to the <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy policy</Link>.</p>
        </>}
      </form>
    </>}
  </dialog>;
}
