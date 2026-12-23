import { forwardRef, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../fx/scramble.js';

/**
 * Iridescent Foil — a layered foil surface whose sheen shifts with pointer
 * position and scroll progress. Adapted from dqnamo Lab's Iridescent Foil to
 * this portfolio's graphite / red / white palette (no rainbow hues).
 */

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function toPercent(value) {
  return `${Number((value * 100).toFixed(3))}%`;
}

function toDegrees(value) {
  return `${Number(value.toFixed(3))}deg`;
}

const INITIAL_STYLE = {
  '--foil-shift': '0%',
  '--foil-y-shift': '0%',
  '--glare-x': '50%',
  '--glare-y': '50%',
  '--pointer-x': '50%',
  '--pointer-y': '50%',
  '--shine-angle': '135deg',
  '--shine-opacity': '0.62',
};

export const IridescentFoil = forwardRef(function IridescentFoil(
  { children, className = '', tone = 'dark', style, ...props },
  forwardedRef
) {
  const internalRef = useRef(null);
  const frameRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  const setRefs = (node) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    const foil = internalRef.current;
    if (!foil || prefersReducedMotion()) return undefined;

    const applyEffect = () => {
      frameRef.current = null;
      const rect = foil.getBoundingClientRect();
      const visibleRange = window.innerHeight + rect.height;
      const scrollProgress =
        visibleRange > 0
          ? clamp((window.innerHeight - rect.top) / visibleRange, 0, 1)
          : 0;
      const { x, y } = pointerRef.current;
      const styles = foil.style;

      styles.setProperty(
        '--foil-shift',
        toPercent(scrollProgress * 0.82 + (x - 0.5) * 0.18)
      );
      styles.setProperty(
        '--foil-y-shift',
        toPercent(scrollProgress * 0.28 + (y - 0.5) * 0.12)
      );
      styles.setProperty('--glare-x', toPercent(x));
      styles.setProperty('--glare-y', toPercent(y));
      styles.setProperty('--pointer-x', toPercent(x));
      styles.setProperty('--pointer-y', toPercent(y));
      styles.setProperty(
        '--shine-angle',
        toDegrees(105 + scrollProgress * 80 + (x - 0.5) * 28)
      );
      styles.setProperty(
        '--shine-opacity',
        String(0.56 + Math.abs(x - 0.5) * 0.24 + scrollProgress * 0.12)
      );
    };

    const schedule = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(applyEffect);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = foil.getBoundingClientRect();
      pointerRef.current = {
        x: rect.width > 0 ? clamp((event.clientX - rect.left) / rect.width, 0.08, 0.92) : 0.5,
        y: rect.height > 0 ? clamp((event.clientY - rect.top) / rect.height, 0.08, 0.92) : 0.5,
      };
      schedule();
    };

    const handlePointerLeave = () => {
      pointerRef.current = { x: 0.5, y: 0.5 };
      schedule();
    };

    foil.addEventListener('pointermove', handlePointerMove, { passive: true });
    foil.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    schedule();

    return () => {
      foil.removeEventListener('pointermove', handlePointerMove);
      foil.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      {...props}
      ref={setRefs}
      className={`foil foil--${tone} ${className}`.trim()}
      style={{ ...INITIAL_STYLE, ...style }}
    >
      <span aria-hidden="true" className="foil__layer foil__layer--foil" />
      <span aria-hidden="true" className="foil__layer foil__layer--film" />
      <span aria-hidden="true" className="foil__layer foil__layer--pearl" />
      <div className="foil__content">{children}</div>
      <span aria-hidden="true" className="foil__layer foil__layer--shine" />
      <span aria-hidden="true" className="foil__layer foil__layer--glare" />
    </div>
  );
});
