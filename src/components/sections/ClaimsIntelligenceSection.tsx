"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Check } from "@phosphor-icons/react";

type ExtractionFieldId = "patient" | "diagnosis" | "gross";

const EXTRACTION_FIELDS: {
  id: ExtractionFieldId;
  label: string;
  value: string;
}[] = [
  { id: "patient", label: "Patient name", value: "Jane Doe" },
  { id: "diagnosis", label: "Diagnosis code", value: "L02.416" },
  { id: "gross", label: "Gross amount", value: "$363.83" },
];

type CodingRow = {
  id: string;
  phrase: string;
  code: string;
};

const CODING_ROWS: CodingRow[] = [
  { id: "low-back", phrase: "Low back pain", code: "M54.50" },
  { id: "thoracic", phrase: "Pain in thoracic spine", code: "M54.6" },
  { id: "posture", phrase: "Abnormal posture", code: "R29.3" },
];

type ConnectorCoords = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w: number;
  h: number;
};

export function ClaimsIntelligenceSection() {
  const [activeField, setActiveField] = useState<ExtractionFieldId>("patient");
  const [activeCode, setActiveCode] = useState<string>("low-back");

  const stageRef = useRef<HTMLDivElement>(null);
  const sourceRefs = useRef<Record<ExtractionFieldId, HTMLElement | null>>({
    patient: null,
    diagnosis: null,
    gross: null,
  });
  const targetRefs = useRef<Record<ExtractionFieldId, HTMLButtonElement | null>>({
    patient: null,
    diagnosis: null,
    gross: null,
  });
  const [connector, setConnector] = useState<ConnectorCoords | null>(null);

  const measureConnector = useCallback(() => {
    const stage = stageRef.current;
    const src = sourceRefs.current[activeField];
    const dst = targetRefs.current[activeField];
    if (!stage || !src || !dst) return;

    const sRect = stage.getBoundingClientRect();
    const aRect = src.getBoundingClientRect();
    const bRect = dst.getBoundingClientRect();

    // Only draw horizontal/bezier connector on desktop side-by-side layout
    if (bRect.left <= aRect.right + 8) {
      setConnector(null);
      return;
    }

    setConnector({
      x1: aRect.right - sRect.left,
      y1: aRect.top + aRect.height / 2 - sRect.top,
      x2: bRect.left - sRect.left - 12,
      y2: bRect.top + bRect.height / 2 - sRect.top,
      w: sRect.width,
      h: sRect.height,
    });
  }, [activeField]);

  useLayoutEffect(() => {
    measureConnector();
    const stage = stageRef.current;
    const ro = stage ? new ResizeObserver(() => measureConnector()) : null;
    if (ro && stage) ro.observe(stage);
    window.addEventListener("resize", measureConnector);
    // Re-measure shortly after web fonts finish swapping
    const t = setTimeout(measureConnector, 250);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measureConnector);
      ro?.disconnect();
    };
  }, [measureConnector]);

  const connectorPath = connector
    ? (() => {
        const dx = Math.max(36, (connector.x2 - connector.x1) * 0.48);
        return `M ${connector.x1.toFixed(1)} ${connector.y1.toFixed(1)} C ${(
          connector.x1 + dx
        ).toFixed(1)} ${connector.y1.toFixed(1)}, ${(connector.x2 - dx).toFixed(
          1
        )} ${connector.y2.toFixed(1)}, ${connector.x2.toFixed(1)} ${connector.y2.toFixed(1)}`;
      })()
    : null;

  return (
    <section
      id="platform"
      aria-labelledby="platform-heading"
      className="relative w-full bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        <motion.h2
          id="platform-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(2rem,3.3vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#0b1c36]"
        >
          One intelligence layer for every claim.
        </motion.h2>

        {/* Row 1: Data extraction & orchestration */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-[0.72fr_1.44fr_0.84fr] lg:gap-12"
        >
          {/* Left Copy */}
          <div>
            <h3 className="text-[clamp(1.6rem,2.3vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.022em] text-[#0b1c36]">
              Data extraction &amp; orchestration
            </h3>
            <p className="mt-3.5 max-w-[26ch] text-[17px] leading-[1.52] text-[#475569]">
              Turn clinical records into structured, reviewable claims.
            </p>
          </div>

          {/* Center Paper Form Specimen */}
          <div className="relative z-10 rounded-[10px] border border-[#e3dfd4] bg-[#f7f5ef] px-6 py-5 shadow-[0_18px_40px_-22px_rgba(11,28,54,0.22),0_4px_12px_-6px_rgba(11,28,54,0.06)] sm:px-7 sm:py-6">
            <div className="space-y-3 text-[12.5px] leading-[1.45] text-[#334155]">
              {/* Nama */}
              <div className="grid grid-cols-[96px_10px_1fr] items-baseline">
                <span className="font-medium text-[#3f3f46]">Nama</span>
                <span>:</span>
                <div className="border-b border-dotted border-[#94a3b8]/80 pb-0.5">
                  <span
                    ref={(el) => {
                      sourceRefs.current.patient = el;
                    }}
                    onClick={() => setActiveField("patient")}
                    className={`inline-block cursor-pointer rounded-[6px] px-2.5 py-0.5 font-[family-name:var(--font-handwriting)] text-[17px] leading-tight text-[#0b1c36] transition-all ${
                      activeField === "patient"
                        ? "bg-white ring-[1.6px] ring-[#008f72]"
                        : "hover:bg-white/60"
                    }`}
                  >
                    Jane Doe
                  </span>
                </div>
              </div>

              {/* Umur */}
              <div className="grid grid-cols-[96px_10px_1fr] items-baseline">
                <span className="font-medium text-[#3f3f46]">Umur</span>
                <span>:</span>
                <div className="h-4 border-b border-dotted border-[#94a3b8]/80" />
              </div>

              {/* Diagnosa kerja */}
              <div className="grid grid-cols-[96px_10px_1fr] items-baseline">
                <span className="font-medium text-[#3f3f46]">Diagnosa kerja</span>
                <span>:</span>
                <div className="border-b border-dotted border-[#94a3b8]/80 pb-0.5">
                  <span
                    ref={(el) => {
                      sourceRefs.current.diagnosis = el;
                    }}
                    onClick={() => setActiveField("diagnosis")}
                    className={`inline-block cursor-pointer rounded-[6px] px-2 py-0.5 font-[family-name:var(--font-handwriting)] text-[16.5px] leading-tight text-[#0b1c36] transition-all ${
                      activeField === "diagnosis"
                        ? "bg-white ring-[1.6px] ring-[#008f72]"
                        : "hover:bg-white/60"
                    }`}
                  >
                    Abses (infeksi kulit)
                  </span>
                </div>
              </div>

              {/* Dokter */}
              <div className="grid grid-cols-[96px_10px_1fr] items-baseline">
                <span className="font-medium text-[#3f3f46]">Dokter</span>
                <span>:</span>
                <div className="border-b border-dotted border-[#94a3b8]/80 pb-0.5 font-[family-name:var(--font-handwriting)] text-[16px] leading-tight text-[#0b1c36]">
                  dr. H
                </div>
              </div>

              {/* Unit */}
              <div className="grid grid-cols-[96px_10px_1fr] items-baseline">
                <span className="font-medium text-[#3f3f46]">Unit</span>
                <span>:</span>
                <div className="text-[11px] font-medium text-[#334155]">
                  Ruang Perawatan Umum / ICU / ICCU / HCU /Isolasi / ODC ..... *)
                </div>
              </div>

              {/* Keluhan */}
              <div className="grid grid-cols-[96px_10px_1fr] items-start pt-0.5">
                <span className="font-medium text-[#3f3f46]">Keluhan</span>
                <span>:</span>
                <div
                  ref={(el) => {
                    sourceRefs.current.gross = el;
                  }}
                  onClick={() => setActiveField("gross")}
                  className={`cursor-pointer rounded-[6px] px-2 py-1 font-[family-name:var(--font-handwriting)] text-[15px] leading-[1.48] text-[#1e293b] transition-all ${
                    activeField === "gross"
                      ? "bg-white ring-[1.6px] ring-[#008f72]"
                      : "hover:bg-white/60"
                  }`}
                >
                  <div className="border-b border-dotted border-[#94a3b8]/80 pb-0.5">
                    Tidak (bukan ada rasa kesakitan, nyeri sekali/luas
                  </div>
                  <div className="border-b border-dotted border-[#94a3b8]/80 pb-0.5">
                    merah, bengkak, sekitar besar. Luka tt basah dgn
                  </div>
                  <div className="border-b border-dotted border-[#94a3b8]/80 pb-0.5">
                    perdarahan (sedikit), diameter ± 3 cm × 2.5 cm.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Exact pixel-measured dynamic SVG connector linking source field → target output row */}
          {connector && connectorPath && (
            <svg
              aria-hidden="true"
              width={connector.w}
              height={connector.h}
              viewBox={`0 0 ${connector.w} ${connector.h}`}
              fill="none"
              className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
            >
              <path
                d={connectorPath}
                stroke="#008f72"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx={connector.x1} cy={connector.y1} r="3.5" fill="#ffffff" stroke="#008f72" strokeWidth="1.75" />
              <circle cx={connector.x2} cy={connector.y2} r="4" fill="#008f72" />
            </svg>
          )}

          {/* Right Structured Output Rows */}
          <div className="relative z-10 flex flex-col divide-y divide-[#e6ecf2]">
            {EXTRACTION_FIELDS.map((field) => {
              const isActive = activeField === field.id;
              return (
                <button
                  key={field.id}
                  ref={(el) => {
                    targetRefs.current[field.id] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setActiveField(field.id)}
                  onClick={() => setActiveField(field.id)}
                  className="flex cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
                >
                  <span
                    className={`text-[15.5px] transition-colors ${
                      isActive ? "font-semibold text-[#0b1c36]" : "font-normal text-[#64748b]"
                    }`}
                  >
                    {field.label}
                  </span>
                  <span
                    className={`text-[16.5px] font-semibold tabular-nums transition-colors ${
                      isActive ? "text-[#00755d]" : "text-[#0b1c36]"
                    }`}
                  >
                    {field.value}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Clean divider */}
        <hr className="my-16 border-[#e6ecf2] lg:my-20" />

        {/* Row 2: Medical coding phrase-to-ICD-10 mapping */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.72fr_2.28fr] lg:gap-10"
        >
          <div>
            <h3 className="text-[clamp(1.6rem,2.3vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.022em] text-[#0b1c36]">
              Medical coding
            </h3>
            <p className="mt-3.5 max-w-[24ch] text-[17px] leading-[1.52] text-[#475569]">
              Map clinical language to standardized codes.
            </p>
          </div>

          <div className="relative">
            {/* Column labels */}
            <div className="mb-5 flex items-center justify-between px-1">
              <span className="text-[15px] font-medium text-[#475569]">Clinical language</span>
              <span className="mr-8 text-[15px] font-medium text-[#475569]">ICD-10 codes</span>
            </div>

            {/* 3 connected rows */}
            <div className="flex flex-col gap-6">
              {CODING_ROWS.map((row, idx) => {
                const isActive = activeCode === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onMouseEnter={() => setActiveCode(row.id)}
                    onClick={() => setActiveCode(row.id)}
                    className="group grid w-full cursor-pointer grid-cols-[minmax(140px,auto)_1fr_auto] items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2 sm:gap-5"
                  >
                    <span
                      className={`text-[clamp(1.08rem,1.45vw,1.35rem)] font-semibold tracking-[-0.015em] transition-colors whitespace-nowrap ${
                        isActive ? "text-[#0b1c36]" : "text-[#1e293b] group-hover:text-[#0b1c36]"
                      }`}
                    >
                      {row.phrase}
                    </span>

                    {/* Smooth wave curve connector */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 360 36"
                      fill="none"
                      preserveAspectRatio="none"
                      className="h-8 w-full min-w-[40px]"
                    >
                      <path
                        d={
                          idx === 0
                            ? "M 0 18 C 110 34, 240 4, 360 16"
                            : idx === 1
                            ? "M 0 18 C 115 24, 250 10, 360 18"
                            : "M 0 18 C 120 34, 235 8, 360 18"
                        }
                        stroke={isActive ? "#008f72" : "#94a3b8"}
                        strokeWidth={isActive ? "1.9" : "1.25"}
                        strokeLinecap="round"
                        className="transition-colors duration-200"
                      />
                    </svg>

                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex min-w-[112px] items-center justify-center rounded-[10px] border px-4 py-2 text-[clamp(1.05rem,1.35vw,1.25rem)] font-semibold tabular-nums transition-all ${
                          isActive
                            ? "border-[#008f72] bg-white text-[#0b1c36] shadow-[0_6px_18px_-8px_rgba(0,143,114,0.3)]"
                            : "border-[#cbd5e1] bg-white text-[#1e293b] group-hover:border-[#94a3b8]"
                        }`}
                      >
                        {row.code}
                      </span>
                      <span className="inline-flex h-6 w-6 items-center justify-center">
                        {isActive && (
                          <Check
                            size={20}
                            weight="bold"
                            aria-hidden="true"
                            className="text-[#008f72]"
                          />
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
