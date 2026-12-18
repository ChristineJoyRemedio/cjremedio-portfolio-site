import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

type Props = { email: string; className?: string };

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy approach below.
  }
  try {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(field);
    return ok;
  } catch {
    return false;
  }
}

/** Copies the email address, for visitors whose device has no mail app set up for mailto links. */
export function CopyEmailButton({ email, className = '' }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const t = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(t);
  }, [status]);

  return (
    <button
      type="button"
      onClick={async () => setStatus((await copyText(email)) ? 'copied' : 'failed')}
      className={`inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-full border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900 font-semibold transition-colors ${className}`}
    >
      {status === 'copied' ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} />}
      <span aria-live="polite">
        {status === 'copied' ? 'Copied!' : status === 'failed' ? email : 'Copy email'}
      </span>
    </button>
  );
}
