import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const PATH_H =
  'M8.69214 166.553C36.2393 151.239 61.3409 131.548 89.8191 98.0295C109.203 75.1488 119.625 49.0228 120.122 31.0026C120.37 17.6036 113.836 7.43883 101.759 7.43883C88.3598 7.43883 79.9231 17.6036 74.7122 40.9363C69.005 66.5793 64.7866 96.0036 54.1166 190.356';

const PATH_ELLO =
  'M55.1624 181.135C60.6251 133.114 81.4118 98.0479 107.963 98.0479C123.844 98.0479 133.937 110.703 131.071 128.817C129.457 139.487 127.587 150.405 125.408 163.06C122.869 178.941 130.128 191.348 152.122 191.348C184.197 191.348 219.189 173.523 237.097 145.915C243.198 136.509 245.68 128.073 245.928 119.884C246.176 104.996 237.739 93.8296 222.851 93.8296C203.992 93.8296 189.6 115.17 189.6 142.465C189.6 171.745 205.481 192.341 239.208 192.341C285.066 192.341 335.86 137.292 359.199 75.8585C365.788 58.513 368.26 42.4065 368.26 31.1512C368.26 17.8057 364.042 7.55823 352.131 7.55823C340.469 7.55823 332.777 16.6141 325.829 30.9129C317.688 47.4967 311.667 71.4162 309.203 98.4549C303 166.301 316.896 191.348 349.936 191.348C390 191.348 434.542 135.534 457.286 75.6686C463.803 58.513 466.275 42.4065 466.275 31.1512C466.275 17.8057 462.057 7.55823 450.146 7.55823C438.484 7.55823 430.792 16.6141 423.844 30.9129C415.703 47.4967 409.682 71.4162 407.218 98.4549C401.015 166.301 414.911 191.348 444.416 191.348C473.874 191.348 489.877 165.67 499.471 138.402C508.955 111.447 520.618 94.8221 544.935 94.8221C565.035 94.8221 580.916 109.71 580.916 137.75C580.916 168.768 535.362 192.093 535.362 192.341C512.984 192.589 498.285 174.475 499.774 147.179C501.511 116.907 519.873 94.8221 543.943 94.8221C557.839 94.8221 569.51 100.999 578.682 107.725C603.549 125.866 622.709 114.656 630.047 96.7186';

export function AppleHello({ onComplete, autoDismissDelay = 800 }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isDrawn, setIsDrawn] = useState(false);

  const dismiss = useCallback(() => {
    setIsVisible(false);

    // Ensure page returns to top #about section when hello finishes
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    // Reset URL hash to #about if it was previously pointing elsewhere
    if (window.location.hash && window.location.hash !== '#about') {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search + '#about');
      } catch {
        // ignore history state exceptions
      }
    }

    if (onComplete) onComplete();
  }, [onComplete]);

  // Handle ESC key to dismiss immediately
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismiss]);

  // Lock body scroll and ensure view is at top while intro is playing
  useEffect(() => {
    if (isVisible) {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);

      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isVisible]);

  // Handle handwriting animation completion
  const handleDrawComplete = () => {
    setIsDrawn(true);
    // Graceful pause before dissolving into portfolio
    window.setTimeout(() => {
      dismiss();
    }, autoDismissDelay);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="apple-hello-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center select-none overflow-hidden bg-[#fafaf8]"
          role="dialog"
          aria-modal="true"
          aria-label="Apple Hello Entrance Animation"
        >
          {/* Flowing Ambient Aurora Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Fluid Blob 1 - Indigo/Iris */}
            <motion.div
              animate={{
                x: ['-10%', '15%', '-5%'],
                y: ['-15%', '10%', '-10%'],
                scale: [1, 1.25, 1],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              className="absolute -top-1/4 -left-1/4 w-[85vw] h-[85vw] max-w-[900px] max-h-[900px] rounded-full bg-gradient-to-tr from-indigo-500/20 via-violet-400/25 to-transparent blur-[120px] will-change-transform"
            />

            {/* Fluid Blob 2 - Warm Amber/Coral */}
            <motion.div
              animate={{
                x: ['15%', '-10%', '10%'],
                y: ['10%', '-15%', '5%'],
                scale: [1.1, 0.9, 1.15],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
                delay: 1,
              }}
              className="absolute -bottom-1/4 -right-1/4 w-[80vw] h-[80vw] max-w-[850px] max-h-[850px] rounded-full bg-gradient-to-bl from-amber-400/20 via-rose-300/20 to-transparent blur-[120px] will-change-transform"
            />

            {/* Fluid Blob 3 - Electric Sky Center Pulse */}
            <motion.div
              animate={{
                scale: [0.85, 1.15, 0.9],
                opacity: [0.35, 0.65, 0.4],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] max-w-[700px] max-h-[500px] rounded-full bg-gradient-to-r from-sky-400/15 via-indigo-300/20 to-purple-400/15 blur-[100px] will-change-transform"
            />

            {/* Subtle Apple-style frosted vignette */}
            <div className="absolute inset-0 bg-radial from-transparent via-[#fafaf8]/30 to-[#fafaf8]/70" />

            {/* Fine grain overlay */}
            <div
              className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-overlay"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(0,0,0,0.8) 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
            />
          </div>

          {/* Center Apple "hello" SVG Canvas */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{
                scale: 1.05,
                opacity: 0,
                filter: 'blur(8px)',
                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <svg
                className="w-[min(88vw,560px)] h-auto overflow-visible text-[#1d1d1f] drop-shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
                viewBox="0 0 638 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Apple Hello</title>

                {/* Filter for subtle ink bloom */}
                <defs>
                  <filter
                    id="ink-glow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="4"
                      stdDeviation="6"
                      floodColor="rgba(67, 56, 202, 0.08)"
                    />
                  </filter>
                </defs>

                {/* Stroke 1: "h" stem */}
                <motion.path
                  d={PATH_H}
                  stroke="currentColor"
                  strokeWidth="14.8883"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#ink-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: { duration: 0.8, ease: 'easeInOut' },
                    opacity: { duration: 0.3 },
                  }}
                />

                {/* Stroke 2: "h" hump and cursive "ello" */}
                <motion.path
                  d={PATH_ELLO}
                  stroke="currentColor"
                  strokeWidth="14.8883"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#ink-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: {
                      duration: 2.2,
                      delay: 0.6,
                      ease: 'easeInOut',
                    },
                    opacity: {
                      duration: 0.5,
                      delay: 0.6,
                    },
                  }}
                  onAnimationComplete={handleDrawComplete}
                />
              </svg>

              {/* Shimmer light sweep when drawing completes */}
              {isDrawn && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: [0, 0.6, 0], scale: 1.05 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/40 to-transparent blur-md pointer-events-none"
                />
              )}
            </motion.div>

            {/* Subtitle indicator */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.75, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-8 text-xs sm:text-sm font-mono tracking-wider text-zinc-600 select-none"
            >
              it's mohamed amine wardane
            </motion.p>
          </div>

          {/* Quick Skip Control in Bottom-Right */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            onClick={dismiss}
            className="absolute bottom-6 right-6 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-500 hover:text-zinc-900 bg-white/70 hover:bg-white/95 backdrop-blur-md border border-zinc-200/60 shadow-sm transition-all duration-200 cursor-pointer active:scale-95"
            aria-label="Skip animation"
          >
            <span>Skip</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-zinc-100 rounded text-zinc-400 border border-zinc-200/50">
              Esc
            </kbd>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
