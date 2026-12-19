"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Send, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { useTranslation } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { PRO_EASE, PRO_SPRING } from "@/components/ui/MotionPrimitives";

export function WhatsAppButton() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState<string | null>(null);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState<
    number | null
  >(null);

  const activeMessage =
    customMessage !== null
      ? customMessage
      : selectedSuggestionIndex !== null
        ? t.whatsapp.quickSuggestions[selectedSuggestionIndex]
        : t.whatsapp.defaultMessage;

  const whatsappHref = buildWhatsAppUrl(
    siteConfig.whatsapp.phone,
    activeMessage.trim() || t.whatsapp.defaultMessage
  );

  return (
    <div className="fixed right-5 bottom-5 z-30 flex flex-col items-end gap-3 sm:right-7 sm:bottom-7">
      {/* Mini Chat Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label={t.whatsapp.popoverAria}
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.28, ease: PRO_EASE }}
            className="w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-3xl border border-emerald-400/30 bg-slate-950/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.92)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-emerald-500/25 via-emerald-500/15 to-emerald-500/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.55)]">
                  <WhatsAppIcon className="h-5 w-5" />
                  <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-slate-950 bg-emerald-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {t.whatsapp.agentName}
                  </p>
                  <p className="text-xs text-emerald-300/90">
                    {t.whatsapp.statusText}
                  </p>
                </div>
              </div>
              <motion.button
                type="button"
                aria-label={t.whatsapp.closeWindowAria}
                onClick={() => setIsOpen(false)}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={PRO_SPRING}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="space-y-4 p-5">
              <div className="rounded-2xl rounded-tl-sm border border-white/8 bg-white/[0.04] p-3.5 text-sm leading-relaxed text-slate-200">
                {t.whatsapp.welcomeMessage}
              </div>

              {/* Quick Suggestions */}
              <div className="flex flex-wrap gap-1.5">
                {t.whatsapp.quickSuggestions.map((suggestion, index) => {
                  const isSelected = activeMessage === suggestion;
                  return (
                    <motion.button
                      key={suggestion}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setCustomMessage(null);
                        setSelectedSuggestionIndex(index);
                      }}
                      className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                        isSelected
                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-emerald-400/35 hover:text-white"
                      }`}
                    >
                      {suggestion}
                    </motion.button>
                  );
                })}
              </div>

              {/* Editable message */}
              <div>
                <label htmlFor="wa-quick-message" className="sr-only">
                  {t.whatsapp.inputAria}
                </label>
                <textarea
                  id="wa-quick-message"
                  rows={2}
                  value={activeMessage}
                  onChange={(e) => {
                    setSelectedSuggestionIndex(null);
                    setCustomMessage(e.target.value);
                  }}
                  placeholder={t.whatsapp.placeholder}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none"
                />
              </div>

              {/* Action link */}
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={PRO_SPRING}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_-6px_rgba(16,185,129,0.75)] transition-shadow hover:shadow-[0_0_36px_-4px_rgba(16,185,129,0.9)]"
              >
                <Send className="h-4 w-4" />
                {t.whatsapp.sendLabel}
              </motion.a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <div className="flex items-center gap-3">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ delay: 0.9, duration: 0.4, ease: PRO_EASE }}
              className="hidden rounded-full border border-emerald-400/25 bg-slate-950/85 px-3.5 py-1.5 text-xs font-medium text-emerald-200 shadow-lg backdrop-blur-md transition-colors hover:border-emerald-400/50 sm:block"
            >
              {t.whatsapp.fabPrompt}
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          aria-label={isOpen ? t.whatsapp.closeAria : t.whatsapp.openAria}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          initial={{ opacity: 0, scale: 0.5, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, ...PRO_SPRING }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-slate-950 shadow-[0_12px_35px_-6px_rgba(16,185,129,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          {/* Ambient breathing pulse ring */}
          {!isOpen && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.45, 1.55], opacity: [0.55, 0.15, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute inset-0 rounded-full bg-emerald-400"
            />
          )}

          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="relative z-10"
              >
                <X className="h-6 w-6 stroke-[2.2]" />
              </motion.span>
            ) : (
              <motion.span
                key="wa"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="relative z-10"
              >
                <WhatsAppIcon className="h-7 w-7" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
