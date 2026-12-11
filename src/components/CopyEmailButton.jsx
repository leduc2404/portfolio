import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/lang';
import { copyText } from '../lib/clipboard';
import { Check, Copy } from './Icons';

export default function CopyEmailButton({ compact = false, className = '' }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    const ok = await copyText(t.contact.mail);
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      className={`copy-btn${compact ? ' is-compact' : ''}${copied ? ' is-copied' : ''}${className ? ` ${className}` : ''}`}
      onClick={handleCopy}
      aria-label={`${t.contact.copy} ${t.contact.mail}`}
      title={copied ? t.contact.copied : t.contact.copy}
    >
      {copied ? <Check width={12} height={12} /> : <Copy width={12} height={12} />}
      <span>{copied ? t.contact.copied : t.contact.copy}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? t.contact.copiedAnnouncement : ''}
      </span>
    </button>
  );
}
