"use client";

import { assetPath } from "@/lib/assets";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";

type Audience = {
  id: string;
  title: string;
  benefit: string;
  image: string;
  alt: string;
  objectPos: string;
};

const AUDIENCES: Audience[] = [
  {
    id: "insurers",
    title: "Health insurers",
    benefit: "Prevent leakage across healthcare systems.",
    image: assetPath("/assets/audience-insurers.webp"),
    alt: "Insurance leaders reviewing portfolio performance in an office presentation",
    objectPos: "object-center",
  },
  {
    id: "assistance",
    title: "Assistance companies",
    benefit: "Make fast, defensible decisions for cross-border cases.",
    image: assetPath("/assets/audience-assistance.webp"),
    alt: "Assistance operations specialists coordinating cases from a shared service desk",
    objectPos: "object-top",
  },
  {
    id: "tpas",
    title: "TPAs & claims administrators",
    benefit: "Automate review and support escalations for insurer clients.",
    image: assetPath("/assets/audience-tpas.webp"),
    alt: "Claims administrators reviewing case documents together",
    objectPos: "object-[60%_20%]",
  },
  {
    id: "reinsurers",
    title: "Reinsurers",
    benefit: "Track provider behavior and leakage across portfolios.",
    image: assetPath("/assets/audience-reinsurers.webp"),
    alt: "Portfolio leaders reviewing financial performance and risk charts",
    objectPos: "object-top",
  },
];

const CLIENT_LOGOS = [
  { name: "APRIL International", src: assetPath("/assets/client-april.png"), className: "h-12 sm:h-14" },
  { name: "Tokio Marine Insurance Group", src: assetPath("/assets/client-tokio-marine.png"), className: "h-10 sm:h-12" },
  { name: "Asia Capital Reinsurance Group", src: assetPath("/assets/client-acr.png"), className: "h-9 sm:h-11" },
  { name: "discovermarket", src: assetPath("/assets/client-discovermarket.webp"), className: "h-9 sm:h-10" },
];

export function AudiencesSection() {
  const [activeId, setActiveId] = useState<string>("insurers");

  return (
    <section
      id="audience"
      aria-labelledby="audience-heading"
      className="relative w-full overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle top orbital arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 180"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-[180px] w-full select-none"
      >
        <defs>
          <linearGradient id="audTopArc" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2dc0a8" stopOpacity="0.45" />
            <stop offset="32%" stopColor="#c7ddd9" stopOpacity="0.22" />
            <stop offset="68%" stopColor="#e9dfb9" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ebb854" stopOpacity="0.42" />
          </linearGradient>
        </defs>
        <path
          d="M -20 156 Q 720 -68 1460 156"
          stroke="url(#audTopArc)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Soft edge atmospheric washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-20 h-[360px] w-[360px] rounded-full bg-[#52d1c1]/10 blur-[68px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[360px] w-[360px] rounded-full bg-[#ecc068]/10 blur-[68px]"
      />

      <div className="relative z-10 mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2
            id="audience-heading"
            className="text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#0b1c36]"
          >
            Built for the teams behind every claim.
          </h2>
          <p className="mt-3 text-[clamp(1.02rem,1.35vw,1.22rem)] text-[#475569]">
            Insurance, assistance, claims and reinsurance teams.
          </p>
        </motion.div>

        {/* Desktop Interactive Photo-Led Expandable Accordion Rail (default: Health insurers) */}
        <div
          className="mt-12 hidden items-start gap-4 md:flex"
          role="list"
          aria-label="Teams supported by Novo AI"
        >
          {AUDIENCES.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                aria-expanded={isActive}
                className={`group flex min-w-0 cursor-pointer flex-col text-left transition-[flex-grow,flex-basis] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-4 ${
                  isActive ? "flex-[2.45]" : "flex-[1]"
                }`}
              >
                <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] bg-[#eef2f6] lg:h-[332px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${item.objectPos}`}
                  />
                </div>

                <div className="mt-4 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[19px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#0b1c36] lg:text-[21px]">
                      {item.title}
                    </span>
                    {isActive && (
                      <ArrowRight
                        size={19}
                        weight="regular"
                        aria-hidden="true"
                        className="shrink-0 text-[#008f72] transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-[15.5px] leading-[1.42] text-[#475569] transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "pointer-events-none h-0 overflow-hidden opacity-0"
                    }`}
                  >
                    {item.benefit}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile stacked cards with tap-to-expand */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
          {AUDIENCES.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-expanded={isActive}
                className="flex cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72]"
              >
                <div className="h-[220px] w-full overflow-hidden rounded-[16px] bg-[#eef2f6]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className={`h-full w-full object-cover ${item.objectPos}`}
                  />
                </div>
                <div className="mt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-semibold text-[#0b1c36]">{item.title}</span>
                    {isActive && (
                      <ArrowRight size={17} aria-hidden="true" className="text-[#008f72]" />
                    )}
                  </div>
                  <p className="mt-1 text-[15px] leading-[1.45] text-[#475569]">{item.benefit}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Client ecosystem logo bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20"
        >
          <p className="text-center text-[20px] font-semibold tracking-[-0.015em] text-[#0b1c36] sm:text-[22px]">
            Trusted across the health insurance ecosystem
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-around gap-x-10 gap-y-6 rounded-[22px] border border-[#eef2f6] bg-white px-8 py-7 shadow-[0_18px_46px_-26px_rgba(11,28,54,0.14),0_2px_10px_rgba(11,28,54,0.03)] sm:px-12 sm:py-8">
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className={`${logo.className} w-auto object-contain`}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
