import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCheck } from 'lucide-react';
import { HERO_CHAT_TABS } from '../data/siteData';
import { LogoMark } from './Logo';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroPhone() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(
    prefersReducedMotion ? HERO_CHAT_TABS[0].messages.length : 1,
  );

  const activeTab = HERO_CHAT_TABS[activeIndex];

  // Auto-reveal messages one by one for the active tab
  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(activeTab.messages.length);
      return;
    }

    setVisibleCount(1);
    const timers: number[] = [];
    for (let i = 2; i <= activeTab.messages.length; i += 1) {
      const t = window.setTimeout(() => {
        setVisibleCount(i);
      }, (i - 1) * 950);
      timers.push(t);
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [activeIndex, activeTab.messages.length, prefersReducedMotion]);

  // Cycle tabs automatically until a user taps one
  useEffect(() => {
    if (prefersReducedMotion || userLocked) {
      return;
    }

    const cycleTimer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CHAT_TABS.length);
    }, 5200);

    return () => window.clearInterval(cycleTimer);
  }, [prefersReducedMotion, userLocked]);

  const handleTabSelect = (index: number) => {
    setUserLocked(true);
    setActiveIndex(index);
  };

  return (
    <div className="w-full max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
      {/* Segmented tabs: one per setup component */}
      <div
        role="tablist"
        aria-label="Example conversations"
        className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#091C16] border border-white/10 mb-3"
      >
        {HERO_CHAT_TABS.map((tab, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabSelect(index)}
              className={`min-h-[40px] px-2 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] ${
                isActive
                  ? 'bg-[#C8F26B] text-[#0F2A22]'
                  : 'text-[#F4F2EC]/80 hover:text-[#F4F2EC] hover:bg-[#173A30]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Phone shell */}
      <div className="rounded-[24px] bg-[#091C16] border border-white/15 p-3 shadow-2xl">
        {/* Chat header */}
        <div className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-2xl bg-[#173A30] mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <LogoMark className="w-9 h-9 shrink-0" tone="lime-on-dark" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#F4F2EC] truncate">
                Your Front Desk Assistant
              </p>
              <p className="text-xs text-[#F4F2EC]/70 truncate">
                {activeTab.guestLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Chat message thread */}
        <div className="rounded-2xl bg-[#0F2A22] p-3.5 min-h-[320px] flex flex-col justify-end gap-2.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="flex flex-col gap-2.5"
            >
              {activeTab.messages.slice(0, visibleCount).map((msg, idx) => {
                const isAssistant = msg.sender === 'assistant';
                return (
                  <motion.div
                    key={`${activeTab.id}-${idx}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.26, ease: EASE_OUT }}
                    className={`flex ${isAssistant ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isAssistant
                          ? 'bg-[#173A30] text-[#F4F2EC] border border-[#C8F26B]/25 rounded-br-sm'
                          : 'bg-[#F4F2EC] text-[#0F2A22] rounded-bl-sm'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <div
                        className={`mt-1 flex items-center justify-end gap-1 text-[10px] tabular-nums ${
                          isAssistant ? 'text-[#F4F2EC]/65' : 'text-[#0F2A22]/60'
                        }`}
                      >
                        <span>{msg.time}</span>
                        {isAssistant && <CheckCheck className="w-3.5 h-3.5 text-[#C8F26B]" aria-hidden="true" />}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {!prefersReducedMotion && visibleCount < activeTab.messages.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-end"
                >
                  <div className="px-3.5 py-2 rounded-2xl bg-[#173A30] text-[#C8F26B] text-xs font-medium">
                    Typing reply...
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-3 text-center text-xs font-medium text-[#F4F2EC]/70">
        Example chat
      </p>
    </div>
  );
}
