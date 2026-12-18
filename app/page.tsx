"use client";

import React, { useEffect, useMemo, useState } from "react";

type Lang = "en" | "es" | "pt";

interface ProjectItem {
  id: string;
  title: string;
  period: string;
  category: "AI & Automation" | "Operations & Support" | "Academic Apps";
  categoryLabel: string;
  summary: string;
  impact: string;
  stack: string[];
  githubUrl?: string;
  caseStudy: {
    challenge: string;
    solution: string;
    result: string;
  };
}

interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  tags: string[];
}

interface EducationEntry {
  title: string;
  institution: string;
  period: string;
  location: string;
}

interface SkillGroup {
  category: string;
  items: string[];
}

interface ServiceFront {
  title: string;
  question: string;
  desc: string;
  ctaLabel: string;
  href: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const AVATAR_SRC = "/moroni-avatar.jpeg";
const FALLBACK_CV_PDF_SRC = "/cv-moroni-silva.pdf";
const CV_PDF_BY_LANG: Record<Lang, string> = {
  es: "/cv-moroni-silva-es.pdf",
  en: "/cv-moroni-silva-en.pdf",
  pt: "/cv-moroni-silva-pt.pdf",
};
const LINKEDIN_URL = "https://www.linkedin.com/in/silva-moroni";
const GITHUB_PROFILE_URL = "https://github.com/moronikassio-prog";
const CONTACT_EMAIL = "moronikassio@gmail.com";
const CONTACT_PHONE = "+54 9 11 6660-8793";
const WHATSAPP_NUMBER = "5491166608793";
const WHATSAPP_GREETING: Record<Lang, string> = {
  es: "Hola Moroni, vi tu portafolio y me gustaría conversar.",
  en: "Hi Moroni, I saw your portfolio and would like to talk.",
  pt: "Olá Moroni, vi seu portfólio e gostaria de conversar.",
};
const whatsappUrl = (lang: Lang) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING[lang])}`;
const emailUrl = (lang: Lang) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    lang === "en" ? "Contact from your portfolio" : lang === "pt" ? "Contato pelo portfólio" : "Contacto desde tu portafolio"
  )}`;

const TYPING_KEYWORDS = [
  "Python",
  "Windows Server & AD",
  "ServiceNow",
  "AWS EC2 & Fleet Manager",
  "Flask & APIs",
  "Process Automation",
  "SQL & CRM",
];

function useTypewriter(words: string[], typingSpeed = 75, deletingSpeed = 40, pauseMs = 1400) {
  const [wordIndex, setWordIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex] ?? "";
    if (!isDeleting && subIndex === currentWord.length) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseMs);
      return () => clearTimeout(timeout);
    }
    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (isDeleting ? -1 : 1)),
      isDeleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [words, wordIndex, subIndex, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return words[wordIndex]?.slice(0, subIndex) ?? "";
}

function wantsDetail(q: string): boolean {
  return (
    q.includes("detalle") ||
    q.includes("detalles") ||
    q.includes("a fondo") ||
    q.includes("profund") ||
    q.includes("métrica") ||
    q.includes("metrica") ||
    q.includes("exacto") ||
    q.includes("detail") ||
    q.includes("details") ||
    q.includes("detalhe") ||
    q.includes("detalhes")
  );
}

function generateSmartCvAnswer(rawQuestion: string, lang: Lang): string {
  const q = rawQuestion.toLowerCase().trim();
  const detailed = wantsDetail(q);

  if (
    q.includes("nacional") ||
    q.includes("brasil") ||
    q.includes("brazil") ||
    q.includes("donde vive") ||
    q.includes("dónde vive") ||
    q.includes("buenos aires")
  ) {
    if (lang === "en") {
      return detailed
        ? "He is Brazilian, from Recife, Pernambuco. He moved to Buenos Aires in 2022 for volunteer service and still lives there today."
        : "He is Brazilian and currently lives in Buenos Aires, Argentina.";
    }
    if (lang === "pt") {
      return detailed
        ? "Ele é brasileiro, de Recife, Pernambuco. Mudou-se para Buenos Aires em 2022 para serviço voluntário e mora lá até hoje."
        : "Ele é brasileiro e mora em Buenos Aires, Argentina.";
    }
    return detailed
      ? "Es brasileño, de Recife, Pernambuco. Se mudó a Buenos Aires en 2022 por un servicio voluntario y sigue viviendo allí hoy."
      : "Es brasileño y actualmente vive en Buenos Aires, Argentina.";
  }

  if (q.includes("nació") || q.includes("nacio") || q.includes("born") || q.includes("nasceu") || q.includes("edad")) {
    return lang === "en"
      ? detailed
        ? "He was born in 2002 in Recife, Pernambuco, Brazil."
        : "He was born in 2002."
      : lang === "pt"
      ? detailed
        ? "Ele nasceu em 2002, em Recife, Pernambuco, Brasil."
        : "Ele nasceu em 2002."
      : detailed
      ? "Nació en 2002 en Recife, Pernambuco, Brasil."
      : "Nació en 2002.";
  }

  if (q.includes("secundar") || q.includes("high school") || q.includes("ensino m") || q.includes("ete") || q.includes("cícero")) {
    return lang === "en"
      ? "ETE Cícero Dias (technical high school, Multimedia Technician), Recife, Pernambuco, Brazil."
      : lang === "pt"
      ? "ETE Cícero Dias (escola técnica, Técnico em Multimídia), Recife, Pernambuco, Brasil."
      : "ETE Cícero Dias (escuela técnica, Técnico en Multimedia), Recife, Pernambuco, Brasil.";
  }

  if (q.includes("mba") || q.includes("phd") || q.includes("doctor") || q.includes("maestr")) {
    return lang === "en"
      ? "Currently pursuing a Bachelor of Information Technology at BYU-Pathway Worldwide / Ensign College; an MBA and a PhD are future goals."
      : lang === "pt"
      ? "Atualmente cursa o Bacharelado em Tecnologia da Informação na BYU-Pathway Worldwide / Ensign College; MBA e PhD são planos futuros."
      : "Actualmente cursa la Licenciatura en Tecnologías de la Información en BYU-Pathway Worldwide / Ensign College; un MBA y un PhD son metas futuras.";
  }

  if (q.includes("valor") || q.includes("value") || q.includes("obedien") || q.includes("respet") || q.includes("honest")) {
    return lang === "en"
      ? "Obedience, respect, honesty, kindness, patience, and sincerity."
      : lang === "pt"
      ? "Obediência, respeito, honestidade, amabilidade, paciência e sinceridade."
      : "Obediencia, respeto, honestidad, amabilidad, paciencia y sinceridad.";
  }

  if (q.includes("cognizant") || q.includes("seta") || q.includes("logro") || q.includes("experienc") || q.includes("python")) {
    if (lang === "en") {
      return detailed
        ? "Cognizant (ServiceNow): 60+ password resets in under 1h, +18% customer satisfaction and -35% analyst ramp-up time with dashboards and automations. SETA: 1,000+ customs invoices in 4 days and +15% ticket efficiency. Python/Flask apps from CS104."
        : "Technical support, systems and automation, with experience at Cognizant and SETA, team leadership and Python/Flask projects.";
    }
    if (lang === "pt") {
      return detailed
        ? "Cognizant (ServiceNow): 60+ resets de senha em menos de 1h, +18% de satisfação e -35% no tempo de capacitação com dashboards e automações. SETA: 1.000+ faturas aduaneiras em 4 dias e +15% de eficiência. Apps em Python/Flask do CS104."
        : "Suporte técnico, sistemas e automação, com experiência na Cognizant e na SETA, liderança de equipes e projetos em Python/Flask.";
    }
    return detailed
      ? "Cognizant (ServiceNow): 60+ reseteos de contraseña en menos de 1h, +18% de satisfacción y -35% en el tiempo de capacitación con dashboards y automatizaciones. SETA: 1.000+ facturas aduaneras en 4 días y +15% de eficiencia. Apps en Python/Flask de CS104."
      : "Soporte técnico, sistemas y automatización, con experiencia en Cognizant y SETA, liderazgo de equipos y proyectos en Python/Flask.";
  }

  return lang === "en"
    ? "Moroni Silva is a Brazilian Technical Support Engineer & System Administrator based in Buenos Aires. Ask for details if you want metrics or dates."
    : lang === "pt"
    ? "Moroni Silva é engenheiro de suporte técnico e administrador de sistemas, brasileiro, e mora em Buenos Aires. Peça detalhes se quiser métricas ou datas."
    : "Moroni Silva es ingeniero de soporte técnico y administrador de sistemas, brasileño, y vive en Buenos Aires. Pedí detalles si querés métricas o fechas.";
}

