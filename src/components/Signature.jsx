import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

/**
 * Animated Signature — draws handwritten SVG strokes on scroll into view.
 * Inspired by dqnamo Lab's Animated Signature experiment.
 */

const DEFAULT_EASING = [0.2, 0.2, 0.8, 0.9];

export function Signature({
  paths,
  dots = [],
  viewBox = '0 0 332 100',
  strokeWidth = 4,
  duration = 2.2,
  delay = 0.1,
  stroke = 'currentColor',
  className = '',
  ariaLabel = 'Animated signature',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const shouldReduceMotion = useReducedMotion();
  const shouldDraw = inView || shouldReduceMotion;

  return (
    <svg
      ref={ref}
      className={`signature ${className}`.trim()}
      viewBox={viewBox}
      fill="none"
      role="img"
      aria-label={ariaLabel}
    >
      {paths.map((item, index) => (
        <motion.path
          key={`path-${index}`}
          d={item.d}
          fill="none"
          stroke={item.stroke || stroke}
          strokeWidth={item.width ?? strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={shouldDraw ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  pathLength: {
                    duration: item.duration ?? duration,
                    delay: delay + (item.delay ?? 0),
                    ease: DEFAULT_EASING,
                  },
                  opacity: {
                    duration: 0.16,
                    delay: delay + (item.delay ?? 0),
                  },
                }
          }
        />
      ))}

      {dots.map((dot, index) => (
        <motion.circle
          key={`dot-${index}`}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r ?? 4}
          fill={dot.fill || 'var(--red, #E32636)'}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.2 }}
          animate={shouldDraw ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
          style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.28,
                  delay: delay + (dot.delay ?? 1),
                  ease: [0.16, 1, 0.3, 1],
                }
          }
        />
      ))}
    </svg>
  );
}
