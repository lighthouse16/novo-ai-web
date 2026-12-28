"use client";

import { assetPath } from "@/lib/assets";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

type GlyphSpec = {
  char: string;
  // Custom anatomical fracture polygon tailored to each letter's geometry
  topClip: string;
  botClip: string;
  // Spring shear vector aligned along the glyph's own cut angle (px-equivalent %)
  topDx: number;
  topDy: number;
  topRot: number;
  botDx: number;
  botDy: number;
  botRot: number;
};

const WORDMARK_GLYPHS: GlyphSpec[] = [
  {
    // N: diagonal tectonic split following the letter's own spine
    char: "N",
    topClip: "polygon(0% 0%, 100% 0%, 100% 24%, 0% 80%)",
    botClip: "polygon(0% 80%, 100% 24%, 100% 100%, 0% 100%)",
    topDx: 5.5,
    topDy: -4.2,
    topRot: 2.2,
    botDx: -4.8,
    botDy: 3.4,
    botRot: -1.8,
  },
  {
    // o (1st): steep diagonal slice across the counter bowl
    char: "o",
    topClip: "polygon(0% 0%, 100% 0%, 100% 34%, 0% 66%)",
    botClip: "polygon(0% 66%, 100% 34%, 100% 100%, 0% 100%)",
    topDx: -4.8,
    topDy: -3.6,
    topRot: -2.4,
    botDx: 4.8,
    botDy: 3.6,
    botRot: 2.0,
  },
  {
    // v: sharp angular V-notch crack breaking cleanly at the vertex
    char: "v",
    topClip: "polygon(0% 0%, 100% 0%, 100% 32%, 52% 68%, 0% 42%)",
    botClip: "polygon(0% 42%, 52% 68%, 100% 32%, 100% 100%, 0% 100%)",
    topDx: 3.2,
    topDy: -5.4,
    topRot: 2.8,
    botDx: -2.6,
    botDy: 4.8,
    botRot: -2.1,
  },
  {
    // o (2nd): opposite counter-diagonal slice balancing the first 'o'
    char: "o",
    topClip: "polygon(0% 0%, 100% 0%, 100% 68%, 0% 36%)",
    botClip: "polygon(0% 36%, 100% 68%, 100% 100%, 0% 100%)",
    topDx: 5.2,
    topDy: -3.2,
    topRot: 2.3,
    botDx: -5.0,
    botDy: 3.4,
    botRot: -2.0,
  },
  {
    char: " ",
    topClip: "",
    botClip: "",
    topDx: 0,
    topDy: 0,
    topRot: 0,
    botDx: 0,
    botDy: 0,
    botRot: 0,
  },
  {
    // A: angled architectural cut lifting the apex right above the crossbar
    char: "A",
    topClip: "polygon(0% 0%, 100% 0%, 100% 44%, 0% 60%)",
    botClip: "polygon(0% 60%, 100% 44%, 100% 100%, 0% 100%)",
    topDx: -4.2,
    topDy: -5.2,
    topRot: -2.5,
    botDx: 4.2,
    botDy: 2.8,
    botRot: 1.5,
  },
  {
    // I: sharp oblique chisel cut across the vertical stem
    char: "I",
    topClip: "polygon(0% 0%, 100% 0%, 100% 28%, 0% 70%)",
    botClip: "polygon(0% 70%, 100% 28%, 100% 100%, 0% 100%)",
    topDx: 6.4,
    topDy: -4.4,
    topRot: 3.1,
    botDx: -6.4,
    botDy: 4.2,
    botRot: -2.8,
  },
];

