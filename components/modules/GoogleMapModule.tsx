"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Moon,
  Navigation,
  Phone,
  Sun,
} from "lucide-react";
import {
  buildGoogleMapsEmbedUrl,
  buildWhatsAppUrl,
  siteConfig,
} from "@/lib/site-config";
import { useTranslation } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { PRO_SPRING, Reveal } from "@/components/ui/MotionPrimitives";

export function GoogleMapModule() {
  const { locale, t } = useTranslation();
  const [mapLoaded, setMapLoaded] = useState(false);
  const [darkMap, setDarkMap] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullAddress = `${t.map.address}, ${t.map.city}`;
  const embedUrl = buildGoogleMapsEmbedUrl(locale);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  }

  return (
    <section
      id="ubicacion"
      className="relative scroll-mt-28 py-20 sm:py-28"
      aria-labelledby="ubicacion-titulo"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-cyan-300 uppercase">
            <MapPin className="h-3.5 w-3.5" />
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
          {/* Interactive Map Frame */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-slate-950/90 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)]">
              {/* Map Header Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-3xl border-b border-white/10 bg-slate-900/75 px-4 py-3 sm:px-5">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                  <span>{t.map.placeName}</span>
                </div>

                <motion.button
                  type="button"
                  onClick={() => setDarkMap((prev) => !prev)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  transition={PRO_SPRING}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  {darkMap ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-300" />
                      {t.map.lightModeLabel}
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-cyan-300" />
                      {t.map.darkModeLabel}
                    </>
                  )}
                </motion.button>
              </div>

              {/* Map Viewport */}
              <div className="relative h-[340px] w-full rounded-b-3xl bg-slate-900 sm:h-[400px]">
                <AnimatePresence>
                  {!mapLoaded && (
                    <motion.div
                      key="map-skeleton"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-b-3xl bg-slate-900/95"
                    >
                      <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
                      <p className="text-xs font-medium text-slate-400">
                        {t.map.loadingText}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <iframe
                  title={`${t.map.iframeTitlePrefix}: ${t.map.placeName}`}
                  src={embedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                  className={`block h-full w-full rounded-b-3xl border-0 ${
                    darkMap ? "map-dark-filter" : ""
                  }`}
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Location Info Card */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                    {t.map.contactHeading}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-white">
                    {t.map.placeName}
                  </h3>
                </div>

                <div className="space-y-4">
                  {/* Address + Copy button */}
                  <div className="flex items-start justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                      <div>
                        <p className="text-sm font-medium text-white">
                          {t.map.address}
                        </p>
                        <p className="text-xs text-slate-400">{t.map.city}</p>
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleCopyAddress}
                      whileTap={{ scale: 0.9 }}
                      aria-label={t.map.copyAriaLabel}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            className="inline-flex items-center gap-1 text-emerald-300"
                          >
                            <Check className="h-3.5 w-3.5" />
                            {t.map.copiedLabel}
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            className="inline-flex items-center gap-1"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            {t.map.copyLabel}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>

                  {/* Hours */}
                  <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <Clock className="h-5 w-5 shrink-0 text-violet-400" />
                    <div>
                      <p className="text-xs text-slate-400">
                        {t.map.hoursLabel}
                      </p>
                      <p className="text-sm font-medium text-white">
                        {t.map.hours}
                      </p>
                    </div>
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                      <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="truncate text-xs font-medium text-slate-200">
                        {siteConfig.location.phone}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                      <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                      <span className="truncate text-xs font-medium text-slate-200">
                        {siteConfig.location.email}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <motion.a
                  href={siteConfig.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={PRO_SPRING}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)]"
                >
                  <Navigation className="h-4 w-4" />
                  {t.map.directionsLabel}
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </motion.a>

                <motion.a
                  href={buildWhatsAppUrl(
                    siteConfig.whatsapp.phone,
                    t.map.visitPrefillMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={PRO_SPRING}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-200 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {t.map.visitLabel}
                </motion.a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
