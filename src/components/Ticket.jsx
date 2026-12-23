import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../fx/scramble.js';
import { IridescentFoil } from './IridescentFoil.jsx';

/**
 * Ticket — a perforated pass with a detachable stub, subtle pointer tilt, and
 * optional foil stock. Inspired by dqnamo Lab's Ticket experiment, adapted
 * into a project evaluation pass for the portfolio.
 */

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function Ticket({
  body,
  stub,
  className = '',
  ariaLabel,
  foil = false,
  tilt = true,
}) {
  const ticketRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const node = ticketRef.current;
    if (!node || !tilt || prefersReducedMotion()) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }

    let frame = null;
    const apply = (x, y, active) => {
      frame = null;
      node.style.setProperty('--tilt-y', `${(x * 7).toFixed(3)}deg`);
      node.style.setProperty('--tilt-x', `${(-y * 7).toFixed(3)}deg`);
      node.style.setProperty('--tilt-glare-x', `${((x + 0.5) * 100).toFixed(2)}%`);
      node.style.setProperty('--tilt-glare-y', `${((y + 0.5) * 100).toFixed(2)}%`);
      node.style.setProperty('--tilt-scale', active ? '1.015' : '1');
      node.style.setProperty('--tilt-glare-opacity', active ? '1' : '0');
    };

    const handleMove = (event) => {
      const rect = node.getBoundingClientRect();
      const x = rect.width > 0 ? clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5) : 0;
      const y = rect.height > 0 ? clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5) : 0;
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => apply(x, y, true));
    };

    const handleLeave = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => apply(0, 0, false));
    };

    node.addEventListener('pointermove', handleMove, { passive: true });
    node.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      node.removeEventListener('pointermove', handleMove);
      node.removeEventListener('pointerleave', handleLeave);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [tilt]);

  const content = (
    <>
      <div className="ticket__body">
        {body}
        <span aria-hidden="true" className="ticket__perforation" />
      </div>
      <div className="ticket__stub">{stub}</div>
      <span aria-hidden="true" className="ticket__glare" />
    </>
  );

  return (
    <div className={`ticket ${className}`.trim()}>
      <div
        ref={ticketRef}
        className="ticket__tilt"
        role="group"
        aria-label={ariaLabel}
      >
        {foil ? (
          <IridescentFoil className="ticket__surface" tone="dark">
            {content}
          </IridescentFoil>
        ) : (
          <div className="ticket__surface ticket__surface--paper">{content}</div>
        )}
      </div>
    </div>
  );
}
