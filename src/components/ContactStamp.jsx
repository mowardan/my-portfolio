import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { Stamp } from './Stamp.jsx';

const HOVER_SPRING = { stiffness: 300, damping: 24, mass: 0.65 };
const LIFT_SPRING = { stiffness: 280, damping: 23, mass: 0.6 };
const MODAL_TILT_SPRING = { stiffness: 210, damping: 24, mass: 0.75 };
const FLIP_SPRING = { stiffness: 240, damping: 28, mass: 0.9 };

function clampUnit(value) {
  return Math.max(-0.5, Math.min(0.5, value));
}

function toRectSnapshot(rect) {
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

function getModalLayout(viewportWidth, viewportHeight, aspectRatio) {
  const isNarrow = viewportWidth <= 760;
  const sideGap = isNarrow ? 14 : Math.max(40, viewportWidth * 0.06);
  const availableWidth = Math.max(180, viewportWidth - sideGap * 2);
  const availableHeight = Math.max(180, viewportHeight * (isNarrow ? 0.74 : 0.8));
  const width = Math.min(availableWidth, 660, availableHeight / aspectRatio);
  const height = width * aspectRatio;

  return {
    width,
    height,
    left: (viewportWidth - width) / 2,
    top: (viewportHeight - height) / 2,
  };
}

function getFlipOffset(rect, layout) {
  return {
    x: rect.left + rect.width / 2 - (layout.left + layout.width / 2),
    y: rect.top + rect.height / 2 - (layout.top + layout.height / 2),
    scale: Math.max(0.02, rect.width / layout.width),
  };
}

function StampArtwork() {
  return (
    <>
      <Stamp
        className="contact-stamp"
        paper="#ffffff"
        ink="#0a0a0a"
        horizontalPerforations={11}
        verticalPerforations={14}
        perforationDepth={2.6}
        padding="4.5cqw"
      >
        <div className="contact-stamp__inner" aria-hidden="true">
          <div className="contact-stamp__top">
            <span>Rabat · MA</span>
            <span>2026</span>
          </div>
          <p className="contact-stamp__mark">
            MAW<span>.</span>
          </p>
          <div className="contact-stamp__rule" />
          <p className="contact-stamp__title">
            Open to
            <br />
            internships
          </p>
          <p className="contact-stamp__sub">
            Software Engineer
            <br />
            Systems · Backend · Infra
          </p>
          <div className="contact-stamp__bars" />
        </div>
      </Stamp>

      <svg
        className="contact-stamp__postmark"
        viewBox="0 0 190 124"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="50" cy="62" r="39" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="50" cy="62" r="31" stroke="currentColor" strokeWidth="1" />
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fill="currentColor"
          fontSize="7.2"
          fontWeight="600"
          letterSpacing="1.1"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          RABAT
        </text>
        <text
          x="50"
          y="65"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.2"
          fontWeight="500"
          letterSpacing="1"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          MOROCCO
        </text>
        <text
          x="50"
          y="75"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.2"
          fontWeight="600"
          letterSpacing="1.4"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          2026
        </text>
        <path
          d="M92 44c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M92 56c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M92 68c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M92 80c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}

function StampModal({ sourceRect, returnRect, aspectRatio, onClose }) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const panelRef = useRef(null);
  const backdropRef = useRef(null);
  const objectRef = useRef(null);
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  useEffect(() => {
    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    window.visualViewport?.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.visualViewport?.removeEventListener('resize', handleResize);
    };
  }, []);

  const layout = useMemo(
    () => getModalLayout(viewport.width, viewport.height, aspectRatio),
    [viewport.width, viewport.height, aspectRatio]
  );
  const sourceOffset = getFlipOffset(sourceRect, layout);
  const returnOffset = getFlipOffset(returnRect, layout);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(pointerY, MODAL_TILT_SPRING);
  const tiltY = useSpring(pointerX, MODAL_TILT_SPRING);
  const rotateX = useTransform(tiltX, [-0.5, 0.5], [-6, 6]);
  const rotateY = useTransform(tiltY, [-0.5, 0.5], [8, -8]);

  const resetTilt = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
    const node = objectRef.current;
    if (node) {
      node.style.setProperty('--stamp-glare-x', '34%');
      node.style.setProperty('--stamp-glare-y', '24%');
    }
  }, [pointerX, pointerY]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }
    document.body.classList.add('stamp-modal-open');

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.focus({ preventScroll: true });
    }, 40);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = [
        ...panel.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ),
      ].filter(
        (element) =>
          element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden'
      );

      if (!focusable.length) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown, true);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      document.body.classList.remove('stamp-modal-open');
    };
  }, [onClose]);

  const handlePointerMove = (event) => {
    if (shouldReduceMotion) return;
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const node = objectRef.current;
    if (!node) return;

    const nx = clampUnit((event.clientX - layout.left) / layout.width - 0.5);
    const ny = clampUnit((event.clientY - layout.top) / layout.height - 0.5);
    pointerX.set(nx);
    pointerY.set(ny);
    node.style.setProperty('--stamp-glare-x', `${(50 + nx * 80).toFixed(1)}%`);
    node.style.setProperty('--stamp-glare-y', `${(45 + ny * 70).toFixed(1)}%`);
  };

  const handleBackdropClick = (event) => {
    if (event.target === panelRef.current || event.target === backdropRef.current) {
      onClose();
    }
  };

  const reducedExit = { duration: 0 };

  return (
    <motion.div
      ref={panelRef}
      className="stamp-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stamp-modal-title"
      aria-describedby="stamp-modal-description"
      tabIndex={-1}
      onClick={handleBackdropClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <h2 id="stamp-modal-title" className="sr-only">
        Open to internships postage stamp
      </h2>
      <p id="stamp-modal-description" className="sr-only">
        MAW postage stamp from Rabat, Morocco, 2026: Software Engineer — Systems, Backend, Infra.
        Open to internships.
      </p>

      <motion.div
        ref={backdropRef}
        className="stamp-modal__backdrop"
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={
          shouldReduceMotion
            ? { opacity: 0, transition: reducedExit }
            : { opacity: 0, transition: { duration: 0.24, ease: [0.4, 0, 0.2, 1] } }
        }
        transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.div
        ref={objectRef}
        className="stamp-modal__object"
        style={{
          left: layout.left,
          top: layout.top,
          width: layout.width,
          height: layout.height,
        }}
        initial={
          shouldReduceMotion
            ? false
            : { x: sourceOffset.x, y: sourceOffset.y, scale: sourceOffset.scale }
        }
        animate={{ x: 0, y: 0, scale: 1 }}
        exit={
          shouldReduceMotion
            ? {
                x: returnOffset.x,
                y: returnOffset.y,
                scale: returnOffset.scale,
                transition: reducedExit,
              }
            : { x: returnOffset.x, y: returnOffset.y, scale: returnOffset.scale }
        }
        transition={shouldReduceMotion ? reducedExit : { type: 'spring', ...FLIP_SPRING }}
      >
        <motion.div
          className="stamp-modal__tilt"
          style={{
            rotateX,
            rotateY,
            transformPerspective: 1400,
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="contact-stamp-wrap stamp-modal__wrap" aria-hidden="true">
            <div className="contact-stamp__rig">
              <StampArtwork />
            </div>
          </div>
        </motion.div>
      </motion.div>

    </motion.div>
  );
}

/**
 * Postage-stamp seal for the contact section: MAW wordmark, availability, and
 * location on perforated paper with a cancellation postmark.
 */
export function ContactStamp() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [isOpen, setIsOpen] = useState(false);
  const [isLifted, setIsLifted] = useState(false);
  const [sourceRect, setSourceRect] = useState(null);
  const [returnRect, setReturnRect] = useState(null);
  const [hovered, setHovered] = useState(false);
  const triggerRef = useRef(null);
  const closingRef = useRef(false);

  const hoverXRaw = useMotionValue(0);
  const hoverYRaw = useMotionValue(0);
  const hoverX = useSpring(hoverXRaw, HOVER_SPRING);
  const hoverY = useSpring(hoverYRaw, HOVER_SPRING);
  const rotateX = useTransform(hoverY, [-0.5, 0.5], [-7, 7]);
  const rotateY = useTransform(hoverX, [-0.5, 0.5], [9, -9]);
  const rotateZ = useTransform(hoverX, [-0.5, 0.5], [-1.2, 1.2]);

  const activeHover = hovered && !shouldReduceMotion && !isOpen && !isLifted;
  const lift = useSpring(activeHover ? -6 : 0, LIFT_SPRING);
  const scale = useSpring(activeHover ? 1.018 : 1, LIFT_SPRING);

  const resetHover = useCallback(() => {
    hoverXRaw.set(0);
    hoverYRaw.set(0);
    setHovered(false);
  }, [hoverXRaw, hoverYRaw]);

  const handlePointerEnter = (event) => {
    if (shouldReduceMotion || isLifted || isOpen) return;
    if (event.pointerType && event.pointerType !== 'mouse') return;
    setHovered(true);
  };

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || isLifted || isOpen) return;
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    hoverXRaw.set(clampUnit((event.clientX - rect.left) / rect.width - 0.5));
    hoverYRaw.set(clampUnit((event.clientY - rect.top) / rect.height - 0.5));
    if (!hovered) setHovered(true);
  };

  const handleOpen = () => {
    if (isOpen || isLifted || closingRef.current) return;
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const snapshot = toRectSnapshot(rect);
    hoverXRaw.set(0);
    hoverYRaw.set(0);
    setHovered(false);
    setSourceRect(snapshot);
    setReturnRect(snapshot);
    setIsLifted(true);
    setIsOpen(true);
  };

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const trigger = triggerRef.current;
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      if (rect.width && rect.height) setReturnRect(toRectSnapshot(rect));
    }
    setIsOpen(false);
  }, []);

  const handleExitComplete = useCallback(() => {
    closingRef.current = false;
    setHovered(false);
    setIsLifted(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const wrapClassName = [
    'contact-stamp-wrap',
    activeHover ? 'is-hovered' : '',
    isLifted ? 'is-lifted' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div className={wrapClassName}>
        <span className="contact-stamp__ground" aria-hidden="true" />
        {!isLifted && (
          <motion.div
            className="contact-stamp__rig"
            style={{
              rotateX,
              rotateY,
              rotateZ,
              y: lift,
              scale,
              transformPerspective: 680,
              transformStyle: 'preserve-3d',
            }}
            aria-hidden="true"
          >
            <StampArtwork />
          </motion.div>
        )}
        <button
          ref={triggerRef}
          type="button"
          className="contact-stamp__trigger"
          onClick={handleOpen}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetHover}
          onPointerCancel={resetHover}
          onBlur={resetHover}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label="Open to internships postage stamp — view larger"
          tabIndex={isLifted ? -1 : 0}
        />
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence onExitComplete={handleExitComplete}>
            {isOpen && sourceRect && returnRect && (
              <StampModal
                key="contact-stamp-modal"
                sourceRect={sourceRect}
                returnRect={returnRect}
                aspectRatio={sourceRect.height / sourceRect.width}
                onClose={handleClose}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
