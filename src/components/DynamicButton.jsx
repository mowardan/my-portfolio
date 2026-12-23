import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * Dynamic Button — resizes to fit its label and crossfades text + icon when
 * the action or state changes. Inspired by dqnamo Lab's Dynamic Button.
 */

const EASE_OUT = [0.23, 1, 0.32, 1];
const VARIANTS = new Set(['red', 'ghost', 'outline-dark', 'outline-light', 'dark']);

function getPaddingAndBorder(button) {
  const styles = window.getComputedStyle(button);
  return (
    (Number.parseFloat(styles.paddingLeft) || 0) +
    (Number.parseFloat(styles.paddingRight) || 0) +
    (Number.parseFloat(styles.borderLeftWidth) || 0) +
    (Number.parseFloat(styles.borderRightWidth) || 0)
  );
}

export const DynamicButton = forwardRef(function DynamicButton(
  {
    children,
    icon,
    stateKey,
    variant = 'outline-dark',
    fullOnMobile = false,
    className = '',
    type = 'button',
    ...props
  },
  forwardedRef
) {
  const buttonRef = useRef(null);
  const measureRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [measuredWidth, setMeasuredWidth] = useState(null);
  const [compact, setCompact] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 640px)').matches;
  });

  useImperativeHandle(forwardedRef, () => buttonRef.current);

  useEffect(() => {
    if (!fullOnMobile || typeof window === 'undefined') return undefined;
    const query = window.matchMedia('(max-width: 640px)');
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [fullOnMobile]);

  const shouldMeasure = !(fullOnMobile && compact);

  const syncWidth = useCallback(() => {
    const button = buttonRef.current;
    const measure = measureRef.current;
    if (!button || !measure || !shouldMeasure) return;
    const nextWidth = Math.ceil(measure.scrollWidth + getPaddingAndBorder(button));
    setMeasuredWidth((current) => (current === nextWidth ? current : nextWidth));
  }, [shouldMeasure]);

  useLayoutEffect(() => {
    const measure = measureRef.current;
    if (!measure || !shouldMeasure) {
      setMeasuredWidth(null);
      return undefined;
    }

    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(measure);
    window.addEventListener('resize', syncWidth);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncWidth);
    };
  }, [shouldMeasure, syncWidth]);

  useLayoutEffect(() => {
    syncWidth();
  }, [children, icon, variant, syncWidth]);

  const safeVariant = VARIANTS.has(variant) ? variant : 'outline-dark';
  const iconKey = stateKey ?? children;
  const contentTransition = {
    duration: shouldReduceMotion ? 0.12 : 0.18,
    ease: EASE_OUT,
  };
  const visible = { opacity: 1, transform: 'translateY(0px)' };
  const hidden = shouldReduceMotion
    ? { opacity: 0, transform: 'translateY(0px)' }
    : { opacity: 0, transform: 'translateY(8px)' };
  const exit = shouldReduceMotion
    ? { opacity: 0, transform: 'translateY(0px)' }
    : { opacity: 0, transform: 'translateY(-8px)' };

  return (
    <motion.button
      {...props}
      ref={buttonRef}
      type={type}
      initial={false}
      animate={{ width: shouldMeasure ? (measuredWidth ?? 'auto') : '100%' }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { type: 'spring', bounce: 0, duration: 0.28 }
      }
      className={[
        'btn',
        `btn--${safeVariant}`,
        'dyn-btn',
        shouldMeasure ? '' : 'dyn-btn--full',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="dyn-btn__inner">
        {icon ? (
          <span className="dyn-btn__icon" aria-hidden="true">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={iconKey}
                initial={hidden}
                animate={visible}
                exit={exit}
                transition={contentTransition}
              >
                {icon}
              </motion.span>
            </AnimatePresence>
          </span>
        ) : null}
        <span className="dyn-btn__label">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={children}
              initial={hidden}
              animate={visible}
              exit={exit}
              transition={contentTransition}
            >
              {children}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>

      <span className="dyn-btn__measure" ref={measureRef} aria-hidden="true">
        {icon ? <span className="dyn-btn__icon">{icon}</span> : null}
        <span>{children}</span>
      </span>
    </motion.button>
  );
});