function FracturedNovoWordmark() {
  const [hovered, setHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <a
      href="#top"
      aria-label="Novo AI — back to top"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setActiveIndex(null);
      }}
      onFocus={() => setHovered(true)}
      onBlur={() => {
        setHovered(false);
        setActiveIndex(null);
      }}
      className="group relative flex w-full select-none items-center justify-center overflow-hidden pt-4 pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52d1c1]"
    >
      <div
        aria-hidden="true"
        className="flex w-full items-center justify-between gap-[1vw] whitespace-nowrap font-extrabold leading-[0.86] tracking-[-0.048em] text-white"
        style={{ fontSize: "clamp(3.15rem, 17.4vw, 17.5rem)" }}
      >
        {/* Official circular logo mark scaling seamlessly beside giant wordmark */}
        <motion.span
          animate={
            hovered && !reduceMotion
              ? { rotate: -18, scale: 1.04 }
              : { rotate: 0, scale: 1 }
          }
          transition={{ type: "spring", stiffness: 320, damping: 20 }}
          className="inline-flex shrink-0 items-center justify-center"
        >
          <img
            src={assetPath("/assets/novo-logo.png")}
            alt=""
            className="h-[0.76em] w-[0.76em] rounded-full object-contain"
          />
        </motion.span>

        <span className="flex flex-1 items-baseline justify-between">
          {WORDMARK_GLYPHS.map((g, idx) => {
            if (g.char === " ") {
              return <span key={`space-${idx}`} className="w-[0.18em] shrink-0" />;
            }

            const isTarget = activeIndex === idx;
            const mult = isTarget ? 1.55 : hovered ? 0.65 : 0;

            return (
              <span
                key={`${g.char}-${idx}`}
                onMouseEnter={() => setActiveIndex(idx)}
                className="relative inline-block cursor-pointer"
              >
                {/* Invisible spacer preserving exact native glyph metrics */}
                <span className="invisible">{g.char}</span>

                {/* Solid glyph shown at rest to prevent diagonal anti-aliasing seams */}
                <span
                  className={`pointer-events-none absolute inset-0 inline-block text-white transition-opacity ${
                    hovered && !reduceMotion ? "opacity-0 duration-75" : "opacity-100 delay-300 duration-150"
                  }`}
                >
                  {g.char}
                </span>

                {/* UPPER PIECE — custom geometric fracture polygon moving along its own angle */}
                <motion.span
                  animate={
                    hovered && !reduceMotion
                      ? {
                          x: `${g.topDx * mult}%`,
                          y: `${g.topDy * mult}%`,
                          rotate: g.topRot * mult,
                          color: isTarget ? "#52d1c1" : "#ffffff",
                        }
                      : { x: "0%", y: "0%", rotate: 0, color: "#ffffff" }
                  }
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  style={{ clipPath: g.topClip }}
                  className="pointer-events-none absolute inset-0 inline-block will-change-transform"
                >
                  {g.char}
                </motion.span>

                {/* LOWER PIECE — complementary polygon shearing in the opposing direction */}
                <motion.span
                  animate={
                    hovered && !reduceMotion
                      ? {
                          x: `${g.botDx * mult}%`,
                          y: `${g.botDy * mult}%`,
                          rotate: g.botRot * mult,
                          color: isTarget ? "#ecc068" : "#dce8f0",
                        }
                      : { x: "0%", y: "0%", rotate: 0, color: "#ffffff" }
                  }
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  style={{ clipPath: g.botClip }}
                  className="pointer-events-none absolute inset-0 inline-block will-change-transform"
                >
                  {g.char}
                </motion.span>
              </span>
            );
          })}
        </span>
      </div>
    </a>
  );
}

