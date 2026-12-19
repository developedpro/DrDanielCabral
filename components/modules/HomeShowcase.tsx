"use client";

import { motion } from "motion/react";
import {
  ArrowDownRight,
  BriefcaseBusiness,
  FileText,
  Handshake,
  Layers,
  Scale,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import type { ModuleCardTranslation } from "@/config/translations";
import { useTranslation } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import {
  GlowCard,
  PRO_EASE,
  PRO_SPRING,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const cardMeta: Record<
  ModuleCardTranslation["id"],
  {
    icon: typeof Scale;
    accent: string;
    href: string;
    external?: boolean;
  }
> = {
  navbar: {
    icon: Scale,
    accent: "from-amber-400/20 to-amber-500/10 text-amber-300 border-amber-400/25",
    href: "#inicio",
  },
  whatsapp: {
    icon: BriefcaseBusiness,
    accent:
      "from-emerald-400/20 to-teal-500/10 text-emerald-300 border-emerald-400/25",
    href: "#contacto",
  },
  maps: {
    icon: Handshake,
    accent:
      "from-amber-400/20 to-amber-500/10 text-amber-300 border-amber-400/25",
    href: "#ubicacion",
  },
  footer: {
    icon: FileText,
    accent: "from-amber-400/20 to-amber-500/10 text-amber-300 border-amber-400/25",
    href: "#contacto",
  },
};

export function HomeShowcase() {
  const { t } = useTranslation();

  return (
    <>
      {/* Hero Section */}
      <section
        id="inicio"
        className="bg-grid-pattern relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
      >
        {/* Ambient animated aura */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-12 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-500/20 to-amber-400/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: PRO_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              {t.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: PRO_EASE }}
              className="mt-6 font-serif text-4xl font-normal tracking-tight text-white sm:text-6xl sm:leading-[1.08]"
            >
              {t.hero.titleStart}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 bg-clip-text text-transparent">
                {t.hero.titleAccent}
              </span>
              {t.hero.titleEnd}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: PRO_EASE }}
              className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: PRO_EASE }}
              className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
            >
              <motion.a
                href="#modulos"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={PRO_SPRING}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_-6px_rgba(214,173,39,0.45)] sm:w-auto"
              >
                <Layers className="h-4 w-4" />
                {t.hero.primaryCta}
              </motion.a>

              <motion.a
                href={buildWhatsAppUrl(
                  siteConfig.whatsapp.phone,
                  t.whatsapp.defaultMessage
                )}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={PRO_SPRING}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-200 backdrop-blur-md transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t.hero.secondaryCta}
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Legal services section */}
      <section
        id="modulos"
        className="scroll-mt-28 py-16 sm:py-24"
        aria-labelledby="modulos-titulo"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-300 uppercase">
              {t.showcase.badge}
            </span>
            <h2
              id="modulos-titulo"
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {t.showcase.title}
            </h2>
            <p className="mt-3 text-base text-slate-400">
              {t.showcase.subtitle}
            </p>
          </Reveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.showcase.cards.map((card) => {
              const meta = cardMeta[card.id];
              const Icon = meta.icon;
              const resolvedHref =
                card.id === "whatsapp"
                  ? buildWhatsAppUrl(
                      siteConfig.whatsapp.phone,
                      t.whatsapp.defaultMessage
                    )
                  : meta.href;
              const isExternal = card.id === "whatsapp";

              return (
                <StaggerItem key={card.id}>
                  <GlowCard className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br ${meta.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300">
                          {card.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-xl font-medium text-white">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {card.description}
                      </p>
                    </div>

                    <a
                      href={resolvedHref}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200"
                    >
                      {t.showcase.viewModuleLabel}
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </a>
                  </GlowCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
