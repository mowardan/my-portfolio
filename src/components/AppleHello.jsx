import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const PATH_H =
  'M8.69214 166.553C36.2393 151.239 61.3409 131.548 89.8191 98.0295C109.203 75.1488 119.625 49.0228 120.122 31.0026C120.37 17.6036 113.836 7.43883 101.759 7.43883C88.3598 7.43883 79.9231 17.6036 74.7122 40.9363C69.005 66.5793 64.7866 96.0036 54.1166 190.356';

const PATH_ELLO =
  'M55.1624 181.135C60.6251 133.114 81.4118 98.0479 107.963 98.0479C123.844 98.0479 133.937 110.703 131.071 128.817C129.457 139.487 127.587 150.405 125.408 163.06C122.869 178.941 130.128 191.348 152.122 191.348C184.197 191.348 219.189 173.523 237.097 145.915C243.198 136.509 245.68 128.073 245.928 119.884C246.176 104.996 237.739 93.8296 222.851 93.8296C203.992 93.8296 189.6 115.17 189.6 142.465C189.6 171.745 205.481 192.341 239.208 192.341C285.066 192.341 335.86 137.292 359.199 75.8585C365.788 58.513 368.26 42.4065 368.26 31.1512C368.26 17.8057 364.042 7.55823 352.131 7.55823C340.469 7.55823 332.777 16.6141 325.829 30.9129C317.688 47.4967 311.667 71.4162 309.203 98.4549C303 166.301 316.896 191.348 349.936 191.348C390 191.348 434.542 135.534 457.286 75.6686C463.803 58.513 466.275 42.4065 466.275 31.1512C466.275 17.8057 462.057 7.55823 450.146 7.55823C438.484 7.55823 430.792 16.6141 423.844 30.9129C415.703 47.4967 409.682 71.4162 407.218 98.4549C401.015 166.301 414.911 191.348 444.416 191.348C473.874 191.348 489.877 165.67 499.471 138.402C508.955 111.447 520.618 94.8221 544.935 94.8221C565.035 94.8221 580.916 109.71 580.916 137.75C580.916 168.768 535.362 192.093 535.362 192.341C512.984 192.589 498.285 174.475 499.774 147.179C501.511 116.907 519.873 94.8221 543.943 94.8221C557.839 94.8221 569.51 100.999 578.682 107.725C603.549 125.866 622.709 114.656 630.047 96.7186';

export function AppleHello({ onComplete, autoDismissDelay = 800 }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isDrawn, setIsDrawn] = useState(false);
  const dismissTimer = useRef(null);
  const didComplete = useRef(false);
  const prefersReduced = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ).current;

  const dismiss = useCallback(() => {
    if (!isVisible) return;
    window.clearTimeout(dismissTimer.current);
    setIsVisible(false);
    if (onComplete) onComplete();
  }, [isVisible, onComplete]);

  const handleDrawComplete = useCallback(() => {
    if (didComplete.current) return;
    didComplete.current = true;
    setIsDrawn(true);
    dismissTimer.current = window.setTimeout(dismiss, autoDismissDelay);
  }, [autoDismissDelay, dismiss]);

  // Respect reduced motion: show a static hello and dismiss quickly.
  useEffect(() => {
    if (!prefersReduced) return undefined;
    const timer = window.setTimeout(handleDrawComplete, 400);
    return () => window.clearTimeout(timer);
  }, [prefersReduced, handleDrawComplete]);

  useEffect(
    () => () => {
      window.clearTimeout(dismissTimer.current);
    },
    []
  );

  // Handle ESC / Space to dismiss immediately
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismiss]);

  // Lock body scroll and ensure view is at top while intro is playing
  useEffect(() => {
    if (!isVisible) return undefined;
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="hello-overlay"
          initial={{ opacity: prefersReduced ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: prefersReduced ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] },
          }}
          className="hello-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Intro animation — Mohamed Amine Wardane"
        >
          <div className="hello-overlay__grid" aria-hidden="true" />
          <div className="hello-overlay__frame" aria-hidden="true" />

          <p className="hello-overlay__brand" aria-hidden="true">
            MAW<span>.</span>
          </p>
          <p className="hello-overlay__meta" aria-hidden="true">
            Portfolio / 2026
            <br />
            Rabat, Morocco
          </p>

          <div className="hello-overlay__center">
            <motion.div
              initial={prefersReduced ? false : { scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{
                scale: 1.03,
                opacity: 0,
                transition: { duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] },
              }}
              transition={{ duration: prefersReduced ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <svg
                className="hello-overlay__svg"
                viewBox="0 0 638 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="hello"
              >
                <defs>
                  <filter id="ink-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                      dx="0"
                      dy="0"
                      stdDeviation="7"
                      floodColor="rgba(227, 38, 54, 0.22)"
                    />
                  </filter>
                </defs>

                <motion.path
                  d={PATH_H}
                  stroke="currentColor"
                  strokeWidth="14.8883"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#ink-glow)"
                  initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : {
                          pathLength: { duration: 0.8, ease: 'easeInOut' },
                          opacity: { duration: 0.3 },
                        }
                  }
                />

                <motion.path
                  d={PATH_ELLO}
                  stroke="currentColor"
                  strokeWidth="14.8883"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#ink-glow)"
                  initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : {
                          pathLength: { duration: 2.1, delay: 0.55, ease: 'easeInOut' },
                          opacity: { duration: 0.5, delay: 0.55 },
                        }
                  }
                  onAnimationComplete={prefersReduced ? undefined : handleDrawComplete}
                />
              </svg>
            </motion.div>

            <div className="hello-overlay__rule" aria-hidden="true" />

            <motion.p
              className="hello-overlay__subtitle"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReduced ? 0 : 1.15, duration: 0.55 }}
            >
              <span>//</span> Mohamed Amine Wardane — Software Engineer
            </motion.p>
          </div>

          <motion.button
            type="button"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: prefersReduced ? 0 : 0.7, duration: 0.4 }}
            onClick={dismiss}
            className="hello-overlay__skip"
            aria-label="Skip intro animation"
          >
            <span>Skip</span>
            <span className="hello-overlay__skip-key">Esc</span>
          </motion.button>

          {isDrawn && (
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: prefersReduced ? 0 : 0.8, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 'min(84vw, 580px)',
                height: '1px',
                background: '#E32636',
                transformOrigin: 'left center',
                pointerEvents: 'none',
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
