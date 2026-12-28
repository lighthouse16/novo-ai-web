"use client";

import { assetPath } from "@/lib/assets";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "@phosphor-icons/react";

const OFFICIAL_VIDEO_SRC =
  "https://heynovo.ai/__l5e/assets-v1/98e5b71a-362e-4de1-8ace-f2f6b8a2298e/02-clinical-review.mp4";

export function VideoModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Novo AI platform walkthrough"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1c36]/70 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] overflow-hidden rounded-2xl border border-white/15 bg-[#0b1c36] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="text-[14px] font-semibold text-white">
                Novo AI clinical review workflow
              </span>
              <button
                type="button"
                aria-label="Close video modal"
                onClick={onClose}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={18} weight="bold" />
              </button>
            </div>
            <div className="aspect-video w-full bg-[#091a31]">
              <video
                src={OFFICIAL_VIDEO_SRC}
                poster={assetPath("/assets/video-poster.webp")}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
