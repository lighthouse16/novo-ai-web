"use client";

import { assetPath } from "@/lib/assets";

import { motion } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";

const STP_SEGMENTS = Array.from({ length: 10 }, (_, i) => i < 7);

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-novo-heading"
      className="relative w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Eyebrow marker + label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5"
        >
          <span aria-hidden="true" className="h-4 w-[2.5px] rounded-full bg-[#008f72]" />
          <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-[#0b1c36]">
            About Novo
          </span>
        </motion.div>

        {/* Statement headline with official Novo AI logo inline */}
        <motion.h2
          id="about-novo-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-[960px] text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.2] tracking-[-0.028em] text-[#0b1c36]"
        >
          <img
            src={assetPath("/assets/novo-logo.png")}
            alt=""
            width={38}
            height={38}
            className="mr-3 -mt-1.5 inline-block h-[38px] w-[38px] rounded-full object-contain align-middle"
          />
          <span>Novo AI turns fragmented medical evidence into claims intelligence. </span>
          <span className="font-normal text-[#5b6880]">
            Helping insurers prevent leakage and make better decisions.
          </span>
        </motion.h2>

        {/* 3-column wide square-proportioned bento metrics grid — bold oversized figures */}
        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-10 lg:gap-5">
          {/* Card 1: Real reviewer photo + bold oversized 10× floating pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[340px] overflow-hidden rounded-[20px] border border-[#e6ecf2] bg-[#eef2f5] md:h-[364px] lg:h-[380px]"
          >
            <img
              src={assetPath("/assets/about-reviewer.jpg")}
              alt="Claims specialist reviewing printed medical documents beside a laptop"
              className="h-full w-full object-cover object-[66%_26%]"
            />
            <div className="absolute inset-x-3.5 bottom-3.5 flex items-center gap-4 rounded-[15px] border border-[#e6ecf2]/90 bg-white/97 px-5 py-3.5 shadow-[0_14px_34px_-14px_rgba(11,28,54,0.24)] backdrop-blur-sm">
              <span className="shrink-0 text-[50px] font-extrabold leading-none tracking-[-0.035em] text-[#0b1c36] tabular-nums lg:text-[54px]">
                <CountUp to={10} suffix="×" duration={1.1} />
              </span>
              <span aria-hidden="true" className="h-11 w-px shrink-0 bg-[#e2e8f0]" />
              <span className="text-[14.5px] font-medium leading-[1.28] text-[#475569]">
                Claims cleared
                <br />
                per reviewer
              </span>
            </div>
          </motion.div>

          {/* Card 2: Oversized 70% STP + tall bold 10 capsule bars (7 filled / 3 open) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[340px] flex-col justify-between rounded-[20px] border border-[#ece8df] bg-[#f8f6f0] p-6 md:h-[364px] lg:h-[380px] lg:p-7"
          >
            <div>
              <div className="text-[clamp(4rem,5.8vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0b1c36] tabular-nums">
                <CountUp to={70} suffix="%" duration={1.35} delay={0.08} />
              </div>
              <p className="mt-3 max-w-[17ch] text-[clamp(1.18rem,1.55vw,1.42rem)] font-medium leading-[1.28] text-[#475569]">
                Claims eligible for straight-through processing
              </p>
            </div>

            <div
              role="img"
              aria-label="7 out of 10 claims eligible for straight-through processing"
              className="mt-6 grid grid-cols-10 gap-2"
            >
              {STP_SEGMENTS.map((filled, idx) => (
                <span
                  key={idx}
                  className={
                    filled
                      ? "h-[78px] rounded-[8px] bg-[#008f72] lg:h-[88px]"
                      : "h-[78px] rounded-[8px] border border-[#d6dce2] bg-[#f2f4f5] lg:h-[88px]"
                  }
                />
              ))}
            </div>
          </motion.div>

          {/* Column 3: Stacked Over $100M + Up to 5% dark navy bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[340px] flex-col gap-4 md:h-[364px] lg:h-[380px]"
          >
            {/* Top: Oversized Over $100M with bigger concentric corner rings */}
            <div className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-[20px] border border-[#e6ecf2] bg-[#f3f6f8] p-6 lg:p-7">
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                fill="none"
                className="pointer-events-none absolute -right-5 -top-5 h-[196px] w-[196px] select-none"
              >
                <circle cx="170" cy="28" r="126" stroke="#008f72" strokeWidth="11" />
                <circle cx="170" cy="28" r="96" stroke="#ecc068" strokeWidth="10" />
              </svg>

              <div className="relative z-10">
                <div className="text-[21px] font-medium leading-none text-[#475569]">Over</div>
                <div className="mt-1 text-[clamp(3.3rem,4.9vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0b1c36] tabular-nums">
                  <CountUp to={100} prefix="$" suffix="M" duration={1.45} delay={0.14} />
                </div>
                <p className="mt-2.5 max-w-[18ch] text-[18px] font-medium leading-[1.28] text-[#475569]">
                  Billing inconsistencies identified
                </p>
              </div>
            </div>

            {/* Bottom: Oversized Up to 5% dark navy bar */}
            <div className="flex items-center gap-4 rounded-[18px] bg-[#142744] px-6 py-5 shadow-[0_14px_30px_-16px_rgba(20,39,68,0.45)]">
              <span aria-hidden="true" className="h-10 w-[3px] shrink-0 rounded-full bg-[#52d1c1]" />
              <div className="flex shrink-0 items-baseline gap-1.5 text-white">
                <span className="text-[19px] font-semibold leading-none text-white/95">Up to</span>
                <span className="text-[38px] font-extrabold leading-none tracking-[-0.035em] tabular-nums lg:text-[42px]">
                  <CountUp to={5} suffix="%" duration={1.0} delay={0.2} />
                </span>
              </div>
              <span aria-hidden="true" className="h-9 w-px shrink-0 bg-white/15" />
              <span className="text-[13.5px] font-medium leading-[1.28] text-white/85">
                Improvement in
                <br />
                combined ratios
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
