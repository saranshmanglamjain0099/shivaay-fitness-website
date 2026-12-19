import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const INTERACTIVE_SELECTOR =
  'a, button, label, [role="button"], [role="tab"], input, select, textarea, summary, .lg-interactive';

const DEFAULT_DIAMETER = 70;
const HOVER_SCALE = 85 / DEFAULT_DIAMETER;

/**
 * Custom solid-white circular cursor with genuine CSS `mix-blend-mode: difference`.
 * Portaled directly to `document.body` so it lives in the root stacking context
 * and blends cleanly across headers, modals, glass cards, photography, and typography.
 * Driven purely via refs + requestAnimationFrame (zero React re-renders on movement).
 */
export function InvertedCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    let enabled = finePointerMq.matches;
    let reducedMotion = reducedMotionMq.matches;

    let visible = false;
    let initialized = false;
    let isInteractive = false;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let currentScale = 1;

    let rafId = 0;
    let lastTime = performance.now();

    const setRootClass = (active: boolean) => {
      document.documentElement.classList.toggle('custom-cursor-active', active);
    };

    const syncCursorVisibility = () => {
      const el = cursorRef.current;
      if (!el) return;
      el.style.opacity = enabled && visible ? '1' : '0';
    };

    const updateEnabled = () => {
      enabled = finePointerMq.matches;
      setRootClass(enabled);
      if (!enabled) {
        visible = false;
        initialized = false;
      }
      syncCursorVisibility();
    };

    const updateReducedMotion = () => {
      reducedMotion = reducedMotionMq.matches;
    };

    const checkInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        isInteractive = false;
        return;
      }
      isInteractive = Boolean(target.closest(INTERACTIVE_SELECTOR));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        if (enabled) {
          enabled = false;
          visible = false;
          setRootClass(false);
          syncCursorVisibility();
        }
        return;
      }

      if (!enabled) {
        if (finePointerMq.matches) {
          enabled = true;
          setRootClass(true);
        } else {
          return;
        }
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      }

      if (!visible) {
        visible = true;
        syncCursorVisibility();
      }

      checkInteractive(e.target);
    };

    const handlePointerOver = (e: PointerEvent) => {
      if (!enabled || e.pointerType === 'touch') return;
      checkInteractive(e.target);
    };

    const handleMouseLeave = () => {
      visible = false;
      syncCursorVisibility();
    };

    const handleMouseEnter = () => {
      if (enabled && initialized) {
        visible = true;
        syncCursorVisibility();
      }
    };

    const handleWindowBlur = () => {
      visible = false;
      syncCursorVisibility();
    };

    const handleScroll = () => {
      if (!enabled || !visible) return;
      const elUnderPointer = document.elementFromPoint(targetX, targetY);
      checkInteractive(elUnderPointer);
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      const el = cursorRef.current;
      if (el && enabled && initialized) {
        const targetScale = isInteractive ? HOVER_SCALE : 1;

        if (reducedMotion) {
          currentX = targetX;
          currentY = targetY;
          currentScale = targetScale;
        } else {
          const frameRatio = dt / 16.6667;
          const posFactor = 1 - Math.pow(1 - 0.24, frameRatio);
          const scaleFactor = 1 - Math.pow(1 - 0.18, frameRatio);

          currentX += (targetX - currentX) * posFactor;
          currentY += (targetY - currentY) * posFactor;
          currentScale += (targetScale - currentScale) * scaleFactor;
        }

        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    updateEnabled();
    rafId = requestAnimationFrame(tick);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('blur', handleWindowBlur);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    finePointerMq.addEventListener('change', updateEnabled);
    reducedMotionMq.addEventListener('change', updateReducedMotion);

    return () => {
      cancelAnimationFrame(rafId);
      setRootClass(false);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('blur', handleWindowBlur);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      finePointerMq.removeEventListener('change', updateEnabled);
      reducedMotionMq.removeEventListener('change', updateReducedMotion);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="inverted-cursor"
    />,
    document.body,
  );
}
