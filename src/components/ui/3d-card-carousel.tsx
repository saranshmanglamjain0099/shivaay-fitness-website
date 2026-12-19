import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface GymCardItem {
  id: string;
  title: string;
  zone: string;
  caption: string;
  image: string;
}

export interface GymCardCarouselProps {
  cards?: GymCardItem[];
  locationLabel?: string;
  className?: string;
}

export const DEFAULT_GYM_CARDS: GymCardItem[] = [
  {
    id: 'oceanfront-floor',
    title: 'Oceanfront Training Hall',
    zone: 'Main Floor',
    caption: '22,000 sq ft sunlit stone hall facing the Bay of Bengal',
    image: '/images/hero-sanctuary.jpg',
  },
  {
    id: 'calibrated-steel',
    title: 'Calibrated Steel & Dumbbells',
    zone: 'Strength Zone',
    caption: 'Knurled steel runs up to 60 kg with micro-loading stations',
    image: '/images/equipment-precision.jpg',
  },
  {
    id: 'coastal-terrace',
    title: 'Sea-Breeze Recovery Terrace',
    zone: 'Recovery',
    caption: 'Mineral plunge pool and shaded coastal deck steps from the floor',
    image: '/images/coastal-terrace.jpg',
  },
  {
    id: 'free-weight-bay',
    title: 'Spacious Free-Weight Gallery',
    zone: 'Performance',
    caption: 'Three metres of personal perimeter around every bench and rack',
    image: '/images/floor-wide.jpg',
  },
  {
    id: 'coaching-standard',
    title: 'One-on-One Athletic Coaching',
    zone: 'Coaching',
    caption: 'Guided hypertrophy, barbell mechanics, and longevity blocks',
    image: '/images/guidance.jpg',
  },
  {
    id: 'lead-coach',
    title: 'Dedicated Strength Specialists',
    zone: 'Team',
    caption: 'Coaches who live the physical craft they teach every day',
    image: '/images/trainer-portrait.jpg',
  },
];

