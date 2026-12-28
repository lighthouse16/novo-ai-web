"use client";

import { assetPath } from "@/lib/assets";

import { useState } from "react";
import { motion } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";
import {
  ArrowSquareOut,
  ArrowsLeftRight,
  CaretDown,
  FirstAid,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";

const MAP_PINS = [
  { id: "us", label: "United States", flag: assetPath("/assets/flag-us.svg"), left: "25.54%", top: "25.44%" },
  { id: "fr", label: "France", flag: assetPath("/assets/flag-fr.svg"), left: "47.60%", top: "21.29%" },
  { id: "cn", label: "China", flag: assetPath("/assets/flag-cn.svg"), left: "70.72%", top: "28.09%" },
  { id: "au", label: "Australia", flag: assetPath("/assets/flag-au.svg"), left: "79.44%", top: "66.03%" },
];

const ICD_CATALOG = [
  { code: "J18.9", desc: "Pneumonia, unspecified organism", term: "Pneumonia" },
  { code: "M54.50", desc: "Low back pain, unspecified", term: "Low back pain" },
  { code: "L02.416", desc: "Cutaneous abscess of limb", term: "Abscess" },
  { code: "M54.6", desc: "Pain in thoracic spine", term: "Thoracic spine pain" },
  { code: "R29.3", desc: "Abnormal posture", term: "Abnormal posture" },
];

export function GlobalEvidenceSection() {
  const [swapped, setSwapped] = useState(false);
  const [query, setQuery] = useState("Pneumonia");
  const [selectedCode, setSelectedCode] = useState("J18.9");

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? ICD_CATALOG.filter(
        (item) =>
          item.code.toLowerCase().includes(normalized) ||
          item.desc.toLowerCase().includes(normalized) ||
          item.term.toLowerCase().includes(normalized)
      )
    : ICD_CATALOG.slice(0, 1);

  const displayed = matches.length > 0 ? matches.slice(0, 1) : ICD_CATALOG.slice(0, 1);

  return (
    <section
      id="global-evidence"
      aria-labelledby="global-evidence-heading"
      className="relative w-full overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Header Row + Floating 90+ Card */}
        <div className="relative z-20 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[600px]"
          >
            <h2
              id="global-evidence-heading"
              className="text-[clamp(2.1rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0b1c36]"
            >
              Medical evidence,
              <br />
              wherever it comes from.
            </h2>
            <p className="mt-3.5 text-[clamp(1.05rem,1.4vw,1.25rem)] text-[#475569]">
              One language for every claim.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0 rounded-[22px] border border-[#e6ecf2] bg-white px-8 py-7 text-center shadow-[0_24px_56px_-24px_rgba(11,28,54,0.16),0_4px_14px_-6px_rgba(11,28,54,0.05)] sm:px-11 sm:py-8"
          >
            <div className="text-[clamp(3.8rem,5.8vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.045em] text-[#0b1c36] tabular-nums">
              <CountUp to={90} suffix="+" duration={1.35} />
            </div>
            <div className="mt-2.5 text-[17.5px] font-medium text-[#475569]">
              Languages supported
            </div>
          </motion.div>
        </div>

        {/* Real Natural Earth Dotted World Map + Connecting Dotted Arc + Circular Flag Pins */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative -mt-4 w-full sm:-mt-8 lg:-mt-16"
        >
          {/* Soft atmospheric mint/amber tint strictly localized behind map */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[18%] top-[18%] h-[60%] w-[36%] rounded-full bg-[#52d1c1]/14 blur-[56px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[18%] top-[24%] h-[54%] w-[32%] rounded-full bg-[#ecc068]/12 blur-[56px]"
          />

          <div className="relative mx-auto aspect-[1000/500] w-full max-w-[1000px]">
            <img
              src={assetPath("/assets/world-globe-clean.svg")}
              alt="Curved spherical dotted globe highlighting cross-border claim regions across the United States, France, China, and Australia"
              className="h-full w-full object-contain"
            />

            {/* Connecting great-circle arcs matching exact Mollweide coordinates */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 500"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <path
                d="M 255.4 127.2 Q 366 64 476.0 106.4 Q 594 60 707.2 140.4 Q 778 214 794.4 330.1"
                stroke="#008f72"
                strokeWidth="2.1"
                strokeDasharray="4 7"
                strokeLinecap="round"
                opacity="0.82"
              />
            </svg>

            {/* Circular Flag Pins anchored on true lat/lon */}
            {MAP_PINS.map((pin) => (
              <div
                key={pin.id}
                style={{ left: pin.left, top: pin.top }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
              >
                <div className="flex flex-col items-center">
                  <div className="h-[34px] w-[34px] overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_10px_22px_-8px_rgba(11,28,54,0.28)] sm:h-[46px] sm:w-[46px]">
                    <img
                      src={pin.flag}
                      alt={pin.label}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="-mt-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#008f72] shadow-sm" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Overlapping Pair: Bilingual Medical Report + Interactive ICD-10 Lookup */}
        <div className="relative z-20 -mt-6 grid grid-cols-1 items-end gap-8 sm:-mt-16 lg:-mt-28 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Bilingual Document Translation Pair */}
          <div className="relative flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-0">
            {/* Source Chinese Document Card */}
            <div
              className={`relative w-full rounded-[16px] border border-[#e6ecf2] bg-white p-5 shadow-[0_22px_50px_-24px_rgba(11,28,54,0.2),0_4px_12px_-6px_rgba(11,28,54,0.06)] transition-transform duration-300 sm:w-[51%] sm:p-6 ${
                swapped ? "sm:translate-x-[96%] sm:rotate-[1.5deg] z-10" : "sm:-rotate-[2.5deg] z-10"
              }`}
            >
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e6ecf2] bg-[#f8fafc] px-2.5 py-1 text-[12px] font-medium text-[#0b1c36]">
                <img src={assetPath("/assets/flag-cn.svg")} alt="" className="h-4 w-4 rounded-full" />
                <span>中文</span>
                <CaretDown size={11} className="text-[#64748b]" />
              </div>

              <div className="mt-3 text-[21px] font-semibold tracking-[-0.01em] text-[#0b1c36]">
                原始医疗报告
              </div>

              <div className="mt-3.5 flex items-center gap-2.5 border-y border-[#eef2f6] py-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#64748b]">
                  <FirstAid size={16} weight="bold" />
                </span>
                <div className="leading-tight">
                  <div className="text-[12.5px] font-medium text-[#0b1c36]">市立医院</div>
                  <div className="text-[10.5px] text-[#64748b]">Municipal Hospital</div>
                </div>
              </div>

              <dl className="mt-3 space-y-2 text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#64748b]">诊断:</dt>
                  <dd className="font-medium text-[#0b1c36]">肺炎</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#64748b]">检查:</dt>
                  <dd className="font-medium text-[#0b1c36]">胸部X光</dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2">
                <div className="h-2 w-[78%] rounded-full bg-[#e6edf2]" />
                <div className="h-2 w-[54%] rounded-full bg-[#eef2f6]" />
              </div>
            </div>

            {/* Interactive Swap Button bridging cards */}
            <button
              type="button"
              onClick={() => setSwapped((prev) => !prev)}
              aria-label="Swap Chinese and English document order"
              className="relative z-30 mx-auto flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d6e4e1] bg-[#e9f5f2] text-[#00755d] shadow-[0_8px_18px_-8px_rgba(11,28,54,0.22)] transition-all hover:bg-[#d7efe9] active:scale-95 sm:-mx-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72]"
            >
              <ArrowsLeftRight size={19} weight="regular" />
            </button>

            {/* Translated English Document Card */}
            <div
              className={`relative w-full rounded-[16px] border border-[#e6ecf2] bg-white p-5 shadow-[0_22px_50px_-24px_rgba(11,28,54,0.2),0_4px_12px_-6px_rgba(11,28,54,0.06)] transition-transform duration-300 sm:w-[51%] sm:p-6 ${
                swapped ? "sm:-translate-x-[96%] sm:-rotate-[2.5deg] z-20" : "sm:rotate-[1.5deg] z-20"
              }`}
            >
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e6ecf2] bg-[#f8fafc] px-2.5 py-1 text-[12px] font-medium text-[#0b1c36]">
                <img src={assetPath("/assets/flag-gb.svg")} alt="" className="h-4 w-4 rounded-full" />
                <span>English</span>
                <CaretDown size={11} className="text-[#64748b]" />
              </div>

              <div className="mt-3 text-[21px] font-semibold tracking-[-0.01em] text-[#0b1c36]">
                English
              </div>

              <div className="mt-3.5 flex items-center gap-2.5 border-y border-[#eef2f6] py-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#64748b]">
                  <FirstAid size={16} weight="bold" />
                </span>
                <div className="text-[12.5px] font-medium text-[#475569]">
                  City General Hospital
                </div>
              </div>

              <dl className="mt-3 space-y-2 text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <dt className="font-semibold text-[#0b1c36]">Diagnosis</dt>
                  <dd className="text-[#334155]">Pneumonia</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="font-semibold text-[#0b1c36]">Examination</dt>
                  <dd className="text-[#334155]">Chest X-ray</dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2">
                <div className="h-2 w-[82%] rounded-full bg-[#e6edf2]" />
                <div className="h-2 w-[58%] rounded-full bg-[#eef2f6]" />
              </div>
            </div>
          </div>

          {/* Interactive ICD-10 Lookup Card */}
          <div className="w-full rounded-[18px] border border-[#e6ecf2] bg-white p-6 shadow-[0_24px_56px_-24px_rgba(11,28,54,0.16),0_4px_14px_-6px_rgba(11,28,54,0.05)] sm:p-7">
            <div className="inline-flex items-center gap-1.5 text-[18px] font-semibold text-[#0b1c36]">
              <span>ICD-10</span>
              <CaretDown size={14} className="text-[#475569]" />
            </div>

            <div className="mt-3.5 flex items-center gap-2.5 rounded-[12px] border-[1.5px] border-[#008f72] bg-white px-3.5 py-2.5">
              <MagnifyingGlass size={19} className="shrink-0 text-[#475569]" />
              <label htmlFor="icd-search-input" className="sr-only">
                Search ICD-10 diagnosis code
              </label>
              <input
                id="icd-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search diagnosis (e.g. Pneumonia, Low back pain)"
                className="w-full bg-transparent text-[16px] text-[#0b1c36] placeholder:text-[#64748b] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="cursor-pointer rounded-full p-1 text-[#475569] hover:bg-[#f1f5f9]"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Matched Result Row */}
            <div className="mt-3.5 space-y-2">
              {displayed.map((item) => {
                const isSelected = selectedCode === item.code || displayed.length === 1;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setSelectedCode(item.code)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] bg-[#f8f6f0] px-4 py-3 text-left transition-colors hover:bg-[#f2efe6]"
                  >
                    <div className="flex flex-wrap items-center gap-3 text-[15.5px]">
                      <span className="font-semibold text-[#00755d] tabular-nums">
                        {item.code}
                      </span>
                      <span aria-hidden="true" className="h-4 w-px bg-[#cbd5e1]" />
                      <span className="text-[#334155]">{item.desc}</span>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        isSelected ? "border-[#008f72]" : "border-[#94a3b8]"
                      }`}
                    >
                      {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-[#008f72]" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <a
              href="https://heynovo.ai/platform/medical-coding"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#00755d] underline decoration-[#008f72]/45 underline-offset-4 transition-colors hover:text-[#005846]"
            >
              <span>View coding details</span>
              <ArrowSquareOut size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
