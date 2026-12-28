"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";
import { ArrowRight } from "@phosphor-icons/react";

const DAYS = Array.from({ length: 14 }, (_, i) => i + 1);

const MONTHLY_COSTS = [
  { month: "Dec", value: 18, label: "$18k", color: "#5ec7b4" },
  { month: "Jan", value: 20, label: "$20k", color: "#36b39b" },
  { month: "Feb", value: 22, label: "$22k", color: "#008f72" },
  { month: "Mar", value: 23, label: "$23k", color: "#006e5c" },
  { month: "Apr", value: 25, label: "$25k", color: "#005347" },
  { month: "May", value: 27, label: "$27k", color: "#f2b81f" },
];

export function AbuseAndCostSection() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [activeMonth, setActiveMonth] = useState<string | null>(null);

  return (
    <section
      id="abuse-and-cost"
      aria-label="Abuse prevention and cost containment"
      className="relative w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Row 1: Abuse prevention */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.72fr_2.28fr] lg:gap-10"
        >
          <div>
            <h3 className="text-[clamp(1.7rem,2.5vw,2.2rem)] font-semibold leading-[1.16] tracking-[-0.022em] text-[#0b1c36]">
              Abuse prevention
            </h3>
            <p className="mt-3.5 max-w-[26ch] text-[17.5px] leading-[1.5] text-[#475569]">
              Review unexpected treatments and lengths of stay.
            </p>
          </div>

          {/* Pre-authorization request and length-of-stay analysis cards */}
          <div className="relative flex flex-col items-stretch gap-5 lg:flex-row lg:items-center lg:gap-0">
            {/* Left slightly rotated Pre-authorization paper sheet with metallic amber paperclip */}
            <div className="relative z-10 w-full rounded-[14px] border border-[#e6e3da] bg-[#f8f7f3] px-7 pb-8 pt-8 shadow-[0_22px_48px_-24px_rgba(11,28,54,0.20),0_4px_12px_-6px_rgba(11,28,54,0.06)] lg:w-[50%] lg:-rotate-[1.8deg] lg:pr-12">
              {/* Sleek amber paperclip SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 52"
                fill="none"
                className="pointer-events-none absolute -top-5 left-9 h-12 w-7 -rotate-[14deg]"
              >
                <path
                  d="M 10 38 L 10 12 A 6.5 6.5 0 0 1 23 12 L 23 39 A 8.5 8.5 0 0 1 6 39 L 6 16"
                  stroke="#d99a1e"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>

              <div className="text-[20px] font-semibold tracking-[-0.015em] text-[#0b1c36]">
                Pre-authorization request
              </div>

              <div className="mt-3 inline-flex items-center rounded-[7px] border border-[#dad5c8] bg-white px-3 py-1 text-[13px] font-medium text-[#0b1c36]">
                Requested stay: 14 days (13 nights)
              </div>

              <dl className="mt-4 space-y-1.5 text-[13.5px] leading-[1.45] text-[#1e293b]">
                <div className="grid grid-cols-[92px_10px_1fr] items-baseline">
                  <dt className="text-[#475569]">Condition</dt>
                  <dd>:</dd>
                  <dd className="font-medium text-[#0b1c36]">Chronic osteomyelitis</dd>
                </div>
                <div className="grid grid-cols-[92px_10px_1fr] items-baseline">
                  <dt className="text-[#475569]">Procedure</dt>
                  <dd>:</dd>
                  <dd className="font-medium text-[#0b1c36]">Debridement &amp; implant removal</dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-[#e2e0d8] pt-4">
                <div className="text-[14.5px] font-semibold text-[#0b1c36]">Clinical notes</div>
                <p className="mt-1.5 font-[family-name:var(--font-handwriting)] text-[17.5px] leading-[1.45] text-[#1e293b]">
                  Review submitted evidence for the additional inpatient days.
                </p>
              </div>
            </div>

            {/* Right overlapping floating Length of stay card */}
            <div className="relative z-20 w-full rounded-[16px] border border-[#e6ecf2] bg-white p-6 shadow-[0_24px_56px_-22px_rgba(11,28,54,0.18),0_4px_14px_-6px_rgba(11,28,54,0.06)] lg:-ml-8 lg:w-[54%] lg:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[19px] font-semibold tracking-[-0.015em] text-[#0b1c36]">
                  Length of stay
                </span>
                <span className="text-[14.5px] font-semibold text-[#9a4b00]">
                  +7 days above expected
                </span>
              </div>

              {/* 14-day length-of-stay timeline */}
              <div className="mt-4">
                <div className="grid grid-cols-7 gap-1 sm:grid-cols-14 sm:gap-1">
                  {DAYS.map((day) => {
                    const isOver = day > 7;
                    const isSelected = selectedDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay((prev) => (prev === day ? null : day))}
                        aria-label={`Day ${day}${isOver ? ", above expected stay" : ", within expected stay"}`}
                        aria-pressed={isSelected}
                        className={`flex h-9 cursor-pointer items-center justify-center rounded-[6px] border text-[13px] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] ${
                          isSelected
                            ? isOver
                              ? "border-[#b4690e] bg-[#b4690e] font-semibold text-white"
                              : "border-[#008f72] bg-[#008f72] font-semibold text-white"
                            : isOver
                            ? "border-[#e6ecf2] bg-white text-[#0b1c36] hover:border-[#d4961d]"
                            : "border-[#e6ecf2] bg-[#f8fafc] text-[#0b1c36] hover:border-[#008f72]"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* High-contrast 2-span range bar + concise labels */}
                <div className="mt-2 grid grid-cols-2 gap-1.5" aria-hidden="true">
                  <div>
                    <div className="h-[3px] w-full rounded-full bg-[#008f72]" />
                    <div className="mt-1 text-[11px] font-medium text-[#475569]">
                      Expected · 7 days
                    </div>
                  </div>
                  <div>
                    <div className="h-[3px] w-full rounded-full bg-[#d4961d]" />
                    <div className="mt-1 text-right text-[11px] font-medium text-[#9a4b00]">
                      Additional · +7 days
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#eef2f6] pt-4">
                <div className="text-[17px] font-semibold text-[#0b1c36]">Clinical reasoning</div>
                <p className="mt-1.5 max-w-[38ch] text-[14.5px] leading-[1.48] text-[#475569]">
                  {selectedDay && selectedDay > 7
                    ? `Day ${selectedDay} falls outside the expected 7-day baseline. Check operative notes and discharge criteria.`
                    : "Review the additional requested days against the submitted clinical evidence."}
                </p>

                <a
                  href="#demo"
                  className="mt-4 inline-flex h-[42px] items-center gap-2 rounded-full bg-[#008f72] px-5 text-[14.5px] font-medium text-white shadow-[0_10px_22px_-12px_rgba(0,143,114,0.55)] transition-colors hover:bg-[#00755d] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
                >
                  <span>Review evidence</span>
                  <ArrowRight size={16} weight="regular" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Clean divider */}
        <hr className="my-16 border-[#e6ecf2] lg:my-20" />

        {/* Row 2: Cost containment (chart + 7% & 5% published metrics) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.72fr_1.56fr_0.72fr] lg:gap-9"
        >
          {/* Left Copy */}
          <div>
            <h3 className="text-[clamp(1.7rem,2.5vw,2.2rem)] font-semibold leading-[1.16] tracking-[-0.022em] text-[#0b1c36]">
              Cost containment
            </h3>
            <p className="mt-3.5 max-w-[24ch] text-[17.5px] leading-[1.5] text-[#475569]">
              Track recurring billing patterns across providers.
            </p>
          </div>

          {/* Center Chart Card */}
          <div className="rounded-[18px] border border-[#e6ecf2] bg-white p-6 shadow-[0_20px_48px_-24px_rgba(11,28,54,0.16),0_4px_12px_-6px_rgba(11,28,54,0.05)] sm:p-7">
            <div className="text-[clamp(1.2rem,1.6vw,1.42rem)] font-semibold tracking-[-0.015em] text-[#0b1c36]">
              Monthly flagged claim costs
            </div>
            <p className="mt-1 text-[13.5px] text-[#475569]">
              Flagged costs by healthcare provider over time · illustrative example
            </p>

            {/* Accessible Bar Chart (axes + exact values $18k–$27k) */}
            <div
              role="img"
              aria-label="Bar chart showing illustrative monthly flagged claim costs: Dec $18k, Jan $20k, Feb $22k, Mar $23k, Apr $25k, May $27k"
              className="mt-6 grid grid-cols-[40px_1fr] gap-2"
            >
              {/* Y-axis ticks */}
              <div className="flex h-[186px] flex-col justify-between pb-1 text-right text-[12.5px] text-[#475569] tabular-nums">
                <span>$30k</span>
                <span>$20k</span>
                <span>$10k</span>
                <span>$0</span>
              </div>

              {/* Bars area */}
              <div className="flex h-[186px] items-end justify-between gap-2.5 border-b border-l border-[#94a3b8]/70 px-3 pb-0 sm:gap-3.5">
                {MONTHLY_COSTS.map((bar) => {
                  const pct = (bar.value / 30) * 100;
                  const isActive = activeMonth === bar.month;
                  const isDimmed = activeMonth !== null && !isActive;
                  return (
                    <button
                      key={bar.month}
                      type="button"
                      onMouseEnter={() => setActiveMonth(bar.month)}
                      onMouseLeave={() => setActiveMonth(null)}
                      onClick={() =>
                        setActiveMonth((prev) => (prev === bar.month ? null : bar.month))
                      }
                      className={`group flex h-full flex-1 cursor-pointer flex-col items-center justify-end transition-opacity focus-visible:outline-none ${
                        isDimmed ? "opacity-55" : "opacity-100"
                      }`}
                    >
                      <span className="mb-1.5 text-[12.5px] font-semibold text-[#0b1c36] tabular-nums sm:text-[13.5px]">
                        {bar.label}
                      </span>
                      <div
                        className="w-full rounded-t-[8px] transition-transform duration-200 group-hover:brightness-95"
                        style={{
                          height: `${pct.toFixed(1)}%`,
                          backgroundColor: bar.color,
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* X-axis labels */}
              <div />
              <div className="grid grid-cols-6 gap-2.5 px-3 text-center text-[13px] font-medium text-[#334155] sm:gap-3.5">
                {MONTHLY_COSTS.map((bar) => (
                  <span key={bar.month}>{bar.month}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Published impact metrics */}
          <div className="flex flex-col gap-8 sm:flex-row sm:gap-12 lg:flex-col lg:gap-10">
            <div>
              <div className="text-[clamp(3rem,4vw,3.6rem)] font-medium leading-none tracking-[-0.04em] text-[#008f72] tabular-nums">
                <CountUp to={7} suffix="%" duration={1.1} />
              </div>
              <p className="mt-2.5 max-w-[18ch] text-[16.5px] leading-[1.35] text-[#334155]">
                Leakage prevented before payment.
              </p>
            </div>
            <div>
              <div className="text-[clamp(3rem,4vw,3.6rem)] font-medium leading-none tracking-[-0.04em] text-[#008f72] tabular-nums">
                <CountUp to={5} suffix="%" duration={1.0} delay={0.15} />
              </div>
              <p className="mt-2.5 max-w-[20ch] text-[16.5px] leading-[1.35] text-[#334155]">
                Portfolio value protected through cost containment.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
