import type { Locale } from "@/config/translations";

export type SocialPlatformId =
  | "instagram"
  | "facebook"
  | "linkedin"
  | "x"
  | "youtube"
  | "tiktok"
  | "whatsapp";

export type NavLinkKey = "inicio" | "modulos" | "ubicacion" | "contacto";

export interface NavLinkItem {
  id: NavLinkKey;
  href: string;
}

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  handle: string;
  href: string;
  glowClass: string;
  hoverRingClass: string;
}

/**
 * Configuración estructural centralizada (datos de marca, rutas, contacto y enlaces).
 * Los textos traducibles por módulo viven en `config/translations.ts`.
 */
export const siteConfig = {
  brand: {
    name: "GeekDigital",
    accentSuffix: ".studio",
    email: "cursosdevelop@gmail.com",
    copyrightYear: 2026,
  },
  navLinks: [
    { id: "inicio", href: "#inicio" },
    { id: "modulos", href: "#modulos" },
    { id: "ubicacion", href: "#ubicacion" },
    { id: "contacto", href: "#contacto" },
  ] satisfies NavLinkItem[],
  cta: {
    href: "#contacto",
  },
  whatsapp: {
    /** Número en formato internacional sin '+' ni espacios (ej: 5491112345678) */
    phone: "5493884671807",
    displayPhone: "+54 9 388 4671807",
  },
  location: {
    phone: "+54 9 388 4671807",
    email: "cursosdevelop@gmail.com",
    coordinates: "-34.603722,-58.381592",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=-34.603722,-58.381592",
  },
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "Developed Pro",
      href: "https://www.instagram.com/cristianv_carp?evlk=MTFleDRhaGw4Y252bA==",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(236,72,153,0.6)]",
      hoverRingClass:
        "hover:border-pink-400/50 hover:text-pink-300 hover:bg-pink-500/15",
    },
    {
      id: "facebook",
      name: "Facebook",
      handle: "Developed Pro",
      href: "https://www.facebook.com/share/1DmkzS7NaS/",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(59,130,246,0.6)]",
      hoverRingClass:
        "hover:border-blue-400/50 hover:text-blue-300 hover:bg-blue-500/15",
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      handle: "in/GeekDigital",
      href: "https://linkedin.com",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(14,165,233,0.6)]",
      hoverRingClass:
        "hover:border-sky-400/50 hover:text-sky-300 hover:bg-sky-500/15",
    },
    {
      id: "x",
      name: "X (Twitter)",
      handle: "@GeekDigital",
      href: "https://x.com",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(226,232,240,0.45)]",
      hoverRingClass:
        "hover:border-slate-300/50 hover:text-white hover:bg-white/15",
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "@GeekDigital",
      href: "https://youtube.com",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(239,68,68,0.6)]",
      hoverRingClass:
        "hover:border-red-400/50 hover:text-red-300 hover:bg-red-500/15",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@GeekDigital",
      href: "https://tiktok.com",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(45,212,191,0.55)]",
      hoverRingClass:
        "hover:border-teal-400/50 hover:text-teal-300 hover:bg-teal-500/15",
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      handle: "Chat directo",
      href: "https://wa.me/5491112345678",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.65)]",
      hoverRingClass:
        "hover:border-emerald-400/50 hover:text-emerald-300 hover:bg-emerald-500/15",
    },
  ] satisfies SocialLinkItem[],
};

export function buildWhatsAppUrl(phone: string, message: string): string {
  const sanitizedPhone = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsEmbedUrl(locale: Locale): string {
  return `https://maps.google.com/maps?q=${siteConfig.location.coordinates}&hl=${locale}&z=15&output=embed`;
}
