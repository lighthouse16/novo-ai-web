"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle, FilePdf } from "@phosphor-icons/react";

const INVOICE_ROWS = [
  { cpt: "99213", desc: "Office visit, est.", qty: "1", amount: "HK$680", dup: false },
  { cpt: "71046", desc: "Chest X-ray, 2 view", qty: "1", amount: "HK$850", dup: true },
  { cpt: "94640", desc: "Nebulizer treatment", qty: "1", amount: "HK$420", dup: false },
];

const CLAIM_A_ROWS = [
  { cpt: "99213", amount: "HK$680", dup: false },
  { cpt: "71046", amount: "HK$850", dup: true },
  { cpt: "94640", amount: "HK$420", dup: false },
];

const CLAIM_B_ROWS = [
  { cpt: "71046", amount: "HK$850", dup: true },
  { cpt: "94640", amount: "HK$420", dup: false },
];

const AUDIT_ROWS = [
  { cpt: "99213", amount: "HK$680", status: "—", dup: false },
  { cpt: "71046", amount: "HK$850", status: "Potential duplicate", dup: true },
  { cpt: "94640", amount: "HK$420", status: "—", dup: false },
];

const STAGE_CAPTIONS = [
  "Evidence stays in documents",
  "Claims reviewed in isolation",
  "Leakage found after payment",
  "Knowledge goes unused",
];

function FoldCorner() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-0 h-5 w-5 rounded-bl-[6px] bg-gradient-to-bl from-[#e7edf2] via-[#f1f5f9] to-[#dce4ec]"
      style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
    />
  );
}

