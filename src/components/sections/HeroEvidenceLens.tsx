"use client";

import { assetPath } from "@/lib/assets";

import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";

const MIN_SPLIT = 4;
const MAX_SPLIT = 96;
const REST_SPLIT = 48;

const CLAIM_ROWS = [
  {
    rawLabel: "Rm & bd (priv. ward)",
    rawAmt: "6,200.-",
    rawTilt: -1.1,
    rawShift: 0,
    cleanLabel: "Room & board",
    cleanAmt: "HK$6,200",
    flag: false,
  },
  {
    rawLabel: "CXR - 2v / chest x-ray",
    rawAmt: "3,100",
    rawTilt: 0.9,
    rawShift: 10,
    cleanLabel: "Diagnostic imaging",
    cleanAmt: "HK$3,100",
    flag: false,
  },
  {
    rawLabel: "Meds / Rx + IV drip",
    rawAmt: "1,300.-",
    rawTilt: -0.7,
    rawShift: -2,
    cleanLabel: "Medication",
    cleanAmt: "HK$1,300",
    flag: false,
  },
  {
    rawLabel: "LOS: 14 days req.",
    rawStrike: "10d",
    rawAmt: "?",
    rawTilt: 1.3,
    rawShift: 6,
    cleanLabel: "Length of stay",
    cleanAmt: "+7d over expected",
    flag: true,
  },
];

