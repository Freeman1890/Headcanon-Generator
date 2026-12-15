"use client";
import { measure, pendingCheckout, rememberCheckout, confirmCheckout } from "@/lib/measurement";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Coins, Link2, LogIn, LogOut } from "lucide-react";
import { commerceRequest, type AccountState } from "@/lib/commerce";
import { SignInDialog } from "@/components/SignInDialog";

type Context = { account: AccountState | null; refresh: () => Promise<AccountState>; openLogin: () => void; openGoogleConnection: () => void; buy: () => Promise<void> };
const AccountContext = createContext<Context | null>(null);
export function useAccount() {
  const value = useContext(AccountContext);
  if (!value) throw new Error("AccountProvider is missing.");
  return value;
}
async function readAccount() {
  const pending = pendingCheckout();
  const state = await commerceRequest<AccountState>("/api/state", pending ? {
    headers: { "x-headcanon-order": pending.orderId },
  } : {});
  if (state.user && state.receipt) confirmCheckout(state.receipt);
  return state;
}
export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [account, setAccount] = useState<AccountState | null>(null);
  const [dialog, setDialog] = useState<"login" | "connect" | null>(null);
  const checkoutKey = useRef<string | null>(null);
  const refresh = useCallback(async () => {
    const state = await readAccount();
    setAccount(state); return state;
  }, []);
  useEffect(() => {
    let active = true;
    void readAccount().then(state => {
      if (!active) return;
      setAccount(state);
      if (sessionStorage.getItem("headcanon-returned-google") === "yes") {
        sessionStorage.removeItem("headcanon-returned-google");
        if (state.user) measure("login", "google");
      }
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("payment")) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      void refresh().then(state => {
        if (state.user && !pendingCheckout()) {
          window.clearInterval(timer);
          const url = new URL(window.location.href); url.searchParams.delete("payment");
          window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
        }
      }).catch(() => {});
      if (attempts >= 20) window.clearInterval(timer);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [refresh]);
  const openLogin = useCallback(() => setDialog("login"), []);
  const openGoogleConnection = useCallback(() => setDialog("connect"), []);
  const buy = useCallback(async () => {
    const current = await refresh();
    if (!current.capabilities.payments) throw new Error("Purchases are temporarily unavailable. Please try again later.");
    if (!current.user) { openLogin(); return; }
    const idempotencyKey = checkoutKey.current ??= crypto.randomUUID();
    const result = await commerceRequest<{ checkoutUrl: string | null; localOrderId: string; mode: string }>("/api/checkout", {
      method: "POST", headers: { "Content-Type": "application/json", "x-csrf-token": current.csrfToken || "" },
      body: JSON.stringify({ product: "pack", idempotencyKey }),
    });
    if (!result.checkoutUrl) { checkoutKey.current = null; throw new Error("Checkout could not be opened. No payment has been confirmed."); }
    const url = new URL(result.checkoutUrl);
    if (url.protocol !== "https:" || !(url.hostname === "waffo.ai" || url.hostname.endsWith(".waffo.ai"))) throw new Error("The payment address could not be verified.");
    if (result.mode === "live") {
      rememberCheckout(result.localOrderId);
      measure("begin_checkout");
    }
    window.location.assign(url.toString());
  }, [refresh, openLogin]);
  return <AccountContext.Provider value={{ account, refresh, openLogin, openGoogleConnection, buy }}>
    {children}
    <SignInDialog mode={dialog} setMode={setDialog} account={account} onSignedIn={setAccount} />
  </AccountContext.Provider>;
}
export function AccountMenu({ loginLabel = "Sign in", logoutLabel = "Sign out", purchaseNote }: { loginLabel?: string; logoutLabel?: string; purchaseNote?: string }) {
  const { account, refresh, openLogin, openGoogleConnection, buy } = useAccount();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const purchase = async () => { if (purchaseNote && !window.confirm(purchaseNote)) return; setBusy(true); setError(""); try { await buy(); } catch (cause) { setError(cause instanceof Error ? cause.message : "Checkout is unavailable."); } finally { setBusy(false); } };
  const signOut = async () => {
    setError("");
    try { await commerceRequest("/api/auth/logout", { method: "POST", headers: { "x-csrf-token": account?.csrfToken || "" } }); await refresh(); }
    catch { setError("Sign-out could not finish. Please try again."); }
  };
  if (account?.review) return <button type="button" className="review-login" title="Local review · sign-in disabled" disabled>{loginLabel}</button>;
  return <div className="relative flex shrink-0 items-center gap-2">
    {account?.user ? <>
      <span className="inline-flex items-center gap-1 text-sm tabular-nums" title={`${account.balance} credits available`}><Coins className="h-4 w-4 text-indigo-600" />{account.balance}</span>
      {account.capabilities.payments && <button type="button" onClick={purchase} disabled={busy} className="min-h-11 rounded-md px-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 disabled:opacity-50 dark:text-indigo-400 dark:hover:bg-indigo-950">{busy ? "Opening..." : "$9.90 / 100"}</button>}
      {account.capabilities.google && <button type="button" onClick={openGoogleConnection} aria-label="Connect Google" title="Connect Google" className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"><Link2 className="h-4 w-4" /></button>}
      <button type="button" onClick={signOut} aria-label={logoutLabel} title={logoutLabel} className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"><LogOut className="h-4 w-4" /></button>
    </> : <button type="button" onClick={openLogin} className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"><LogIn className="h-4 w-4" /><span>{loginLabel}</span></button>}
    {error && <p role="alert" className="absolute right-0 top-full z-50 mt-2 w-64 rounded-md border border-red-200 bg-white p-3 text-sm text-red-700 shadow dark:bg-slate-950">{error}</p>}
  </div>;
}

export function PackButton() {
  const context = useContext(AccountContext);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const state = context?.account;
  const paused = state && !state.review && !state.capabilities.payments;
  return <>
    <button type="button" className="design-button" disabled={busy || !state?.capabilities.payments}
      onClick={async () => {
        if (!context || busy) return;
        setBusy(true);
        setError("");
        try { await context.buy(); }
        catch (cause) { setError(cause instanceof Error ? cause.message : "Checkout unavailable."); }
        finally { setBusy(false); }
      }}>
      {busy ? "Opening…" : "Buy 100 credits · $9.90"}
    </button>
    {paused && <p role="status">Credit purchases are temporarily paused.</p>}
    {error && <p role="alert">{error}</p>}
  </>;
}
