import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { RefObject } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-reveals every `[data-reveal]` element inside `scope`, batched so
 * elements entering together animate as one staggered group.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        if (!items.length) return;
        gsap.set(items, { autoAlpha: 0, y: 36 });
        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.09,
              overwrite: true,
            }),
        });
      });
      return () => mm.revert();
    },
    { scope },
  );
}

/** Counts numbers up from zero for every `[data-count]` element when visible. */
export function useCountUp(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
          const target = Number(el.dataset.count);
          const format = (v: number) => Math.round(v).toLocaleString('en-IN');
          const counter = { value: 0 };
          el.textContent = format(0);
          gsap.to(counter, {
            value: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = format(counter.value);
            },
            onComplete: () => {
              el.textContent = format(target);
            },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope },
  );
}
