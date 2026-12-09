import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Building2 } from 'lucide-react';
import { BOOKING_URL } from '../data/siteData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface ActionPillProps {
  label?: string;
  variant?: 'lime' | 'dark' | 'compact-lime';
  className?: string;
}

export function ActionPill({
  label = 'Book a free audit call',
  variant = 'lime',
  className = '',
}: ActionPillProps) {
  const prefersReducedMotion = useReducedMotion();

  const styles =
    variant === 'lime'
      ? 'bg-[#C8F26B] text-[#0F2A22] px-6 py-3.5 text-base font-semibold hover:bg-[#d4f784]'
      : variant === 'compact-lime'
        ? 'bg-[#C8F26B] text-[#0F2A22] px-4 py-2 text-sm font-semibold hover:bg-[#d4f784]'
        : 'bg-[#0F2A22] text-[#F4F2EC] px-6 py-3.5 text-base font-semibold hover:bg-[#173A30]';

  return (
    <motion.a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.16, ease: EASE_OUT }}
      className={`inline-flex items-center justify-center rounded-full whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] ${styles} ${className}`}
    >
      {label}
    </motion.a>
  );
}

interface WordRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
}

export function WordReveal({
  text,
  as = 'h2',
  className = '',
  immediate = false,
}: WordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  const Tag = motion[as];

  if (prefersReducedMotion) {
    const PlainTag = as;
    return <PlainTag className={`text-balance ${className}`}>{text}</PlainTag>;
  }

  return (
    <Tag
      className={`text-balance ${className}`}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={immediate ? undefined : { once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.04,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '105%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: { duration: 0.45, ease: EASE_OUT },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface SectionFadeProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function SectionFade({ children, delay = 0, className = '' }: SectionFadeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

export function ParallaxPhoto({
  src,
  alt,
  width,
  height,
  className = '',
}: ParallaxPhotoProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[24px] bg-[#173A30] aspect-[3/2] ${className}`}
    >
      {imgError ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0F2A22] to-[#173A30] text-[#F4F2EC]">
          <Building2 className="w-10 h-10 text-[#C8F26B] mb-3" />
          <p className="text-sm max-w-xs opacity-80">{alt}</p>
        </div>
      ) : (
        <motion.div
          style={prefersReducedMotion ? undefined : { y }}
          className="w-full h-[112%] -mt-[6%]"
        >
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover block"
          />
        </motion.div>
      )}

      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '0%' }}
          whileInView={{ x: '102%' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: EASE_OUT }}
          className="absolute inset-0 bg-[#0F2A22] pointer-events-none"
        />
      )}
    </div>
  );
}

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export function AnimatedNumber({ value, prefix = '', suffix = '' }: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      prevRef.current = value;
      return;
    }

    const controls = animate(prevRef.current, value, {
      duration: 0.45,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    prevRef.current = value;
    return () => controls.stop();
  }, [value, prefersReducedMotion]);

  return (
    <span className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
