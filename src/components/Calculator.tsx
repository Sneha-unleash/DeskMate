import { useState } from 'react';
import { ActionPill, AnimatedNumber, SectionFade, WordReveal } from './MotionPrimitives';

export function Calculator() {
  const [monthlyInquiries, setMonthlyInquiries] = useState(60);
  const [missedShare, setMissedShare] = useState(35);
  const [averageBookingSar, setAverageBookingSar] = useState(1200);

  const lostMonthly = Math.round(monthlyInquiries * (missedShare / 100) * averageBookingSar);
  const lostYearly = lostMonthly * 12;

  return (
    <section id="calculator" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F4F2EC]">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <WordReveal
            text="What missed night inquiries cost you"
            as="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2A22]"
          />
        </div>

        <SectionFade>
          <div className="rounded-[24px] bg-white border border-[#0F2A22]/10 p-6 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Sliders column */}
              <div className="lg:col-span-7 space-y-7">
                <p className="text-sm font-semibold text-[#0F2A22]/70">
                  Your numbers
                </p>

                {/* Slider 1 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="inquiries-slider"
                      className="text-base font-semibold text-[#0F2A22]"
                    >
                      Night room inquiries a month
                    </label>
                    <span className="font-heading text-lg font-bold text-[#0F2A22] tabular-nums shrink-0">
                      {monthlyInquiries}
                    </span>
                  </div>
                  <input
                    id="inquiries-slider"
                    type="range"
                    min={10}
                    max={250}
                    step={5}
                    value={monthlyInquiries}
                    onChange={(e) => setMonthlyInquiries(Number(e.target.value))}
                    className="deskmate-slider"
                  />
                </div>

                {/* Slider 2 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="share-slider"
                      className="text-base font-semibold text-[#0F2A22]"
                    >
                      Guests who leave for a commission site without a quick reply
                    </label>
                    <span className="font-heading text-lg font-bold text-[#0F2A22] tabular-nums shrink-0">
                      {missedShare}%
                    </span>
                  </div>
                  <input
                    id="share-slider"
                    type="range"
                    min={10}
                    max={80}
                    step={5}
                    value={missedShare}
                    onChange={(e) => setMissedShare(Number(e.target.value))}
                    className="deskmate-slider"
                  />
                </div>

                {/* Slider 3 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="value-slider"
                      className="text-base font-semibold text-[#0F2A22]"
                    >
                      Average stay value (SAR)
                    </label>
                    <span className="font-heading text-lg font-bold text-[#0F2A22] tabular-nums shrink-0">
                      SAR {averageBookingSar.toLocaleString('en-US')}
                    </span>
                  </div>
                  <input
                    id="value-slider"
                    type="range"
                    min={400}
                    max={4000}
                    step={100}
                    value={averageBookingSar}
                    onChange={(e) => setAverageBookingSar(Number(e.target.value))}
                    className="deskmate-slider"
                  />
                </div>
              </div>

              {/* Output column */}
              <div className="lg:col-span-5 rounded-[20px] bg-[#0F2A22] text-[#F4F2EC] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <p className="text-sm text-[#F4F2EC]/75 mb-1">
                      Lost each month
                    </p>
                    <p className="font-heading text-3xl sm:text-4xl font-bold text-[#F4F2EC] tracking-tight">
                      <AnimatedNumber value={lostMonthly} prefix="SAR " />
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/15">
                    <p className="text-sm text-[#F4F2EC]/75 mb-1">
                      Lost each year
                    </p>
                    <p className="font-heading text-4xl sm:text-5xl font-bold text-[#C8F26B] tracking-tight">
                      <AnimatedNumber value={lostYearly} prefix="SAR " />
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <p className="text-sm text-[#F4F2EC]/80 leading-relaxed">
                    Your estimate. We go through it on the free audit call.
                  </p>
                  <ActionPill label="Book a free audit call" variant="lime" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </SectionFade>
      </div>
    </section>
  );
}