export function ProblemSection() {
  const [highlightDup, setHighlightDup] = useState(false);

  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="relative w-full bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        <motion.h2
          id="problem-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(2rem,3.3vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#0b1c36]"
        >
          Leakage starts long before payment.
        </motion.h2>

        {/* Horizontal 4-stage claims pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 overflow-x-auto pb-2 lg:mt-14 lg:overflow-visible lg:pb-0"
        >
          <div className="grid min-w-[980px] grid-cols-[1.18fr_auto_0.92fr_0.92fr_auto_1.18fr] items-center gap-x-4 lg:min-w-0">
            {/* Stage 1: Clinical Invoice PDF */}
            <div className="relative overflow-hidden rounded-[14px] border border-[#e6ecf2] bg-white p-5 shadow-[0_14px_34px_-18px_rgba(11,28,54,0.16),0_2px_8px_rgba(11,28,54,0.04)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-6 w-6 bg-white"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-6 w-6"
                style={{
                  background: "linear-gradient(225deg, #f3f6f9 48%, #dce3ea 50%, #f8fafc 54%)",
                }}
              />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[12.5px] font-semibold tracking-[0.01em] text-[#0b1c36]">
                    CLINICAL INVOICE
                  </div>
                  <div className="mt-1.5 text-[11.5px] font-semibold text-[#0b1c36]">
                    Riverside Medical Centre
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-[#64748b] tabular-nums">
                    Invoice No. RM-458771
                  </div>
                  <div className="text-[10.5px] text-[#64748b]">
                    Date &nbsp;12 May 2025
                  </div>
                </div>
                <div className="mr-3 flex h-[44px] w-[38px] shrink-0 flex-col items-center justify-center rounded-[7px] border border-[#e6ecf2] bg-[#f8fafc]">
                  <FilePdf size={20} weight="regular" className="text-[#dc2626]" />
                  <span className="mt-0.5 text-[8.5px] font-semibold text-[#0b1c36]">PDF</span>
                </div>
              </div>

              <div className="mt-3.5 border-t border-[#e6ecf2] pt-2">
                <div className="grid grid-cols-[44px_1fr_24px_52px] gap-1 text-[9.5px] font-semibold text-[#475569]">
                  <span>CPT</span>
                  <span>Description</span>
                  <span className="text-center">Qty</span>
                  <span className="text-right">Amount</span>
                </div>
                <div className="mt-1.5 flex flex-col divide-y divide-[#f1f5f9]">
                  {INVOICE_ROWS.map((row) => (
                    <div
                      key={row.cpt}
                      onMouseEnter={() => row.dup && setHighlightDup(true)}
                      onMouseLeave={() => row.dup && setHighlightDup(false)}
                      className={`grid grid-cols-[44px_1fr_24px_52px] gap-1 rounded py-1 text-[10.5px] text-[#334155] transition-colors ${
                        row.dup && highlightDup ? "bg-[#fef6e2] font-medium text-[#0b1c36]" : ""
                      }`}
                    >
                      <span className="tabular-nums">{row.cpt}</span>
                      <span className="truncate">{row.desc}</span>
                      <span className="text-center tabular-nums">{row.qty}</span>
                      <span className="text-right tabular-nums">{row.amount}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[#e2e8f0] pt-2 text-[11.5px] font-semibold text-[#0b1c36]">
                  <span>Total</span>
                  <span className="tabular-nums">HK$1,950</span>
                </div>
              </div>
            </div>

            {/* Arrow 1 */}
            <ArrowRight
              size={22}
              weight="regular"
              aria-hidden="true"
              className="shrink-0 text-[#008f72]"
            />

            {/* Stage 2: Claim A */}
            <div className="flex flex-col rounded-[14px] border border-[#e6ecf2] bg-white p-4 shadow-[0_14px_34px_-18px_rgba(11,28,54,0.14),0_2px_8px_rgba(11,28,54,0.04)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[17px] font-semibold tracking-[-0.015em] text-[#0b1c36]">
                  Claim A
                </span>
                <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#334155]">
                  <CheckCircle size={13} weight="fill" aria-hidden="true" className="text-[#008f72]" />
                  Reviewed
                </span>
              </div>
              <div className="mt-1 text-[11.5px] text-[#64748b] tabular-nums">
                Member M-104839
              </div>

              <div className="mt-3.5 border-t border-[#e6ecf2] pt-2">
                <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#334155]">
                  <span>CPT</span>
                  <span>Amount</span>
                </div>
                <div className="mt-1.5 flex flex-col divide-y divide-[#f1f5f9]">
                  {CLAIM_A_ROWS.map((row) => (
                    <div
                      key={row.cpt}
                      onMouseEnter={() => row.dup && setHighlightDup(true)}
                      onMouseLeave={() => row.dup && setHighlightDup(false)}
                      className={`flex items-center justify-between rounded px-1 py-1.5 text-[12px] text-[#334155] tabular-nums transition-colors ${
                        row.dup && highlightDup
                          ? "bg-[#fef9ec] font-semibold text-[#0b1c36] ring-1 ring-[#e2b961]"
                          : ""
                      }`}
                    >
                      <span>{row.cpt}</span>
                      <span>{row.amount}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-[#e2e8f0] pt-2 text-[12.5px] font-semibold text-[#0b1c36]">
                  <span>Total</span>
                  <span className="tabular-nums">HK$1,950</span>
                </div>
              </div>
            </div>

            {/* Stage 3: Claim B */}
            <div className="flex flex-col rounded-[14px] border border-[#e6ecf2] bg-white p-4 shadow-[0_14px_34px_-18px_rgba(11,28,54,0.14),0_2px_8px_rgba(11,28,54,0.04)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[17px] font-semibold tracking-[-0.015em] text-[#0b1c36]">
                  Claim B
                </span>
                <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#334155]">
                  <CheckCircle size={13} weight="fill" aria-hidden="true" className="text-[#008f72]" />
                  Reviewed
                </span>
              </div>
              <div className="mt-1 text-[11.5px] text-[#64748b] tabular-nums">
                Member M-104839
              </div>

              <div className="mt-3.5 border-t border-[#e6ecf2] pt-2">
                <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#334155]">
                  <span>CPT</span>
                  <span>Amount</span>
                </div>
                <div className="mt-1.5 flex flex-col divide-y divide-[#f1f5f9]">
                  {CLAIM_B_ROWS.map((row) => (
                    <div
                      key={row.cpt}
                      onMouseEnter={() => row.dup && setHighlightDup(true)}
                      onMouseLeave={() => row.dup && setHighlightDup(false)}
                      className={`flex items-center justify-between rounded px-1 py-1.5 text-[12px] text-[#334155] tabular-nums transition-colors ${
                        row.dup && highlightDup
                          ? "bg-[#fef9ec] font-semibold text-[#0b1c36] ring-1 ring-[#e2b961]"
                          : ""
                      }`}
                    >
                      <span>{row.cpt}</span>
                      <span>{row.amount}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-[#e2e8f0] pt-2 text-[12.5px] font-semibold text-[#0b1c36]">
                  <span>Total</span>
                  <span className="tabular-nums">HK$1,270</span>
                </div>
              </div>
            </div>

            {/* Payment gate divider */}
            <div className="relative flex h-[288px] w-[78px] shrink-0 flex-col items-center justify-center">
              <span className="relative z-10 text-[12px] font-semibold tracking-[0.01em] text-[#7a4f0a]">
                Payment
              </span>
              <span
                aria-hidden="true"
                className="mt-2 h-[220px] w-0 border-l-2 border-dashed border-[#eab74d]"
              />
              <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-0.5">
                <ArrowRight size={20} weight="regular" className="text-[#008f72]" />
                <ArrowRight size={20} weight="regular" className="text-[#008f72]" />
              </div>
            </div>

            {/* Stage 4: Claims Audit */}
            <div className="relative overflow-hidden rounded-[14px] border border-[#e6ecf2] bg-white p-5 shadow-[0_14px_34px_-18px_rgba(11,28,54,0.16),0_2px_8px_rgba(11,28,54,0.04)]">
              <FoldCorner />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-6 w-6"
                style={{
                  background: "linear-gradient(225deg, #f3f6f9 48%, #dce3ea 50%, #f8fafc 54%)",
                }}
              />
              <div className="text-[17px] font-semibold tracking-[-0.015em] text-[#0b1c36]">
                Claims Audit
              </div>
              <div className="mt-1.5 text-[11.5px] text-[#64748b] tabular-nums">
                Member &nbsp;M-104839
              </div>
              <div className="text-[11.5px] text-[#64748b]">
                Period &nbsp;&nbsp;&nbsp;May 2025
              </div>

              <div className="mt-3.5 border-t border-[#e6ecf2] pt-2">
                <div className="grid grid-cols-[44px_58px_1fr] gap-2 text-[10.5px] font-semibold text-[#334155]">
                  <span>CPT</span>
                  <span>Amount</span>
                  <span className="text-center">Status</span>
                </div>
                <div className="mt-1.5 flex flex-col gap-1.5">
                  {AUDIT_ROWS.map((row) =>
                    row.dup ? (
                      <button
                        key={row.cpt}
                        type="button"
                        onMouseEnter={() => setHighlightDup(true)}
                        onMouseLeave={() => setHighlightDup(false)}
                        onClick={() => setHighlightDup((prev) => !prev)}
                        className={`grid w-full cursor-pointer grid-cols-[40px_52px_1fr] items-center gap-1.5 rounded-[8px] border px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                          highlightDup
                            ? "border-[#d4961d] bg-[#fef9ec]"
                            : "border-[#e2c680] bg-white hover:bg-[#fef9ec]"
                        }`}
                      >
                        <span className="font-medium text-[#0b1c36] tabular-nums">{row.cpt}</span>
                        <span className="font-medium text-[#0b1c36] tabular-nums">{row.amount}</span>
                        <span className="text-right font-medium text-[#9a4b00] whitespace-nowrap">
                          {row.status}
                        </span>
                      </button>
                    ) : (
                      <div
                        key={row.cpt}
                        className="grid grid-cols-[44px_58px_1fr] items-center gap-2 px-2 py-1 text-[12px] text-[#475569]"
                      >
                        <span className="tabular-nums">{row.cpt}</span>
                        <span className="tabular-nums">{row.amount}</span>
                        <span className="text-center text-[#94a3b8]">{row.status}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 4 Aligned Stage Captions */}
          <div className="mt-9 grid min-w-[980px] grid-cols-4 gap-6 lg:min-w-0">
            {STAGE_CAPTIONS.map((caption) => (
              <p
                key={caption}
                className="text-center text-[17px] font-medium leading-[1.32] tracking-[-0.015em] text-[#475569]"
              >
                {caption}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