export function ContactFooterSection() {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Contact section */}
      <section
        id="demo"
        aria-labelledby="contact-heading"
        className="relative w-full overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      >
        {/* Subtle sweeping left-side teal → amber curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 680"
          fill="none"
          className="pointer-events-none absolute -left-24 top-0 hidden h-full w-[520px] select-none lg:block"
        >
          <defs>
            <linearGradient id="contactArc" x1="200" y1="0" x2="200" y2="680" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1ca891" stopOpacity="0" />
              <stop offset="16%" stopColor="#1ca891" stopOpacity="0.48" />
              <stop offset="40%" stopColor="#52d1c1" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#d8e3e6" stopOpacity="0.08" />
              <stop offset="76%" stopColor="#e8c373" stopOpacity="0.28" />
              <stop offset="92%" stopColor="#dda845" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#dda845" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="430" cy="340" r="340" stroke="url(#contactArc)" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            {/* Left Heading */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:pl-12"
            >
              <h2
                id="contact-heading"
                className="text-[clamp(2.35rem,4vw,3.45rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0b1c36]"
              >
                See Novo AI
                <br />
                in action.
              </h2>
              <p className="mt-4 max-w-[26ch] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.48] text-[#475569]">
                Talk to our team about your claims operations.
              </p>
            </motion.div>

            {/* Right Clean Unboxed Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {submitted ? (
                <div className="rounded-[18px] border border-[#cde8e1] bg-[#f3faf8] p-8">
                  <div className="text-[20px] font-semibold text-[#0b1c36]">
                    Thanks, {firstName || "there"}.
                  </div>
                  <p className="mt-2 text-[15.5px] leading-[1.55] text-[#334155]">
                    This is a static UI preview. To submit a real demo request to the Novo AI
                    team, please use the live form on{" "}
                    <a
                      href="https://heynovo.ai/#demo"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-[#00755d] underline underline-offset-4"
                    >
                      heynovo.ai/#demo
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 inline-flex cursor-pointer items-center rounded-full border border-[#cfd8e3] bg-white px-5 py-2.5 text-[14.5px] font-medium text-[#0b1c36] transition-colors hover:border-[#008f72]"
                  >
                    Edit details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-first-name"
                        className="mb-1.5 block text-[14.5px] font-medium text-[#0b1c36]"
                      >
                        First name
                      </label>
                      <input
                        id="demo-first-name"
                        name="firstName"
                        type="text"
                        required
                        autoComplete="given-name"
                        maxLength={200}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="h-[46px] w-full rounded-[10px] border border-[#b9c6d4] bg-white px-3.5 text-[15.5px] text-[#0b1c36] transition-colors focus:border-[#008f72] focus:outline-none focus:ring-2 focus:ring-[#008f72]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="demo-last-name"
                        className="mb-1.5 block text-[14.5px] font-medium text-[#0b1c36]"
                      >
                        Last name
                      </label>
                      <input
                        id="demo-last-name"
                        name="lastName"
                        type="text"
                        required
                        autoComplete="family-name"
                        maxLength={200}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="h-[46px] w-full rounded-[10px] border border-[#b9c6d4] bg-white px-3.5 text-[15.5px] text-[#0b1c36] transition-colors focus:border-[#008f72] focus:outline-none focus:ring-2 focus:ring-[#008f72]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="mb-1.5 block text-[14.5px] font-medium text-[#0b1c36]"
                    >
                      Work email
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={320}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-[46px] w-full rounded-[10px] border border-[#b9c6d4] bg-white px-3.5 text-[15.5px] text-[#0b1c36] transition-colors focus:border-[#008f72] focus:outline-none focus:ring-2 focus:ring-[#008f72]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-company"
                      className="mb-1.5 block text-[14.5px] font-medium text-[#0b1c36]"
                    >
                      Company name
                    </label>
                    <input
                      id="demo-company"
                      name="company"
                      type="text"
                      required
                      autoComplete="organization"
                      maxLength={200}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="h-[46px] w-full rounded-[10px] border border-[#b9c6d4] bg-white px-3.5 text-[15.5px] text-[#0b1c36] transition-colors focus:border-[#008f72] focus:outline-none focus:ring-2 focus:ring-[#008f72]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-message"
                      className="mb-1.5 block text-[14.5px] font-medium text-[#0b1c36]"
                    >
                      Tell us about your current context{" "}
                      <span className="font-normal text-[#64748b]">(optional)</span>
                    </label>
                    <textarea
                      id="demo-message"
                      name="message"
                      rows={4}
                      maxLength={5000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-[10px] border border-[#b9c6d4] bg-white px-3.5 py-2.5 text-[15.5px] text-[#0b1c36] transition-colors focus:border-[#008f72] focus:outline-none focus:ring-2 focus:ring-[#008f72]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 flex h-[54px] w-full cursor-pointer items-center justify-center rounded-full bg-[#008f72] text-[16.5px] font-semibold text-white shadow-[0_12px_26px_-14px_rgba(0,143,114,0.6)] transition-colors hover:bg-[#00755d] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
                  >
                    Book a demo
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dark Navy Footer with Oversized Full-Width Fractured-Hover Novo AI Wordmark */}
      <footer className="w-full overflow-hidden bg-[#0a2b40] text-white">
        <div className="mx-auto max-w-[1320px] px-5 pt-10 pb-8 sm:px-8 lg:px-10 lg:pt-12">
          {/* Top Utility Row */}
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-center">
            <p className="text-[15.5px] font-normal text-white/80">
              Claims intelligence for health insurance.
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] font-medium text-white/90"
            >
              <a href="#platform" className="transition-colors hover:text-[#52d1c1]">
                Platform
              </a>
              <a href="#about" className="transition-colors hover:text-[#52d1c1]">
                About
              </a>
              <a
                href="https://heynovo.ai/news"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#52d1c1]"
              >
                News
              </a>
              <a href="#demo" className="transition-colors hover:text-[#52d1c1]">
                Contact
              </a>
              <a
                href="https://www.linkedin.com/company/novoai/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#52d1c1]"
              >
                LinkedIn
              </a>
              <span className="text-[14px] font-normal text-white/65">© 2026 Novo AI</span>
            </nav>
          </div>

          {/* Full-width giant Novo AI wordmark with kinetic split-joint hover */}
          <div className="mt-6">
            <FracturedNovoWordmark />
          </div>
        </div>
      </footer>
    </>
  );
}