const DATA: Record<
  Lang,
  {
    nav: {
      home: string;
      services: string;
      projects: string;
      profile: string;
      process: string;
      faq: string;
      chat: string;
      menuBtn: string;
      closeBtn: string;
      menuTitle: string;
      viewCv: string;
      talk: string;
    };
    badge: string;
    heroTitlePrefix: string;
    heroTitleAccent: string;
    heroTitleSuffix: string;
    heroSubtitle: string;
    btnCv: string;
    btnLinkedin: string;
    btnEmail: string;
    btnWhatsapp: string;
    copyEmail: string;
    copyPhone: string;
    copied: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    services: ServiceFront[];
    projectsEyebrow: string;
    projectsTitle: string;
    searchPlaceholder: string;
    filterAll: string;
    filterLabels: Record<ProjectItem["category"], string>;
    caseLabels: { challenge: string; solution: string; result: string };
    viewDetails: string;
    repoLink: string;
    projects: ProjectItem[];
    profileEyebrow: string;
    profileTitle: string;
    aboutIntro: string;
    aboutBlocks: { label: string; value: string }[];
    skillsEyebrow: string;
    skillsTitle: string;
    skillGroups: SkillGroup[];
    educationTitle: string;
    education: EducationEntry[];
    experienceTitle: string;
    experience: ExperienceEntry[];
    howEyebrow: string;
    howTitle: string;
    howSteps: { num: string; title: string; desc: string }[];
    faqEyebrow: string;
    faqTitle: string;
    faqs: FaqItem[];
    chatEyebrow: string;
    chatTitle: string;
    chatGreeting: string;
    chatPlaceholder: string;
    chatSend: string;
    suggested: string[];
    ctaBadge: string;
    ctaTitlePrefix: string;
    ctaTitleAccent: string;
    ctaDesc: string;
    ctaLinkedin: string;
    ctaCv: string;
    ctaEmail: string;
    ctaWhatsapp: string;
    footerTitlePrefix: string;
    footerTitleAccent: string;
    footerTagline: string;
    footerNavTitle: string;
    modalCvTitle: string;
    close: string;
    openPdf: string;
    tabPdf: string;
    tabSummary: string;
    pdfFallback: string;
  }
