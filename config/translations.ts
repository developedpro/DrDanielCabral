export type Locale = "es" | "en";

export interface ModuleCardTranslation {
  id: "navbar" | "whatsapp" | "maps" | "footer";
  title: string;
  description: string;
  badge: string;
}

export interface TranslationDictionary {
  navbar: {
    ariaLabel: string; mobileMenuAria: string; openMenuAria: string; closeMenuAria: string;
    links: { inicio: string; modulos: string; ubicacion: string; contacto: string };
    ctaLabel: string; languageToggleAria: string;
  };
  hero: { badge: string; titleStart: string; titleAccent: string; titleEnd: string; description: string; primaryCta: string; secondaryCta: string };
  showcase: { badge: string; title: string; subtitle: string; viewModuleLabel: string; cards: ModuleCardTranslation[] };
  map: {
    badge: string; title: string; subtitle: string; contactHeading: string; placeName: string;
    address: string; city: string; hoursLabel: string; hours: string; loadingText: string;
    darkModeLabel: string; lightModeLabel: string; copyLabel: string; copiedLabel: string;
    copyAriaLabel: string; directionsLabel: string; visitLabel: string; visitPrefillMessage: string;
    iframeTitlePrefix: string;
  };
  whatsapp: {
    fabPrompt: string; openAria: string; closeAria: string; popoverAria: string; closeWindowAria: string;
    agentName: string; statusText: string; welcomeMessage: string; defaultMessage: string; placeholder: string;
    inputAria: string; sendLabel: string; quickSuggestions: [string, string, string];
  };
  footer: { description: string; navHeading: string; socialsHeading: string; socialsSubtitle: string; whatsappHandle: string; rightsReserved: string; backToTopLabel: string };
}

