import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';
import { WordReveal } from './MotionPrimitives';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 65%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0F2A22] text-[#F4F2EC]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <WordReveal
            text="How it works for your property"
            as="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F2EC]"
          />
        </div>

        <div className="relative">
          {/* Desktop horizontal connecting highlight line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-0 right-0 h-[3px] bg-white/15 rounded-full overflow-hidden"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleX: 1, transformOrigin: 'left center' }
                  : { scaleX: lineProgress, transformOrigin: 'left center' }
              }
              className="w-full h-full bg-[#C8F26B]"
            />
          </div>

          {/* Mobile vertical connecting highlight line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-7 bottom-12 left-7 w-[3px] bg-white/15 rounded-full overflow-hidden"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleY: 1, transformOrigin: 'top center' }
                  : { scaleY: lineProgress, transformOrigin: 'top center' }
              }
              className="w-full h-full bg-[#C8F26B]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 relative">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : index * 0.12,
                  ease: EASE_OUT,
                }}
                className="relative pl-18 md:pl-0 md:pt-16"
              >
                {/* Step badge on the connector line */}
                <div className="absolute left-0 top-0 md:left-0 md:top-0 w-14 h-14 rounded-2xl bg-[#C8F26B] text-[#0F2A22] font-heading text-lg font-bold flex items-center justify-center shadow-sm">
                  {step.number}
                </div>

                <div className="rounded-[24px] bg-[#173A30] border border-white/10 p-6 sm:p-7 h-full">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F2EC] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-base text-[#F4F2EC]/80 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
