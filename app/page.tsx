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
      () => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [words, wordIndex, subIndex, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return words[wordIndex]?.slice(0, subIndex) ?? "";
}

const TRANSLATIONS: Record<
  Lang,
  {
    nav: {
      about: string;
      skills: string;
      education: string;
      projects: string;
      chat: string;
    };
    statusBadge: string;
    roleTitle: string;
    btnCvEmbedded: string;
    btnLinkedin: string;
    btnCopyEmail: string;
    btnCopyPhone: string;
    copiedLabel: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutIntro: string;
    aboutBlocks: { label: string; value: string }[];
    btnMoreExperience: string;
    skillsEyebrow: string;
    skillsTitle: string;
    skillGroups: SkillGroup[];
    educationEyebrow: string;
    educationTitle: string;
    education: EducationEntry[];
    experienceEyebrow: string;
    experienceTitle: string;
    experience: ExperienceEntry[];
    projectsEyebrow: string;
    projectsTitle: string;
    searchPlaceholder: string;
    noProjectsMatch: string;
    clearSearch: string;
    filterAll: string;
    viewDetails: string;
    repoLink: string;
    impactPrefix: string;
    projects: ProjectItem[];
    chatEyebrow: string;
    chatTitle: string;
    chatSubtitle: string;
    chatGreeting: string;
    chatPlaceholder: string;
    chatSend: string;
    chatThinking: string;
    suggestedQuestions: string[];
    cvModalTitle: string;
    cvModalClose: string;
    cvModalDownload: string;
    cvTabPdf: string;
    cvTabSummary: string;
    cvPdfHint: string;
    cvFallbackHint: string;
    footerText: string;
  }
