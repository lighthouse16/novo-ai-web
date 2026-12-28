"use client";

import { assetPath } from "@/lib/assets";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { CaretDown, List, X } from "@phosphor-icons/react";

type MenuKey = "solutions" | "news";

const MENU_CONTENT: Record<
  MenuKey,
  {
    primaryLabel: string;
    primary: { label: string; href: string }[];
    secondaryLabel: string;
    secondary: { label: string; href: string }[];
  }
> = {
  solutions: {
    primaryLabel: "By organization",
    primary: [
      { label: "Health Insurers", href: "#audience" },
      { label: "Assistance Companies", href: "#audience" },
      { label: "TPAs & Claims Administrators", href: "#audience" },
      { label: "Reinsurers", href: "#audience" },
    ],
    secondaryLabel: "Capabilities",
    secondary: [
      { label: "Data Extraction & Orchestration", href: "#platform" },
      { label: "Medical Coding", href: "#platform" },
      { label: "Abuse Prevention", href: "#abuse-and-cost" },
      { label: "Cost Containment", href: "#abuse-and-cost" },
    ],
  },
  news: {
    primaryLabel: "Explore",
    primary: [
      { label: "Customer Stories", href: "#testimonials" },
      { label: "Global Coverage", href: "#global-evidence" },
      { label: "Why Leakage Happens", href: "#problem" },
    ],
    secondaryLabel: "More on heynovo.ai",
    secondary: [
      { label: "Chronicles", href: "https://heynovo.ai/blogs" },
      { label: "Guides", href: "https://heynovo.ai/news/guides" },
      { label: "News & Events", href: "https://heynovo.ai/news-events" },
    ],
  },
};

