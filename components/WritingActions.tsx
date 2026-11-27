"use client";
import { Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';

export function WritingActions({ text, filename = 'headcanon-notes.txt', download = false, copyEnabled = true, showLabels = false }: {
  text: string;
  filename?: string;
  download?: boolean;
  copyEnabled?: boolean;
  showLabels?: boolean;
}) {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const copied = copiedText === text;
  const [error, setError] = useState('');
  const copy = async () => {
    setCopiedText(null); setError('');
    try { await navigator.clipboard.writeText(text); setCopiedText(text); }
    catch { setError('Copy was blocked. You can select the text and copy it manually.'); }
  };
  const save = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = filename;
    document.body.appendChild(link);
    try { link.click(); } finally { link.remove(); }
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const button = `inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-slate-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800 ${showLabels ? 'px-3 text-sm font-medium' : 'w-11'}`;
  return <div className="flex flex-wrap items-center gap-2">
    {copyEnabled && <button type="button" title={copied ? 'Copied' : 'Copy text'} aria-label={copied ? 'Copied' : 'Copy text'} disabled={!text.trim()} onClick={() => void copy()} className={button}>{copied ? <Check aria-hidden className="h-4 w-4 text-emerald-600" /> : <Copy aria-hidden className="h-4 w-4" />}{showLabels && 'Copy'}</button>}
    {download && <button type="button" title="Download text" aria-label={showLabels ? 'Export text' : 'Download text'} disabled={!text.trim()} onClick={save} className={button}><Download aria-hidden className="h-4 w-4" />{showLabels && 'Export text'}</button>}
    <span role="status" className={showLabels && !error ? 'sr-only' : 'text-sm text-slate-600 dark:text-slate-400'}>{copied ? 'Copied' : error}</span>
  </div>;
}
