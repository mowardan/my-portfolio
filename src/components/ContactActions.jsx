import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { DynamicButton } from './DynamicButton.jsx';
import { TactileButton } from './TactileButton.jsx';

const EMAIL = 'amine.wardane999@gmail.com';

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }

  try {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand('copy');
    helper.remove();
    return copied;
  } catch {
    return false;
  }
}

/**
 * Contact action row: a tactile mail CTA and a dynamic copy-email button whose
 * label, icon, and width crossfade when the clipboard state changes.
 */
export function ContactActions() {
  const [status, setStatus] = useState('idle');
  const resetTimer = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
    },
    []
  );

  const handleCopy = async () => {
    const copied = await copyText(EMAIL);
    setStatus(copied ? 'copied' : 'failed');
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus('idle'), 2200);
  };

  const label =
    status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy email';
  const icon =
    status === 'copied' ? (
      <Check size={14} strokeWidth={2.25} aria-hidden="true" />
    ) : (
      <Copy size={14} strokeWidth={2} aria-hidden="true" />
    );

  return (
    <>
      <TactileButton
        href={`mailto:${EMAIL}`}
        variant="red"
        size="lg"
        icon={<ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />}
      >
        Send an email
      </TactileButton>

      <DynamicButton
        variant="outline-dark"
        fullOnMobile
        className={status === 'copied' ? 'is-copied' : ''}
        icon={icon}
        stateKey={status}
        onClick={handleCopy}
        data-copy-email={EMAIL}
        aria-describedby="copy-email-status"
      >
        {label}
      </DynamicButton>

      <span id="copy-email-status" className="sr-only" aria-live="polite">
        {status === 'copied'
          ? 'Email address copied to clipboard'
          : status === 'failed'
            ? 'Could not copy the email address'
            : ''}
      </span>
    </>
  );
}
