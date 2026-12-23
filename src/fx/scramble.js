/**
 * Shared text-scramble utilities.
 * Inspired by the Scramble Text experiment in dqnamo's Lab; this is an
 * original implementation tuned for the portfolio's black/white/red system.
 */

const ENCRYPTED_CHARS = '-_~`!@#$%^&*()+=[]{}|;:,.<>?';
const MAX_REVEAL_STEPS = 48;

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function getTextSegments(text) {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
}

function randomChar() {
  return ENCRYPTED_CHARS[Math.floor(Math.random() * ENCRYPTED_CHARS.length)];
}

function stableChar(segment, index) {
  let hash = index + 1;
  for (const character of segment) {
    hash = (hash * 31 + (character.codePointAt(0) ?? 0)) % 2147483647;
  }
  return ENCRYPTED_CHARS[hash % ENCRYPTED_CHARS.length];
}

export function scrambleText(text, revealedCount = 0, mode = 'random') {
  return getTextSegments(text)
    .map((segment, index) => {
      if (segment.trim() === '' || index < revealedCount) return segment;
      return mode === 'stable' ? stableChar(segment, index) : randomChar();
    })
    .join('');
}

export function getRevealStep(segmentCount) {
  return Math.max(1, Math.ceil(segmentCount / MAX_REVEAL_STEPS));
}

/**
 * Scramble an element's text content to a new value.
 * Returns a cleanup function that cancels any pending timers.
 */
export function animateScramble(element, text, options = {}) {
  const { intervalMs = 32, holdMs = 0, initialDelay = 0, onDone } = options;

  if (!element) return () => {};

  const segments = getTextSegments(text);
  if (!segments.length || intervalMs <= 0 || prefersReducedMotion()) {
    element.textContent = text;
    if (onDone) onDone();
    return () => {};
  }

  let cancelled = false;
  let revealTimer = null;
  let startTimer = null;
  let revealedCount = 0;
  const revealStep = getRevealStep(segments.length);

  element.textContent = scrambleText(text, 0, 'random');

  const startReveal = () => {
    if (cancelled) return;
    revealTimer = window.setInterval(() => {
      revealedCount = Math.min(segments.length, revealedCount + revealStep);
      element.textContent = scrambleText(text, revealedCount, 'random');
      if (revealedCount >= segments.length) {
        window.clearInterval(revealTimer);
        revealTimer = null;
        if (onDone) onDone();
      }
    }, intervalMs);
  };

  const wait = initialDelay + holdMs;
  if (wait > 0) {
    startTimer = window.setTimeout(startReveal, wait);
  } else {
    startReveal();
  }

  return () => {
    cancelled = true;
    window.clearTimeout(startTimer);
    window.clearInterval(revealTimer);
  };
}
