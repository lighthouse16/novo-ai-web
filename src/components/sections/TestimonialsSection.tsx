"use client";

import { assetPath } from "@/lib/assets";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";
import { ArrowRight } from "@phosphor-icons/react";

type TypingQuoteProps = {
  text: string;
  startDelayMs?: number;
  speedMs?: number;
};

function TypingQuote({ text, startDelayMs = 150, speedMs = 20 }: TypingQuoteProps) {
  const ref = useRef<HTMLQuoteElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setCount(text.length);
      setDone(true);
      return;
    }

    let timer: ReturnType<typeof setInterval> | null = null;
    const starter = setTimeout(() => {
      let i = 0;
      timer = setInterval(() => {
        i += 2;
        if (i >= text.length) {
          setCount(text.length);
          setDone(true);
          if (timer) clearInterval(timer);
        } else {
          setCount(i);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(starter);
      if (timer) clearInterval(timer);
    };
  }, [inView, reduceMotion, speedMs, startDelayMs, text]);

  const visible = reduceMotion ? text : text.slice(0, count);

  return (
    <blockquote
      ref={ref}
      className="relative text-[clamp(1.22rem,1.85vw,1.6rem)] font-normal leading-[1.34] tracking-[-0.012em] text-[#0b1c36]"
    >
      {/* Full text stays in flow invisibly to prevent layout shift and preserve screen-reader text */}
      <span className="invisible select-none" aria-hidden="false">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {visible}
        {inView && !done && (
          <span className="ml-0.5 inline-block h-[1.08em] w-[2px] translate-y-[0.14em] animate-pulse rounded-full bg-[#008f72]" />
        )}
      </span>
    </blockquote>
  );
}

type TestimonialsSectionProps = {
  romainAvatar?: string;
  sereeAvatar?: string;
};

const ROMAIN_QUOTE =
  "“Novo AI has allowed us to significantly accelerate our claims processing and detect fraud and abuse...”";
const SEREE_QUOTE =
  "“...a tremendous impact on our department’s efficiency and ultimately, enhances our capability to support our customers better.”";

export function TestimonialsSection({
  romainAvatar = assetPath("/assets/exec-romain.jpg"),
  sereeAvatar = assetPath("/assets/exec-seree.jpg"),
}: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2
            id="testimonials-heading"
            className="text-[clamp(2rem,3.3vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#0b1c36]"
          >
            What our customers say.
          </h2>
          <a
            href="https://heynovo.ai/news-events"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[16px] font-medium text-[#0b1c36] transition-colors hover:text-[#008f72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
          >
            <span>Explore case studies</span>
            <ArrowRight size={17} weight="regular" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Client testimonial cards */}
        <div className="mt-10 flex flex-col gap-5 lg:mt-12 lg:gap-6">
          {/* Card 1: Romain Di Meglio — APRIL International */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-7 rounded-[24px] bg-[#f4f6f8] p-7 sm:p-9 lg:grid-cols-[180px_1fr_auto] lg:gap-10 lg:px-10 lg:py-9"
          >
            <div className="h-[168px] w-[168px] overflow-hidden rounded-[16px] bg-[#e2e8f0] sm:h-[180px] sm:w-[180px]">
              <img
                src={romainAvatar}
                alt="Romain Di Meglio, Regional CEO, APRIL Asia"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="max-w-[560px]">
              <TypingQuote text={ROMAIN_QUOTE} startDelayMs={160} speedMs={24} />
              <div className="mt-5">
                <div className="text-[17px] font-semibold text-[#0b1c36]">Romain Di Meglio</div>
                <div className="mt-0.5 text-[14.5px] text-[#475569]">
                  Regional CEO, APRIL Asia · Member of the ExCo
                </div>
              </div>
            </div>

            <div className="lg:min-w-[230px] lg:pl-4">
              <div className="flex items-center gap-2.5 text-[clamp(3.1rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                <span className="text-[#0b1c36]">
                  <CountUp to={10} duration={0.95} />
                </span>
                <ArrowRight
                  size={34}
                  weight="regular"
                  aria-hidden="true"
                  className="text-[#0b1c36]"
                />
                <span className="text-[#008f72]">
                  <CountUp from={10} to={2} duration={1.25} delay={0.35} />
                </span>
              </div>
              <div className="mt-2.5 text-[18px] font-medium text-[#334155]">
                Days to complete a task
              </div>
              <div className="mt-2 text-[14px] text-[#64748b]">
                APRIL deployment · Nov 2024
              </div>
            </div>
          </motion.article>

          {/* Card 2: Seree Gavinratchatarot — Tokio Marine Safety Insurance */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-7 rounded-[24px] bg-[#f4f6f8] p-7 sm:p-9 lg:grid-cols-[180px_1fr_auto] lg:gap-10 lg:px-10 lg:py-9"
          >
            <div className="h-[168px] w-[168px] overflow-hidden rounded-[16px] bg-[#e2e8f0] sm:h-[180px] sm:w-[180px]">
              <img
                src={sereeAvatar}
                alt="Seree Gavinratchatarot, Deputy CEO, Tokio Marine Safety Insurance Thailand"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="max-w-[560px]">
              <TypingQuote text={SEREE_QUOTE} startDelayMs={260} speedMs={22} />
              <div className="mt-5">
                <div className="text-[17px] font-semibold text-[#0b1c36]">
                  Seree Gavinratchatarot
                </div>
                <div className="mt-0.5 text-[14.5px] text-[#475569]">
                  Deputy CEO, Tokio Marine Safety Insurance (Thailand)
                </div>
              </div>
            </div>

            <div className="flex items-center lg:min-w-[230px] lg:justify-center lg:pl-4">
              <img
                src={assetPath("/assets/client-tokio-marine.png")}
                alt="Tokio Marine Insurance Group"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
