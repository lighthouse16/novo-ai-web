"use client";

import { assetPath } from "@/lib/assets";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  At,
  EnvelopeSimple,
  FilePdf,
  FileXls,
} from "@phosphor-icons/react";
import { HeroEvidenceLens } from "./HeroEvidenceLens";
import { VideoModal } from "@/components/ui/VideoModal";

type OrbitNodeProps = {
  children: React.ReactNode;
  startAngle: number;
  delay: number;
  restRotate?: number;
  className: string;
  title?: string;
};

/**
 * Sweeps each satellite along a true circular orbit around the hero stage center on page load
 * while counter-rotating the inner artifact so PDF, XLS, bill, email, and X-ray stay upright.
 */
function OrbitSatellite({
  children,
  startAngle,
  delay,
  restRotate = 0,
  className,
  title,
}: OrbitNodeProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div title={title} className={className} style={restRotate ? { transform: `rotate(${restRotate}deg)` } : undefined}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ rotate: startAngle, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      transition={{
        rotate: { duration: 1.35, delay, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.45, delay: Math.max(0, delay - 0.04) },
      }}
      style={{ transformOrigin: "50% 42%" }}
      className="pointer-events-none absolute inset-0"
    >
      <motion.div
        title={title}
        initial={{ rotate: -startAngle + restRotate, scale: 0.88 }}
        animate={{ rotate: restRotate, scale: 1 }}
        transition={{
          duration: 1.35,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] w-full flex-col items-center overflow-hidden bg-white pt-[68px]"
    >
      {/* Concentric orbital geometry fading smoothly outward */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 832"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-x-0 top-[68px] h-[832px] w-full select-none"
      >
        <defs>
          <linearGradient id="orbOuterStroke" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1ca891" stopOpacity="0.30" />
            <stop offset="22%" stopColor="#48c4b1" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#d7e2ea" stopOpacity="0.11" />
            <stop offset="78%" stopColor="#e8c373" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#dda845" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="orbMidStroke" x1="100" y1="0" x2="1340" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26b39d" stopOpacity="0.20" />
            <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#e4b75b" stopOpacity="0.20" />
          </linearGradient>
          <linearGradient id="orbTealLeft" x1="140" y1="40" x2="400" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16a98e" stopOpacity="0.78" />
            <stop offset="65%" stopColor="#5ed7c4" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#5ed7c4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="orbAmberRight" x1="1040" y1="620" x2="1370" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#eab74d" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#f2ce7e" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#f2ce7e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bottomHorizon" x1="60" y1="772" x2="1380" y2="772" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3ec6b1" stopOpacity="0" />
            <stop offset="28%" stopColor="#38c3ad" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#bfd6dc" stopOpacity="0.32" />
            <stop offset="80%" stopColor="#eab959" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#eab959" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx="720" cy="258" rx="670" ry="435" stroke="url(#orbOuterStroke)" strokeWidth="1.2" />
        <ellipse cx="720" cy="266" rx="545" ry="355" stroke="url(#orbMidStroke)" strokeWidth="1.05" />
        <ellipse cx="720" cy="288" rx="412" ry="278" stroke="#e5ecf2" strokeOpacity="0.52" strokeWidth="1" />
        <path d="M 142 122 Q 214 44 334 10" stroke="url(#orbTealLeft)" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M 1030 618 Q 1245 552 1358 392" stroke="url(#orbAmberRight)" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M 20 806 Q 720 662 1420 806" stroke="url(#bottomHorizon)" strokeWidth="1.7" strokeLinecap="round" />
      </svg>

      {/* Main hero stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-5 pb-20 pt-12 sm:px-8 lg:pb-24 lg:pt-14">
        {/* Desktop orbital source-document satellites */}
        <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block">
          {/* Left Upper: PDF (sweeps clockwise from -48deg) */}
          <OrbitSatellite
            startAngle={-48}
            delay={0.08}
            title="PDF medical records"
            className="hero-orbital-node absolute left-[10.5%] top-[74px] flex h-[62px] w-[62px] items-center justify-center rounded-full"
          >
            <FilePdf size={28} weight="regular" className="text-[#dc2626]" />
          </OrbitSatellite>

          {/* Left Middle: Excel (sweeps counter-clockwise from 52deg) */}
          <OrbitSatellite
            startAngle={52}
            delay={0.16}
            title="Billing spreadsheets"
            className="hero-orbital-node absolute left-[1.8%] top-[232px] flex h-[72px] w-[72px] items-center justify-center rounded-full"
          >
            <FileXls size={32} weight="fill" className="text-[#15803d]" />
          </OrbitSatellite>

          {/* Left Lower: Real printed medical bill (sweeps from -38deg, settles at -4deg tilt) */}
          <OrbitSatellite
            startAngle={-38}
            delay={0.22}
            restRotate={-4}
            className="absolute left-[2.2%] top-[448px] w-[132px] overflow-hidden rounded-[10px] border border-[#0b1c36]/10 bg-white shadow-[0_18px_38px_-14px_rgba(11,28,54,0.20),0_4px_10px_-4px_rgba(11,28,54,0.08)]"
          >
            <img
              src={assetPath("/assets/medical-receipt.jpg")}
              alt="Real printed medical bill showing Medical Visit, Testing, X-ray, Lab, Surgery, and Total This Claim"
              className="aspect-[733/655] w-full object-cover"
            />
          </OrbitSatellite>

          {/* Right Upper: Email / @ (sweeps clockwise from 44deg) */}
          <OrbitSatellite
            startAngle={44}
            delay={0.12}
            title="Claim email threads"
            className="hero-orbital-node absolute right-[7.5%] top-[48px] flex h-[60px] w-[60px] items-center justify-center rounded-full"
          >
            <div className="relative inline-flex items-center justify-center">
              <EnvelopeSimple size={27} weight="regular" className="text-[#1e3a6d]" />
              <At
                size={12}
                weight="bold"
                className="absolute -bottom-1 -right-1 rounded-full bg-white text-[#1e3a6d]"
              />
            </div>
          </OrbitSatellite>

          {/* Right Lower: Real normal PA Chest X-Ray lens (sweeps from -46deg) */}
          <OrbitSatellite
            startAngle={-46}
            delay={0.2}
            className="hero-orbital-node absolute right-[1.5%] top-[332px] h-[108px] w-[108px] overflow-hidden rounded-full bg-white p-[3px]"
          >
            <div className="h-full w-full overflow-hidden rounded-full bg-[#111827]">
              <img
                src={assetPath("/assets/chest-xray-pa.jpg")}
                alt="Normal PA chest X-ray radiograph"
                className="h-full w-full scale-[1.08] object-cover object-center"
              />
            </div>
          </OrbitSatellite>
        </div>

        {/* Copy stack */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex max-w-[700px] flex-col items-center text-center"
        >
          <h1 className="text-[clamp(2.5rem,5vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.032em] text-[#0b1c36]">
            The intelligence layer
            <br />
            for health insurance.
          </h1>
          <p className="mt-4 max-w-[46ch] text-[clamp(1.02rem,1.35vw,1.22rem)] font-normal leading-[1.5] text-[#475569]">
            From medical evidence to better claims decisions.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#demo"
              className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#008f72] px-8 text-[15px] font-semibold text-white shadow-[var(--shadow-cta)] transition-all duration-150 hover:bg-[#00755d] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
            >
              Book a demo
            </a>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#cfd8e3] bg-white px-8 text-[15px] font-semibold text-[#0b1c36] shadow-[var(--shadow-pill-white)] transition-all duration-150 hover:border-[#008f72] hover:text-[#008f72] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
            >
              Watch it work
            </button>
          </div>
        </motion.div>

        {/* SINGLE Iconic Interactive Transformation Centerpiece */}
        <HeroEvidenceLens />

        {/* Mobile compact raw-evidence strip (< lg only) */}
        <div className="mt-6 flex items-center justify-center gap-3 lg:hidden">
          <div className="hero-orbital-node flex h-11 w-11 items-center justify-center rounded-full">
            <FilePdf size={20} className="text-[#dc2626]" />
          </div>
          <div className="hero-orbital-node flex h-11 w-11 items-center justify-center rounded-full">
            <FileXls size={20} weight="fill" className="text-[#15803d]" />
          </div>
          <div className="h-10 w-12 overflow-hidden rounded-lg border border-[#0b1c36]/10 bg-white shadow-sm">
            <img
              src={assetPath("/assets/medical-receipt.jpg")}
              alt="Medical bill"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hero-orbital-node h-11 w-11 overflow-hidden rounded-full p-0.5">
            <img
              src={assetPath("/assets/chest-xray-pa.jpg")}
              alt="Chest X-ray"
              className="h-full w-full scale-[1.08] rounded-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Bottom fade dissolving ambient glows into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[150px]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.88) 78%, #ffffff 100%)",
        }}
      />

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
