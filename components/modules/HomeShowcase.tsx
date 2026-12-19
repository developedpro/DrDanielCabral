"use client";

import { motion } from "motion/react";
import {
  ArrowDownRight,
  Compass,
  Layers,
  MapPinned,
  MessageSquare,
  Share2,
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
    icon: typeof Compass;
    accent: string;
    href: string;
    external?: boolean;
  }
> = {
  navbar: {
    icon: Compass,
    accent: "from-cyan-400/20 to-sky-500/10 text-cyan-300 border-cyan-400/25",
    href: "#inicio",
  },
  whatsapp: {
    icon: MessageSquare,
    accent:
      "from-emerald-400/20 to-teal-500/10 text-emerald-300 border-emerald-400/25",
    href: "#contacto",
  },
  maps: {
    icon: MapPinned,
    accent:
      "from-violet-400/20 to-purple-500/10 text-violet-300 border-violet-400/25",
    href: "#ubicacion",
  },
  footer: {
    icon: Share2,
    accent: "from-pink-400/20 to-rose-500/10 text-pink-300 border-pink-400/25",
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
          className="pointer-events-none absolute top-12 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-emerald-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: PRO_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              {t.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: PRO_EASE }}
              className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.08]"
            >
              {t.hero.titleStart}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_-6px_rgba(34,211,238,0.65)] sm:w-auto"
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

      {/* Modules Grid Section */}
      <section
        id="modulos"
        className="scroll-mt-28 py-16 sm:py-24"
        aria-labelledby="modulos-titulo"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-violet-300 uppercase">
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

                      <h3 className="mt-5 text-lg font-semibold text-white">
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
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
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