> = {
  es: {
    nav: {
      about: "Acerca de mí",
      skills: "Habilidades",
      education: "Educación",
      projects: "Proyectos",
      chat: "AI CV Chat",
    },
    statusBadge: "Disponible • Soporte Técnico, Sistemas e IA",
    roleTitle: "Technical Support Engineer & System Administrator",
    btnCvEmbedded: "Ver CV embebido",
    btnLinkedin: "LinkedIn",
    btnCopyEmail: "Copiar correo",
    btnCopyPhone: "Copiar teléfono",
    copiedLabel: "¡Copiado!",
    aboutEyebrow: "Perfil & Trayectoria",
    aboutTitle: "Acerca de mí",
    aboutIntro:
      "Analista de soporte técnico y operaciones con 2 años en Cognizant gestionando incidencias multilingües (PT/ES/EN), mejorando bases de conocimiento y construyendo dashboards y automatizaciones que redujeron en 35% el tiempo de adaptación de analistas. Actualmente buscando nuevas oportunidades, con escucha atenta a cada oferta o problema por resolver y guiado por valores de obediencia, respeto, honestidad, amabilidad, paciencia y sinceridad.",
    aboutBlocks: [
      {
        label: "Educación y Proyección Académica",
        value:
          "Estudió en una escuela técnica de ensino avanzado ETE Cícero Dias en Recife, Pernambuco, Brasil. Actualmente cursa el Bachelor's of Information Technology en BYU-Pathway Worldwide / Ensign College, con cursos en Udemy (Salesforce Administrator, IT Support Bootcamp, Intro to AI Agents & Agentic AI, Excel + AI, AI + ChatGPT) y EnNET. A futuro proyecta cursar un MBA y luego un PhD.",
      },
      {
        label: "Soporte, Sistemas & Automatización",
        value:
          "Resolución de incidencias en ServiceNow (60+ reseteos de contraseña en <1 h), administración de Windows Server / Active Directory, AWS EC2 y Fleet Manager, Python, Flask, SQL, dashboards y flujos asistidos por IA.",
      },
      {
        label: "Experiencia y Liderazgo",
        value:
          "Cognizant (Programmer Analyst – Help Desk Agent, +18% satisfacción de clientes, -35% ramp-up), SETA (1.000+ facturas aduaneras en 4 días, +15% eficiencia en tickets), Só Motor Brazil y liderazgo de equipos de hasta 50 personas con mejoras de KPIs del +20%.",
      },
      {
        label: "Vida Personal, Valores y Disponibilidad",
        value:
          "Portugués y Español fluidos, Inglés intermedio. Casado hace poco más de un año y muy feliz junto a su esposa y familia; forma parte de La iglesia de Jesucristo de los santos de los ultimos dias. Fuera de la pantalla disfruta leer, descubrir o crear tecnologías, buscar nuevas ideas para el trabajo y la vida, jugar fútbol, andar en bici y hacer deporte. Abierto a escuchar ofertas y oportunidades.",
      },
    ],
    btnMoreExperience: "Ver experiencia detallada",
    skillsEyebrow: "Stack & Competencias",
    skillsTitle: "Habilidades",
    skillGroups: [
      {
        category: "Technical Support & ITSM",
        items: [
          "ServiceNow Incident Management",
          "Multilingual Help Desk (PT / ES / EN)",
          "Root Cause Analysis",
          "Knowledge Base Optimization",
          "SLA & Escalation Handling",
        ],
      },
      {
        category: "Systems & Cloud",
        items: [
          "Windows Server Administration",
          "Active Directory (Users & GPO)",
          "AWS EC2 & Fleet Manager",
          "Virtualization",
          "IT Infrastructure",
        ],
      },
      {
        category: "Programming & Web",
        items: [
          "Python",
          "Flask & REST APIs",
          "Next.js (App Router) & TypeScript",
          "Tailwind CSS",
          "SQL & CRM Workflows",
        ],
      },
      {
        category: "AI, Data & Operations",
        items: [
          "AI Agents & Prompt Workflows",
          "Excel + AI & Dashboards",
          "Process Automation",
          "Customs & Billing Workflows",
          "Cross-Cultural Coordination",
        ],
      },
    ],
    educationEyebrow: "Formación Académica",
    educationTitle: "Educación y Certificaciones",
    education: [
      {
        title: "Bachelor's of Information Technology",
        institution: "BYU-Pathway Worldwide – Ensign College",
        period: "2026 – Presente",
        location: "Utah, EE. UU.",
      },
      {
        title: "Salesforce Administrator, IT Support Bootcamp, Intro to AI Agents & Agentic AI, Excel + AI, AI + ChatGPT",
        institution: "Udemy",
        period: "Nov 2024 – Ene 2026",
        location: "Buenos Aires, Argentina",
      },
      {
        title: "Multimedia Technician (Escuela técnica de ensino avanzado)",
        institution: "ETE Cícero Dias",
        period: "2017 – 2020",
        location: "Recife, Pernambuco, Brasil",
      },
      {
        title: "IT and Technical Support Professional",
        institution: "EnNET",
        period: "2015 – 2017",
        location: "Pernambuco, Brasil",
      },
    ],
    experienceEyebrow: "Historial Laboral",
    experienceTitle: "Experiencia Profesional",
    experience: [
      {
        role: "Programmer Analyst – Help Desk Agent",
        company: "Cognizant",
        period: "Sep 2024 – Sep 2026",
        location: "CABA, Argentina",
        description:
          "Análisis técnico multilingüe, resolución de incidencias en ServiceNow (60+ reseteos de contraseña en <1 h), mejora de base de conocimiento (+18% satisfacción de clientes) y dashboards/automatizaciones (-35% ramp-up de analistas).",
        tags: ["ServiceNow", "Multilingual Support", "Dashboards", "Automation"],
      },
      {
        role: "Customer Service and Technical Support",
        company: "SETA",
        period: "Ene 2024 – Jul 2024",
        location: "Pernambuco, Brasil",
        description:
          "Soporte operativo y de clientes para tiendas Shopify, procesando 1.000+ facturas aduaneras en 4 días y mejorando la eficiencia de tickets en 15%.",
        tags: ["Shopify", "Customs Ops", "Ticket Workflows", "Coordination"],
      },
      {
        role: "Retail Operations & Event Marketing Support",
        company: "Só Motor Brazil",
        period: "Ago 2023 – Ene 2024",
        location: "Pernambuco, Brasil",
        description:
          "Operación en tienda y eventos, incluyendo stand en Autonor 2023 (50+ asistentes) y simulador de carreras.",
        tags: ["Operations", "Customer Engagement", "Events"],
      },
      {
        role: "Full-time Missionary & Team Leader",
        company: "The Church of Jesus Christ of Latter-day Saints",
        period: "Jun 2021 – Jun 2023",
        location: "Cuiabá (Brasil) y Buenos Aires Sur (Argentina)",
        description:
          "Liderazgo de equipos de hasta 50 miembros, capacitaciones (+20% en rendimiento), cumplimiento de KPIs y adaptación intercultural.",
        tags: ["Leadership (50+)", "Training (+20% KPIs)", "Cross-Cultural"],
      },
    ],
    projectsEyebrow: "Código & Casos Reales",
    projectsTitle: "Proyectos y Apps Académicas",
    searchPlaceholder: "Buscar por tecnología o palabra clave (ej: Python, Flask, ServiceNow, CS104)...",
    noProjectsMatch: "No hay proyectos que coincidan con ese filtro o búsqueda.",
    clearSearch: "Limpiar búsqueda",
    filterAll: "Todos",
    viewDetails: "Ver detalles →",
    repoLink: "GitHub ↗",
    impactPrefix: "Resultado:",
    projects: [
      {
        id: "agrodose-calculator",
        title: "AgroDose Calculator",
        period: "Proyecto Académico",
        category: "Academic Apps",
        categoryLabel: "App Académica",
        summary:
          "Calculadora práctica orientada al cálculo de fertilizantes con lógica estructurada y validación de entradas.",
        impact: "Aplica cálculos numéricos y reglas condicionales a un caso práctico.",
        stack: ["Calculator Logic", "Validation", "GitHub"],
        githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator.git",
        highlights: [
          "Lógica de cálculo enfocada en claridad y validación de datos.",
          "Versionado en GitHub.",
        ],
      },
      {
        id: "api-pulse-reader",
        title: "API Pulse Reader (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Académica",
        summary:
          "Lectura, revisión y consumo de respuestas de API en Python para interpretar datos y depurar estructuras.",
        impact: "Refuerza consumo de APIs, inspección de datos y revisión de código en Python.",
        stack: ["Python", "APIs", "JSON", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog.git",
        highlights: [
          "Consumo y revisión de respuestas de API en Python.",
          "Práctica de análisis de datos y depuración.",
        ],
      },
      {
        id: "flask-route-quiz",
        title: "Flask Route Quiz Engine (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Académica",
        summary:
          "Aplicación web con Flask enfocada en rutas HTTP y dinámica interactiva de cuestionario en Python.",
        impact: "Conecta rutas web en Flask con lógica interactiva de preguntas y respuestas.",
        stack: ["Python", "Flask", "Routing", "Web App"],
        githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog.git",
        highlights: [
          "Rutas y flujo interactivo implementados con Flask.",
          "Desarrollado y versionado en Codespaces / GitHub.",
        ],
      },
      {
        id: "ledgerflow-python",
        title: "LedgerFlow Python (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Académica",
        summary:
          "Utilidad en Python para registrar movimientos financieros y calcular saldos de forma organizada.",
        impact: "Practica seguimiento de datos, acumulación y lógica clara en Python.",
        stack: ["Python", "Finance Tracking", "Logic", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog.git",
        highlights: [
          "Seguimiento estructurado de registros y balances en Python.",
          "Código limpio orientado a precisión.",
        ],
      },
      {
        id: "numbercraft-lab",
        title: "NumberCraft Lab (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Académica",
        summary:
          "Laboratorio en Python sobre propiedades numéricas, operaciones y razonamiento algorítmico.",
        impact: "Fortalece fundamentos de programación y lógica matemática en Python.",
        stack: ["Python", "Number Logic", "Algorithms", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-4-5-the-nature-of-numbers-python-the-nature-of-numbers-starter-moronikassio-prog.git",
        highlights: [
          "Exploración de reglas numéricas mediante ejercicios en Python.",
          "Base algorítmica previa a APIs y aplicaciones web.",
        ],
      },
      {
        id: "cognizant-automations",
        title: "Dashboards & Automations (Cognizant)",
        period: "Sep 2024 – Sep 2026",
        category: "AI & Automation",
        categoryLabel: "Automatización e IA",
        summary:
          "Dashboards y automatizaciones de procesos para soporte multilingüe y análisis técnico en ServiceNow.",
        impact: "Redujo en 35% el ramp-up de analistas y apoyó +18% en satisfacción de clientes.",
        stack: ["ServiceNow", "Excel + AI", "Dashboards", "Automation"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "60+ reseteos de contraseña en menos de 1 hora en ServiceNow.",
          "Mejora de documentación y corrección de errores en programas.",
        ],
      },
      {
        id: "seta-customs-workflow",
        title: "Customs & Ticket Workflows (SETA)",
        period: "Ene 2024 – Jul 2024",
        category: "Operations & Support",
        categoryLabel: "Soporte y Operaciones",
        summary:
          "Optimización de flujos de tickets y facturación aduanera para tiendas Shopify en Pernambuco, Brasil.",
        impact: "Procesó 1.000+ facturas aduaneras en 4 días y mejoró en 15% la eficiencia de tickets.",
        stack: ["Shopify", "Customs Ops", "Workflows"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Evitó cargos por importación y ahorró meses de costos adicionales.",
          "Coordinó tareas del equipo para mayor orden operativo.",
        ],
      },
    ],
    chatEyebrow: "Asistente Inteligente del CV",
    chatTitle: "Pregunta lo que quieras sobre mí y mi CV",
    chatSubtitle:
      "Responde de forma breve y general por defecto; si pides detalles, amplía con métricas, fechas y contexto.",
    chatGreeting:
      "¡Hola! Soy el asistente de Moroni Silva. Puedo darte respuestas breves o entrar en detalle si lo pides: nacionalidad, nacimiento, secundaria, MBA/PhD, valores, hobbies, familia, disponibilidad o experiencia.",
    chatPlaceholder: "Escribe una pregunta (ej: ¿Sos brasileño?, ¿Cuándo nació?, ¿Cuáles son sus valores?)...",
    chatSend: "Preguntar",
    chatThinking: "Analizando tu pregunta...",
    suggestedQuestions: [
      "¿Sos brasileño o de qué nacionalidad?",
      "¿Cuándo nació?",
      "¿Cuáles son sus valores?",
      "¿Dónde estudió la secundaria?",
      "¿Qué logros tuvo en detalle?",
    ],
    cvModalTitle: "CV Embebido — Moroni Silva",
    cvModalClose: "Cerrar ✕",
    cvModalDownload: "Abrir / Imprimir PDF",
    cvTabPdf: "Visor PDF",
    cvTabSummary: "Resumen estructurado",
    cvPdfHint: "CV en Español (si no carga, se usa el respaldo general).",
    cvFallbackHint: "Si el archivo por idioma no está disponible, abre /cv-moroni-silva.pdf.",
    footerText: "Moroni Silva • Technical Support Engineer & System Administrator",
  },
  en: {
    nav: {
      about: "About me",
      skills: "Skills",
      education: "Education",
      projects: "Projects",
      chat: "AI CV Chat",
    },
    statusBadge: "Available • Technical Support, Systems & AI",
    roleTitle: "Technical Support Engineer & System Administrator",
    btnCvEmbedded: "View Embedded CV",
    btnLinkedin: "LinkedIn",
    btnCopyEmail: "Copy email",
    btnCopyPhone: "Copy phone",
    copiedLabel: "Copied!",
    aboutEyebrow: "Profile & Background",
    aboutTitle: "About me",
    aboutIntro:
      "Operations and technical support analyst with 2 years at Cognizant handling multilingual incidents (PT/ES/EN), improving knowledge base documentation, and building dashboards and automations that cut analyst ramp-up time by 35%. Actively open to new opportunities, listening carefully to every role or problem to solve, and guided by obedience, respect, honesty, kindness, patience, and sincerity.",
    aboutBlocks: [
      {
        label: "Education & Academic Roadmap",
        value:
          "Attended the ETE Cícero Dias technical high school (ensino avançado) in Recife, Pernambuco, Brazil. Currently pursuing a Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College, with Udemy courses (Salesforce Administrator, IT Support Bootcamp, Intro to AI Agents & Agentic AI, Excel + AI, AI + ChatGPT) and EnNET. Future goal: pursue an MBA and then a PhD.",
      },
      {
        label: "Support, Systems & Automation",
        value:
          "ServiceNow incident resolution (60+ password resets in under an hour), Windows Server / Active Directory, AWS EC2 & Fleet Manager, Python, Flask, SQL, dashboards, and AI-assisted workflows.",
      },
      {
        label: "Experience & Leadership",
        value:
          "Cognizant (Programmer Analyst – Help Desk Agent, +18% customer satisfaction, -35% ramp-up), SETA (1,000+ customs invoices in 4 days, +15% ticket efficiency), Só Motor Brazil, and leading teams up to 50 members with +20% performance gains.",
      },
      {
        label: "Personal Life, Values & Availability",
        value:
          "Fluent Portuguese and Spanish, intermediate English. Happily married for a little over a year, values time with his wife and family, and is part of The Church of Jesus Christ of Latter-day Saints. Outside screen time, he loves reading, discovering or building new technologies, bringing fresh ideas to work and life, playing soccer, riding a bike, and sports. Always glad to hear about roles and opportunities.",
      },
    ],
    btnMoreExperience: "View detailed experience",
    skillsEyebrow: "Stack & Capabilities",
    skillsTitle: "Skills",
    skillGroups: [
      {
        category: "Technical Support & ITSM",
        items: [
          "ServiceNow Incident Management",
          "Multilingual Help Desk (PT / ES / EN)",
          "Root Cause Analysis",
          "Knowledge Base Optimization",
          "SLA & Escalation Handling",
        ],
      },
      {
        category: "Systems & Cloud",
        items: [
          "Windows Server Administration",
          "Active Directory (Users & GPO)",
          "AWS EC2 & Fleet Manager",
          "Virtualization",
          "IT Infrastructure",
        ],
      },
      {
        category: "Programming & Web",
        items: [
          "Python",
          "Flask & REST APIs",
          "Next.js (App Router) & TypeScript",
          "Tailwind CSS",
          "SQL & CRM Workflows",
        ],
      },
      {
        category: "AI, Data & Operations",
        items: [
          "AI Agents & Prompt Workflows",
          "Excel + AI & Dashboards",
          "Process Automation",
          "Customs & Billing Workflows",
          "Cross-Cultural Coordination",
        ],
      },
    ],
    educationEyebrow: "Academic Background",
    educationTitle: "Education & Certifications",
    education: [
      {
        title: "Bachelor's of Information Technology",
        institution: "BYU-Pathway Worldwide – Ensign College",
        period: "2026 – Present",
        location: "Utah, USA",
      },
      {
        title: "Salesforce Administrator, IT Support Bootcamp, Intro to AI Agents & Agentic AI, Excel + AI, AI + ChatGPT",
        institution: "Udemy",
        period: "Nov 2024 – Jan 2026",
        location: "Buenos Aires, Argentina",
      },
      {
        title: "Multimedia Technician (Technical High School / Ensino Avançado)",
        institution: "ETE Cícero Dias",
        period: "2017 – 2020",
        location: "Recife, Pernambuco, Brazil",
      },
      {
        title: "IT and Technical Support Professional",
        institution: "EnNET",
        period: "2015 – 2017",
        location: "Pernambuco, Brazil",
      },
    ],
    experienceEyebrow: "Work History",
    experienceTitle: "Professional Experience",
    experience: [
      {
        role: "Programmer Analyst – Help Desk Agent",
        company: "Cognizant",
        period: "Sep 2024 – Sep 2026",
        location: "CABA, Argentina",
        description:
          "Multilingual technical program analysis, ServiceNow incident resolution (60+ password resets in <1 hr), knowledge base improvements (+18% customer satisfaction), and dashboards/automations (-35% analyst ramp-up).",
        tags: ["ServiceNow", "Multilingual Support", "Dashboards", "Automation"],
      },
      {
        role: "Customer Service and Technical Support",
        company: "SETA",
        period: "Jan 2024 – Jul 2024",
        location: "Pernambuco, Brazil",
        description:
          "Customer and operational support for Shopify stores, processing 1,000+ customs invoices in 4 days and improving ticket-management efficiency by 15%.",
        tags: ["Shopify", "Customs Ops", "Ticket Workflows", "Coordination"],
      },
      {
        role: "Retail Operations & Event Marketing Support",
        company: "Só Motor Brazil",
        period: "Aug 2023 – Jan 2024",
        location: "Pernambuco, Brazil",
        description:
          "Store and event operations, including Autonor 2023 booth (50+ attendees) and racing simulator operations.",
        tags: ["Operations", "Customer Engagement", "Events"],
      },
      {
        role: "Full-time Missionary & Team Leader",
        company: "The Church of Jesus Christ of Latter-day Saints",
        period: "Jun 2021 – Jun 2023",
        location: "Cuiabá, Brazil & Buenos Aires South, Argentina",
        description:
          "Led teams up to 50 members, delivered training (+20% performance improvement), met KPIs, and adapted across cultures.",
        tags: ["Leadership (50+)", "Training (+20% KPIs)", "Cross-Cultural"],
      },
    ],
    projectsEyebrow: "Code & Real Cases",
    projectsTitle: "Projects & Academic Apps",
    searchPlaceholder: "Search by stack or keyword (e.g., Python, Flask, ServiceNow, CS104)...",
    noProjectsMatch: "No projects match that filter or search query.",
    clearSearch: "Clear search",
    filterAll: "All",
    viewDetails: "View details →",
    repoLink: "GitHub ↗",
    impactPrefix: "Outcome:",
    projects: [
      {
        id: "agrodose-calculator",
        title: "AgroDose Calculator",
        period: "Academic Project",
        category: "Academic Apps",
        categoryLabel: "Academic App",
        summary:
          "Practical calculator built for estimating fertilizer dosages using structured logic and input handling.",
        impact: "Applies numeric rules and conditional logic to a practical use case.",
        stack: ["Calculator Logic", "Validation", "GitHub"],
        githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator.git",
        highlights: [
          "Focused on calculation clarity and input validation.",
          "Version-controlled on GitHub.",
        ],
      },
      {
        id: "api-pulse-reader",
        title: "API Pulse Reader (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "Academic App",
        summary:
          "Python project focused on reading, revising, and working with API responses and structured data.",
        impact: "Practices API consumption, response inspection, and debugging in Python.",
        stack: ["Python", "APIs", "JSON", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog.git",
        highlights: [
          "Reads and revises API data in Python.",
          "Strengthens data parsing and code review.",
        ],
      },
      {
        id: "flask-route-quiz",
        title: "Flask Route Quiz Engine (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "Academic App",
        summary:
          "Flask web app practicing HTTP routing and interactive quiz flow in Python.",
        impact: "Connects Flask backend routes with interactive quiz logic.",
        stack: ["Python", "Flask", "Routing", "Web App"],
        githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog.git",
        highlights: [
          "Implements Flask routes and quiz flow.",
          "Built and tracked in Codespaces / GitHub.",
        ],
      },
      {
        id: "ledgerflow-python",
        title: "LedgerFlow Python (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "Academic App",
        summary:
          "Python utility for tracking financial entries and calculating running balances cleanly.",
        impact: "Practices structured data tracking, accumulation, and clear Python logic.",
        stack: ["Python", "Finance Tracking", "Logic", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog.git",
        highlights: [
          "Tracks entries and balances in Python.",
          "Emphasizes accuracy and clean structure.",
        ],
      },
      {
        id: "numbercraft-lab",
        title: "NumberCraft Lab (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "Academic App",
        summary:
          "Python lab exploring number properties, operations, and algorithmic problem solving.",
        impact: "Builds core programming and mathematical reasoning in Python.",
        stack: ["Python", "Number Logic", "Algorithms", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-4-5-the-nature-of-numbers-python-the-nature-of-numbers-starter-moronikassio-prog.git",
        highlights: [
          "Explores numeric rules through Python exercises.",
          "Foundational logic ahead of API and web apps.",
        ],
      },
      {
        id: "cognizant-automations",
        title: "Dashboards & Automations (Cognizant)",
        period: "Sep 2024 – Sep 2026",
        category: "AI & Automation",
        categoryLabel: "AI & Automation",
        summary:
          "Dashboards and process automations supporting multilingual technical analysis and ServiceNow workflows.",
        impact: "Cut analyst ramp-up time by 35% and supported an 18% customer satisfaction lift.",
        stack: ["ServiceNow", "Excel + AI", "Dashboards", "Automation"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "60+ password resets in under 1 hour in ServiceNow.",
          "Knowledge base improvements and program error fixes.",
        ],
      },
      {
        id: "seta-customs-workflow",
        title: "Customs & Ticket Workflows (SETA)",
        period: "Jan 2024 – Jul 2024",
        category: "Operations & Support",
        categoryLabel: "Support & Operations",
        summary:
          "Streamlined ticket workflows and customs processes for Shopify stores in Pernambuco, Brazil.",
        impact: "Processed 1,000+ customs invoices in 4 days and improved ticket efficiency by 15%.",
        stack: ["Shopify", "Customs Ops", "Workflows"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Prevented import fees and saved months of extra costs.",
          "Coordinated team tasks for cleaner operations.",
        ],
      },
    ],
    chatEyebrow: "Smart CV Assistant",
    chatTitle: "Ask anything about me and my CV",
    chatSubtitle:
      "Concise and high-level by default; asks for details to expand with metrics, dates, and context.",
    chatGreeting:
      "Hi! I'm Moroni Silva's CV assistant. I keep answers concise by default and expand in detail if you ask: nationality, birth year, high school, MBA/PhD, values, hobbies, family, availability, or experience.",
    chatPlaceholder: "Ask a question (e.g., Is he Brazilian?, When was he born?, What are his values?)...",
    chatSend: "Ask",
    chatThinking: "Analyzing your question...",
    suggestedQuestions: [
      "Is Moroni Brazilian?",
      "When was Moroni born?",
      "What are his values?",
      "Where did he go to high school?",
      "Tell me his achievements in detail",
    ],
    cvModalTitle: "Embedded CV — Moroni Silva",
    cvModalClose: "Close ✕",
    cvModalDownload: "Open / Print PDF",
    cvTabPdf: "PDF Viewer",
    cvTabSummary: "Structured Summary",
    cvPdfHint: "English CV (falls back to general PDF if missing).",
    cvFallbackHint: "If the language-specific PDF is missing, open /cv-moroni-silva.pdf.",
    footerText: "Moroni Silva • Technical Support Engineer & System Administrator",
  },
  pt: {
    nav: {
      about: "Sobre mim",
      skills: "Habilidades",
      education: "Educação",
      projects: "Projetos",
      chat: "AI CV Chat",
    },
    statusBadge: "Disponível • Suporte Técnico, Sistemas e IA",
    roleTitle: "Technical Support Engineer & System Administrator",
    btnCvEmbedded: "Ver CV embutido",
    btnLinkedin: "LinkedIn",
    btnCopyEmail: "Copiar e-mail",
    btnCopyPhone: "Copiar telefone",
    copiedLabel: "Copiado!",
    aboutEyebrow: "Perfil & Trajetória",
    aboutTitle: "Sobre mim",
    aboutIntro:
      "Analista de suporte técnico e operações com 2 anos na Cognizant atuando com incidentes multilíngues (PT/ES/EN), aprimorando base de conhecimento e criando dashboards e automações que reduziram o ramp-up de analistas em 35%. Atualmente buscando novas oportunidades, com escuta atenta a cada oferta ou problema a resolver e pautado em obediência, respeito, honestidade, amabilidade, paciência e sinceridade.",
    aboutBlocks: [
      {
        label: "Educação e Futuro Acadêmico",
        value:
          "Estudou na escola técnica de ensino avançado ETE Cícero Dias em Recife, Pernambuco, Brasil. Cursa o Bachelor's of Information Technology na BYU-Pathway Worldwide / Ensign College, com cursos na Udemy (Salesforce Administrator, IT Support Bootcamp, Intro to AI Agents & Agentic AI, Excel + AI, AI + ChatGPT) e EnNET. No futuro pretende cursar um MBA e depois um PhD.",
      },
      {
        label: "Suporte, Sistemas & Automação",
        value:
          "Resolução de incidentes no ServiceNow (60+ resets de senha em <1h), Windows Server / Active Directory, AWS EC2 & Fleet Manager, Python, Flask, SQL, dashboards e fluxos com IA.",
      },
      {
        label: "Experiência e Liderança",
        value:
          "Cognizant (Programmer Analyst – Help Desk Agent, +18% satisfação de clientes, -35% ramp-up), SETA (1.000+ faturas aduaneiras em 4 dias, +15% eficiência em tickets), Só Motor Brazil e liderança de equipes de até 50 pessoas (+20% em desempenho).",
      },
      {
        label: "Vida Pessoal, Valores e Disponibilidade",
        value:
          "Português e Espanhol fluentes, Inglês intermediário. Casado há pouco mais de um ano e muito feliz ao lado da esposa e da família; faz parte de A Igreja de Jesus Cristo dos Santos dos Últimos Dias. Fora da tela gosta de ler, descobrir ou criar tecnologias, buscar novas ideias para o trabalho e a vida, jogar futebol, andar de bicicleta e praticar esportes. Sempre aberto a ouvir ofertas e oportunidades.",
      },
    ],
    btnMoreExperience: "Ver experiência detalhada",
    skillsEyebrow: "Stack & Competências",
    skillsTitle: "Habilidades",
    skillGroups: [
      {
        category: "Technical Support & ITSM",
        items: [
          "ServiceNow Incident Management",
          "Multilingual Help Desk (PT / ES / EN)",
          "Root Cause Analysis",
          "Knowledge Base Optimization",
          "SLA & Escalation Handling",
        ],
      },
      {
        category: "Systems & Cloud",
        items: [
          "Windows Server Administration",
          "Active Directory (Users & GPO)",
          "AWS EC2 & Fleet Manager",
          "Virtualization",
          "IT Infrastructure",
        ],
      },
      {
        category: "Programming & Web",
        items: [
          "Python",
          "Flask & REST APIs",
          "Next.js (App Router) & TypeScript",
          "Tailwind CSS",
          "SQL & CRM Workflows",
        ],
      },
      {
        category: "AI, Data & Operations",
        items: [
          "AI Agents & Prompt Workflows",
          "Excel + AI & Dashboards",
          "Process Automation",
          "Customs & Billing Workflows",
          "Cross-Cultural Coordination",
        ],
      },
    ],
    educationEyebrow: "Formação Acadêmica",
    educationTitle: "Educação e Certificações",
    education: [
      {
        title: "Bachelor's of Information Technology",
        institution: "BYU-Pathway Worldwide – Ensign College",
        period: "2026 – Atual",
        location: "Utah, EUA",
      },
      {
        title: "Salesforce Administrator, IT Support Bootcamp, Intro to AI Agents & Agentic AI, Excel + AI, AI + ChatGPT",
        institution: "Udemy",
        period: "Nov 2024 – Jan 2026",
        location: "Buenos Aires, Argentina",
      },
      {
        title: "Multimedia Technician (Escola técnica de ensino avançado)",
        institution: "ETE Cícero Dias",
        period: "2017 – 2020",
        location: "Recife, Pernambuco, Brasil",
      },
      {
        title: "IT and Technical Support Professional",
        institution: "EnNET",
        period: "2015 – 2017",
        location: "Pernambuco, Brasil",
      },
    ],
    experienceEyebrow: "Histórico Profissional",
    experienceTitle: "Experiência Profissional",
    experience: [
      {
        role: "Programmer Analyst – Help Desk Agent",
        company: "Cognizant",
        period: "Set 2024 – Set 2026",
        location: "CABA, Argentina",
        description:
          "Análise técnica multilíngue, resolução de incidentes no ServiceNow (60+ resets de senha em <1h), melhoria da base de conhecimento (+18% satisfação) e dashboards/automações (-35% ramp-up de analistas).",
        tags: ["ServiceNow", "Suporte Multilíngue", "Dashboards", "Automação"],
      },
      {
        role: "Customer Service and Technical Support",
        company: "SETA",
        period: "Jan 2024 – Jul 2024",
        location: "Pernambuco, Brasil",
        description:
          "Atendimento e suporte operacional para lojas Shopify, processando 1.000+ faturas aduaneiras em 4 dias e melhorando a eficiência de tickets em 15%.",
        tags: ["Shopify", "Faturas e Alfândega", "Fluxo de Tickets", "Coordenação"],
      },
      {
        role: "Retail Operations & Event Marketing Support",
        company: "Só Motor Brazil",
        period: "Ago 2023 – Jan 2024",
        location: "Pernambuco, Brasil",
        description:
          "Apoio operacional em loja e eventos, incluindo estande na Autonor 2023 (50+ participantes) e simulador de corrida.",
        tags: ["Operações", "Engajamento", "Eventos"],
      },
      {
        role: "Full-time Missionary & Team Leader",
        company: "The Church of Jesus Christ of Latter-day Saints",
        period: "Jun 2021 – Jun 2023",
        location: "Cuiabá (Brasil) e Buenos Aires Sul (Argentina)",
        description:
          "Liderança de equipes de até 50 membros, treinamentos (+20% em desempenho), metas/KPIs e adaptação multicultural.",
        tags: ["Liderança (50+)", "Treinamento (+20% KPIs)", "Multicultural"],
      },
    ],
    projectsEyebrow: "Código & Casos Reais",
    projectsTitle: "Projetos e Apps Acadêmicos",
    searchPlaceholder: "Buscar por tecnologia ou palavra-chave (ex: Python, Flask, ServiceNow, CS104)...",
    noProjectsMatch: "Nenhum projeto corresponde a esse filtro ou busca.",
    clearSearch: "Limpar busca",
    filterAll: "Todos",
    viewDetails: "Ver detalhes →",
    repoLink: "GitHub ↗",
    impactPrefix: "Resultado:",
    projects: [
      {
        id: "agrodose-calculator",
        title: "AgroDose Calculator",
        period: "Projeto Acadêmico",
        category: "Academic Apps",
        categoryLabel: "App Acadêmico",
        summary:
          "Calculadora prática voltada ao cálculo de fertilizantes com lógica estruturada e validação de entradas.",
        impact: "Aplica cálculos numéricos e regras condicionais a um cenário prático.",
        stack: ["Calculator Logic", "Validation", "GitHub"],
        githubUrl: "https://github.com/moronikassio-prog/fertilizer-calculator.git",
        highlights: [
          "Lógica de cálculo focada em clareza e validação de dados.",
          "Versionada no GitHub.",
        ],
      },
      {
        id: "api-pulse-reader",
        title: "API Pulse Reader (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Acadêmico",
        summary:
          "Projeto em Python focado em ler, revisar e trabalhar com respostas de API e dados estruturados.",
        impact: "Pratica consumo de APIs, leitura de respostas e depuração em Python.",
        stack: ["Python", "APIs", "JSON", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-7-5-reading-and-revising-an-api-pythonAPI-moronikassio-prog.git",
        highlights: [
          "Leitura e revisão de respostas de API em Python.",
          "Reforça análise de dados e revisão de código.",
        ],
      },
      {
        id: "flask-route-quiz",
        title: "Flask Route Quiz Engine (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Acadêmico",
        summary:
          "Aplicação web com Flask praticando rotas HTTP e dinâmica de quiz interativo em Python.",
        impact: "Integra rotas web no Flask com lógica interativa de perguntas e respostas.",
        stack: ["Python", "Flask", "Routing", "Web App"],
        githubUrl: "https://github.com/Ensign-College/cs104-7-3-flask-routing-quiz-codespace-pythonAPI-moronikassio-prog.git",
        highlights: [
          "Rotas e fluxo interativo implementados com Flask.",
          "Desenvolvido e versionado no Codespaces / GitHub.",
        ],
      },
      {
        id: "ledgerflow-python",
        title: "LedgerFlow Python (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Acadêmico",
        summary:
          "Utilitário em Python para acompanhar lançamentos financeiros e calcular saldos de forma organizada.",
        impact: "Pratica organização de dados, acumulação e lógica clara em Python.",
        stack: ["Python", "Finance Tracking", "Logic", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-5-5-tracking-finances-python-tracking-finances-starter-moronikassio-prog.git",
        highlights: [
          "Acompanhamento estruturado de registros e saldos em Python.",
          "Código organizado com foco em precisão.",
        ],
      },
      {
        id: "numbercraft-lab",
        title: "NumberCraft Lab (CS104)",
        period: "Ensign College • CS104",
        category: "Academic Apps",
        categoryLabel: "App Acadêmico",
        summary:
          "Laboratório em Python explorando propriedades numéricas, operações e lógica algorítmica.",
        impact: "Fortalece fundamentos de programação e lógica matemática em Python.",
        stack: ["Python", "Number Logic", "Algorithms", "CS104"],
        githubUrl: "https://github.com/Ensign-College/cs104-4-5-the-nature-of-numbers-python-the-nature-of-numbers-starter-moronikassio-prog.git",
        highlights: [
          "Exploração de regras numéricas com exercícios em Python.",
          "Base algorítmica prévia a APIs e aplicações web.",
        ],
      },
      {
        id: "cognizant-automations",
        title: "Dashboards & Automations (Cognizant)",
        period: "Set 2024 – Set 2026",
        category: "AI & Automation",
        categoryLabel: "Automação e IA",
        summary:
          "Dashboards e automações de processos para suporte multilíngue e análise técnica no ServiceNow.",
        impact: "Reduziu em 35% o ramp-up de analistas e apoiou +18% na satisfação de clientes.",
        stack: ["ServiceNow", "Excel + AI", "Dashboards", "Automation"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "60+ resets de senha em menos de 1h no ServiceNow.",
          "Melhoria da base de conhecimento e correção de erros em programas.",
        ],
      },
      {
        id: "seta-customs-workflow",
        title: "Customs & Ticket Workflows (SETA)",
        period: "Jan 2024 – Jul 2024",
        category: "Operations & Support",
        categoryLabel: "Suporte e Operações",
        summary:
          "Otimização de fluxos de tickets e processos aduaneiros para lojas Shopify em Pernambuco, Brasil.",
        impact: "Processou 1.000+ faturas aduaneiras em 4 dias e melhorou em 15% a eficiência de tickets.",
        stack: ["Shopify", "Customs Ops", "Workflows"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Evitou taxas de importação e economizou meses de custos adicionais.",
          "Organizou tarefas da equipe para maior clareza operacional.",
        ],
      },
    ],
    chatEyebrow: "Assistente Inteligente do CV",
    chatTitle: "Pergunte o que quiser sobre mim e meu CV",
    chatSubtitle:
      "Responde de forma breve e geral por padrão; se pedir detalhes, aprofunda com métricas, datas e contexto.",
    chatGreeting:
      "Olá! Sou o assistente de Moroni Silva. Posso dar respostas diretas ou detalhadas se você pedir: nacionalidade, nascimento, ensino médio, MBA/PhD, valores, hobbies, família, disponibilidade ou experiência.",
    chatPlaceholder: "Faça uma pergunta (ex: É brasileiro?, Quando nasceu?, Quais são seus valores?)...",
    chatSend: "Perguntar",
    chatThinking: "Analisando sua pergunta...",
    suggestedQuestions: [
      "Moroni é brasileiro?",
      "Quando ele nasceu?",
      "Quais são seus valores?",
      "Onde estudou o ensino médio?",
      "Fale das conquistas em detalhes",
    ],
    cvModalTitle: "CV Embutido — Moroni Silva",
    cvModalClose: "Fechar ✕",
    cvModalDownload: "Abrir / Imprimir PDF",
    cvTabPdf: "Visor PDF",
    cvTabSummary: "Resumo estruturado",
    cvPdfHint: "CV em Português (usa o PDF geral como respaldo se não existir).",
    cvFallbackHint: "Se o PDF por idioma não estiver disponível, abra /cv-moroni-silva.pdf.",
    footerText: "Moroni Silva • Technical Support Engineer & System Administrator",
  },
};

function wantsDetail(q: string): boolean {
  return (
    q.includes("detalle") ||
    q.includes("detalles") ||
    q.includes("a fondo") ||
    q.includes("profund") ||
    q.includes("métrica") ||
    q.includes("metrica") ||
    q.includes("exacto") ||
    q.includes("cuéntame más") ||
    q.includes("cuentame mas") ||
    q.includes("detail") ||
    q.includes("details") ||
    q.includes("more info") ||
    q.includes("detalhe") ||
    q.includes("detalhes")
  );
}

function generateSmartCvAnswer(rawQuestion: string, lang: Lang): string {
  const q = rawQuestion.toLowerCase().trim();
  const detailed = wantsDetail(q);

  // 1. Nacionalidad / origen / mudanza a Buenos Aires
  const asksNationality =
    q.includes("nacional") ||
    q.includes("brasil") ||
    q.includes("brazil") ||
    q.includes("origen") ||
    q.includes("de dónde es") ||
    q.includes("de donde es") ||
    q.includes("donde vive") ||
    q.includes("dónde vive") ||
    q.includes("buenos aires") ||
    q.includes("mudó") ||
    q.includes("mudo");

  if (asksNationality) {
    if (lang === "en") {
      return detailed
        ? "He is Brazilian, from Recife, Pernambuco (known for some of Brazil's best beaches). He moved to Buenos Aires in 2022 for volunteer service and still lives in the City of Buenos Aires today."
        : "He is Brazilian and currently lives in Buenos Aires, Argentina.";
    }
    if (lang === "pt") {
      return detailed
        ? "Ele é brasileiro, de Recife, Pernambuco (uma das cidades com as praias mais bonitas do Brasil). Mudou-se para Buenos Aires em 2022 para serviço voluntário e mora na Cidade de Buenos Aires até hoje."
        : "Ele é brasileiro e mora em Buenos Aires, Argentina.";
    }
    return detailed
      ? "Es brasileño, de Recife, Pernambuco (una de las ciudades con playas más lindas de Brasil). Se mudó a Buenos Aires en 2022 por un servicio voluntario y sigue viviendo en la Ciudad de Buenos Aires hasta hoy."
      : "Es brasileño y actualmente vive en Buenos Aires, Argentina.";
  }

  // 2. Fecha / año de nacimiento
  const asksBirth =
    q.includes("nació") ||
    q.includes("nacio") ||
    q.includes("nacimiento") ||
    q.includes("born") ||
    q.includes("birthday") ||
    q.includes("nasceu") ||
    q.includes("nascimento") ||
    q.includes("edad") ||
    q.includes("age") ||
    q.includes("idade");

  if (asksBirth) {
    if (lang === "en") {
      return detailed
        ? "He was born in 2002 in Recife, Pernambuco, Brazil."
        : "He was born in 2002.";
    }
    if (lang === "pt") {
      return detailed
        ? "Ele nasceu em 2002, em Recife, Pernambuco, Brasil."
        : "Ele nasceu em 2002.";
    }
    return detailed
      ? "Nació en 2002 en Recife, Pernambuco, Brasil."
      : "Nació en 2002.";
  }

  // 3. Secundaria / ETE Cícero Dias
  const asksHighSchool =
    q.includes("secundar") ||
    q.includes("ensino m") ||
    q.includes("high school") ||
    q.includes("colegio") ||
    q.includes("colégio") ||
    q.includes("escola t") ||
    q.includes("ete ") ||
    q.includes("cícero") ||
    q.includes("cicero") ||
    q.includes("recife") ||
    q.includes("pernambuco");

  if (asksHighSchool) {
    if (lang === "en") {
      return "He studied at the ETE Cícero Dias technical high school (ensino avançado) in Recife, Pernambuco, Brazil.";
    }
    if (lang === "pt") {
      return "Ele estudou na escola técnica de ensino avançado ETE Cícero Dias em Recife, Pernambuco, Brasil.";
    }
    return "Estudió en una escuela técnica de ensino avanzado ETE Cícero Dias en Recife, Pernambuco, Brasil.";
  }

  // 4. MBA / PhD
  const asksMbaOrPhd =
    q.includes("mba") ||
    q.includes("phd") ||
    q.includes("doctor") ||
    q.includes("maestr") ||
    q.includes("master") ||
    q.includes("posgrado") ||
    q.includes("pós-gradua");

  if (asksMbaOrPhd) {
    if (lang === "en") {
      return detailed
        ? "Not yet — he is currently pursuing a Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College, with plans to pursue an MBA and later a PhD."
        : "Not yet; an MBA and PhD are future goals.";
    }
    if (lang === "pt") {
      return detailed
        ? "Ainda não — ele cursa o Bachelor's of Information Technology na BYU-Pathway Worldwide / Ensign College e planeja fazer um MBA e depois um PhD."
        : "Ainda não; MBA e PhD são planos futuros.";
    }
    return detailed
      ? "Aún no; cursa el Bachelor's of Information Technology en BYU-Pathway Worldwide / Ensign College y proyecta hacer un MBA y luego un PhD."
      : "Aún no; un MBA y un PhD son metas futuras.";
  }

  // 5. Valores y estilo de trabajo
  const asksValuesOrWorkStyle =
    q.includes("valor") ||
    q.includes("value") ||
    q.includes("estándar") ||
    q.includes("estandard") ||
    q.includes("standard") ||
    q.includes("obedien") ||
    q.includes("respet") ||
    q.includes("respect") ||
    q.includes("honest") ||
    q.includes("amabil") ||
    q.includes("kind") ||
    q.includes("pacien") ||
    q.includes("sincer") ||
    q.includes("estilo de trabaj") ||
    q.includes("work style") ||
    q.includes("jeito de trabalh");

  if (asksValuesOrWorkStyle) {
    if (lang === "en") {
      return detailed
        ? "His values center on obedience, respect, honesty, kindness, patience, and sincerity. He listens carefully to offers and problems to solve, and actively brings new ideas to improve work and daily life."
        : "Obedience, respect, honesty, kindness, patience, and sincerity.";
    }
    if (lang === "pt") {
      return detailed
        ? "Seus valores se baseiam em obediência, respeito, honestidade, amabilidade, paciência e sinceridade. Ele ouve com atenção cada oferta ou problema e busca novas ideias para aplicar no trabalho e na vida."
        : "Obediência, respeito, honestidade, amabilidade, paciência e sinceridade.";
    }
    return detailed
      ? "Sus valores se basan en obediencia, respeto, honestidad, amabilidad, paciencia y sinceridad. Escucha con atención cada oferta o problema por resolver y busca nuevas ideas para implementar."
      : "Obediencia, respeto, honestidad, amabilidad, paciencia y sinceridad.";
  }

  // 6. Hobbies y vida personal
  const asksHobbiesOrPersonal =
    q.includes("hobbi") ||
    q.includes("pasatiemp") ||
    q.includes("leer") ||
    q.includes("read") ||
    q.includes("ler") ||
    q.includes("fútbol") ||
    q.includes("futbol") ||
    q.includes("soccer") ||
    q.includes("futebol") ||
    q.includes("bici") ||
    q.includes("bike") ||
    q.includes("deporte") ||
    q.includes("familia") ||
    q.includes("family") ||
    q.includes("esposa") ||
    q.includes("wife") ||
    q.includes("casad") ||
    q.includes("iglesia") ||
    q.includes("church") ||
    q.includes("igreja");

  if (asksHobbiesOrPersonal) {
    if (lang === "en") {
      return detailed
        ? "He enjoys reading, discovering or creating technologies, and playing soccer or riding a bike to step away from his desk. He has been happily married for a little over a year and belongs to The Church of Jesus Christ of Latter-day Saints."
        : "Reading, tech exploration, soccer/cycling, family life (married a little over a year), and his church community.";
    }
    if (lang === "pt") {
      return detailed
        ? "Gosta de ler, descobrir ou criar tecnologias e praticar futebol ou ciclismo para sair da cadeira. É casado há pouco mais de um ano e faz parte de A Igreja de Jesus Cristo dos Santos dos Últimos Dias."
        : "Leitura, tecnologia, futebol/bicicleta, família (casado há pouco mais de um ano) e sua comunidade religiosa.";
    }
    return detailed
      ? "Disfruta leer, descubrir o crear tecnologías y jugar fútbol o andar en bici para salir de la silla. Lleva poco más de un año de casado y forma parte de La iglesia de Jesucristo de los santos de los ultimos dias."
      : "Lectura, tecnología, fútbol/bici, familia (poco más de un año de casado) y su comunidad religiosa.";
  }

  // 7. Disponibilidad
  const asksAvailability =
    q.includes("disponib") ||
    q.includes("availab") ||
    q.includes("busc") ||
    q.includes("oferta") ||
    q.includes("offer") ||
    q.includes("oportun");

  if (asksAvailability) {
    if (lang === "en") {
      return detailed
        ? "He is currently looking for new opportunities and, even when employed, remains open to receiving offers and listening carefully to every role or problem."
        : "Open to new opportunities and always willing to listen to offers.";
    }
    if (lang === "pt") {
      return detailed
        ? "Está buscando novas oportunidades e, mesmo quando empregado, continua aberto a receber ofertas e ouvir com atenção cada proposta."
        : "Aberto a novas oportunidades e sempre disposto a ouvir ofertas.";
    }
    return detailed
      ? "Está buscando nuevas oportunidades e incluso si en algún momento está empleado, sigue abierto a escuchar con atención cada oferta o problema."
      : "Abierto a nuevas oportunidades y siempre dispuesto a escuchar ofertas.";
  }

  // 8. Idiomas
  if (
    q.includes("idioma") ||
    q.includes("language") ||
    q.includes("inglés") ||
    q.includes("ingles") ||
    q.includes("english") ||
    q.includes("portugu") ||
    q.includes("español") ||
    q.includes("spanish")
  ) {
    if (lang === "en") {
      return "Fluent Portuguese and Spanish, intermediate English (PT/ES/EN support context).";
    }
    if (lang === "pt") {
      return "Português e espanhol fluentes, inglês intermediário (contexto PT/ES/EN).";
    }
    return "Portugués y español fluidos, inglés intermedio (contexto PT/ES/EN).";
  }

  // 9. Experiencia / logros
  if (
    q.includes("experienc") ||
    q.includes("cognizant") ||
    q.includes("seta") ||
    q.includes("logro") ||
    q.includes("achiev") ||
    q.includes("conquist") ||
    q.includes("proyecto") ||
    q.includes("project") ||
    q.includes("python") ||
    q.includes("flask")
  ) {
    if (lang === "en") {
      return detailed
        ? "At Cognizant (2 years, ServiceNow): 60+ password resets in <1 hr, +18% customer satisfaction, and -35% analyst ramp-up via dashboards/automations. At SETA: 1,000+ customs invoices in 4 days and +15% ticket efficiency. Also built Python/Flask academic apps (AgroDose Calculator and CS104 repos)."
        : "Technical support and systems profile with experience at Cognizant, SETA, team leadership, and Python/Flask projects.";
    }
    if (lang === "pt") {
      return detailed
        ? "Na Cognizant (2 anos, ServiceNow): 60+ resets de senha em <1h, +18% de satisfação e -35% de ramp-up com dashboards/automações. Na SETA: 1.000+ faturas aduaneiras em 4 dias e +15% de eficiência. Também tem apps em Python/Flask (AgroDose Calculator e CS104)."
        : "Perfil de suporte técnico e sistemas com experiência na Cognizant, SETA, liderança de equipes e projetos em Python/Flask.";
    }
    return detailed
      ? "En Cognizant (2 años, ServiceNow): 60+ reseteos de contraseña en <1 h, +18% de satisfacción y -35% de ramp-up con dashboards/automatizaciones. En SETA: 1.000+ facturas aduaneras en 4 días y +15% de eficiencia. También tiene apps en Python/Flask (AgroDose Calculator y CS104)."
      : "Perfil de soporte técnico y sistemas con experiencia en Cognizant, SETA, liderazgo de equipos y proyectos en Python/Flask.";
  }

  if (lang === "en") {
    return "Moroni Silva is a Brazilian Technical Support Engineer & System Administrator based in Buenos Aires. Ask me for details if you want metrics, dates, or background.";
  }
  if (lang === "pt") {
    return "Moroni Silva é Technical Support Engineer & System Administrator brasileiro em Buenos Aires. Peça detalhes se quiser métricas, datas ou contexto.";
  }
  return "Moroni Silva es Technical Support Engineer & System Administrator brasileño en Buenos Aires. Pide detalles si quieres métricas, fechas o contexto.";
}

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("es");
  const t = TRANSLATIONS[lang];

  const typedKeyword = useTypewriter(TYPING_KEYWORDS);

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);
  const [cvModalTab, setCvModalTab] = useState<"pdf" | "summary">("pdf");
  const [pdfSrc, setPdfSrc] = useState<string>(CV_PDF_BY_LANG.es);

  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: TRANSLATIONS.es.chatGreeting },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  function handleSelectLang(nextLang: Lang) {
    setLang(nextLang);
    setPdfSrc(CV_PDF_BY_LANG[nextLang]);
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === "assistant") {
        return [{ role: "assistant", content: TRANSLATIONS[nextLang].chatGreeting }];
      }
      return prev;
    });
  }

  async function handleCopy(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  }

  const filterOptions = useMemo(
    () => [
      { key: "ALL", label: t.filterAll },
      {
        key: "Academic Apps",
        label: lang === "es" ? "Apps Académicas" : lang === "pt" ? "Apps Acadêmicos" : "Academic Apps",
      },
      {
        key: "AI & Automation",
        label: lang === "es" ? "Automatización e IA" : lang === "pt" ? "Automação e IA" : "AI & Automation",
      },
      {
        key: "Operations & Support",
        label: lang === "es" ? "Soporte y Operaciones" : lang === "pt" ? "Suporte e Operações" : "Support & Operations",
      },
    ],
    [t.filterAll, lang]
  );

  const visibleProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return t.projects.filter((p) => {
      const matchesCategory = selectedCategory === "ALL" || p.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = `${p.title} ${p.summary} ${p.impact} ${p.period} ${p.stack.join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery, t.projects]);

  function askCv(questionText?: string) {
    const text = (questionText ?? input).trim();
    if (!text || isSending) return;

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    if (!questionText) setInput("");
    setIsSending(true);

    const reply = generateSmartCvAnswer(text, lang);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setIsSending(false);
    }, 200);
  }

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 selection:bg-cyan-400/20 selection:text-cyan-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-44 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-1/2 right-0 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
      </div>

      {/* Top Navigation + EN / ES / PT */}
      <header className="sticky top-0 z-40 border-b border-cyan-500/15 bg-[#050811]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-xs font-bold text-cyan-300">
              MS
            </span>
            <span className="hidden sm:inline">Moroni Silva</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-300">
              {t.nav.about}
            </a>
            <a href="#skills" className="transition hover:text-cyan-300">
              {t.nav.skills}
            </a>
            <a href="#education" className="transition hover:text-cyan-300">
              {t.nav.education}
            </a>
            <a href="#projects" className="transition hover:text-cyan-300">
              {t.nav.projects}
            </a>
            <a href="#chat-cv" className="transition hover:text-cyan-300">
              {t.nav.chat}
            </a>
          </nav>

          {/* Selector de idioma: EN / ES / PT */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-lg border border-cyan-400/25 bg-slate-900/90 p-1 text-xs font-semibold"
          >
            {(["en", "es", "pt"] as Lang[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSelectLang(code)}
                  className={`rounded-md px-2.5 py-1 uppercase transition ${
                    active ? "bg-cyan-400 text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl space-y-12 px-6 py-10">
        {/* Tarjeta Superior */}
        <section className="rounded-3xl border border-cyan-400/30 bg-[#08101d]/90 p-7 shadow-[0_0_50px_rgba(34,211,238,0.06)] sm:p-10">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-center">
            <div className="shrink-0">
              <div className="h-44 w-44 overflow-hidden rounded-full border-2 border-cyan-400/60 bg-slate-900 shadow-[0_0_30px_rgba(34,211,238,0.18)] sm:h-52 sm:w-52">
                <img
                  src={AVATAR_SRC}
                  alt="Moroni Silva"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                {t.statusBadge}
              </div>

              <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Moroni Silva
              </h1>

              <p className="mt-1.5 text-base font-medium text-cyan-300/90 sm:text-lg">
                {t.roleTitle}
              </p>

              <div className="mt-4 min-h-[2rem] text-sm font-semibold tracking-wide text-slate-200 sm:text-base">
                <span className="text-cyan-400">&gt; </span>
                <span>{typedKeyword}</span>
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-cyan-300 align-middle" />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <button
                  type="button"
                  onClick={() => {
                    setPdfSrc(CV_PDF_BY_LANG[lang]);
                    setCvModalTab("pdf");
                    setIsCvModalOpen(true);
                  }}
                  className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  {t.btnCvEmbedded}
                </button>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                >
                  {t.btnLinkedin} ↗
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_EMAIL, "email")}
                  className="rounded-lg border border-white/10 bg-[#050a14] px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {copiedField === "email" ? t.copiedLabel : `${t.btnCopyEmail} (${CONTACT_EMAIL})`}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_PHONE, "phone")}
                  className="rounded-lg border border-white/10 bg-[#050a14] px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {copiedField === "phone" ? t.copiedLabel : `${t.btnCopyPhone} (${CONTACT_PHONE})`}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Acerca de mí */}
        <section
          id="about"
          className="scroll-mt-24 rounded-3xl border border-cyan-500/25 bg-[#08101d]/80 p-7 sm:p-9"
        >
          <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            {t.aboutEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-cyan-300 sm:text-3xl">{t.aboutTitle}</h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">{t.aboutIntro}</p>

          <div className="mt-6 space-y-4 border-t border-cyan-500/15 pt-6">
            {t.aboutBlocks.map((block) => (
              <div key={block.label}>
                <h3 className="text-sm font-semibold text-cyan-300">{block.label}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{block.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <a
              href="#experience"
              className="rounded-full border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/10"
            >
              {t.btnMoreExperience}
            </a>
          </div>
        </section>

        {/* Habilidades */}
        <section
          id="skills"
          className="scroll-mt-24 rounded-3xl border border-cyan-400/30 bg-[#08101d]/80 p-7 sm:p-9"
        >
          <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            {t.skillsEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-cyan-300 sm:text-3xl">{t.skillsTitle}</h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-cyan-500/25 bg-[#050a14]/90 p-5"
              >
                <h3 className="text-sm font-bold text-cyan-300">{group.category}</h3>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Educación */}
        <section
          id="education"
          className="scroll-mt-24 rounded-3xl border border-cyan-500/25 bg-[#08101d]/80 p-7 sm:p-9"
        >
          <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            {t.educationEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-cyan-300 sm:text-3xl">{t.educationTitle}</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {t.education.map((ed) => (
              <div
                key={`${ed.title}-${ed.period}`}
                className="rounded-2xl border border-cyan-500/20 bg-[#050a14]/80 p-5"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-cyan-300">
                  <span>{ed.period}</span>
                  <span className="text-slate-400">{ed.location}</span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-white sm:text-base">{ed.title}</h3>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">{ed.institution}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experiencia */}
        <section
          id="experience"
          className="scroll-mt-24 rounded-3xl border border-cyan-500/25 bg-[#08101d]/80 p-7 sm:p-9"
        >
          <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            {t.experienceEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-cyan-300 sm:text-3xl">{t.experienceTitle}</h2>

          <div className="mt-6 space-y-4">
            {t.experience.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="rounded-2xl border border-cyan-500/20 bg-[#050a14]/80 p-5"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-base font-semibold text-white sm:text-lg">{exp.role}</h3>
                    <p className="text-xs text-cyan-300 sm:text-sm">
                      {exp.company} • <span className="text-slate-400">{exp.location}</span>
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">{exp.period}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{exp.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-0.5 text-xs text-cyan-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Proyectos y Apps Académicas */}
        <section
          id="projects"
          className="scroll-mt-24 rounded-3xl border border-cyan-400/30 bg-[#08101d]/80 p-7 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                {t.projectsEyebrow}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-cyan-300 sm:text-3xl">{t.projectsTitle}</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterOptions.map((opt) => {
                const active = selectedCategory === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedCategory(opt.key)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-cyan-400 text-slate-950"
                        : "border border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-white/15 bg-[#050a14] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="shrink-0 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs text-slate-300 hover:text-white"
              >
                {t.clearSearch}
              </button>
            )}
          </div>

          {visibleProjects.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#050a14]/70 p-6 text-center text-sm text-slate-400">
              {t.noProjectsMatch}
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-cyan-500/25 bg-[#050a14]/90 p-5 transition hover:border-cyan-400/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-medium text-cyan-300">
                        {project.categoryLabel}
                      </span>
                      <span>{project.period}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-white">{project.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {project.summary}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-cyan-200">
                      {t.impactPrefix} {project.impact}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 sm:text-sm"
                      >
                        {t.viewDetails}
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-cyan-400/35 px-3 py-1 text-xs font-medium text-cyan-200 transition hover:bg-cyan-400/10"
                      >
                        {t.repoLink}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Asistente Inteligente de CV */}
        <section
          id="chat-cv"
          className="scroll-mt-24 rounded-3xl border border-cyan-400/35 bg-[#08101d]/90 p-7 sm:p-9"
        >
          <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            {t.chatEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-cyan-300 sm:text-3xl">{t.chatTitle}</h2>
          <p className="mt-2 text-sm text-slate-300">{t.chatSubtitle}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {t.suggestedQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askCv(q)}
                className="rounded-full border border-cyan-400/25 bg-cyan-400/5 px-3.5 py-1.5 text-xs text-cyan-100 transition hover:border-cyan-400/60 hover:bg-cyan-400/15"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="mt-5 max-h-80 space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-[#050811] p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-cyan-400 font-medium text-slate-950"
                      : "border border-cyan-500/20 bg-[#08101d] text-slate-200"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {isSending && <p className="text-xs text-cyan-300">{t.chatThinking}</p>}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askCv();
            }}
            className="mt-4 flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chatPlaceholder}
              className="flex-1 rounded-xl border border-white/15 bg-[#050811] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={isSending}
              className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
            >
              {t.chatSend}
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
          <span>{t.footerText}</span>
          <span>
            {CONTACT_EMAIL} • {CONTACT_PHONE}
          </span>
        </div>
      </footer>

      {/* Modal de CV Embebido */}
      {isCvModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsCvModalOpen(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#f5f2e8] text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 bg-[#efeadd] px-6 py-4">
              <div className="flex items-center gap-3">
                <img
                  src={AVATAR_SRC}
                  alt="Moroni Silva"
                  className="h-12 w-12 rounded-full border border-slate-400 object-cover object-top"
                />
                <div>
                  <h3 className="text-lg font-bold text-slate-950 sm:text-xl">{t.cvModalTitle}</h3>
                  <p className="text-xs text-slate-700">
                    {CONTACT_PHONE} | {CONTACT_EMAIL} |{" "}
                    <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="underline">
                      LinkedIn
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCvModalTab("pdf")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    cvModalTab === "pdf"
                      ? "bg-slate-900 text-white"
                      : "border border-slate-400 bg-white text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {t.cvTabPdf}
                </button>
                <button
                  type="button"
                  onClick={() => setCvModalTab("summary")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    cvModalTab === "summary"
                      ? "bg-slate-900 text-white"
                      : "border border-slate-400 bg-white text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {t.cvTabSummary}
                </button>
                <a
                  href={pdfSrc}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-400 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-100"
                >
                  {t.cvModalDownload} ↗
                </a>
                <button
                  type="button"
                  onClick={() => setIsCvModalOpen(false)}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  {t.cvModalClose}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cvModalTab === "pdf" ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span>{t.cvPdfHint}</span>
                    {pdfSrc !== FALLBACK_CV_PDF_SRC && (
                      <button
                        type="button"
                        onClick={() => setPdfSrc(FALLBACK_CV_PDF_SRC)}
                        className="underline hover:text-slate-900"
                      >
                        {t.cvFallbackHint}
                      </button>
                    )}
                  </div>
                  <div className="h-[62vh] w-full overflow-hidden rounded-xl border border-slate-300 bg-white">
                    <iframe
                      src={pdfSrc}
                      title="Moroni Silva CV PDF"
                      className="h-full w-full"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-5 text-sm leading-relaxed text-slate-800">
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-950 uppercase">
                      Professional Summary
                    </h4>
                    <p className="mt-1">{t.aboutIntro}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-950 uppercase">
                      {t.experienceTitle}
                    </h4>
                    <div className="mt-2 space-y-3">
                      {t.experience.map((item) => (
                        <div key={`${item.company}-cv`} className="border-l-2 border-cyan-700 pl-3">
                          <p className="font-bold text-slate-950">
                            {item.role} — {item.company}{" "}
                            <span className="font-normal text-slate-600">({item.period})</span>
                          </p>
                          <p className="text-xs text-slate-700 sm:text-sm">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-950 uppercase">
                      {t.educationTitle}
                    </h4>
                    <div className="mt-2 space-y-2">
                      {t.education.map((ed) => (
                        <div key={`${ed.title}-cv`}>
                          <p className="font-semibold text-slate-950">
                            {ed.title} — <span className="font-normal">{ed.institution}</span>{" "}
                            <span className="text-xs text-slate-600">({ed.period})</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de detalle de proyecto */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-cyan-400/35 bg-[#08101d] p-6 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-cyan-300">
                  {activeProject.categoryLabel} • {activeProject.period}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-white">{activeProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-slate-300 hover:bg-white/10"
              >
                {t.cvModalClose}
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{activeProject.summary}</p>
            <p className="mt-3 rounded-xl border border-cyan-400/25 bg-cyan-400/10 p-3 text-xs text-cyan-200">
              {t.impactPrefix} {activeProject.impact}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {activeProject.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((s) => (
                  <span key={s} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-300"
              >
                {t.repoLink}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}