export function GymCardCarousel({
  cards = DEFAULT_GYM_CARDS,
  locationLabel = 'Shivaay Fitness • Bhopal',
  className = '',
}: GymCardCarouselProps) {
  const cardCount = cards.length;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameId = useRef<number>(0);

  const progress = useRef<number>(0);
  const targetProgress = useRef<number>(0);
  const lastScrollTime = useRef<number>(0);
  const touchStartY = useRef<number | null>(null);
  const isTouching = useRef<boolean>(false);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [metrics, setMetrics] = useState({ cardW: 440, cardH: 278 });

  const stepCard = useCallback((delta: number) => {
    targetProgress.current = Math.round(targetProgress.current) + delta;
    lastScrollTime.current = performance.now();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const rx = ((e.clientX - rect.left) - rect.width / 2) / (rect.width / 2);
      const ry = ((e.clientY - rect.top) - rect.height / 2) / (rect.height / 2);
      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
    };

    const handleMouseLeave = () => {
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= container.clientHeight;
      if (Math.abs(delta) < 0.01 && Math.abs(e.deltaX) > 0.01) {
        delta = e.deltaX;
      }
      targetProgress.current -= delta * 0.0018;
      lastScrollTime.current = performance.now();
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        isTouching.current = true;
        touchStartY.current = e.touches[0].clientY;
        lastScrollTime.current = performance.now();
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null || e.touches.length === 0) return;
      e.preventDefault();
      const currentY = e.touches[0].clientY;
      const dy = currentY - touchStartY.current;
      touchStartY.current = currentY;
      targetProgress.current += dy * 0.0045;
      lastScrollTime.current = performance.now();
    };

    const handleTouchEnd = () => {
      isTouching.current = false;
      touchStartY.current = null;
      lastScrollTime.current = performance.now();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepCard(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepCard(-1);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);
    container.addEventListener('touchcancel', handleTouchEnd);
    container.addEventListener('keydown', handleKeyDown);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('touchcancel', handleTouchEnd);
      container.removeEventListener('keydown', handleKeyDown);
    };
  }, [stepCard]);

  useEffect(() => {
    const handleResize = () => {
      const w = containerRef.current?.clientWidth || window.innerWidth;
      const h = containerRef.current?.clientHeight || 640;

      let cardW = Math.round(w * 0.34 + 130);
      const heightFactor = Math.min(1.0, Math.max(0.65, h / 720));
      cardW = Math.round(cardW * heightFactor);
      cardW = Math.min(460, Math.max(240, cardW));
      const cardH = Math.round(cardW / 1.58);

      setMetrics({ cardW, cardH });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastReportedIndex = -1;

    const renderLoop = () => {
      const now = performance.now();
      if (!isTouching.current && now - lastScrollTime.current > 180) {
        const nearestCard = Math.round(targetProgress.current);
        targetProgress.current += (nearestCard - targetProgress.current) * (reducedMotion ? 0.35 : 0.08);
      }

      progress.current += (targetProgress.current - progress.current) * (reducedMotion ? 0.35 : 0.1);
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

      const normalizedIdx = ((Math.round(progress.current) % cardCount) + cardCount) % cardCount;
      if (normalizedIdx !== lastReportedIndex) {
        lastReportedIndex = normalizedIdx;
        setActiveIndex(normalizedIdx);
      }

      const cardEls = cardsRefs.current;
      const h = containerRef.current?.clientHeight || 640;
      const { cardH } = metrics;
      const virtualActiveIndex = progress.current;

      for (let i = 0; i < cardCount; i++) {
        const card = cardEls[i];
        if (!card) continue;

        let offset = i - virtualActiveIndex;
        const halfCount = cardCount / 2;
        while (offset > halfCount) offset -= cardCount;
        while (offset < -halfCount) offset += cardCount;

        const absOffset = Math.abs(offset);
        const sign = Math.sign(offset);

        if (absOffset > 3.0) {
          card.style.visibility = 'hidden';
          continue;
        } else {
          card.style.visibility = 'visible';
        }

        const gap = 36;
        const peekAmount = -55;
        const D = 1350;

        let y = 0;
        let z = 0;
        let rot = 0;

        if (absOffset <= 1) {
          const t = absOffset;
          const easedT = t * t * (3 - 2 * t);
          const targetY = cardH + gap;
          y = -sign * (easedT * targetY);
          z = 360 + easedT * (180 - 360);
          rot = easedT * 132;
        } else if (absOffset <= 2) {
          const t = absOffset - 1;
          const easedT = t * t * (3 - 2 * t);
          const yStart = cardH + gap;
          const zStart = 180;
          const rotStart = 132;
          const zEnd = -80;
          const rotEnd = 175;
          const sEnd = D / (D - zEnd);
          const yEnd = (h / 2 - peekAmount) / sEnd - cardH / 2;
          const currentY = yStart + easedT * (yEnd - yStart);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd - zStart);
          rot = rotStart + easedT * (rotEnd - rotStart);
        } else {
          const t = Math.min(absOffset - 2, 1);
          const easedT = t * t * (3 - 2 * t);
          const zStart = -80;
          const rotStart = 175;
          const zEnd3 = -260;
          const rotEnd3 = 195;
          const sEnd2 = D / (D - zStart);
          const yEnd2 = (h / 2 - peekAmount) / sEnd2 - cardH / 2;
          const sEnd3 = D / (D - zEnd3);
          const yEnd3 = (h / 2 + 100) / sEnd3 + cardH / 2;
          const currentY = yEnd2 + easedT * (yEnd3 - yEnd2);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd3 - zStart);
          rot = rotStart + easedT * (rotEnd3 - rotStart);
        }

        const localCardRotation = -sign * rot;
        const centerFactor = Math.max(0, 1 - absOffset);
        const maxTiltY = reducedMotion ? 0 : 14;
        const maxTiltX = reducedMotion ? 0 : 11;

        const activeTiltX = -mouse.current.y * maxTiltX * centerFactor;
        const activeTiltY = mouse.current.x * maxTiltY * centerFactor;

        const totalRotX = localCardRotation + activeTiltX;
        const totalRotY = activeTiltY;

        card.style.zIndex = Math.round(z + 500).toString();
        card.style.opacity = '1';
        card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(-2.5deg)`;
      }
    };

    const tick = () => {
      renderLoop();
      frameId.current = requestAnimationFrame(tick);
    };

    frameId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId.current);
  }, [metrics, cardCount]);

  const thicknessLayers = [-1.47, -0.73, 0, 0.73, 1.47];
  const activeCard = cards[activeIndex] ?? cards[0];

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      aria-label="Interactive 3D gym photo gallery. Scroll, drag, or use arrow keys to cycle photos."
      className={`relative flex h-[560px] w-full select-none items-center justify-center overflow-hidden rounded-[32px] border border-white/10 bg-[#070A0C] text-foam focus-visible:outline-2 focus-visible:outline-volt sm:h-[660px] ${className}`}
    >
      {/* Subtle coastal volt + tide ambient glow behind the 3D stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(212_255_63/0.12)_0%,rgb(127_167_179/0.09)_45%,transparent_72%)] blur-2xl"
      />

      <div
        className="pointer-events-none relative flex h-full w-full items-center justify-center"
        style={{ perspective: '1350px' }}
      >
        <div
          className="absolute"
          style={{
            width: `${metrics.cardW}px`,
            height: `${metrics.cardH}px`,
            transformStyle: 'preserve-3d',
          }}
        >
          {cards.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => {
                cardsRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{
                width: `${metrics.cardW}px`,
                height: `${metrics.cardH}px`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'visible',
              }}
            >
              {thicknessLayers.map((zOffset, layerIdx) => {
                const isFrontFace = layerIdx === thicknessLayers.length - 1;
                const isBackFace = layerIdx === 0;

                if (!isFrontFace && !isBackFace) {
                  return (
                    <div
                      key={layerIdx}
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] border border-[#6e7b80]"
                      style={{
                        backgroundColor: '#4c575c',
                        transform: `translateZ(${zOffset}px)`,
                      }}
                    />
                  );
                }

                if (isFrontFace) {
                  return (
                    <div
                      key={layerIdx}
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] border border-white/20"
                      style={{
                        backgroundColor: '#0e1418',
                        transform: `translateZ(${zOffset}px)`,
                        backfaceVisibility: 'hidden',
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.28), 0 22px 48px -18px rgba(0,0,0,0.8)',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070A0C]/90 via-[#070A0C]/20 to-transparent" />

                      {/* Top zone pill */}
                      <div className="absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
                        <span className="lg lg-smoke inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-foam/95">
                          <span className="h-1.5 w-1.5 rounded-full bg-volt" aria-hidden="true" />
                          <span>{item.zone}</span>
                        </span>
                      </div>

                      {/* Bottom title & caption */}
                      <div className="absolute inset-x-4 bottom-4 z-10 text-left sm:inset-x-5 sm:bottom-5">
                        <p className="display text-xl text-foam sm:text-2xl">{item.title}</p>
                        <p className="mt-1 line-clamp-1 text-xs text-foam/80 sm:text-[13px]">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  );
                }

                if (isBackFace) {
                  return (
                    <div
                      key={layerIdx}
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] border border-white/15"
                      style={{
                        backgroundColor: '#0c1216',
                        transform: `translateZ(${zOffset}px) rotateX(180deg)`,
                        backfaceVisibility: 'hidden',
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)',
                      }}
                    >
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-lg"
                      />
                      <div className="absolute inset-0 bg-[#070A0C]/60" />

                      <div className="absolute inset-x-5 top-5 z-10 flex items-center justify-between border-b border-white/15 pb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-volt">
                          {item.zone}
                        </span>
                        <span className="text-[11px] text-foam/60">{locationLabel}</span>
                      </div>

                      <div className="absolute inset-x-5 bottom-5 z-10 text-left">
                        <p className="display text-xl text-foam">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-foam/75">{item.caption}</p>
                      </div>
                    </div>
                  );
                }

                return null;
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Liquid Glass navigation controls */}
      <div className="absolute right-4 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-2.5 sm:right-6">
        <button
          type="button"
          onClick={() => stepCard(-1)}
          aria-label="Previous gym photo"
          className="lg lg-clear lg-interactive grid h-11 w-11 place-items-center rounded-full text-foam"
        >
          <ChevronUp className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => stepCard(1)}
          aria-label="Next gym photo"
          className="lg lg-clear lg-interactive grid h-11 w-11 place-items-center rounded-full text-foam"
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom status glass bar */}
      <div className="lg lg-smoke absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between gap-4 rounded-full px-5 py-2.5 sm:bottom-6 sm:left-6 sm:right-auto sm:min-w-[300px]">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold uppercase tracking-[0.08em] text-volt">
            {activeCard?.zone}
          </p>
          <p className="truncate text-sm font-medium text-foam">{activeCard?.title}</p>
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-foam/75">
          {activeIndex + 1} / {cardCount}
        </span>
      </div>
    </div>
  );
}

export const Component = GymCardCarousel;
export default GymCardCarousel;
