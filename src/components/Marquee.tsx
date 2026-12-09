import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'motion/react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/siteData';

interface MarqueeTrackProps {
  items: string[];
  direction: 'left' | 'right';
  baseSpeed: number;
  isHovered: boolean;
  variant: 'primary' | 'secondary';
}

function MarqueeTrack({
  items,
  direction,
  baseSpeed,
  isHovered,
  variant,
}: MarqueeTrackProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const singleSetRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const setWidthRef = useRef(0);
  const currentSpeedRef = useRef(baseSpeed);

  useEffect(() => {
    const measure = () => {
      if (singleSetRef.current) {
        setWidthRef.current = singleSetRef.current.offsetWidth;
        if (direction === 'right' && x.get() === 0 && setWidthRef.current > 0) {
          x.set(-setWidthRef.current);
        }
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [direction, x]);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || setWidthRef.current === 0) return;

    const targetSpeed = isHovered ? baseSpeed * 0.25 : baseSpeed;
    currentSpeedRef.current += (targetSpeed - currentSpeedRef.current) * 0.08;

    const distance = (currentSpeedRef.current * delta) / 1000;
    const width = setWidthRef.current;

    if (direction === 'left') {
      let next = x.get() - distance;
      if (next <= -width) {
        next += width;
      }
      x.set(next);
    } else {
      let next = x.get() + distance;
      if (next >= 0) {
        next -= width;
      }
      x.set(next);
    }
  });

  if (prefersReducedMotion) {
    return (
      <div className="px-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-5">
            <span
              className={
                variant === 'primary'
                  ? 'font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight'
                  : 'font-body text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#F4F2EC]/60'
              }
            >
              {item}
            </span>
            {idx < items.length - 1 && (
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#C8F26B] shrink-0"
              />
            )}
          </span>
        ))}
      </div>
    );
  }

  const renderGroup = (groupKey: string) => (
    <div
      ref={groupKey === 'set-0' ? singleSetRef : undefined}
      className="flex items-center shrink-0"
    >
      {items.map((item, idx) => (
        <span key={`${groupKey}-${idx}`} className="inline-flex items-center shrink-0">
          <span
            className={
              variant === 'primary'
                ? 'font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight whitespace-nowrap px-5 sm:px-7'
                : 'font-body text-sm sm:text-base lg:text-lg font-medium uppercase tracking-[0.22em] text-[#F4F2EC]/60 whitespace-nowrap px-5 sm:px-7'
            }
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className={
              variant === 'primary'
                ? 'w-2.5 h-2.5 rounded-full bg-[#C8F26B] shrink-0'
                : 'w-1.5 h-1.5 rounded-full bg-[#C8F26B] shrink-0'
            }
          />
        </span>
      ))}
    </div>
  );

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {renderGroup('set-0')}
        {renderGroup('set-1')}
        {renderGroup('set-2')}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      aria-label="What DeskMate sets up"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full bg-[#091C16] border-y border-white/10 py-8 sm:py-10 overflow-hidden select-none"
    >
      <div className="flex flex-col gap-5">
        <MarqueeTrack
          items={MARQUEE_ROW_ONE}
          direction="left"
          baseSpeed={58}
          isHovered={isHovered}
          variant="primary"
        />
        <MarqueeTrack
          items={MARQUEE_ROW_TWO}
          direction="right"
          baseSpeed={42}
          isHovered={isHovered}
          variant="secondary"
        />
      </div>
    </section>
  );
}
