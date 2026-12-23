import { useEffect, useRef, useState } from 'react';
import {
  getRevealStep,
  getTextSegments,
  prefersReducedMotion,
  scrambleText,
} from '../fx/scramble.js';

/**
 * Scramble Text — reveals changed text through a short encrypted scramble.
 * Inspired by dqnamo Lab's Scramble Text experiment.
 *
 * The real string always reserves its own width in an invisible layer so the
 * surrounding layout never shifts, and a screen-reader copy stays available.
 */
export function ScrambleText({
  children,
  className = '',
  intervalMs = 32,
  holdMs = 0,
  delay = 0,
  startOnView = false,
}) {
  const text = String(children);
  const rootRef = useRef(null);
  const [active, setActive] = useState(!startOnView);
  const [displayText, setDisplayText] = useState(() =>
    startOnView && !prefersReducedMotion()
      ? scrambleText(text, 0, 'stable')
      : text
  );

  useEffect(() => {
    if (!startOnView) {
      setActive(true);
      return undefined;
    }

    const node = rootRef.current;
    if (
      !node ||
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(true);
          observer.disconnect();
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!active) return undefined;

    const segments = getTextSegments(text);
    if (!segments.length || intervalMs <= 0 || prefersReducedMotion()) {
      setDisplayText(text);
      return undefined;
    }

    let revealTimer = null;
    let delayTimer = null;
    let revealedCount = 0;
    const revealStep = getRevealStep(segments.length);

    const start = () => {
      setDisplayText(scrambleText(text, 0, 'random'));
      revealTimer = window.setInterval(() => {
        revealedCount = Math.min(segments.length, revealedCount + revealStep);
        setDisplayText(scrambleText(text, revealedCount, 'random'));
        if (revealedCount >= segments.length) {
          window.clearInterval(revealTimer);
          revealTimer = null;
        }
      }, intervalMs);
    };

    const wait = delay + holdMs;
    if (wait > 0) {
      delayTimer = window.setTimeout(start, wait);
    } else {
      start();
    }

    return () => {
      window.clearTimeout(delayTimer);
      window.clearInterval(revealTimer);
    };
  }, [active, text, intervalMs, holdMs, delay]);

  return (
    <span ref={rootRef} className={`scramble ${className}`.trim()}>
      <span className="scramble__real" aria-hidden="true">
        {text}
      </span>
      <span className="scramble__display" aria-hidden="true">
        {displayText}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