export function Navbar() {
  const [hoverMenu, setHoverMenu] = useState<MenuKey | null>(null);
  const [pinnedMenu, setPinnedMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
  });

  const activeMenu = pinnedMenu ?? hoverMenu;
  const activeContent = activeMenu ? MENU_CONTENT[activeMenu] : null;

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setPinnedMenu(null);
        setHoverMenu(null);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPinnedMenu(null);
        setHoverMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function toggleMenu(menu: MenuKey) {
    setPinnedMenu((prev) => (prev === menu ? null : menu));
  }

  function closeAll() {
    setPinnedMenu(null);
    setHoverMenu(null);
  }

  return (
    <>
    <header
      ref={headerRef}
      onMouseLeave={() => setHoverMenu(null)}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 supports-[backdrop-filter]:backdrop-blur-2xl supports-[backdrop-filter]:backdrop-saturate-[1.8] ${
        activeMenu
          ? "border-b border-[#0b1c36]/[0.08] bg-white/[0.97] shadow-none"
          : scrolled
          ? "border-b border-[#0b1c36]/[0.09] bg-white/[0.72] shadow-[0_10px_30px_-20px_rgba(11,28,54,0.18),inset_0_1px_0_rgba(255,255,255,0.88)]"
          : "border-b border-[#0b1c36]/[0.05] bg-white/[0.58] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand mark */}
        <Link
          href="/"
          aria-label="Novo AI homepage"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
        >
          <img
            src={assetPath("/assets/novo-logo.png")}
            alt="Novo AI"
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-full object-contain"
          />
          <span className="text-[21px] font-extrabold leading-none tracking-[-0.035em] text-[#0b1c36]">
            Novo AI
          </span>
        </Link>

        {/* Desktop single-line nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex lg:gap-8">
          <a
            href="#platform"
            onMouseEnter={() => setHoverMenu(null)}
            onClick={closeAll}
            className="rounded text-[14px] font-medium text-[#1e293b] transition-colors duration-150 hover:text-[#008f72] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72]"
          >
            Platform
          </a>

          <button
            type="button"
            aria-expanded={activeMenu === "solutions"}
            onMouseEnter={() => setHoverMenu("solutions")}
            onClick={() => toggleMenu("solutions")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded text-[14px] font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] ${
              activeMenu === "solutions" ? "text-[#008f72]" : "text-[#1e293b] hover:text-[#008f72]"
            }`}
          >
            Solutions
            <CaretDown
              size={12}
              weight="bold"
              className={`transition-transform duration-150 ${
                activeMenu === "solutions" ? "rotate-180 text-[#008f72]" : "text-[#475569]"
              }`}
            />
          </button>

          <a
            href="#about"
            onMouseEnter={() => setHoverMenu(null)}
            onClick={closeAll}
            className="rounded text-[14px] font-medium text-[#1e293b] transition-colors duration-150 hover:text-[#008f72] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72]"
          >
            About
          </a>

          <button
            type="button"
            aria-expanded={activeMenu === "news"}
            onMouseEnter={() => setHoverMenu("news")}
            onClick={() => toggleMenu("news")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded text-[14px] font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] ${
              activeMenu === "news" ? "text-[#008f72]" : "text-[#1e293b] hover:text-[#008f72]"
            }`}
          >
            News
            <CaretDown
              size={12}
              weight="bold"
              className={`transition-transform duration-150 ${
                activeMenu === "news" ? "rotate-180 text-[#008f72]" : "text-[#475569]"
              }`}
            />
          </button>

          <a
            href="#demo"
            onMouseEnter={() => setHoverMenu(null)}
            onClick={closeAll}
            className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-full bg-[#008f72] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(0,143,114,0.55)] transition-all duration-150 hover:bg-[#00755d] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008f72] focus-visible:ring-offset-2"
          >
            Book a demo
          </a>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-2.5 md:hidden">
          <a
            href="#demo"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-[36px] items-center justify-center rounded-full bg-[#008f72] px-4 text-[12.5px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#00755d]"
          >
            Book a demo
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e6ecf2] text-[#0b1c36] transition-colors hover:bg-[#f7f9fb]"
          >
            {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Full-width dropdown navigation panel */}
      <AnimatePresence>
        {activeMenu && activeContent && (
          <motion.div
            key={activeMenu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-[#e6ecf2] bg-white md:block"
          >
              <div className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-16 px-5 pb-12 pt-9 sm:px-8 lg:px-12">
                {/* Primary large typographic column */}
                <div>
                  <div className="text-[12px] font-normal text-[#64748b]">
                    {activeContent.primaryLabel}
                  </div>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {activeContent.primary.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={closeAll}
                          className="inline-block text-[22px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0b1c36] transition-colors duration-150 hover:text-[#008f72]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Secondary clean utility column */}
                <div>
                  <div className="text-[12px] font-normal text-[#64748b]">
                    {activeContent.secondaryLabel}
                  </div>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {activeContent.secondary.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={closeAll}
                          className="inline-block text-[13.5px] font-medium leading-[1.45] text-[#334155] transition-colors duration-150 hover:text-[#008f72]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile full-width clean sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#e6ecf2] bg-white md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-6">
              <a
                href="#platform"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-[22px] font-semibold tracking-[-0.02em] text-[#0b1c36]"
              >
                Platform
              </a>
              <div className="mt-4 mb-1.5 text-[12px] text-[#64748b]">Solutions</div>
              {MENU_CONTENT.solutions.primary.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-[15px] font-medium text-[#334155]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#about"
                onClick={() => setMobileOpen(false)}
                className="mt-4 py-2.5 text-[22px] font-semibold tracking-[-0.02em] text-[#0b1c36]"
              >
                About
              </a>
              <a
                href="#testimonials"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-[22px] font-semibold tracking-[-0.02em] text-[#0b1c36]"
              >
                News
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

    {/* Viewport dim + blur scrim rendered outside <header> so backdrop-filter never traps position: fixed */}
    <AnimatePresence>
      {activeMenu && (
        <motion.div
          key="nav-scrim"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={closeAll}
          className="fixed inset-x-0 bottom-0 top-[68px] z-40 hidden bg-[#0b1c36]/14 backdrop-blur-[4px] md:block"
        />
      )}
    </AnimatePresence>
    </>
  );
}
