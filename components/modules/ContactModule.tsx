"use client";

import { ArrowUpRight, Phone, Scale } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";
import { useTranslation } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ContactModule() {
  const { t } = useTranslation();
  const consultationUrl = buildWhatsAppUrl(
    siteConfig.whatsapp.phone,
    t.map.visitPrefillMessage
  );

  return (
    <section
      id="ubicacion"
      className="relative scroll-mt-28 py-20 sm:py-28"
      aria-labelledby="ubicacion-titulo"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-300 uppercase">
            <Scale className="h-3.5 w-3.5" />
            {t.map.badge}
          </span>
          <h2
            id="ubicacion-titulo"
            className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {t.map.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {t.map.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-7">
            <div className="glass-panel flex h-full min-h-[340px] flex-col items-start justify-center rounded-3xl p-8 sm:min-h-[400px] sm:p-12">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-500/10 text-amber-300">
                <Scale className="h-7 w-7" />
              </span>
              <p className="mt-8 text-xs font-semibold tracking-[0.22em] text-amber-300 uppercase">
                {t.map.contactHeading}
              </p>
              <h3 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
                {t.map.placeName}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.map.address}. {t.map.city}.
              </p>
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(214,173,39,0.35)] transition-transform hover:scale-[1.02]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t.map.visitLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  {t.map.contactHeading}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-white">
                  {t.map.placeName}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {t.map.hoursLabel}: {t.map.hours}
                </p>
                <a
                  href={`tel:${siteConfig.location.phone.replace(/[^+\d]/g, "")}`}
                  className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm font-medium text-slate-200 transition-colors hover:border-amber-400/30"
                >
                  <Phone className="h-4 w-4 text-amber-300" />
                  {siteConfig.location.phone}
                </a>
              </div>
              <p className="mt-8 text-xs leading-relaxed text-slate-500">
                {t.footer.description}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
