"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUp, Mail, Sparkles } from "lucide-react";
import { siteConfig, type SocialLinkItem } from "@/lib/site-config";
import { useTranslation } from "@/components/LanguageProvider";
import { SocialBrandIcon } from "@/components/icons/BrandIcons";
import {
  PRO_EASE,
  PRO_SPRING,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

function SocialButton({
  social,
  handleLabel,
}: {
  social: SocialLinkItem;
  handleLabel: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.16, ease: PRO_EASE }}
            className="pointer-events-none absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-xl border border-white/15 bg-slate-900/95 px-2.5 py-1 text-[11px] font-medium text-white shadow-xl backdrop-blur-md"
          >
            <span>{social.name}</span>
            <span className="ml-1.5 text-slate-400">{handleLabel}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${social.name} (${handleLabel})`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        whileHover={{ y: -4, scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={PRO_SPRING}
        className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200 ${social.hoverRingClass} ${social.glowClass}`}
      >
        <SocialBrandIcon id={social.id} className="h-5 w-5" />
      </motion.a>
    </div>
  );
}

export function Footer() {
  const { t } = useTranslation();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer
      id="contacto"
      className="relative mt-12 scroll-mt-24 border-t border-white/10 bg-slate-950/70 backdrop-blur-xl"
    >
      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <StaggerContainer className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <StaggerItem className="space-y-4 md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-600 text-slate-950">
                <Sparkles className="h-4 w-4 stroke-[2.4]" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">
                {siteConfig.brand.name}
                <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                  {siteConfig.brand.accentSuffix}
                </span>
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {t.footer.description}
            </p>

            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" />
              {siteConfig.brand.email}
            </a>
          </StaggerItem>

          {/* Navigation Column */}
          <StaggerItem className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              {t.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    <span>{t.navbar.links[link.id]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Social Media Module */}
          <StaggerItem className="md:col-span-4">
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                {t.footer.socialsHeading}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {t.footer.socialsSubtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {siteConfig.socials.map((social) => (
                  <SocialButton
                    key={social.id}
                    social={social}
                    handleLabel={
                      social.id === "whatsapp"
                        ? t.footer.whatsappHandle
                        : social.handle
                    }
                  />
                ))}
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Bottom Legal & Back to Top */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 pr-0 sm:flex-row sm:pr-56">
          <p className="text-xs text-slate-500">
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}
            {siteConfig.brand.accentSuffix}. {t.footer.rightsReserved}
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={PRO_SPRING}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
          >
            {t.footer.backToTopLabel}
            <ArrowUp className="h-3.5 w-3.5 text-cyan-300" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
