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
  githubUrl: string;
  highlights: string[];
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
    return "ETE Cícero Dias (escuela técnica de ensino avanzado), Recife, Pernambuco, Brasil.";
  }

  if (q.includes("mba") || q.includes("phd") || q.includes("doctor") || q.includes("maestr")) {
    return lang === "en"
      ? "Currently pursuing a Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College; MBA and PhD are future goals."
      : lang === "pt"
      ? "Atualmente cursa o Bachelor's of Information Technology na BYU-Pathway Worldwide / Ensign College; MBA e PhD são planos futuros."
      : "Actualmente cursa el Bachelor's of Information Technology en BYU-Pathway Worldwide / Ensign College; MBA y PhD son metas futuras.";
  }

  if (q.includes("valor") || q.includes("value") || q.includes("obedien") || q.includes("respet") || q.includes("honest")) {
    return lang === "en"
      ? "Obedience, respect, honesty, kindness, patience, and sincerity."
      : lang === "pt"
      ? "Obediência, respeito, honestidade, amabilidade, paciência e sinceridade."
      : "Obediencia, respeto, honestidad, amabilidad, paciencia y sinceridad.";
  }

  if (q.includes("cognizant") || q.includes("seta") || q.includes("logro") || q.includes("experienc") || q.includes("python")) {
    return detailed
      ? "Cognizant (ServiceNow): 60+ reseteos en <1h, +18% satisfacción y -35% ramp-up con dashboards/automatizaciones. SETA: 1.000+ facturas aduaneras en 4 días y +15% eficiencia. Apps en Python/Flask y CS104."
      : "Soporte técnico, sistemas y automatización con experiencia en Cognizant, SETA, liderazgo y proyectos en Python/Flask.";
  }

  return lang === "en"
    ? "Moroni Silva is a Brazilian Technical Support Engineer & System Administrator based in Buenos Aires. Ask for details if you want metrics or dates."
    : lang === "pt"
    ? "Moroni Silva é Technical Support Engineer & System Administrator brasileiro em Buenos Aires. Peça detalhes se quiser métricas ou datas."
    : "Moroni Silva es Technical Support Engineer & System Administrator brasileño en Buenos Aires. Pide detalles si quieres métricas o fechas.";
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
    footerTagline: string;
    footerNavTitle: string;
    modalCvTitle: string;
    close: string;
    openPdf: string;
    tabPdf: string;
    tabSummary: string;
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
      menuBtn: "MENÚ",
      menuTitle: "Navegación desplegable",
      viewCv: "Ver CV",
      talk: "Hablemos",
    },
    badge: "Disponible • Soporte Técnico, Sistemas e IA",
    heroTitlePrefix: "Resuelvo incidencias y ",
    heroTitleAccent: "automatizo procesos",
    heroTitleSuffix: " que hacen crecer tu operación.",
    heroSubtitle: "Moroni Silva • Technical Support Engineer & System Administrator (PT / ES / EN).",
    btnCv: "Ver CV embebido",
    btnLinkedin: "LinkedIn",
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
    viewDetails: "Ver detalles →",
    repoLink: "GitHub ↗",
    projects: [
      { id: "agrodose", title: "AgroDose Calculator", period: "Académico", category: "Academic Apps", categoryLabel: "App Académica", summary: "Calculadora práctica para estimar fertilizantes con lógica estructurada.", impact: "Aplica validaciones y reglas condicionales.", stack: ["Logic", "Validation"], githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator.git", highlights: ["Validación de entradas.", "Versionado en GitHub."] },
      { id: "api-pulse", title: "API Pulse Reader (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App Académica", summary: "Lectura y revisión de respuestas de API en Python.", impact: "Depuración y análisis de datos JSON.", stack: ["Python", "APIs", "JSON"], githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog.git", highlights: ["Consumo de APIs.", "Revisión de código."] },
      { id: "flask-quiz", title: "Flask Route Quiz Engine", period: "CS104", category: "Academic Apps", categoryLabel: "App Académica", summary: "App web con Flask enfocada en rutas HTTP y cuestionario interactivo.", impact: "Integra backend Flask con lógica de flujo.", stack: ["Python", "Flask"], githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog.git", highlights: ["Rutas en Flask.", "Codespaces / GitHub."] },
      { id: "ledgerflow", title: "LedgerFlow Python", period: "CS104", category: "Academic Apps", categoryLabel: "App Académica", summary: "Registro de movimientos y cálculo de saldos en Python.", impact: "Seguimiento limpio de balances.", stack: ["Python", "Finance"], githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog.git", highlights: ["Acumulación precisa.", "Estructura clara."] },
      { id: "cognizant-auto", title: "Dashboards & Automations", period: "Cognizant", category: "AI & Automation", categoryLabel: "IA & Automatización", summary: "Dashboards y automatizaciones para soporte multilingüe en ServiceNow.", impact: "-35% ramp-up y +18% satisfacción.", stack: ["ServiceNow", "Excel + AI"], githubUrl: GITHUB_PROFILE_URL, highlights: ["60+ resets en <1h.", "Mejora de KB."] },
      { id: "seta-ops", title: "Customs & Ticket Workflows", period: "SETA", category: "Operations & Support", categoryLabel: "Soporte & Ops", summary: "Optimización de facturación aduanera y tickets para Shopify.", impact: "1.000+ facturas en 4 días.", stack: ["Shopify", "Workflows"], githubUrl: GITHUB_PROFILE_URL, highlights: ["+15% eficiencia.", "Menos costos extra."] },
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
    skillsEyebrow: "Expertise & Capabilities",
    skillsTitle: "Habilidades.",
    skillGroups: [
      { category: "Support & ITSM", items: ["ServiceNow", "PT / ES / EN Help Desk", "Root Cause Analysis", "Knowledge Base", "SLA Handling"] },
      { category: "Systems & Cloud", items: ["Windows Server", "Active Directory & GPO", "AWS EC2", "Fleet Manager", "Virtualization"] },
      { category: "Code & Automation", items: ["Python", "Flask & APIs", "Next.js & TypeScript", "SQL", "Excel + AI Dashboards"] },
    ],
    educationTitle: "Educación y Certificaciones",
    education: [
      { title: "Bachelor's of Information Technology", institution: "BYU-Pathway Worldwide – Ensign College", period: "2026 – Presente", location: "EE. UU." },
      { title: "Salesforce Admin, IT Support, AI Agents & Excel + AI", institution: "Udemy", period: "2024 – 2026", location: "Buenos Aires" },
      { title: "Multimedia Technician (Ensino Avançado)", institution: "ETE Cícero Dias", period: "2017 – 2020", location: "Recife, Brasil" },
      { title: "IT & Technical Support", institution: "EnNET", period: "2015 – 2017", location: "Pernambuco, Brasil" },
    ],
    experienceTitle: "Experiencia Profesional",
    experience: [
      { role: "Programmer Analyst – Help Desk Agent", company: "Cognizant", period: "Sep 2024 – Sep 2026", location: "CABA, Argentina", description: "60+ reseteos de contraseña en <1h en ServiceNow, +18% satisfacción de clientes y -35% ramp-up con dashboards/automatizaciones.", tags: ["ServiceNow", "Dashboards", "Automation"] },
      { role: "Customer Service & Technical Support", company: "SETA", period: "Ene 2024 – Jul 2024", location: "Pernambuco, Brasil", description: "1.000+ facturas aduaneras en 4 días para tiendas Shopify y +15% en eficiencia de tickets.", tags: ["Shopify", "Customs Ops", "Tickets"] },
      { role: "Retail Operations & Event Marketing", company: "Só Motor Brazil", period: "Ago 2023 – Ene 2024", location: "Pernambuco, Brasil", description: "Operación en tienda y eventos (Autonor 2023, 50+ asistentes).", tags: ["Operations", "Events"] },
      { role: "Full-time Missionary & Team Leader", company: "The Church of Jesus Christ of Latter-day Saints", period: "Jun 2021 – Jun 2023", location: "Brasil y Argentina", description: "Liderazgo de hasta 50 miembros y +20% en rendimiento de KPIs.", tags: ["Leadership", "KPIs"] },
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
      { question: "¿Cómo arrancamos una conversación?", answer: "Por LinkedIn o correo contándome el rol o incidencia a resolver. Reviso el contexto y respondo con claridad." },
      { question: "¿En qué idiomas podés operar?", answer: "Español y Portugués fluidos, e Inglés intermedio para documentación y soporte técnico." },
      { question: "¿Qué recibo al final de una mejora o automatización?", answer: "Flujos funcionando, documentación clara y métricas o tableros para sostener la operación." },
      { question: "¿Puedo ver tu CV y proyectos reales?", answer: "Sí: abre el CV embebido desde la barra superior o revisa los repositorios en la sección Proyectos." },
    ],
    chatEyebrow: "Habla con mi CV (IA)",
    chatTitle: "Pregunta lo que quieras sobre mi perfil",
    chatGreeting: "Hola, soy el asistente de CV de Moroni. Respondo breve por defecto o amplio si pides detalles.",
    chatPlaceholder: "Ej: ¿Sos brasileño?, ¿Cuándo nació?, ¿Cuáles son sus valores?...",
    chatSend: "Preguntar",
    suggested: ["¿Sos brasileño?", "¿Cuándo nació?", "¿Cuáles son sus valores?", "Logros en detalle"],
    ctaBadge: "Disponible para nuevas oportunidades",
    ctaTitlePrefix: "¿Hay un proceso que hoy te ",
    ctaTitleAccent: "frena",
    ctaDesc: "Conversemos sobre soporte técnico, administración de sistemas, automatización o tu próximo equipo.",
    ctaLinkedin: "Escribime por LinkedIn ↗",
    ctaCv: "Ver CV embebido",
    footerTagline: "Explorando soporte técnico, sistemas, datos e IA para construir operaciones confiables.",
    footerNavTitle: "Navegación",
    modalCvTitle: "CV Embebido — Moroni Silva",
    close: "Cerrar ✕",
    openPdf: "Abrir PDF ↗",
    tabPdf: "Visor PDF",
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
    viewDetails: "View details →",
    repoLink: "GitHub ↗",
    projects: [
      { id: "agrodose", title: "AgroDose Calculator", period: "Academic", category: "Academic Apps", categoryLabel: "Academic App", summary: "Fertilizer calculator with structured logic.", impact: "Applies input validation and rules.", stack: ["Logic", "Validation"], githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator.git", highlights: ["Input validation.", "On GitHub."] },
      { id: "api-pulse", title: "API Pulse Reader (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "Academic App", summary: "Reads and revises API responses in Python.", impact: "JSON debugging and review.", stack: ["Python", "APIs", "JSON"], githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog.git", highlights: ["API consumption.", "Code review."] },
      { id: "flask-quiz", title: "Flask Route Quiz Engine", period: "CS104", category: "Academic Apps", categoryLabel: "Academic App", summary: "Flask web app for HTTP routing and quiz flow.", impact: "Connects routes with quiz logic.", stack: ["Python", "Flask"], githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog.git", highlights: ["Flask routes.", "Codespaces / GitHub."] },
      { id: "ledgerflow", title: "LedgerFlow Python", period: "CS104", category: "Academic Apps", categoryLabel: "Academic App", summary: "Tracks entries and balances in Python.", impact: "Clean ledger tracking.", stack: ["Python", "Finance"], githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog.git", highlights: ["Accurate totals.", "Clear structure."] },
      { id: "cognizant-auto", title: "Dashboards & Automations", period: "Cognizant", category: "AI & Automation", categoryLabel: "AI & Automation", summary: "Dashboards and automations for multilingual ServiceNow support.", impact: "-35% ramp-up & +18% CSAT.", stack: ["ServiceNow", "Excel + AI"], githubUrl: GITHUB_PROFILE_URL, highlights: ["60+ resets in <1h.", "KB updates."] },
      { id: "seta-ops", title: "Customs & Ticket Workflows", period: "SETA", category: "Operations & Support", categoryLabel: "Support & Ops", summary: "Customs billing and ticket workflows for Shopify.", impact: "1,000+ invoices in 4 days.", stack: ["Shopify", "Workflows"], githubUrl: GITHUB_PROFILE_URL, highlights: ["+15% efficiency.", "Lower costs."] },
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
      { title: "Bachelor's of Information Technology", institution: "BYU-Pathway Worldwide – Ensign College", period: "2026 – Present", location: "USA" },
      { title: "Salesforce Admin, IT Support, AI Agents & Excel + AI", institution: "Udemy", period: "2024 – 2026", location: "Buenos Aires" },
      { title: "Multimedia Technician", institution: "ETE Cícero Dias", period: "2017 – 2020", location: "Recife, Brazil" },
      { title: "IT & Technical Support", institution: "EnNET", period: "2015 – 2017", location: "Pernambuco, Brazil" },
    ],
    experienceTitle: "Professional Experience",
    experience: [
      { role: "Programmer Analyst – Help Desk Agent", company: "Cognizant", period: "Sep 2024 – Sep 2026", location: "CABA, Argentina", description: "60+ password resets in <1h on ServiceNow, +18% CSAT, and -35% ramp-up via dashboards/automations.", tags: ["ServiceNow", "Dashboards", "Automation"] },
      { role: "Customer Service & Technical Support", company: "SETA", period: "Jan 2024 – Jul 2024", location: "Pernambuco, Brazil", description: "1,000+ customs invoices in 4 days for Shopify stores and +15% ticket efficiency.", tags: ["Shopify", "Customs Ops", "Tickets"] },
      { role: "Retail Operations & Event Marketing", company: "Só Motor Brazil", period: "Aug 2023 – Jan 2024", location: "Pernambuco, Brazil", description: "Store and event operations (Autonor 2023, 50+ attendees).", tags: ["Operations", "Events"] },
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
      { question: "How do we start?", answer: "Message me on LinkedIn or email with the role or problem. I review context and reply clearly." },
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
    footerTagline: "Exploring support, systems, data, and AI to build reliable operations.",
    footerNavTitle: "Navigation",
    modalCvTitle: "Embedded CV — Moroni Silva",
    close: "Close ✕",
    openPdf: "Open PDF ↗",
    tabPdf: "PDF Viewer",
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
      menuBtn: "MENU",
      menuTitle: "Navegação suspensa",
      viewCv: "Ver CV",
      talk: "Vamos falar",
    },
    badge: "Disponível • Suporte Técnico, Sistemas e IA",
    heroTitlePrefix: "Resolvo incidentes e ",
    heroTitleAccent: "automatizo processos",
    heroTitleSuffix: " que escalam sua operação.",
    heroSubtitle: "Moroni Silva • Technical Support Engineer & System Administrator (PT / ES / EN).",
    btnCv: "Ver CV embutido",
    btnLinkedin: "LinkedIn",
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
    viewDetails: "Ver detalhes →",
    repoLink: "GitHub ↗",
    projects: [
      { id: "agrodose", title: "AgroDose Calculator", period: "Acadêmico", category: "Academic Apps", categoryLabel: "App Acadêmico", summary: "Calculadora prática para fertilizantes com lógica estruturada.", impact: "Aplica validações e regras.", stack: ["Logic", "Validation"], githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator.git", highlights: ["Validação de entradas.", "No GitHub."] },
      { id: "api-pulse", title: "API Pulse Reader (CS104)", period: "CS104", category: "Academic Apps", categoryLabel: "App Acadêmico", summary: "Leitura e revisão de respostas de API em Python.", impact: "Depuração JSON.", stack: ["Python", "APIs", "JSON"], githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog.git", highlights: ["Consumo de APIs.", "Revisão de código."] },
      { id: "flask-quiz", title: "Flask Route Quiz Engine", period: "CS104", category: "Academic Apps", categoryLabel: "App Acadêmico", summary: "App web com Flask para rotas HTTP e quiz.", impact: "Integra rotas e lógica.", stack: ["Python", "Flask"], githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog.git", highlights: ["Rotas Flask.", "Codespaces / GitHub."] },
      { id: "ledgerflow", title: "LedgerFlow Python", period: "CS104", category: "Academic Apps", categoryLabel: "App Acadêmico", summary: "Acompanhamento de lançamentos e saldos em Python.", impact: "Controle claro de saldo.", stack: ["Python", "Finance"], githubUrl: "