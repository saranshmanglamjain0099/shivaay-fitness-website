import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface MarqueeProps {
  items: string[];
  /** seconds for one full loop */
  speed?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}

/** Seamless infinite ticker. Content is duplicated and the track is moved by -50%. */
export function Marquee({
  items,
  speed = 30,
  reverse = false,
  className = '',
  itemClassName = '',
}: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-track]',
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: speed, ease: 'none', repeat: -1 },
        );
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const sequence = (hidden: boolean) =>
    items.map((item, i) => (
      <span
        key={`${hidden ? 'b' : 'a'}-${i}`}
        aria-hidden={hidden || undefined}
        className={`flex shrink-0 items-center gap-8 pr-8 ${itemClassName}`}
      >
        <span>{item}</span>
        <svg viewBox="0 0 24 24" className="h-[0.5em] w-[0.5em] text-volt" aria-hidden="true">
          <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
        </svg>
      </span>
    ));

  return (
    <div ref={rootRef} className={`overflow-hidden ${className}`}>
      <div data-track className="flex w-max">
        {sequence(false)}
        {sequence(true)}
      </div>
    </div>
  );
}
