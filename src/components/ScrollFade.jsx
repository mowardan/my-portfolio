import { useEffect, useRef } from 'react';

/**
 * Scroll Fade — wraps a scroll container and fades content at the top/bottom
 * edges whenever more content is available in that direction.
 * Inspired by dqnamo Lab's Scroll Fade List.
 */
export function ScrollFade({
  children,
  className = '',
  fadeColor = 'var(--off)',
  maxFadeHeight = 44,
}) {
  const frameRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const scroll = scrollRef.current;
    if (!frame || !scroll) return undefined;

    let frameId = 0;
    const update = () => {
      frameId = 0;
      const maxScrollTop = Math.max(0, scroll.scrollHeight - scroll.clientHeight);
      const top = Math.min(maxFadeHeight, Math.max(0, scroll.scrollTop));
      const bottom = Math.min(maxFadeHeight, Math.max(0, maxScrollTop - scroll.scrollTop));
      frame.style.setProperty('--top-fade-height', `${top}px`);
      frame.style.setProperty('--bottom-fade-height', `${bottom}px`);
    };

    const schedule = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    update();
    scroll.addEventListener('scroll', schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(scroll);
    if (scroll.firstElementChild) observer.observe(scroll.firstElementChild);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      scroll.removeEventListener('scroll', schedule);
      observer.disconnect();
    };
  }, [maxFadeHeight]);

  return (
    <div
      ref={frameRef}
      className={`scroll-fade ${className}`.trim()}
      style={{ '--scroll-fade-color': fadeColor }}
    >
      <div ref={scrollRef} className="scroll-fade__scroll">
        {children}
      </div>
    </div>
  );
}
