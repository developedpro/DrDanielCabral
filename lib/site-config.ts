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
    name: "Daniel A. Cabral",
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
    phone: "5493884140574",
    displayPhone: "+54 9 388 4140574",
  },
  location: {
    phone: "+54 9 388 4140574",
  },
  socials: [
    {
      id: "whatsapp",
      name: "WhatsApp",
      handle: "Chat directo",
      href: "https://wa.me/5493884140574",
      glowClass: "hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.65)]",
      hoverRingClass: "hover:border-emerald-400/50 hover:text-emerald-300 hover:bg-emerald-500/15",
    },
  ] satisfies SocialLinkItem[],
};

export function buildWhatsAppUrl(phone: string, message: string): string {
  const sanitizedPhone = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}