export const translations: Record<Locale, TranslationDictionary> = {
  es: {
    navbar: {
      ariaLabel: "Navegación principal", mobileMenuAria: "Menú móvil", openMenuAria: "Abrir menú", closeMenuAria: "Cerrar menú",
      links: { inicio: "Inicio", modulos: "Servicios", ubicacion: "Consulta", contacto: "Contacto" },
      ctaLabel: "Solicitar consulta", languageToggleAria: "Cambiar idioma entre español e inglés",
    },
    hero: {
      badge: "Abogado | Asesoramiento jurídico",
      titleStart: "Daniel A. Cabral",
      titleAccent: " | Abogado",
      titleEnd: "",
      description: "Asesoramiento jurídico claro y atención personalizada para acompañarte en cada decisión.",
      primaryCta: "Conocer servicios", secondaryCta: "Consultar por WhatsApp",
    },
    showcase: {
      badge: "Áreas de asesoramiento", title: "Estrategia y acompañamiento jurídico",
      subtitle: "Un enfoque directo y personalizado para analizar tu situación y definir los próximos pasos.",
      viewModuleLabel: "Consultar",
      cards: [
        { id: "navbar", title: "Asesoramiento jurídico", description: "Análisis de tu situación y orientación clara sobre las alternativas disponibles.", badge: "Orientación" },
        { id: "whatsapp", title: "Estrategia legal", description: "Evaluación del caso y planificación de los pasos a seguir según tus objetivos.", badge: "Estrategia" },
        { id: "maps", title: "Negociación y acuerdos", description: "Acompañamiento en conversaciones y búsqueda de soluciones acordadas.", badge: "Acuerdos" },
        { id: "footer", title: "Representación", description: "Asistencia y representación jurídica con comunicación directa durante el proceso.", badge: "Defensa" },
      ],
    },
    map: {
      badge: "Contacto", title: "Coordinemos una consulta",
      subtitle: "Comunícate para conversar sobre tu situación y coordinar una primera consulta.",
      contactHeading: "Estudio jurídico", placeName: "Daniel A. Cabral",
      address: "Atención con cita previa", city: "Modalidad a convenir",
      hoursLabel: "Disponibilidad", hours: "A coordinar",
      loadingText: "Cargando mapa...", darkModeLabel: "Mapa oscuro", lightModeLabel: "Mapa claro",
      copyLabel: "Copiar", copiedLabel: "Copiado", copyAriaLabel: "Copiar datos de contacto",
      directionsLabel: "Ver ubicación", visitLabel: "Solicitar consulta",
      visitPrefillMessage: "Hola, quisiera coordinar una consulta con Daniel A. Cabral.",
      iframeTitlePrefix: "Ubicación del estudio",
    },
    whatsapp: {
      fabPrompt: "¿Coordinamos una consulta?", openAria: "Abrir chat de WhatsApp", closeAria: "Cerrar chat de WhatsApp",
      popoverAria: "Asistente de WhatsApp", closeWindowAria: "Cerrar ventana de WhatsApp",
      agentName: "Daniel A. Cabral", statusText: "Consultas por WhatsApp",
      welcomeMessage: "Hola. Contame brevemente en qué puedo ayudarte y me pondré en contacto para coordinar una consulta.",
      defaultMessage: "Hola, quisiera realizar una consulta jurídica.", placeholder: "Escribí tu consulta...",
      inputAria: "Mensaje para WhatsApp", sendLabel: "Continuar en WhatsApp",
      quickSuggestions: ["Quisiera coordinar una consulta", "Necesito asesoramiento jurídico", "Quiero consultar por mi caso"],
    },
    footer: {
      description: "Asesoramiento jurídico claro, trato directo y acompañamiento personalizado.",
      navHeading: "Navegación", socialsHeading: "Contacto directo",
      socialsSubtitle: "Escribí para coordinar una consulta.", whatsappHandle: "WhatsApp",
      rightsReserved: "Todos los derechos reservados.", backToTopLabel: "Volver arriba",
    },
  },
  en: {
    navbar: {
      ariaLabel: "Primary navigation", mobileMenuAria: "Mobile menu", openMenuAria: "Open menu", closeMenuAria: "Close menu",
      links: { inicio: "Home", modulos: "Services", ubicacion: "Consultation", contacto: "Contact" },
      ctaLabel: "Request a consultation", languageToggleAria: "Switch between Spanish and English",
    },
    hero: {
      badge: "Attorney | Legal counsel", titleStart: "Daniel A. Cabral", titleAccent: " | Attorney", titleEnd: "",
      description: "Clear legal guidance and personal attention to support you through every decision.",
      primaryCta: "Explore services", secondaryCta: "Ask on WhatsApp",
    },
    showcase: {
      badge: "Legal counsel", title: "Strategy and legal support",
      subtitle: "A direct, personal approach to understand your situation and define the next steps.", viewModuleLabel: "Ask about this",
      cards: [
        { id: "navbar", title: "Legal advice", description: "Review of your situation and clear guidance on available options.", badge: "Guidance" },
        { id: "whatsapp", title: "Legal strategy", description: "Case assessment and planning next steps around your goals.", badge: "Strategy" },
        { id: "maps", title: "Negotiation and agreements", description: "Support in discussions and pursuing agreed solutions.", badge: "Agreements" },
        { id: "footer", title: "Representation", description: "Legal assistance and representation with direct communication throughout.", badge: "Defense" },
      ],
    },
    map: {
      badge: "Contact", title: "Let's arrange a consultation",
      subtitle: "Get in touch to discuss your situation and arrange an initial consultation.",
      contactHeading: "Law office", placeName: "Daniel A. Cabral", address: "By appointment",
      city: "Format to be arranged", hoursLabel: "Availability", hours: "By arrangement",
      loadingText: "Loading map...", darkModeLabel: "Dark map", lightModeLabel: "Light map",
      copyLabel: "Copy", copiedLabel: "Copied", copyAriaLabel: "Copy contact details",
      directionsLabel: "View location", visitLabel: "Request a consultation",
      visitPrefillMessage: "Hello, I would like to arrange a consultation with Daniel A. Cabral.",
      iframeTitlePrefix: "Office location",
    },
    whatsapp: {
      fabPrompt: "Arrange a consultation?", openAria: "Open WhatsApp chat", closeAria: "Close WhatsApp chat",
      popoverAria: "WhatsApp assistant", closeWindowAria: "Close WhatsApp window", agentName: "Daniel A. Cabral",
      statusText: "WhatsApp consultations", welcomeMessage: "Hello. Briefly tell me how I can help and I will get in touch to arrange a consultation.",
      defaultMessage: "Hello, I would like to ask a legal question.", placeholder: "Write your message...",
      inputAria: "Message for WhatsApp", sendLabel: "Continue on WhatsApp",
      quickSuggestions: ["I would like to arrange a consultation", "I need legal advice", "I have a question about my case"],
    },
    footer: {
      description: "Clear legal guidance, direct communication and personal support.", navHeading: "Navigation",
      socialsHeading: "Direct contact", socialsSubtitle: "Send a message to arrange a consultation.",
      whatsappHandle: "WhatsApp", rightsReserved: "All rights reserved.", backToTopLabel: "Back to top",
    },
  },
};
