import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { SectionFade, WordReveal } from './MotionPrimitives';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function FaqAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="questions" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F4F2EC]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 sm:mb-12">
          <WordReveal
            text="Questions you might have"
            as="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2A22]"
          />
        </div>

        <SectionFade>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className="rounded-[24px] bg-white border border-[#0F2A22]/10 overflow-hidden"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="w-full min-h-[64px] px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F2A22]"
                  >
                    <span className="font-heading text-lg sm:text-xl font-bold text-[#0F2A22]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={prefersReducedMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="w-10 h-10 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Plus className="w-5 h-5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        className="px-6 sm:px-8 pb-6"
                      >
                        <p className="text-base text-[#0F2A22]/80 leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </SectionFade>
      </div>
    </section>
  );
}
