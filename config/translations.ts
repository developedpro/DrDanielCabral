export type Locale = "es" | "en";

export interface ModuleCardTranslation {
  id: "navbar" | "whatsapp" | "maps" | "footer";
  title: string;
  description: string;
  badge: string;
}

export interface TranslationDictionary {
  navbar: {
    ariaLabel: string;
    mobileMenuAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    links: {
      inicio: string;
      modulos: string;
      ubicacion: string;
      contacto: string;
    };
    ctaLabel: string;
    languageToggleAria: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  showcase: {
    badge: string;
    title: string;
    subtitle: string;
    viewModuleLabel: string;
    cards: ModuleCardTranslation[];
  };
  map: {
    badge: string;
    title: string;
    subtitle: string;
    contactHeading: string;
    placeName: string;
    address: string;
    city: string;
    hoursLabel: string;
    hours: string;
    loadingText: string;
    darkModeLabel: string;
    lightModeLabel: string;
    copyLabel: string;
    copiedLabel: string;
    copyAriaLabel: string;
    directionsLabel: string;
    visitLabel: string;
    visitPrefillMessage: string;
    iframeTitlePrefix: string;
  };
  whatsapp: {
    fabPrompt: string;
    openAria: string;
    closeAria: string;
    popoverAria: string;
    closeWindowAria: string;
    agentName: string;
    statusText: string;
    welcomeMessage: string;
    defaultMessage: string;
    placeholder: string;
    inputAria: string;
    sendLabel: string;
    quickSuggestions: [string, string, string];
  };
  footer: {
    description: string;
    navHeading: string;
    socialsHeading: string;
    socialsSubtitle: string;
    whatsappHandle: string;
    rightsReserved: string;
    backToTopLabel: string;
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  es: {
    navbar: {
      ariaLabel: "Navegación principal",
      mobileMenuAria: "Menú móvil",
      openMenuAria: "Abrir menú",
      closeMenuAria: "Cerrar menú",
      links: {
        inicio: "Inicio",
        modulos: "Módulos",
        ubicacion: "Ubicación",
        contacto: "Contacto",
      },
      ctaLabel: "Cotizar ahora",
      languageToggleAria: "Cambiar idioma entre Español e Inglés",
    },
    hero: {
      badge: "Next.js 16 • Motion • Bilingüe ES/EN",
      titleStart: "Módulos web ",
      titleAccent: "con animaciones pro",
      titleEnd: " listos para producción",
      description:
        "Arquitectura moderna en Next.js con componentes interactivos, micro-interacciones fluidas, soporte bilingüe y enfoque en conversión.",
      primaryCta: "Explorar módulos",
      secondaryCta: "Contactar por WhatsApp",
    },
    showcase: {
      badge: "Arquitectura Modular",
      title: "Cada bloque diseñado al detalle",
      subtitle:
        "Componentes independientes, tipados en TypeScript, bilingües y configurables desde un único repositorio central.",
      viewModuleLabel: "Ver módulo",
      cards: [
        {
          id: "navbar",
          title: "Navbar Glassmorphic",
          description:
            "Barra fija reactiva al scroll, barra de progreso, selector ES/EN, indicador pill con layoutId y menú móvil fluido.",
          badge: "Navegación",
        },
        {
          id: "whatsapp",
          title: "Botón WhatsApp Pro",
          description:
            "Botón flotante con pulso ambiental, mini chat interactivo con sugerencias rápidas y enlace directo a WhatsApp.",
          badge: "Conversión",
        },
        {
          id: "maps",
          title: "Módulo Google Maps",
          description:
            "Mapa embebido sin API Key con selector de tema claro/oscuro, skeleton de carga, copiar dirección y cómo llegar.",
          badge: "Ubicación",
        },
        {
          id: "footer",
          title: "Footer & Redes Sociales",
          description:
            "Pie de página modular con entrada escalonada, botones sociales con glow por marca, tooltips y retorno suave arriba.",
          badge: "Comunidad",
        },
      ],
    },
    map: {
      badge: "Nuestra Ubicación",
      title: "Encuéntranos fácilmente",
      subtitle:
        "Visítanos en nuestras oficinas o coordina una reunión presencial o virtual con nuestro equipo.",
      contactHeading: "Información de contacto",
      placeName: "GeekDigital Hub — Centro",
      address: "Av. Corrientes 1250, Piso 8",
      city: "C1043AAZ, Buenos Aires, Argentina",
      hoursLabel: "Horario de atención",
      hours: "Lun a Vie: 09:00 – 18:30 hs",
      loadingText: "Cargando mapa interactivo...",
      darkModeLabel: "Mapa oscuro",
      lightModeLabel: "Mapa claro",
      copyLabel: "Copiar",
      copiedLabel: "Copiado",
      copyAriaLabel: "Copiar dirección",
      directionsLabel: "Cómo llegar",
      visitLabel: "Coordinar visita",
      visitPrefillMessage:
        "Hola, quiero coordinar una visita a GeekDigital Hub — Centro.",
      iframeTitlePrefix: "Mapa de ubicación",
    },
    whatsapp: {
      fabPrompt: "¿Hablamos por WhatsApp?",
      openAria: "Abrir chat de WhatsApp",
      closeAria: "Cerrar chat de WhatsApp",
      popoverAria: "Asistente rápido de WhatsApp",
      closeWindowAria: "Cerrar ventana de WhatsApp",
      agentName: "Equipo GeekDigital",
      statusText: "En línea • Responde en minutos",
      welcomeMessage:
        "¡Hola! ¿En qué podemos ayudarte hoy? Escríbenos y te asesoramos por WhatsApp.",
      defaultMessage:
        "Hola, vengo desde la web y me gustaría recibir más información.",
      placeholder: "Escribe tu consulta...",
      inputAria: "Mensaje para WhatsApp",
      sendLabel: "Iniciar chat en WhatsApp",
      quickSuggestions: [
        "Quiero solicitar una cotización",
        "Consultar disponibilidad y horarios",
        "Soporte técnico / proyecto web",
      ],
    },
    footer: {
      description:
        "Arquitectura moderna en Next.js con componentes interactivos, micro-interacciones fluidas y enfoque en conversión.",
      navHeading: "Navegación",
      socialsHeading: "Redes Sociales",
      socialsSubtitle:
        "Conecta con nosotros y sigue nuestras últimas novedades.",
      whatsappHandle: "Chat directo",
      rightsReserved: "Todos los derechos reservados.",
      backToTopLabel: "Volver arriba",
    },
  },
  en: {
    navbar: {
      ariaLabel: "Primary navigation",
      mobileMenuAria: "Mobile menu",
      openMenuAria: "Open menu",
      closeMenuAria: "Close menu",
      links: {
        inicio: "Home",
        modulos: "Modules",
        ubicacion: "Location",
        contacto: "Contact",
      },
      ctaLabel: "Get a quote",
      languageToggleAria: "Switch language between Spanish and English",
    },
    hero: {
      badge: "Next.js 16 • Motion • Bilingual ES/EN",
      titleStart: "Web modules ",
      titleAccent: "with pro animations",
      titleEnd: " ready for production",
      description:
        "Modern Next.js architecture featuring interactive components, smooth micro-interactions, bilingual support, and conversion focus.",
      primaryCta: "Explore modules",
      secondaryCta: "Chat on WhatsApp",
    },
    showcase: {
      badge: "Modular Architecture",
      title: "Every block crafted with precision",
      subtitle:
        "Independent, type-safe TypeScript components with full bilingual support managed from a single central configuration.",
      viewModuleLabel: "View module",
      cards: [
        {
          id: "navbar",
          title: "Glassmorphic Navbar",
          description:
            "Scroll-reactive sticky bar, reading progress indicator, ES/EN switcher, animated layoutId pill, and smooth mobile drawer.",
          badge: "Navigation",
        },
        {
          id: "whatsapp",
          title: "Pro WhatsApp Button",
          description:
            "Floating action button with ambient pulse, interactive mini chat with quick suggestions, and direct WhatsApp link.",
          badge: "Conversion",
        },
        {
          id: "maps",
          title: "Google Maps Module",
          description:
            "Zero-API-key embedded map with light/dark theme toggle, loading skeleton, copy-address feedback, and directions CTA.",
          badge: "Location",
        },
        {
          id: "footer",
          title: "Footer & Social Media",
          description:
            "Modular footer with staggered reveals, brand-glow social buttons, animated tooltips, and smooth scroll-to-top action.",
          badge: "Community",
        },
      ],
    },
    map: {
      badge: "Our Location",
      title: "Find us with ease",
      subtitle:
        "Visit us at our offices or schedule an in-person or virtual meeting with our team.",
      contactHeading: "Contact information",
      placeName: "GeekDigital Hub — Downtown",
      address: "1250 Corrientes Ave, 8th Floor",
      city: "C1043AAZ, Buenos Aires, Argentina",
      hoursLabel: "Business hours",
      hours: "Mon to Fri: 09:00 AM – 06:30 PM",
      loadingText: "Loading interactive map...",
      darkModeLabel: "Dark map",
      lightModeLabel: "Light map",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copyAriaLabel: "Copy address",
      directionsLabel: "Get directions",
      visitLabel: "Schedule visit",
      visitPrefillMessage:
        "Hi! I would like to schedule a visit to GeekDigital Hub — Downtown.",
      iframeTitlePrefix: "Location map",
    },
    whatsapp: {
      fabPrompt: "Chat on WhatsApp?",
      openAria: "Open WhatsApp chat",
      closeAria: "Close WhatsApp chat",
      popoverAria: "WhatsApp quick assistant",
      closeWindowAria: "Close WhatsApp window",
      agentName: "GeekDigital Team",
      statusText: "Online • Replies in minutes",
      welcomeMessage:
        "Hi there! How can we help you today? Send us a message and we will assist you on WhatsApp.",
      defaultMessage:
        "Hi, I am reaching out from the website and would like more information.",
      placeholder: "Type your message...",
      inputAria: "Message for WhatsApp",
      sendLabel: "Start WhatsApp chat",
      quickSuggestions: [
        "I would like to request a quote",
        "Check availability and hours",
        "Technical support / web project",
      ],
    },
    footer: {
      description:
        "Modern Next.js architecture featuring interactive components, smooth micro-interactions, bilingual support, and conversion focus.",
      navHeading: "Navigation",
      socialsHeading: "Social Media",
      socialsSubtitle: "Connect with us and follow our latest updates.",
      whatsappHandle: "Direct chat",
      rightsReserved: "All rights reserved.",
      backToTopLabel: "Back to top",
    },
  },
};