export function HeroEvidenceLens() {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const reduceMotion = useReducedMotion();

  // Continuous pointer position stored in a MotionValue (0..100%) — zero React re-renders
  const split = useMotionValue(reduceMotion ? REST_SPLIT : 68);
  const leftClip = useTransform(split, (v) => `inset(0 ${100 - v}% 0 0)`);
  const rightClip = useTransform(split, (v) => `inset(0 0 0 ${v}%)`);
  const handleLeft = useMotionTemplate`${split}%`;

  const applySplit = useCallback(
    (value: number) => {
      const clamped = Math.max(MIN_SPLIT, Math.min(MAX_SPLIT, value));
      split.set(clamped);
      containerRef.current?.setAttribute("aria-valuenow", String(Math.round(clamped)));
    },
    [split]
  );

  // Subtle single intro sweep showing raw → structured transformation, resting at 48%
  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(split, REST_SPLIT, {
      duration: 1.1,
      delay: 0.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        containerRef.current?.setAttribute("aria-valuenow", String(Math.round(latest)));
      },
    });
    return () => controls.stop();
  }, [reduceMotion, split]);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      applySplit(((clientX - rect.left) / rect.width) * 100);
    },
    [applySplit]
  );

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (draggingRef.current) {
      updateFromClientX(e.clientX);
    }
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 12 : 4;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      applySplit(split.get() - step);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      applySplit(split.get() + step);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 mx-auto mt-9 w-full max-w-[min(92vw,540px)] sm:mt-11 lg:max-w-[590px] xl:max-w-[610px]"
    >
      {/* Ambient brand background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-1/2 z-0 h-[360px] w-[460px] -translate-y-1/2 rounded-full sm:-left-60 sm:h-[430px] sm:w-[640px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 46% 52%, rgba(56, 214, 188, 0.54) 0%, rgba(82, 209, 193, 0.26) 44%, rgba(82, 209, 193, 0.08) 68%, rgba(82, 209, 193, 0) 86%)",
          filter: "blur(32px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-1/2 z-0 h-[360px] w-[460px] -translate-y-1/2 rounded-full sm:-right-60 sm:h-[430px] sm:w-[640px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 54% 52%, rgba(236, 188, 92, 0.56) 0%, rgba(236, 192, 104, 0.28) 44%, rgba(236, 192, 104, 0.09) 68%, rgba(236, 192, 104, 0) 86%)",
          filter: "blur(32px)",
        }}
      />

      {/* Unified interactive transformation lens (drag nearly edge-to-edge: 4%..96%) */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare raw medical claim document and Novo AI structured output"
        aria-valuemin={MIN_SPLIT}
        aria-valuemax={MAX_SPLIT}
        aria-valuenow={REST_SPLIT}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className="relative z-10 h-[244px] w-full cursor-ew-resize select-none overflow-hidden rounded-[22px] border border-[#0b1c36]/8 bg-white shadow-[0_26px_60px_-24px_rgba(11,28,54,0.18),0_4px_14px_-6px_rgba(11,28,54,0.06)] touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-4 sm:h-[262px]"
      >
        {/* LEFT LAYER: Authentic messy, skewed, ballpoint-ink scanned hospital paper */}
        <motion.div
          style={{ clipPath: leftClip }}
          aria-hidden="true"
          className="absolute inset-0 flex flex-col justify-between overflow-hidden px-6 py-4 sm:px-9 sm:py-5"
        >
          {/* Aged scanned-paper base with subtle scanner shadow vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(155deg, #f2ede2 0%, #e9e2d3 52%, #e2dac9 100%)",
            }}
          />
          {/* Subtle photocopy edge darkening & horizontal paper fold crease */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: "inset 0 0 28px rgba(74, 62, 42, 0.14)",
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 33px, rgba(110,98,80,0.16) 34px)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-[48%] h-[3px] -rotate-[0.6deg]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.45), rgba(92,78,56,0.12), transparent)",
            }}
          />

          {/* Subtle faded hospital ink stamp */}
          <div className="pointer-events-none absolute left-[34%] top-[10px] -rotate-[12deg] rounded-[5px] border-2 border-[#a23a32]/38 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.12em] text-[#9b342c]/48 uppercase">
            Received · 12 May
          </div>

          {/* Top row: imperfect crooked scan header + blue ballpoint scrawl */}
          <div className="relative flex items-center justify-between border-b border-dashed border-[#a69d89]/80 pb-3">
            <div className="-rotate-[0.9deg]">
              <div className="font-mono text-[9.5px] tracking-[0.08em] text-[#6d6558] uppercase sm:text-[10px]">
                SCAN_0419.PDF · P.2
              </div>
              <div className="mt-1 font-[family-name:var(--font-handwriting)] text-[17.5px] leading-none text-[#1e3a6d] sm:text-[19.5px]">
                low back pain — adm.
              </div>
            </div>
            <span className="rotate-[9deg] rounded-[4px] border-2 border-[#a23a32]/55 px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.1em] text-[#9b342c]/72 uppercase">
              Unstructured
            </span>
          </div>

          {/* Raw messy blue-ink handwritten entries with natural tilt & strike-through */}
          <div className="relative my-1.5 flex flex-col justify-between gap-2 text-[13px] sm:gap-2.5 sm:text-[14px]">
            {CLAIM_ROWS.map((row) => (
              <div
                key={row.rawLabel}
                style={{
                  transform: `rotate(${row.rawTilt}deg) translateX(${row.rawShift}px)`,
                }}
                className="flex items-center justify-between gap-3"
              >
                <span className="font-[family-name:var(--font-handwriting)] text-[16px] leading-none text-[#1e3a6d]/90 whitespace-nowrap sm:text-[17px]">
                  {row.rawStrike && (
                    <span className="mr-1.5 text-[#7f1d1d]/75 line-through decoration-[#9b342c]/70 decoration-[1.6px]">
                      {row.rawStrike}
                    </span>
                  )}
                  {row.rawLabel}
                </span>
                <span className="font-mono text-[12px] text-[#4b453c] tabular-nums whitespace-nowrap sm:text-[12.5px]">
                  {row.rawAmt}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom raw total scribbled crooked */}
          <div className="relative flex items-center justify-between border-t border-dashed border-[#a69d89]/80 pt-2.5 sm:pt-3">
            <span className="-rotate-[0.7deg] font-[family-name:var(--font-handwriting)] text-[15.5px] text-[#1e3a6d] whitespace-nowrap sm:text-[16.5px]">
              Total: ~12,000 HKD
            </span>
            <span className="rotate-[1.5deg] font-mono text-[11px] font-semibold tracking-[0.04em] text-[#8d3730]/75 uppercase whitespace-nowrap">
              Manual review
            </span>
          </div>
        </motion.div>

        {/* RIGHT LAYER: Clean Structured Novo AI Intelligence */}
        <motion.div
          style={{ clipPath: rightClip }}
          className="absolute inset-0 flex flex-col justify-between bg-white px-6 py-4 sm:px-9 sm:py-5"
        >
          {/* Top row */}
          <div className="flex items-center justify-between border-b border-[#e6ecf2] pb-3">
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold tracking-[0.06em] text-[#64748b] uppercase sm:text-[10.5px]">
                Structured claim
              </span>
              <span className="mt-1 text-[14px] font-semibold leading-none text-[#0b1c36] sm:text-[15px]">
                Claim #RM-4821
              </span>
            </div>
            <span className="rounded-[6px] border border-[#008f72]/35 px-2 py-0.5 text-[11.5px] font-semibold text-[#00755d] tabular-nums sm:px-2.5 sm:py-1 sm:text-[12px]">
              M54.50
            </span>
          </div>

          {/* Exact row-locked structured fields */}
          <div className="my-1.5 flex flex-col justify-between gap-2 text-[13px] sm:gap-2.5 sm:text-[14px]">
            {CLAIM_ROWS.map((row) => (
              <div key={row.cleanLabel} className="flex items-center justify-between gap-3">
                <span className="font-medium text-[#334155] whitespace-nowrap">
                  {row.cleanLabel}
                </span>
                <span
                  className={`font-semibold tabular-nums whitespace-nowrap ${
                    row.flag ? "text-[#9a4b00]" : "text-[#0b1c36]"
                  }`}
                >
                  {row.cleanAmt}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom decision row */}
          <div className="flex items-center justify-between border-t border-[#e6ecf2] pt-2.5 sm:pt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[11.5px] font-medium text-[#64748b] sm:text-[12px]">
                Payable
              </span>
              <span className="text-[14.5px] font-bold tracking-[-0.02em] text-[#0b1c36] tabular-nums sm:text-[15.5px]">
                HK$11,420
              </span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <img
                src={assetPath("/assets/reviewer-doctor.jpg")}
                alt="Medical reviewer"
                className="h-5 w-5 rounded-full border border-[#e2e8f0] object-cover object-center sm:h-6 sm:w-6"
              />
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0b1c36] sm:text-[12.5px]">
                <CheckCircle size={13} weight="fill" aria-hidden="true" className="text-[#008f72]" />
                Verified
              </span>
            </div>
          </div>
        </motion.div>

        {/* THE NOVO AI OPTICAL SCAN HANDLE (moves freely edge-to-edge 4%..96%) */}
        <motion.div
          style={{ left: handleLeft }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-30 w-[2px] -translate-x-1/2 bg-[#008f72]"
        >
          <div className="absolute left-1/2 top-1/2 flex h-[36px] w-[36px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#008f72]/25 bg-white shadow-[0_8px_22px_-6px_rgba(11,28,54,0.28)] sm:h-[38px] sm:w-[38px]">
            <img
              src={assetPath("/assets/novo-logo.png")}
              alt=""
              width={24}
              height={24}
              className="h-[22px] w-[22px] rounded-full object-contain sm:h-[24px] sm:w-[24px]"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