> = {
  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      projects: "Proyectos",
      profile: "Perfil",
      process: "Cómo trabajo",
      faq: "FAQ",
      chat: "CV IA",
      closeBtn: "CERRAR",
      menuBtn: "MENÚ",
      menuTitle: "Navegación desplegable",
      viewCv: "Ver CV",
      talk: "Hablemos",
    },
    badge: "Disponible • Soporte Técnico, Sistemas e IA",
    heroTitlePrefix: "Resuelvo incidencias y ",
    heroTitleAccent: "automatizo procesos",
    heroTitleSuffix: " que hacen crecer tu operación.",
    heroSubtitle: "Moroni Silva • Ingeniero de Soporte Técnico y Administrador de Sistemas (PT / ES / EN).",
    btnCv: "Ver CV embebido",
    btnLinkedin: "LinkedIn",
    btnEmail: "Email",
    btnWhatsapp: "WhatsApp",
    copyEmail: "Copiar correo",
    copyPhone: "Copiar teléfono",
    copied: "¡Copiado!",
    servicesEyebrow: "Servicios",
    servicesTitle: "Qué puedo resolver en tu equipo",
    servicesSubtitle: "Cuatro frentes donde orden técnico, documentación y automatización cambian el día a día.",
    services: [
      { title: "Soporte técnico & ITSM", question: "¿Tickets repetitivos y escalamientos lentos?", desc: "Resolución multilingüe (PT/ES/EN) en ServiceNow, análisis de causa raíz y base de conocimiento.", ctaLabel: "Ver experiencia", href: "#profile" },
      { title: "Sistemas & Cloud", question: "¿Servidores, accesos o entornos sin estandarizar?", desc: "Windows Server, Active Directory (usuarios y GPO), AWS EC2 y Fleet Manager con enfoque seguro.", ctaLabel: "Ver habilidades", href: "#skills" },
      { title: "IA & Automatización", question: "¿Tareas manuales que frenan a los analistas?", desc: "Dashboards, flujos asistidos por IA y scripts en Python/Flask para reducir tiempos de ramp-up.", ctaLabel: "Probar CV IA", href: "#chat-cv" },
      { title: "Operaciones & Documentación", question: "¿Procesos críticos dependientes de memoria?", desc: "Estandarización de flujos, facturación/control operativo y métricas visibles para decidir.", ctaLabel: "Ver proyectos", href: "#projects" },
    ],
    projectsEyebrow: "Proyectos",
    projectsTitle: "Sistemas y apps que ya están funcionando",
    searchPlaceholder: "Buscar por stack o palabra clave (Python, Flask, ServiceNow, CS104)...",
    filterAll: "Todos",
    filterLabels: { "Academic Apps": "Apps académicas", "AI & Automation": "IA y automatización", "Operations & Support": "Soporte y operaciones" },
    caseLabels: { challenge: "Desafío", solution: "Qué hice", result: "Resultado" },
    viewDetails: "Ver detalles →",
    repoLink: "GitHub ↗",
    projects: [
      { id: "agrodose", title: "AgroDose Calculator", period: "Académico", category: "Academic Apps", categoryLabel: "App académica", summary: "Calculadora para estimar dosis de fertilizante con lógica estructurada.", impact: "Validaciones de entrada y reglas condicionales.", stack: ["Python", "Lógica", "Validación"], githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator", caseStudy: { challenge: "Calcular a mano cuánto fertilizante aplicar es lento y fácil de errar.", solution: "Armé una calculadora que pide los datos, valida cada entrada y aplica reglas condicionales para devolver la dosis estimada.", result: "Resultados consistentes, sin cuentas manuales, y el código versionado en GitHub." } },
      { id: "api-pulse", title: "API Pulse Reader (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App académica", summary: "Lectura y revisión de respuestas de API en Python.", impact: "Depuración y análisis de datos JSON.", stack: ["Python", "APIs", "JSON"], githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog", caseStudy: { challenge: "Las respuestas de una API llegan como JSON crudo, difícil de leer y de depurar.", solution: "Escribí un script en Python que consume la API, recorre el JSON y extrae solo los datos útiles; después revisé el código para que sea más claro.", result: "Datos legibles y una base práctica para detectar errores en integraciones." } },
      { id: "flask-quiz", title: "Flask Route Quiz Engine (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App académica", summary: "App web en Flask con rutas HTTP y un cuestionario interactivo.", impact: "Conecta el backend en Flask con la lógica del flujo.", stack: ["Python", "Flask"], githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog", caseStudy: { challenge: "Entender cómo una app web conecta cada ruta HTTP con la lógica que hay detrás.", solution: "Desarrollé en GitHub Codespaces una app en Flask con una ruta para cada paso del cuestionario.", result: "Un flujo web completo y funcionando: pregunta, respuesta y resultado." } },
      { id: "ledgerflow", title: "LedgerFlow Python (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App académica", summary: "Registro de movimientos y cálculo de saldos en Python.", impact: "Seguimiento claro de saldos.", stack: ["Python", "Finanzas"], githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog", caseStudy: { challenge: "Llevar ingresos y gastos sin una herramienta termina en saldos que no cierran.", solution: "Programé en Python un registro que guarda cada movimiento y recalcula el saldo acumulado.", result: "Saldos exactos y una estructura clara, fácil de ampliar." } },
      { id: "cognizant-auto", title: "Dashboards y automatizaciones", period: "Cognizant", category: "AI & Automation", categoryLabel: "IA y automatización", summary: "Dashboards y automatizaciones para soporte multilingüe en ServiceNow.", impact: "-35% en tiempo de capacitación y +18% de satisfacción.", stack: ["ServiceNow", "Excel + IA"], caseStudy: { challenge: "Los analistas nuevos tardaban en ganar autonomía para resolver incidentes en tres idiomas (PT/ES/EN) en ServiceNow.", solution: "Creé dashboards y automatizaciones con Excel + IA y actualicé la base de conocimiento con los incidentes más frecuentes.", result: "-35% en el tiempo de capacitación de analistas, +18% de satisfacción del cliente y más de 60 reseteos de contraseña en menos de una hora." } },
      { id: "seta-ops", title: "Flujos de aduana y tickets", period: "SETA", category: "Operations & Support", categoryLabel: "Soporte y operaciones", summary: "Facturación aduanera y gestión de tickets para tiendas Shopify.", impact: "1.000+ facturas en 4 días.", stack: ["Shopify", "Flujos de trabajo"], caseStudy: { challenge: "Un volumen alto de facturas aduaneras pendientes de tiendas Shopify, con riesgo de pagar tasas de importación.", solution: "Organicé el procesamiento de facturas, ordené el flujo de tickets y planifiqué las tareas del equipo.", result: "Más de 1.000 facturas procesadas en 4 días sin tasas extra y +15% de eficiencia en la gestión de tickets." } },
    ],
    profileEyebrow: "Perfil",
    profileTitle: "Trayectoria, educación y experiencia",
    aboutIntro:
      "Analista de soporte técnico y operaciones con 2 años en Cognizant gestionando incidencias multilingües (PT/ES/EN), mejorando bases de conocimiento y construyendo dashboards y automatizaciones (-35% ramp-up de analistas). Guiado por obediencia, respeto, honestidad, amabilidad, paciencia y sinceridad.",
    aboutBlocks: [
      { label: "Educación & Proyección", value: "ETE Cícero Dias (Recife, Brasil), BYU-Pathway Worldwide / Ensign College (IT), cursos en Udemy y EnNET. Proyección: MBA y luego PhD." },
      { label: "Soporte & Cloud", value: "ServiceNow, Windows Server / Active Directory, AWS EC2 & Fleet Manager, Python, Flask, SQL y flujos asistidos por IA." },
      { label: "Experiencia & Liderazgo", value: "Cognizant (+18% satisfacción, -35% ramp-up), SETA (1.000+ facturas aduaneras en 4 días, +15% eficiencia) y liderazgo de equipos de hasta 50 personas." },
      { label: "Vida Personal", value: "Portugués y Español fluidos, Inglés intermedio. Casado hace poco más de un año; lectura, tecnología, fútbol, ciclismo y escucha atenta a nuevas oportunidades." },
    ],
    skillsEyebrow: "Especialidades",
    skillsTitle: "Habilidades.",
    skillGroups: [
      { category: "Soporte e ITSM", items: ["ServiceNow", "Mesa de ayuda PT / ES / EN", "Análisis de causa raíz", "Base de conocimiento", "Gestión de SLA"] },
      { category: "Sistemas y Cloud", items: ["Windows Server", "Active Directory y GPO", "AWS EC2", "Fleet Manager", "Virtualización"] },
      { category: "Código y automatización", items: ["Python", "Flask y APIs", "Next.js y TypeScript", "SQL", "Dashboards con Excel + IA"] },
    ],
    educationTitle: "Educación y Certificaciones",
    education: [
      { title: "Licenciatura en Tecnologías de la Información", institution: "BYU-Pathway Worldwide – Ensign College", period: "2026 – Presente", location: "EE. UU." },
      { title: "Certificaciones: Salesforce Admin, Soporte IT, Agentes de IA y Excel + IA", institution: "Udemy", period: "2024 – 2026", location: "Buenos Aires" },
      { title: "Técnico en Multimedia", institution: "ETE Cícero Dias", period: "2017 – 2020", location: "Recife, Brasil" },
      { title: "Profesional en TI y Soporte Técnico", institution: "EnNET", period: "2015 – 2017", location: "Pernambuco, Brasil" },
    ],
    experienceTitle: "Experiencia Profesional",
    experience: [
      { role: "Analista Programador – Agente de Mesa de Ayuda", company: "Cognizant", period: "Sep 2024 – Sep 2026", location: "CABA, Argentina", description: "60+ reseteos de contraseña en <1h en ServiceNow, +18% satisfacción de clientes y -35% ramp-up con dashboards/automatizaciones.", tags: ["ServiceNow", "Dashboards", "Automation"] },
      { role: "Atención al Cliente y Soporte Técnico", company: "SETA", period: "Ene 2024 – Jul 2024", location: "Pernambuco, Brasil", description: "1.000+ facturas aduaneras en 4 días para tiendas Shopify y +15% en eficiencia de tickets.", tags: ["Shopify", "Customs Ops", "Tickets"] },
      { role: "Embajador de Marca", company: "Só Motor Brazil", period: "Ago 2023 – Ene 2024", location: "Pernambuco, Brasil", description: "Operación en tienda y eventos (Autonor 2023, 50+ asistentes).", tags: ["Operations", "Events"] },
      { role: "Misionero de Tiempo Completo y Líder de Equipo", company: "La Iglesia de Jesucristo de los Santos de los Últimos Días", period: "Jun 2021 – Jun 2023", location: "Brasil y Argentina", description: "Liderazgo de hasta 50 miembros y +20% en rendimiento de KPIs.", tags: ["Leadership", "KPIs"] },
    ],
    howEyebrow: "Cómo trabajo",
    howTitle: "De la incidencia al sistema funcionando, sin sorpresas",
    howSteps: [
      { num: "1", title: "Diagnóstico", desc: "Reviso el flujo real, logs, tickets y origen del cuello de botella antes de tocar nada." },
      { num: "2", title: "Propuesta", desc: "Defino alcance, prioridades, documentación y métricas esperadas con claridad." },
      { num: "3", title: "Implementación", desc: "Configuro, automatizo o desarrollo por etapas verificables con control de errores." },
      { num: "4", title: "Estabilización", desc: "Entrego base de conocimiento, dashboards y seguimiento para sostener el resultado." },
    ],
    faqEyebrow: "Preguntas frecuentes",
    faqTitle: "Respuestas rápidas",
    faqs: [
      { question: "¿Cómo arrancamos una conversación?", answer: "Por WhatsApp, correo o LinkedIn, contándome el rol o incidencia a resolver. Reviso el contexto y respondo con claridad." },
      { question: "¿En qué idiomas podés operar?", answer: "Español y Portugués fluidos, e Inglés intermedio para documentación y soporte técnico." },
      { question: "¿Qué recibo al final de una mejora o automatización?", answer: "Flujos funcionando, documentación clara y métricas o tableros para sostener la operación." },
      { question: "¿Puedo ver tu CV y proyectos reales?", answer: "Sí: abrí el CV embebido desde la barra superior o revisa los repositorios en la sección Proyectos." },
    ],
    chatEyebrow: "Hablá con mi CV (IA)",
    chatTitle: "Preguntá lo que quieras sobre mi perfil",
    chatGreeting: "Hola, soy el asistente de CV de Moroni. Respondo breve por defecto o amplio si pedís detalles.",
    chatPlaceholder: "Ej: ¿Es brasileño?, ¿Cuándo nació?, ¿Cuáles son sus valores?...",
    chatSend: "Preguntar",
    suggested: ["¿Es brasileño?", "¿Cuándo nació?", "¿Cuáles son sus valores?", "Logros en detalle"],
    ctaBadge: "Disponible para nuevas oportunidades",
    ctaTitlePrefix: "¿Hay un proceso que hoy te ",
    ctaTitleAccent: "frena",
    ctaDesc: "Conversemos sobre soporte técnico, administración de sistemas, automatización o tu próximo equipo.",
    ctaLinkedin: "Escribime por LinkedIn ↗",
    ctaCv: "Ver CV embebido",
    ctaEmail: "Escribime un email",
    ctaWhatsapp: "WhatsApp ↗",
    footerTitlePrefix: "Soporte, estrategia e ",
    footerTitleAccent: "innovación.",
    footerTagline: "Explorando soporte técnico, sistemas, datos e IA para construir operaciones confiables.",
    footerNavTitle: "Navegación",
    modalCvTitle: "CV Embebido — Moroni Silva",
    close: "Cerrar ✕",
    openPdf: "Abrir PDF ↗",
    tabPdf: "Visor PDF",
    pdfFallback: "¿No carga? Abrí la versión de respaldo",
    tabSummary: "Resumen",
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      projects: "Projects",
      profile: "Profile",
      process: "How I work",
      faq: "FAQ",
      chat: "AI CV",
      closeBtn: "CLOSE",
      menuBtn: "MENU",
      menuTitle: "Dropdown navigation",
      viewCv: "View CV",
      talk: "Let's talk",
    },
    badge: "Available • Technical Support, Systems & AI",
    heroTitlePrefix: "I resolve incidents and ",
    heroTitleAccent: "automate workflows",
    heroTitleSuffix: " that scale your operations.",
    heroSubtitle: "Moroni Silva • Technical Support Engineer & System Administrator (PT / ES / EN).",
    btnCv: "View Embedded CV",
    btnLinkedin: "LinkedIn",
    btnEmail: "Email",
    btnWhatsapp: "WhatsApp",
    copyEmail: "Copy email",
    copyPhone: "Copy phone",
    copied: "Copied!",
    servicesEyebrow: "Services",
    servicesTitle: "What I can solve for your team",
    servicesSubtitle: "Four fronts where technical order, documentation, and automation improve daily work.",
    services: [
      { title: "Technical Support & ITSM", question: "Repetitive tickets and slow escalations?", desc: "Multilingual resolution (PT/ES/EN) in ServiceNow, root cause analysis, and KB tuning.", ctaLabel: "View experience", href: "#profile" },
      { title: "Systems & Cloud", question: "Unstandardized servers or access policies?", desc: "Windows Server, Active Directory (Users & GPO), AWS EC2, and Fleet Manager.", ctaLabel: "View skills", href: "#skills" },
      { title: "AI & Automation", question: "Manual tasks slowing down analysts?", desc: "Dashboards, AI-assisted workflows, and Python/Flask scripts to cut ramp-up time.", ctaLabel: "Try AI CV", href: "#chat-cv" },
      { title: "Operations & Docs", question: "Critical processes stuck in people's heads?", desc: "Workflow standardization, billing/ops control, and clear metrics.", ctaLabel: "View projects", href: "#projects" },
    ],
    projectsEyebrow: "Projects",
    projectsTitle: "Systems and apps already running",
    searchPlaceholder: "Search by stack or keyword (Python, Flask, ServiceNow, CS104)...",
    filterAll: "All",
    filterLabels: { "Academic Apps": "Academic apps", "AI & Automation": "AI & automation", "Operations & Support": "Support & operations" },
    caseLabels: { challenge: "Challenge", solution: "What I did", result: "Result" },
    viewDetails: "View details →",
    repoLink: "GitHub ↗",
    projects: [
      { id: "agrodose", title: "AgroDose Calculator", period: "Academic", category: "Academic Apps", categoryLabel: "Academic app", summary: "Calculator that estimates fertilizer doses with structured logic.", impact: "Input validation and conditional rules.", stack: ["Python", "Logic", "Validation"], githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator", caseStudy: { challenge: "Working out fertilizer doses by hand is slow and error-prone.", solution: "Built a calculator that asks for the inputs, validates each one and applies conditional rules to return the estimated dose.", result: "Consistent results with no manual math, and the code versioned on GitHub." } },
      { id: "api-pulse", title: "API Pulse Reader (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "Academic app", summary: "Reads and reviews API responses in Python.", impact: "JSON debugging and analysis.", stack: ["Python", "APIs", "JSON"], githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog", caseStudy: { challenge: "API responses arrive as raw JSON that is hard to read and debug.", solution: "Wrote a Python script that calls the API, walks the JSON and pulls out only the useful data, then revised the code for clarity.", result: "Readable data and a practical base for spotting integration errors." } },
      { id: "flask-quiz", title: "Flask Route Quiz Engine (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "Academic app", summary: "Flask web app with HTTP routes and an interactive quiz.", impact: "Connects a Flask backend with flow logic.", stack: ["Python", "Flask"], githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog", caseStudy: { challenge: "Understanding how a web app connects each HTTP route to the logic behind it.", solution: "Built a Flask app in GitHub Codespaces with one route for each step of the quiz.", result: "A complete, working web flow: question, answer and result." } },
      { id: "ledgerflow", title: "LedgerFlow Python (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "Academic app", summary: "Records transactions and calculates balances in Python.", impact: "Clear balance tracking.", stack: ["Python", "Finance"], githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog", caseStudy: { challenge: "Tracking income and expenses without a tool leads to balances that don't add up.", solution: "Programmed a Python ledger that stores every transaction and recalculates the running balance.", result: "Accurate balances and a clear structure that is easy to extend." } },
      { id: "cognizant-auto", title: "Dashboards & Automations", period: "Cognizant", category: "AI & Automation", categoryLabel: "AI & automation", summary: "Dashboards and automations for multilingual ServiceNow support.", impact: "-35% ramp-up time and +18% CSAT.", stack: ["ServiceNow", "Excel + AI"], caseStudy: { challenge: "New analysts took too long to resolve incidents on their own in three languages (PT/ES/EN) in ServiceNow.", solution: "Created dashboards and automations with Excel + AI and updated the knowledge base with the most frequent incidents.", result: "-35% analyst ramp-up time, +18% customer satisfaction and 60+ password resets in under an hour." } },
      { id: "seta-ops", title: "Customs & Ticket Workflows", period: "SETA", category: "Operations & Support", categoryLabel: "Support & operations", summary: "Customs invoicing and ticket handling for Shopify stores.", impact: "1,000+ invoices in 4 days.", stack: ["Shopify", "Workflows"], caseStudy: { challenge: "A large backlog of customs invoices for Shopify stores, with the risk of paying import fees.", solution: "Organized invoice processing, streamlined the ticket workflow and planned the team's tasks.", result: "1,000+ invoices processed in 4 days with no extra fees, and +15% ticket-handling efficiency." } },
    ],
    profileEyebrow: "Profile",
    profileTitle: "Background, education & experience",
    aboutIntro:
      "Operations and technical support analyst with 2 years at Cognizant handling multilingual incidents (PT/ES/EN), improving knowledge bases, and building dashboards and automations (-35% ramp-up). Guided by obedience, respect, honesty, kindness, patience, and sincerity.",
    aboutBlocks: [
      { label: "Education & Roadmap", value: "ETE Cícero Dias (Recife, Brazil), BYU-Pathway Worldwide / Ensign College (IT), Udemy & EnNET. Future goal: MBA and PhD." },
      { label: "Support & Cloud", value: "ServiceNow, Windows Server / Active Directory, AWS EC2 & Fleet Manager, Python, Flask, SQL, and AI workflows." },
      { label: "Experience & Leadership", value: "Cognizant (+18% CSAT, -35% ramp-up), SETA (1,000+ customs invoices in 4 days, +15% efficiency), and leading teams up to 50." },
      { label: "Personal Life", value: "Fluent Portuguese & Spanish, intermediate English. Married a little over a year; reading, tech, soccer, cycling, and open to offers." },
    ],
    skillsEyebrow: "Expertise & Capabilities",
    skillsTitle: "Skills.",
    skillGroups: [
      { category: "Support & ITSM", items: ["ServiceNow", "PT / ES / EN Help Desk", "Root Cause Analysis", "Knowledge Base", "SLA Handling"] },
      { category: "Systems & Cloud", items: ["Windows Server", "Active Directory & GPO", "AWS EC2", "Fleet Manager", "Virtualization"] },
      { category: "Code & Automation", items: ["Python", "Flask & APIs", "Next.js & TypeScript", "SQL", "Excel + AI Dashboards"] },
    ],
    educationTitle: "Education & Certifications",
    education: [
      { title: "Bachelor of Information Technology", institution: "BYU-Pathway Worldwide – Ensign College", period: "2026 – Present", location: "USA" },
      { title: "Certifications: Salesforce Admin, IT Support, AI Agents & Excel + AI", institution: "Udemy", period: "2024 – 2026", location: "Buenos Aires" },
      { title: "Multimedia Technician", institution: "ETE Cícero Dias", period: "2017 – 2020", location: "Recife, Brazil" },
      { title: "IT & Technical Support Professional", institution: "EnNET", period: "2015 – 2017", location: "Pernambuco, Brazil" },
    ],
    experienceTitle: "Professional Experience",
    experience: [
      { role: "Programmer Analyst – Help Desk Agent", company: "Cognizant", period: "Sep 2024 – Sep 2026", location: "CABA, Argentina", description: "60+ password resets in <1h on ServiceNow, +18% CSAT, and -35% ramp-up via dashboards/automations.", tags: ["ServiceNow", "Dashboards", "Automation"] },
      { role: "Customer Service & Technical Support", company: "SETA", period: "Jan 2024 – Jul 2024", location: "Pernambuco, Brazil", description: "1,000+ customs invoices in 4 days for Shopify stores and +15% ticket efficiency.", tags: ["Shopify", "Customs Ops", "Tickets"] },
      { role: "Brand Ambassador", company: "Só Motor Brazil", period: "Aug 2023 – Jan 2024", location: "Pernambuco, Brazil", description: "Store and event operations (Autonor 2023, 50+ attendees).", tags: ["Operations", "Events"] },
      { role: "Full-time Missionary & Team Leader", company: "The Church of Jesus Christ of Latter-day Saints", period: "Jun 2021 – Jun 2023", location: "Brazil & Argentina", description: "Led teams up to 50 members with +20% KPI performance.", tags: ["Leadership", "KPIs"] },
    ],
    howEyebrow: "How I work",
    howTitle: "From ticket to working system, without surprises",
    howSteps: [
      { num: "1", title: "Diagnosis", desc: "Review real workflows, logs, tickets, and root bottlenecks before changing anything." },
      { num: "2", title: "Scope", desc: "Align on priorities, documentation, and expected outcomes." },
      { num: "3", title: "Execution", desc: "Configure, automate, or build in verifiable stages with error checks." },
      { num: "4", title: "Handoff", desc: "Deliver knowledge base updates, dashboards, and ongoing support." },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Quick answers",
    faqs: [
      { question: "How do we start?", answer: "Message me on WhatsApp, email or LinkedIn with the role or problem. I review context and reply clearly." },
      { question: "Which languages do you support?", answer: "Fluent Portuguese and Spanish, plus intermediate English for docs and support." },
      { question: "What is delivered at the end?", answer: "Working workflows, clear documentation, and metrics or dashboards." },
      { question: "Can I see your CV and real work?", answer: "Yes: open the embedded CV from the top bar or check the GitHub links under Projects." },
    ],
    chatEyebrow: "Talk to my CV (AI)",
    chatTitle: "Ask anything about my profile",
    chatGreeting: "Hi, I'm Moroni's CV assistant. Concise by default; ask for details if you want more.",
    chatPlaceholder: "Ex: Is he Brazilian?, When was he born?, What are his values?...",
    chatSend: "Ask",
    suggested: ["Is he Brazilian?", "When was he born?", "What are his values?", "Achievements in detail"],
    ctaBadge: "Available for new opportunities",
    ctaTitlePrefix: "Is a workflow slowing you ",
    ctaTitleAccent: "down",
    ctaDesc: "Let's talk about technical support, systems administration, automation, or your next team.",
    ctaLinkedin: "Message on LinkedIn ↗",
    ctaCv: "View Embedded CV",
    ctaEmail: "Send me an email",
    ctaWhatsapp: "WhatsApp ↗",
    footerTitlePrefix: "Support, strategy & ",
    footerTitleAccent: "innovation.",
    footerTagline: "Exploring support, systems, data, and AI to build reliable operations.",
    footerNavTitle: "Navigation",
    modalCvTitle: "Embedded CV — Moroni Silva",
    close: "Close ✕",
    openPdf: "Open PDF ↗",
    tabPdf: "PDF Viewer",
    pdfFallback: "Not loading? Open the backup version",
    tabSummary: "Summary",
  },
  pt: {
    nav: {
      home: "Início",
      services: "Serviços",
      projects: "Projetos",
      profile: "Perfil",
      process: "Como trabalho",
      faq: "FAQ",
      chat: "CV IA",
      closeBtn: "FECHAR",
      menuBtn: "MENU",
      menuTitle: "Navegação suspensa",
      viewCv: "Ver CV",
      talk: "Vamos falar",
    },
    badge: "Disponível • Suporte Técnico, Sistemas e IA",
    heroTitlePrefix: "Resolvo incidentes e ",
    heroTitleAccent: "automatizo processos",
    heroTitleSuffix: " que escalam sua operação.",
    heroSubtitle: "Moroni Silva • Engenheiro de Suporte Técnico e Administrador de Sistemas (PT / ES / EN).",
    btnCv: "Ver CV embutido",
    btnLinkedin: "LinkedIn",
    btnEmail: "E-mail",
    btnWhatsapp: "WhatsApp",
    copyEmail: "Copiar e-mail",
    copyPhone: "Copiar telefone",
    copied: "Copiado!",
    servicesEyebrow: "Serviços",
    servicesTitle: "O que posso resolver no seu time",
    servicesSubtitle: "Quatro frentes onde organização técnica, documentação e automação mudam o dia a dia.",
    services: [
      { title: "Suporte técnico & ITSM", question: "Chamados repetitivos e escalonamentos lentos?", desc: "Atendimento multilíngue (PT/ES/EN) no ServiceNow, causa raiz e base de conhecimento.", ctaLabel: "Ver experiência", href: "#profile" },
      { title: "Sistemas & Cloud", question: "Servidores ou acessos fora do padrão?", desc: "Windows Server, Active Directory (usuários e GPO), AWS EC2 e Fleet Manager.", ctaLabel: "Ver habilidades", href: "#skills" },
      { title: "IA & Automação", question: "Tarefas manuais travando analistas?", desc: "Dashboards, fluxos com IA e scripts em Python/Flask para reduzir ramp-up.", ctaLabel: "Testar CV IA", href: "#chat-cv" },
      { title: "Operações & Docs", question: "Processos críticos dependentes de memória?", desc: "Padronização de fluxos, faturamento/operações e métricas visíveis.", ctaLabel: "Ver projetos", href: "#projects" },
    ],
    projectsEyebrow: "Projetos",
    projectsTitle: "Sistemas e apps já funcionando",
    searchPlaceholder: "Buscar por stack ou palavra-chave (Python, Flask, ServiceNow, CS104)...",
    filterAll: "Todos",
    filterLabels: { "Academic Apps": "Apps acadêmicos", "AI & Automation": "IA e automação", "Operations & Support": "Suporte e operações" },
    caseLabels: { challenge: "Desafio", solution: "O que fiz", result: "Resultado" },
    viewDetails: "Ver detalhes →",
    repoLink: "GitHub ↗",
    projects: [
      { id: "agrodose", title: "AgroDose Calculator", period: "Acadêmico", category: "Academic Apps", categoryLabel: "App acadêmico", summary: "Calculadora que estima doses de fertilizante com lógica estruturada.", impact: "Validação de entradas e regras condicionais.", stack: ["Python", "Lógica", "Validação"], githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator", caseStudy: { challenge: "Calcular à mão quanto fertilizante aplicar é lento e fácil de errar.", solution: "Criei uma calculadora que pede os dados, valida cada entrada e aplica regras condicionais para devolver a dose estimada.", result: "Resultados consistentes, sem contas manuais, e o código versionado no GitHub." } },
      { id: "api-pulse", title: "API Pulse Reader (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App acadêmico", summary: "Leitura e revisão de respostas de API em Python.", impact: "Depuração e análise de JSON.", stack: ["Python", "APIs", "JSON"], githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog", caseStudy: { challenge: "As respostas de uma API chegam como JSON bruto, difícil de ler e depurar.", solution: "Escrevi um script em Python que consome a API, percorre o JSON e extrai só os dados úteis; depois revisei o código para deixá-lo mais claro.", result: "Dados legíveis e uma base prática para detectar erros em integrações." } },
      { id: "flask-quiz", title: "Flask Route Quiz Engine (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App acadêmico", summary: "App web em Flask com rotas HTTP e um quiz interativo.", impact: "Conecta o backend Flask com a lógica do fluxo.", stack: ["Python", "Flask"], githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog", caseStudy: { challenge: "Entender como um app web conecta cada rota HTTP à lógica por trás dela.", solution: "Desenvolvi no GitHub Codespaces um app em Flask com uma rota para cada etapa do quiz.", result: "Um fluxo web completo e funcionando: pergunta, resposta e resultado." } },
      { id: "ledgerflow", title: "LedgerFlow Python (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App acadêmico", summary: "Registro de lançamentos e cálculo de saldos em Python.", impact: "Controle claro de saldos.", stack: ["Python", "Finanças"], githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog", caseStudy: { challenge: "Controlar receitas e despesas sem uma ferramenta gera saldos que não fecham.", solution: "Programei em Python um registro que guarda cada lançamento e recalcula o saldo acumulado.", result: "Saldos exatos e uma estrutura clara, fácil de ampliar." } },
      { id: "cognizant-auto", title: "Dashboards e automações", period: "Cognizant", category: "AI & Automation", categoryLabel: "IA e automação", summary: "Dashboards e automações para suporte multilíngue no ServiceNow.", impact: "-35% no tempo de capacitação e +18% de satisfação.", stack: ["ServiceNow", "Excel + IA"], caseStudy: { challenge: "Analistas novos demoravam para ganhar autonomia na resolução de incidentes em três idiomas (PT/ES/EN) no ServiceNow.", solution: "Criei dashboards e automações com Excel + IA e atualizei a base de conhecimento com os incidentes mais frequentes.", result: "-35% no tempo de capacitação de analistas, +18% de satisfação do cliente e mais de 60 resets de senha em menos de uma hora." } },
      { id: "seta-ops", title: "Fluxos de aduana e chamados", period: "SETA", category: "Operations & Support", categoryLabel: "Suporte e operações", summary: "Faturamento aduaneiro e gestão de chamados para lojas Shopify.", impact: "1.000+ faturas em 4 dias.", stack: ["Shopify", "Fluxos de trabalho"], caseStudy: { challenge: "Um volume alto de faturas aduaneiras pendentes de lojas Shopify, com risco de pagar taxas de importação.", solution: "Organizei o processamento das faturas, ajustei o fluxo de chamados e planejei as tarefas da equipe.", result: "Mais de 1.000 faturas processadas em 4 dias sem taxas extras e +15% de eficiência na gestão de chamados." } },
    ],
    profileEyebrow: "Perfil",
    profileTitle: "Trajetória, educação e experiência",
    aboutIntro:
      "Analista de suporte técnico e operações com 2 anos na Cognizant atuando com incidentes multilíngues (PT/ES/EN), base de conhecimento e dashboards/automações (-35% ramp-up). Guiado por obediência, respeito, honestidade, amabilidade, paciência e sinceridade.",
    aboutBlocks: [
      { label: "Educação & Futuro", value: "ETE Cícero Dias (Recife, Brasil), BYU-Pathway Worldwide / Ensign College (IT), Udemy e EnNET. Meta: MBA e PhD." },
      { label: "Suporte & Cloud", value: "ServiceNow, Windows Server / Active Directory, AWS EC2 & Fleet Manager, Python, Flask, SQL e fluxos com IA." },
      { label: "Experiência & Liderança", value: "Cognizant (+18% satisfação, -35% ramp-up), SETA (1.000+ faturas aduaneiras em 4 dias, +15% eficiência) e liderança até 50 pessoas." },
      { label: "Vida Pessoal", value: "Português e Espanhol fluentes, Inglês intermediário. Casado há pouco mais de um ano; leitura, tecnologia, futebol e bike." },
    ],
    skillsEyebrow: "Especialidades",
    skillsTitle: "Habilidades.",
    skillGroups: [
      { category: "Suporte e ITSM", items: ["ServiceNow", "Help desk PT / ES / EN", "Análise de causa raiz", "Base de conhecimento", "Gestão de SLA"] },
      { category: "Sistemas e Cloud", items: ["Windows Server", "Active Directory e GPO", "AWS EC2", "Fleet Manager", "Virtualização"] },
      { category: "Código e automação", items: ["Python", "Flask e APIs", "Next.js e TypeScript", "SQL", "Dashboards com Excel + IA"] },
    ],
    educationTitle: "Educação e Certificações",
    education: [
      { title: "Bacharelado em Tecnologia da Informação", institution: "BYU-Pathway Worldwide – Ensign College", period: "2026 – Atual", location: "EUA" },
      { title: "Certificações: Salesforce Admin, Suporte de TI, Agentes de IA e Excel + IA", institution: "Udemy", period: "2024 – 2026", location: "Buenos Aires" },
      { title: "Técnico em Multimídia", institution: "ETE Cícero Dias", period: "2017 – 2020", location: "Recife, Brasil" },
      { title: "Profissional de TI e Suporte Técnico", institution: "EnNET", period: "2015 – 2017", location: "Pernambuco, Brasil" },
    ],
    experienceTitle: "Experiência Profissional",
    experience: [
      { role: "Analista Programador – Agente de Help Desk", company: "Cognizant", period: "Set 2024 – Set 2026", location: "CABA, Argentina", description: "60+ resets de senha em <1h no ServiceNow, +18% satisfação e -35% ramp-up com dashboards/automações.", tags: ["ServiceNow", "Dashboards", "Automation"] },
      { role: "Atendimento ao Cliente e Suporte Técnico", company: "SETA", period: "Jan 2024 – Jul 2024", location: "Pernambuco, Brasil", description: "1.000+ faturas aduaneiras em 4 dias para lojas Shopify e +15% de eficiência.", tags: ["Shopify", "Customs Ops", "Tickets"] },
      { role: "Embaixador de Marca", company: "Só Motor Brazil", period: "Ago 2023 – Jan 2024", location: "Pernambuco, Brasil", description: "Operação em loja e eventos (Autonor 2023, 50+ participantes).", tags: ["Operations", "Events"] },
      { role: "Missionário de Tempo Integral e Líder de Equipe", company: "A Igreja de Jesus Cristo dos Santos dos Últimos Dias", period: "Jun 2021 – Jun 2023", location: "Brasil e Argentina", description: "Liderança de até 50 membros e +20% em KPIs.", tags: ["Leadership", "KPIs"] },
    ],
    howEyebrow: "Como trabalho",
    howTitle: "Do chamado ao sistema funcionando, sem surpresas",
    howSteps: [
      { num: "1", title: "Diagnóstico", desc: "Analiso fluxo real, logs, chamados e gargalos antes de alterar algo." },
      { num: "2", title: "Escopo", desc: "Alinho prioridades, documentação e métricas esperadas." },
      { num: "3", title: "Execução", desc: "Configuro, automatizo ou desenvolvo em etapas verificáveis." },
      { num: "4", title: "Entrega", desc: "Entrego base de conhecimento, dashboards e acompanhamento." },
    ],
    faqEyebrow: "Perguntas frequentes",
    faqTitle: "Respostas rápidas",
    faqs: [
      { question: "Como começamos?", answer: "Pelo WhatsApp, e-mail ou LinkedIn, com a vaga ou problema. Analiso o contexto e respondo com clareza." },
      { question: "Quais idiomas você atende?", answer: "Português e Espanhol fluentes, e Inglês intermediário para documentação e suporte." },
      { question: "O que é entregue ao final?", answer: "Fluxos funcionando, documentação clara e métricas ou dashboards." },
      { question: "Posso ver seu CV e projetos reais?", answer: "Sim: abra o CV embutido na barra superior ou acesse os links do GitHub em Projetos." },
    ],
    chatEyebrow: "Fale com meu CV (IA)",
    chatTitle: "Pergunte o que quiser sobre meu perfil",
    chatGreeting: "Olá, sou o assistente de CV do Moroni. Resposta curta por padrão; peça detalhes se quiser.",
    chatPlaceholder: "Ex: É brasileiro?, Quando nasceu?, Quais são seus valores?...",
    chatSend: "Perguntar",
    suggested: ["É brasileiro?", "Quando nasceu?", "Quais são seus valores?", "Conquistas em detalhes"],
    ctaBadge: "Disponível para novas oportunidades",
    ctaTitlePrefix: "Existe um processo que hoje te ",
    ctaTitleAccent: "trava",
    ctaDesc: "Vamos conversar sobre suporte técnico, administração de sistemas, automação ou seu próximo time.",
    ctaLinkedin: "Fale no LinkedIn ↗",
    ctaCv: "Ver CV embutido",
    ctaEmail: "Me mande um e-mail",
    ctaWhatsapp: "WhatsApp ↗",
    footerTitlePrefix: "Suporte, estratégia e ",
    footerTitleAccent: "inovação.",
    footerTagline: "Explorando suporte, sistemas, dados e IA para construir operações confiáveis.",
    footerNavTitle: "Navegação",
    modalCvTitle: "CV Embutido — Moroni Silva",
    close: "Fechar ✕",
    openPdf: "Abrir PDF ↗",
    tabPdf: "Visor PDF",
    pdfFallback: "Não carregou? Abra a versão reserva",
    tabSummary: "Resumo",
  },
};

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("es");
  const t = DATA[lang];
  const typed = useTypewriter(TYPING_KEYWORDS);

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [isCvOpen, setIsCvOpen] = useState(false);
  const [cvTab, setCvTab] = useState<"pdf" | "summary">("pdf");
  const [pdfSrc, setPdfSrc] = useState(CV_PDF_BY_LANG.es);
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", content: DATA.es.chatGreeting }]);
  const [input, setInput] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setIsCvOpen(false);
        setActiveProject(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function changeLang(next: Lang) {
    setLang(next);
    setPdfSrc(CV_PDF_BY_LANG[next]);
    setMessages((prev) =>
      prev.length === 1 && prev[0].role === "assistant" ? [{ role: "assistant", content: DATA[next].chatGreeting }] : prev
    );
  }

  async function copyValue(val: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(field);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  }

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: t.projects.length };
    for (const p of t.projects) counts[p.category] = (counts[p.category] ?? 0) + 1;
    return counts;
  }, [t.projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return t.projects.filter((p) => {
      if (selectedCategory !== "ALL" && p.category !== selectedCategory) return false;
      if (!q) return true;
      return `${p.title} ${p.summary} ${p.impact} ${p.stack.join(" ")}`.toLowerCase().includes(q);
    });
  }, [t.projects, selectedCategory, searchQuery]);

  function sendChat(textOverride?: string) {
    const q = (textOverride ?? input).trim();
    if (!q) return;
    setMessages((prev) => [...prev, { role: "user", content: q }, { role: "assistant", content: generateSmartCvAnswer(q, lang) }]);
    if (!textOverride) setInput("");
  }

  const navLinks = [
    { href: "#top", label: t.nav.home },
    { href: "#services", label: t.nav.services },
    { href: "#projects", label: t.nav.projects },
    { href: "#profile", label: t.nav.profile },
    { href: "#process", label: t.nav.process },
    { href: "#faq", label: t.nav.faq },
    { href: "#chat-cv", label: t.nav.chat },
  ];

  return (
    <div id="top" className="min-h-screen bg-[#050811] text-slate-100">
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-[#224973] bg-[#050811]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
          <a href="#top" className="flex items-center gap-2.5 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2d6194] bg-[#0c213a] text-xs font-bold text-sky-200">
              &lt;/&gt;
            </span>
            <span className="text-sm text-white">Moroni Silva</span>
          </a>

          <nav className="hidden items-center gap-4 text-xs font-medium text-slate-300 lg:flex">
            {navLinks.slice(1).map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-sky-300">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="flex rounded-lg border border-[#224973] bg-[#07111f] p-0.5 text-[11px] font-semibold">
              {(["en", "es", "pt"] as Lang[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => changeLang(c)}
                  className={`rounded-md px-2 py-1 uppercase transition ${
                    lang === c ? "border border-[#3b72a8] bg-[#163b66] text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-lg border border-[#2d6194] bg-[#0c213a] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-sky-100 transition hover:border-[#4b86c2] hover:bg-[#14355c]"
            >
              <span>{menuOpen ? t.nav.closeBtn : t.nav.menuBtn}</span>
              <span className="text-sm leading-none text-sky-300">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm transition-opacity"
          onClick={() => setMenuOpen(false)}
        >
          <div className="mx-auto mt-[61px] max-w-6xl px-6" onClick={(e) => e.stopPropagation()}>
            <div className="rounded-b-3xl border border-t-0 border-[#2d6194] bg-[#07111f]/98 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c3d61] pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                    {t.nav.menuTitle}
                  </p>
                  <p className="text-xs text-slate-400">
                    <a href={emailUrl(lang)} className="hover:text-sky-300">{CONTACT_EMAIL}</a>
                    {" • "}
                    <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" className="hover:text-sky-300">
                      {CONTACT_PHONE}
                    </a>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setPdfSrc(CV_PDF_BY_LANG[lang]);
                      setCvTab("pdf");
                      setIsCvOpen(true);
                    }}
                    className="rounded-lg border border-[#3b72a8] bg-[#163b66] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1e4d82]"
                  >
                    {t.nav.viewCv}
                  </button>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg border border-[#244e7a] bg-[#0c213a] px-3.5 py-1.5 text-xs font-semibold text-sky-200 hover:border-[#3b72a8]"
                  >
                    {t.nav.talk} ↗
                  </a>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-[#1b3b5e] bg-[#050c17] px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-[#3b72a8] hover:bg-[#0c213a]"
                  >
                    <span>{l.label}</span>
                    <span className="text-sky-300">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl space-y-12 px-6 pt-24 pb-12">
        <section className="rounded-3xl border border-[#224973] bg-[#07111f]/95 p-7 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#244e7a] bg-[#0c213a] px-3 py-1 text-xs text-sky-200">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                {t.badge}
              </div>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
                {t.heroTitlePrefix}
                <span className="text-sky-300">{t.heroTitleAccent}</span>
                {t.heroTitleSuffix}
              </h1>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">{t.heroSubtitle}</p>
              <div className="mt-3 text-sm font-semibold text-sky-300">
                <span>&gt; {typed}</span>
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-sky-300 align-middle" />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPdfSrc(CV_PDF_BY_LANG[lang]);
                    setCvTab("pdf");
                    setIsCvOpen(true);
                  }}
                  className="rounded-xl border border-[#3b72a8] bg-[#163b66] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d82]"
                >
                  {t.btnCv}
                </button>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#265482] bg-[#0b1f36] px-5 py-2.5 text-sm font-semibold text-sky-200 hover:border-[#3b72a8]"
                >
                  {t.btnLinkedin} ↗
                </a>
                <a
                  href={emailUrl(lang)}
                  className="rounded-xl border border-[#265482] bg-[#0b1f36] px-5 py-2.5 text-sm font-semibold text-sky-200 hover:border-[#3b72a8]"
                >
                  ✉ {t.btnEmail}
                </a>
                <a
                  href={whatsappUrl(lang)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-emerald-500/60 bg-emerald-600/20 px-5 py-2.5 text-sm font-semibold text-emerald-200 hover:border-emerald-400 hover:bg-emerald-600/30"
                >
                  {t.btnWhatsapp} ↗
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copyValue(CONTACT_EMAIL, "email")}
                  className="rounded-lg border border-[#1c3d61] bg-[#050c17] px-3 py-1.5 text-xs text-slate-300 hover:border-[#2d6194]"
                >
                  {copied === "email" ? t.copied : `${t.copyEmail} (${CONTACT_EMAIL})`}
                </button>
                <button
                  type="button"
                  onClick={() => copyValue(CONTACT_PHONE, "phone")}
                  className="rounded-lg border border-[#1c3d61] bg-[#050c17] px-3 py-1.5 text-xs text-slate-300 hover:border-[#2d6194]"
                >
                  {copied === "phone" ? t.copied : `${t.copyPhone} (${CONTACT_PHONE})`}
                </button>
              </div>
            </div>

            {/* lg:pt-[42px] alinea el borde superior de la foto con el título grande */}
            <div className="flex justify-center lg:justify-start lg:pt-[42px]">
              <div className="h-64 w-64 overflow-hidden rounded-2xl border-2 border-[#2d6194] bg-[#0c213a] lg:h-[260px] lg:w-[260px]">
                <img src={AVATAR_SRC} alt="Moroni Silva" className="h-full w-full object-cover object-top" />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.servicesEyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-white">{t.servicesTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">{t.servicesSubtitle}</p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {t.services.map((s) => (
              <div key={s.title} className="flex flex-col justify-between rounded-2xl border border-[#1c3d61] bg-[#050c17] p-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-sky-300">{s.question}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.desc}</p>
                </div>
                <a
                  href={s.href}
                  className="mt-4 inline-block w-fit border-b border-[#3b72a8] pb-0.5 text-xs font-semibold text-sky-200 hover:text-white"
                >
                  {s.ctaLabel} →
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.projectsEyebrow}</p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-white">{t.projectsTitle}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { key: "ALL", label: t.filterAll },
                { key: "Academic Apps", label: t.filterLabels["Academic Apps"] },
                { key: "AI & Automation", label: t.filterLabels["AI & Automation"] },
                { key: "Operations & Support", label: t.filterLabels["Operations & Support"] },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedCategory(opt.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    selectedCategory === opt.key
                      ? "border border-[#3b72a8] bg-[#163b66] text-white"
                      : "border border-[#1c3d61] bg-[#050c17] text-slate-300 hover:border-[#2d6194]"
                  }`}
                >
                  {opt.label} <span className="text-sky-300">{categoryCounts[opt.key] ?? 0}</span>
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="mt-5 w-full rounded-xl border border-[#1e4269] bg-[#050c17] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#3b72a8]"
          />

          <div className="mt-6 divide-y divide-[#1a395c] rounded-2xl border border-[#1e4269] bg-[#050c17]">
            {filteredProjects.map((p) => (
              <div key={p.id} className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded border border-[#244e7a] bg-[#0c213a] px-2 py-0.5 text-sky-200">
                      {p.categoryLabel}
                    </span>
                    <span className="text-slate-400">{p.period}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-sm text-slate-300">{p.summary}</p>
                  <p className="text-xs font-medium text-sky-300">{p.impact}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveProject(p)}
                    className="rounded-lg border border-[#1e4269] bg-[#07111f] px-3 py-2 text-xs font-semibold text-sky-200 hover:border-[#3b72a8]"
                  >
                    {t.viewDetails}
                  </button>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-[#3b72a8] bg-[#163b66] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1e4d82]"
                    >
                      {t.repoLink}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="profile" className="scroll-mt-24 rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.profileEyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-white">{t.profileTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">{t.aboutIntro}</p>
          <div className="mt-6 grid gap-4 border-t border-[#1a395c] pt-6 md:grid-cols-2">
            {t.aboutBlocks.map((b) => (
              <div key={b.label} className="rounded-2xl border border-[#1b3b5e] bg-[#050c17] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-sky-300">{b.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{b.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.skillsEyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-white">{t.skillsTitle}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {t.skillGroups.map((g) => (
              <div key={g.category} className="rounded-2xl border border-[#1e4269] bg-[#050c17] p-5">
                <h3 className="text-base font-bold text-white">{g.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#224973] bg-[#0b1f36] px-2.5 py-1 text-xs text-sky-100"
                    >
                      ✓ {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7">
            <h2 className="font-serif text-2xl font-bold text-white">{t.experienceTitle}</h2>
            <div className="mt-4 space-y-3">
              {t.experience.map((e) => (
                <div key={e.company + e.period} className="rounded-2xl border border-[#1b3b5e] bg-[#050c17] p-4">
                  <div className="flex justify-between gap-2 text-xs text-sky-300">
                    <span>{e.company}</span>
                    <span className="text-slate-400">{e.period}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-white">{e.role}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{e.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7">
            <h2 className="font-serif text-2xl font-bold text-white">{t.educationTitle}</h2>
            <div className="mt-4 space-y-3">
              {t.education.map((ed) => (
                <div key={ed.title + ed.period} className="rounded-2xl border border-[#1b3b5e] bg-[#050c17] p-4">
                  <div className="flex justify-between gap-2 text-xs text-sky-300">
                    <span>{ed.institution}</span>
                    <span className="text-slate-400">{ed.period}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-white">{ed.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{ed.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-24 rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.howEyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-white">{t.howTitle}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.howSteps.map((s) => (
              <div key={s.num} className="rounded-2xl border border-[#1e4269] bg-[#050c17] p-5">
                <span className="font-serif text-2xl font-bold text-sky-300">{s.num}</span>
                <h3 className="mt-2 text-base font-bold text-white">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 rounded-3xl border border-[#1e4269] bg-[#07111f]/90 p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.faqEyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-white">{t.faqTitle}</h2>
          <div className="mt-5 divide-y divide-[#1a395c] border-t border-b border-[#1a395c]">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-white"
                  >
                    <span>{item.question}</span>
                    <span className="text-xl text-sky-300">{isOpen ? "×" : "+"}</span>
                  </button>
                  {isOpen && <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </section>

        <section id="chat-cv" className="scroll-mt-24 rounded-3xl border border-[#224973] bg-[#07111f]/95 p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.chatEyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-white">{t.chatTitle}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {t.suggested.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendChat(q)}
                className="rounded-full border border-[#224973] bg-[#0b1f36] px-3 py-1 text-xs text-sky-100 hover:border-[#3b72a8]"
              >
                {q}
              </button>
            ))}
          </div>
          <div className="mt-4 max-h-72 space-y-2.5 overflow-y-auto rounded-2xl border border-[#1a395c] bg-[#050a14] p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xl rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === "user"
                      ? "border border-[#3b72a8] bg-[#163b66] text-white"
                      : "border border-[#1c3d61] bg-[#07111f] text-slate-200"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendChat();
            }}
            className="mt-3 flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chatPlaceholder}
              className="flex-1 rounded-xl border border-[#1e4269] bg-[#050a14] px-4 py-2.5 text-sm text-white outline-none focus:border-[#3b72a8]"
            />
            <button
              type="submit"
              className="rounded-xl border border-[#3b72a8] bg-[#163b66] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d82]"
            >
              {t.chatSend}
            </button>
          </form>
        </section>

        <section className="rounded-3xl border border-[#224973] bg-[#07111f]/95 p-9 text-center">
          <p className="text-xs font-medium text-sky-300">• {t.ctaBadge}</p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-white">
            {t.ctaTitlePrefix}
            <span className="text-sky-300">{t.ctaTitleAccent}</span>?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">{t.ctaDesc}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#3b72a8] bg-[#163b66] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d82]"
            >
              {t.ctaLinkedin}
            </a>
            <a
              href={emailUrl(lang)}
              className="rounded-xl border border-[#244e7a] bg-[#0c213a] px-5 py-2.5 text-sm font-semibold text-sky-200 hover:border-[#3b72a8]"
            >
              ✉ {t.ctaEmail}
            </a>
            <a
              href={whatsappUrl(lang)}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-emerald-500/60 bg-emerald-600/20 px-5 py-2.5 text-sm font-semibold text-emerald-200 hover:border-emerald-400 hover:bg-emerald-600/30"
            >
              {t.ctaWhatsapp}
            </a>
            <button
              type="button"
              onClick={() => {
                setPdfSrc(CV_PDF_BY_LANG[lang]);
                setCvTab("pdf");
                setIsCvOpen(true);
              }}
              className="rounded-xl border border-[#244e7a] bg-[#0c213a] px-5 py-2.5 text-sm font-semibold text-sky-200 hover:border-[#3b72a8]"
            >
              {t.ctaCv}
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1e4269] bg-[#050811] py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex items-center gap-2 font-bold text-white">
              <span className="rounded border border-[#2d6194] bg-[#0c213a] px-2 py-0.5 text-xs text-sky-200">&lt;/&gt;</span>
              <span>MORONI SILVA PORTFOLIO</span>
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold text-white">
              {t.footerTitlePrefix}
              <span className="text-sky-300">{t.footerTitleAccent}</span>
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-400">{t.footerTagline}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <a href={emailUrl(lang)} className="text-slate-300 hover:text-sky-300">✉ {CONTACT_EMAIL}</a>
              <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" className="text-emerald-300 hover:text-emerald-200">
                WhatsApp {CONTACT_PHONE}
              </a>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.footerNavTitle}</p>
            <div className="mt-3 divide-y divide-[#1a395c] border-t border-[#1a395c] text-sm">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="block py-2.5 text-slate-300 hover:text-sky-300">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {isCvOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setIsCvOpen(false)}>
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#2d6194] bg-[#f5f2e8] text-slate-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 bg-[#efeadd] px-6 py-4">
              <div className="flex items-center gap-3">
                <img src={AVATAR_SRC} alt="Moroni Silva" className="h-11 w-11 rounded-full border border-[#163b66] object-cover object-top" />
                <div>
                  <h3 className="font-bold text-slate-950">{t.modalCvTitle}</h3>
                  <p className="text-xs text-slate-700">{CONTACT_EMAIL} • {CONTACT_PHONE}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setCvTab("pdf")} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${cvTab === "pdf" ? "bg-[#163b66] text-white" : "bg-white text-slate-800"}`}>
                  {t.tabPdf}
                </button>
                <button type="button" onClick={() => setCvTab("summary")} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${cvTab === "summary" ? "bg-[#163b66] text-white" : "bg-white text-slate-800"}`}>
                  {t.tabSummary}
                </button>
                <a href={pdfSrc} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-400 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900">
                  {t.openPdf}
                </a>
                <button type="button" onClick={() => setIsCvOpen(false)} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
                  {t.close}
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {cvTab === "pdf" ? (
                <div className="space-y-2">
                  {pdfSrc !== FALLBACK_CV_PDF_SRC && (
                    <button type="button" onClick={() => setPdfSrc(FALLBACK_CV_PDF_SRC)} className="text-xs underline text-slate-700">
                      {t.pdfFallback}
                    </button>
                  )}
                  <div className="h-[62vh] overflow-hidden rounded-xl border border-slate-300 bg-white">
                    <iframe src={pdfSrc} title="CV PDF" className="h-full w-full" />
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-sm text-slate-800">
                  <p>{t.aboutIntro}</p>
                  {t.experience.map((e) => (
                    <div key={e.company + e.period} className="border-l-2 border-[#163b66] pl-3">
                      <p className="font-bold text-slate-950">{e.role} — {e.company} ({e.period})</p>
                      <p className="text-xs text-slate-700">{e.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setActiveProject(null)}>
          <div className="w-full max-w-xl rounded-2xl border border-[#2d6194] bg-[#07111f] p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs text-sky-300">{activeProject.categoryLabel} • {activeProject.period}</span>
                <h3 className="mt-1 text-2xl font-bold text-white">{activeProject.title}</h3>
              </div>
              <button type="button" onClick={() => setActiveProject(null)} className="rounded-lg border border-[#224973] px-2.5 py-1 text-xs text-slate-300">
                {t.close}
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-300">{activeProject.summary}</p>
            <p className="mt-3 rounded-xl border border-[#244e7a] bg-[#0c213a] p-3 text-xs text-sky-200">{activeProject.impact}</p>
            <dl className="mt-4 space-y-3 text-sm">
              {(["challenge", "solution", "result"] as const).map((k) => (
                <div key={k}>
                  <dt className="text-xs font-bold uppercase tracking-wide text-sky-300">{t.caseLabels[k]}</dt>
                  <dd className="mt-1 leading-relaxed text-slate-200">{activeProject.caseStudy[k]}</dd>
                </div>
              ))}
            </dl>
            {activeProject.githubUrl && (
              <div className="mt-5 flex justify-end border-t border-[#1a395c] pt-4">
                <a href={activeProject.githubUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-[#3b72a8] bg-[#163b66] px-4 py-2 text-xs font-semibold text-white">
                  {t.repoLink}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}