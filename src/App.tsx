import { useState } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import {
  Building2,
  CalendarCheck,
  Check,
  MessageSquare,
  MoonStar,
  ShieldCheck,
} from 'lucide-react';
import {
  AUDIT_CALL_TAKEAWAYS,
  BOOKING_URL,
  BUSINESS_NAME,
  CITY,
  FOUNDER_FIRST_NAME,
  FOUNDER_NAME,
  NAV_LINKS,
  SAMPLE_BUILDS,
  WHAT_CHANGES_CARDS,
} from './data/siteData';
import { Logo, LogoMark } from './components/Logo';
import {
  ActionPill,
  ParallaxPhoto,
  SectionFade,
  WordReveal,
} from './components/MotionPrimitives';
import { HeroPhone } from './components/HeroPhone';
import { Marquee } from './components/Marquee';
import { Calculator } from './components/Calculator';
import { HowItWorks } from './components/HowItWorks';
import { FaqAccordion } from './components/FaqAccordion';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function ChangeIcon({ icon }: { icon: 'moon' | 'calendar' | 'shield' }) {
  if (icon === 'moon') {
    return <MoonStar className="w-7 h-7 text-[#0F2A22]" aria-hidden="true" />;
  }
  if (icon === 'calendar') {
    return <CalendarCheck className="w-7 h-7 text-[#0F2A22]" aria-hidden="true" />;
  }
  return <ShieldCheck className="w-7 h-7 text-[#0F2A22]" aria-hidden="true" />;
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [closingImgError, setClosingImgError] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F2EC] text-[#0F2A22]">
        {/* 1. Top bar */}
        <header className="relative md:sticky md:top-0 z-40 bg-[#0F2A22]/95 backdrop-blur-md border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
            <a
              href="#"
              aria-label={`${BUSINESS_NAME} home`}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded-lg"
            >
              <Logo variant="on-dark" />
            </a>

            <nav
              aria-label="Page sections"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-[#F4F2EC]/80"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#F4F2EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="shrink-0">
              <ActionPill label="Free audit call" variant="compact-lime" />
            </div>
          </div>
        </header>

        <main>
          {/* 2. Hero */}
          <section className="relative bg-[#0F2A22] text-[#F4F2EC] overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 px-4 sm:px-6 lg:px-8">
            {/* Soft drifting highlight glow */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: ['-6%', '8%', '-6%'],
                      y: ['-4%', '6%', '-4%'],
                      scale: [1, 1.08, 1],
                    }
              }
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#C8F26B]/14 blur-3xl"
            />

            <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center rounded-full bg-[#173A30] border border-white/15 px-4 py-1.5 text-sm font-medium text-[#F4F2EC]">
                  For hotels and serviced apartments in {CITY}
                </div>

                <WordReveal
                  text="Stop losing late guests to commission sites."
                  as="h1"
                  immediate
                  className="text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] text-[#F4F2EC] max-w-2xl"
                />

                <p className="text-base sm:text-lg text-[#F4F2EC]/85 leading-relaxed max-w-xl">
                  We set up the Night Booking Fix for boutique hotels and serviced apartments: a website chatbot that answers room questions and takes bookings at any hour so guests book directly with you.
                </p>

                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap items-center gap-4">
                    <ActionPill label="Book a free audit call" variant="lime" />
                  </div>
                  <p className="text-sm text-[#F4F2EC]/75">
                    Free 1:1 call. You leave with a plan to grow your property with AI.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroPhone />
              </div>
            </div>
          </section>

          {/* 3. Marquee */}
          <Marquee />

          {/* 4. What changes for you */}
          <section
            id="what-changes"
            className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F4F2EC]"
          >
            <div className="max-w-6xl mx-auto">
              <div className="max-w-2xl mb-12 sm:mb-14">
                <WordReveal
                  text="What changes for you"
                  as="h2"
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2A22]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {WHAT_CHANGES_CARDS.map((card, index) => (
                  <motion.article
                    key={card.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : index * 0.1,
                      ease: EASE_OUT,
                    }}
                    className="rounded-[24px] bg-white border border-[#0F2A22]/10 p-7 sm:p-8 flex flex-col gap-6 shadow-sm"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#C8F26B] flex items-center justify-center shrink-0">
                      <ChangeIcon icon={card.icon} />
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F2A22] leading-snug text-balance">
                        {card.heading}
                      </h3>
                      <p className="text-base text-[#0F2A22]/80 leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Sample builds */}
          <section
            id="sample-builds"
            className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#0F2A22]/8"
          >
            <div className="max-w-6xl mx-auto">
              <div className="max-w-2xl mb-14 sm:mb-20">
                <WordReveal
                  text="What we set up for your property"
                  as="h2"
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2A22]"
                />
              </div>

              <div className="space-y-20 sm:space-y-24">
                {SAMPLE_BUILDS.map((build, index) => {
                  const isReversed = index % 2 === 1;

                  return (
                    <div
                      key={build.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                    >
                      {/* Photo column with overlapping coded notification */}
                      <div
                        className={`lg:col-span-6 relative ${
                          isReversed ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <ParallaxPhoto
                          src={build.imageSrc}
                          alt={build.imageAlt}
                          width={1264}
                          height={848}
                        />

                        <SectionFade
                          delay={0.15}
                          className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 sm:max-w-[300px] rounded-[20px] bg-[#0F2A22] text-[#F4F2EC] p-4 border border-white/15 shadow-lg"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-xl bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0">
                              <MessageSquare className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-heading text-sm font-bold text-[#F4F2EC]">
                                {build.notificationTitle}
                              </p>
                              <p className="text-xs text-[#F4F2EC]/80 leading-relaxed mt-0.5">
                                {build.notificationBody}
                              </p>
                            </div>
                          </div>
                        </SectionFade>
                      </div>

                      {/* Text column */}
                      <div
                        className={`lg:col-span-6 space-y-6 ${
                          isReversed ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <SectionFade>
                          <p className="text-sm font-semibold text-[#0F2A22]/65 mb-2">
                            Sample build
                          </p>
                          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F2A22] text-balance mb-6">
                            {build.title}
                          </h3>

                          <div className="space-y-6">
                            <div className="rounded-[24px] bg-[#F4F2EC] p-6">
                              <h4 className="font-heading text-base font-bold text-[#0F2A22] mb-2">
                                What you get
                              </h4>
                              <p className="text-base text-[#0F2A22]/85 leading-relaxed">
                                {build.whatYouGet}
                              </p>
                            </div>

                            <div className="rounded-[24px] bg-[#F4F2EC] p-6">
                              <h4 className="font-heading text-base font-bold text-[#0F2A22] mb-2">
                                What changes for you
                              </h4>
                              <p className="text-base text-[#0F2A22]/85 leading-relaxed">
                                {build.whatChanges}
                              </p>
                            </div>
                          </div>
                        </SectionFade>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. Proof (Calculator) */}
          <Calculator />

          {/* 7. How it works */}
          <HowItWorks />

          {/* 8. Founder */}
          <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F4F2EC]">
            <div className="max-w-5xl mx-auto">
              <div className="rounded-[24px] bg-white border border-[#0F2A22]/10 p-6 sm:p-10 lg:p-12 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="md:col-span-5">
                    <div className="aspect-[4/5] w-full max-w-[320px] mx-auto rounded-[24px] bg-[#C8F26B] flex flex-col items-center justify-center p-8">
                      <LogoMark className="w-28 h-28 sm:w-32 sm:h-32" tone="dark-on-lime" />
                      <span className="mt-5 font-heading text-2xl font-bold text-[#0F2A22]">
                        {BUSINESS_NAME}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-5">
                    <div>
                      <WordReveal
                        text={FOUNDER_NAME}
                        as="h2"
                        className="text-3xl sm:text-4xl font-bold text-[#0F2A22]"
                      />
                      <p className="mt-1.5 text-base font-semibold text-[#0F2A22]/75">
                        Founder, {BUSINESS_NAME}
                      </p>
                    </div>

                    <p className="text-base sm:text-lg text-[#0F2A22]/85 leading-relaxed max-w-xl">
                      We help hotels and serviced apartments in {CITY} answer room questions and take direct bookings at any hour so late guests book with you, not a commission site.
                    </p>

                    <div className="pt-2">
                      <ActionPill
                        label={`Book a free call with ${FOUNDER_FIRST_NAME}`}
                        variant="lime"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Free audit call */}
          <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0F2A22] text-[#F4F2EC]">
            <div className="max-w-5xl mx-auto">
              <SectionFade>
                <div className="rounded-[24px] bg-[#173A30] border border-white/10 p-7 sm:p-12 lg:p-14">
                  <div className="max-w-2xl mb-10">
                    <WordReveal
                      text="Get your AI growth plan in a free 1:1 call"
                      as="h2"
                      className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F2EC]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {AUDIT_CALL_TAKEAWAYS.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-[20px] bg-[#0F2A22] border border-white/10 p-6 flex flex-col gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0">
                          <Check className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-heading text-lg font-bold text-[#F4F2EC]">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#F4F2EC]/80 leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ActionPill label="Book a free audit call" variant="lime" />
                </div>
              </SectionFade>
            </div>
          </section>

          {/* 10. Questions */}
          <FaqAccordion />

          {/* 11. Closing */}
          <section className="relative bg-[#0F2A22] text-[#F4F2EC] overflow-hidden">
            {closingImgError ? (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#091C16] via-[#0F2A22] to-[#173A30] flex items-center justify-center opacity-30"
              >
                <Building2 className="w-24 h-24 text-[#C8F26B]" />
              </div>
            ) : (
              <img
                src="/place.jpg"
                alt="A quiet sunlit lobby inside a serviced apartment property in Jeddah."
                width={1264}
                height={848}
                referrerPolicy="no-referrer"
                onError={() => setClosingImgError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0F2A22]/82"
            />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center flex flex-col items-center gap-7">
              <WordReveal
                text="Keep your next late-night guest booking direct."
                as="h2"
                className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F2EC] max-w-3xl"
              />
              <ActionPill label="Book a free audit call" variant="lime" />
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-[#091C16] text-[#F4F2EC] border-t border-white/10 pt-10 pb-24 md:pb-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <a
              href="#"
              aria-label={`${BUSINESS_NAME} top`}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded-lg"
            >
              <Logo variant="on-dark" />
            </a>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#F4F2EC]/75">
              <span>{CITY}</span>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4F2EC] transition-colors underline underline-offset-4"
              >
                Book a free audit call
              </a>
            </div>
          </div>
        </footer>

        {/* Mobile sticky CTA bar */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#091C16]/95 backdrop-blur-md border-t border-white/15 px-4 py-2.5">
          <ActionPill
            label="Book a free audit call"
            variant="lime"
            className="w-full py-3 text-sm"
          />
        </div>
      </div>
    </MotionConfig>
  );
}
