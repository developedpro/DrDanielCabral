"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Globe, Menu, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/config/translations";
import { useTranslation } from "@/components/LanguageProvider";
import { PRO_EASE, PRO_SPRING } from "@/components/ui/MotionPrimitives";

function LanguageSwitcher({
  layoutGroup,
}: {
  layoutGroup: "desktop" | "mobile";
}) {
  const { locale, setLocale, t } = useTranslation();
  const options: Locale[] = ["es", "en"];

  return (
    <div
      role="group"
      aria-label={t.navbar.languageToggleAria}
      className="inline-flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.04] p-1"
    >
      <Globe className="mx-1.5 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
      {options.map((item) => {
        const active = locale === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setLocale(item)}
            aria-pressed={active}
            className={`relative z-10 rounded-lg px-2 py-1 text-[11px] font-semibold uppercase transition-colors ${
              active ? "text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${layoutGroup}`}
                transition={PRO_SPRING}
                className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-cyan-300 to-violet-300 shadow-sm"
              />
            )}
            {item}
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const { t } = useTranslation();
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>(siteConfig.navLinks[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  // Track visible section while scrolling
  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll and listen for Escape when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const highlightedId = hoveredId ?? activeId;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.nav
            aria-label={t.navbar.ariaLabel}
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: PRO_EASE }}
            className={`mt-3 flex items-center justify-between rounded-2xl border transition-all duration-300 ${
              isScrolled
                ? "border-white/12 bg-slate-950/80 px-4 py-2.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:px-5"
                : "border-white/8 bg-slate-950/45 px-4 py-3.5 backdrop-blur-md sm:px-6"
            }`}
          >
            {/* Brand */}
            <a
              href="#inicio"
              onClick={() => setActiveId("inicio")}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <motion.span
                whileHover={{ rotate: 12, scale: 1.08 }}
                transition={PRO_SPRING}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-600 text-slate-950 shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)]"
              >
                <Sparkles className="h-4 w-4 stroke-[2.4]" />
              </motion.span>
              <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
                {siteConfig.brand.name}
                <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                  {siteConfig.brand.accentSuffix}
                </span>
              </span>
            </a>

            {/* Desktop navigation */}
            <ul
              className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] p-1 md:flex"
              onMouseLeave={() => setHoveredId(null)}
            >
              {siteConfig.navLinks.map((link) => {
                const isActive = highlightedId === link.id;
                return (
                  <li key={link.id} className="relative">
                    <a
                      href={link.href}
                      onMouseEnter={() => setHoveredId(link.id)}
                      onFocus={() => setHoveredId(link.id)}
                      onClick={() => setActiveId(link.id)}
                      className={`relative z-10 block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                        isActive ? "text-white" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={PRO_SPRING}
                          className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)]"
                        />
                      )}
                      {t.navbar.links[link.id]}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop Language Switcher + CTA + Mobile Toggle */}
            <div className="flex items-center gap-2.5">
              <div className="hidden sm:block">
                <LanguageSwitcher layoutGroup="desktop" />
              </div>

              <motion.a
                href={siteConfig.cta.href}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={PRO_SPRING}
                className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)] transition-shadow hover:shadow-[0_0_32px_-4px_rgba(139,92,246,0.7)] sm:inline-flex"
              >
                {t.navbar.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <motion.button
                type="button"
                aria-label={
                  mobileOpen ? t.navbar.closeMenuAria : t.navbar.openMenuAria
                }
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                whileTap={{ scale: 0.92 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.nav>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-slate-950/92 backdrop-blur-2xl md:hidden"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: PRO_EASE }}
              className="flex h-full flex-col justify-between px-6 pt-28 pb-10"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {t.navbar.mobileMenuAria}
                  </span>
                  <LanguageSwitcher layoutGroup="mobile" />
                </div>

                <nav
                  aria-label={t.navbar.mobileMenuAria}
                  className="flex flex-col gap-3"
                >
                  {siteConfig.navLinks.map((link, index) => {
                    const isActive = activeId === link.id;
                    return (
                      <motion.a
                        key={link.id}
                        href={link.href}
                        onClick={() => {
                          setActiveId(link.id);
                          setMobileOpen(false);
                        }}
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{
                          delay: 0.05 + index * 0.05,
                          duration: 0.35,
                          ease: PRO_EASE,
                        }}
                        className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-medium transition-colors ${
                          isActive
                            ? "border-cyan-400/40 bg-cyan-500/10 text-white"
                            : "border-white/8 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        <span>{t.navbar.links[link.id]}</span>
                        <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                      </motion.a>
                    );
                  })}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.35, ease: PRO_EASE }}
                className="space-y-4"
              >
                <a
                  href={siteConfig.cta.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-4 text-base font-semibold text-slate-950 shadow-lg"
                >
                  {t.navbar.ctaLabel}
                  <ArrowUpRight className="h-5 w-5" />
                </a>
                <p className="text-center text-xs text-slate-400">
                  {siteConfig.brand.email} • {siteConfig.whatsapp.displayPhone}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
