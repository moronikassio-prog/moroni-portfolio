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
const CV_PDF_SRC = "/cv-moroni-silva.pdf";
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
    btnGithub: string;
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
    btnGithub: "GitHub",
    btnCopyEmail: "Copiar correo",
    btnCopyPhone: "Copiar teléfono",
    copiedLabel: "¡Copiado!",
    aboutEyebrow: "Perfil & Trayectoria",
    aboutTitle: "Acerca de mí",
    aboutIntro:
      "Analista de soporte técnico y operaciones con 2 años en Cognizant gestionando incidencias bilingües (ES/PT/EN), mejorando bases de conocimiento y construyendo dashboards y automatizaciones que redujeron en 35% el tiempo de adaptación de analistas. Actualmente buscando nuevas oportunidades, con escucha atenta a cada oferta o problema por resolver y guiado por valores de obediencia, respeto, honestidad, amabilidad, paciencia y sinceridad.",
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
          "Bilingual Help Desk (ES / PT)",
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
          "Análisis técnico bilingüe, resolución de incidencias en ServiceNow (60+ reseteos de contraseña en <1 h), mejora de base de conocimiento (+18% satisfacción de clientes) y dashboards/automatizaciones (-35% ramp-up de analistas).",
        tags: ["ServiceNow", "Bilingual Support", "Dashboards", "Automation"],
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
          "Dashboards y automatizaciones de procesos para soporte bilingüe y análisis técnico en ServiceNow.",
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
      "Responde de forma específica a preguntas de reclutadores sobre secundaria, MBA/PhD, valores, hobbies, familia, disponibilidad, experiencia o proyectos.",
    chatGreeting:
      "¡Hola! Soy el asistente de Moroni Silva. Puedes preguntarme cosas concretas: dónde estudió la secundaria, si tiene MBA o PhD, sus valores y forma de trabajar, sus hobbies, su familia, su disponibilidad o su experiencia.",
    chatPlaceholder: "Escribe una pregunta (ej: ¿Dónde estudió la secundaria?, ¿Cuáles son sus valores?, ¿Sus hobbies?)...",
    chatSend: "Preguntar",
    chatThinking: "Analizando tu pregunta y buscando la respuesta más precisa...",
    suggestedQuestions: [
      "¿Dónde estudió la secundaria?",
      "¿Tiene MBA o PhD?",
      "¿Cuáles son sus valores y estilo de trabajo?",
      "¿Cuáles son sus hobbies y cómo es su vida personal?",
      "¿Está disponible para nuevas ofertas?",
    ],
    cvModalTitle: "CV Embebido — Moroni Silva",
    cvModalClose: "Cerrar ✕",
    cvModalDownload: "Abrir / Imprimir PDF",
    cvTabPdf: "Visor PDF",
    cvTabSummary: "Resumen estructurado",
    cvPdfHint: "Visualizando tu archivo PDF desde /cv-moroni-silva.pdf.",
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
    btnGithub: "GitHub",
    btnCopyEmail: "Copy email",
    btnCopyPhone: "Copy phone",
    copiedLabel: "Copied!",
    aboutEyebrow: "Profile & Background",
    aboutTitle: "About me",
    aboutIntro:
      "Operations and technical support analyst with 2 years at Cognizant handling bilingual incidents (PT/ES), improving knowledge base documentation, and building dashboards and automations that cut analyst ramp-up time by 35%. Actively open to new opportunities, listening carefully to every role or problem to solve, and guided by obedience, respect, honesty, kindness, patience, and sincerity.",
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
          "Bilingual Help Desk (PT / ES)",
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
          "Bilingual technical program analysis, ServiceNow incident resolution (60+ password resets in <1 hr), knowledge base improvements (+18% customer satisfaction), and dashboards/automations (-35% analyst ramp-up).",
        tags: ["ServiceNow", "Bilingual Support", "Dashboards", "Automation"],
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
          "Dashboards and process automations supporting bilingual technical analysis and ServiceNow workflows.",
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
      "Gives targeted answers to recruiter questions about high school, MBA/PhD, values, hobbies, family, availability, experience, or projects.",
    chatGreeting:
      "Hi! I'm Moroni Silva's CV assistant. Ask specific questions —where he went to high school, whether he has an MBA or PhD, his values and work style, his hobbies, his family, availability, or experience.",
    chatPlaceholder: "Ask a specific question (e.g., Where did he go to high school?, What are his values?)...",
    chatSend: "Ask",
    chatThinking: "Analyzing your question and finding the best answer...",
    suggestedQuestions: [
      "Where did Moroni go to high school?",
      "Does Moroni have an MBA or PhD?",
      "What are his values and work style?",
      "What are his hobbies and personal background?",
      "Is he open to new job offers?",
    ],
    cvModalTitle: "Embedded CV — Moroni Silva",
    cvModalClose: "Close ✕",
    cvModalDownload: "Open / Print PDF",
    cvTabPdf: "PDF Viewer",
    cvTabSummary: "Structured Summary",
    cvPdfHint: "Displaying your PDF from /cv-moroni-silva.pdf.",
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
    btnGithub: "GitHub",
    btnCopyEmail: "Copiar e-mail",
    btnCopyPhone: "Copiar telefone",
    copiedLabel: "Copiado!",
    aboutEyebrow: "Perfil & Trajetória",
    aboutTitle: "Sobre mim",
    aboutIntro:
      "Analista de suporte técnico e operações com 2 anos na Cognizant atuando com incidentes bilíngues (PT/ES), aprimorando base de conhecimento e criando dashboards e automações que reduziram o ramp-up de analistas em 35%. Atualmente buscando novas oportunidades, com escuta atenta a cada oferta ou problema a resolver e pautado em obediência, respeito, honestidade, amabilidade, paciência e sinceridade.",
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
          "Bilingual Help Desk (PT / ES)",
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
          "Análise técnica bilíngue, resolução de incidentes no ServiceNow (60+ resets de senha em <1h), melhoria da base de conhecimento (+18% satisfação) e dashboards/automações (-35% ramp-up de analistas).",
        tags: ["ServiceNow", "Suporte Bilíngue", "Dashboards", "Automação"],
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
          "Dashboards e automações de processos para suporte bilíngue e análise técnica no ServiceNow.",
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
      "Responde de forma direta a perguntas de recrutadores sobre ensino médio, MBA/PhD, valores, hobbies, família, disponibilidade, experiência ou projetos.",
    chatGreeting:
      "Olá! Sou o assistente de Moroni Silva. Faça perguntas específicas —onde estudou o ensino médio, se tem MBA ou PhD, seus valores e estilo de trabalho, hobbies, família, disponibilidade ou experiência.",
    chatPlaceholder: "Faça uma pergunta (ex: Onde estudou o ensino médio?, Quais são seus valores?, Hobbies?)...",
    chatSend: "Perguntar",
    chatThinking: "Analisando sua pergunta e montando a resposta...",
    suggestedQuestions: [
      "Onde Moroni estudou o ensino médio?",
      "Moroni tem MBA ou PhD?",
      "Quais são seus valores e jeito de trabalhar?",
      "Quais são seus hobbies e sua vida pessoal?",
      "Ele está aberto a novas ofertas?",
    ],
    cvModalTitle: "CV Embutido — Moroni Silva",
    cvModalClose: "Fechar ✕",
    cvModalDownload: "Abrir / Imprimir PDF",
    cvTabPdf: "Visor PDF",
    cvTabSummary: "Resumo estruturado",
    cvPdfHint: "Exibindo seu arquivo PDF a partir de /cv-moroni-silva.pdf.",
    footerText: "Moroni Silva • Technical Support Engineer & System Administrator",
  },
};

function generateSmartCvAnswer(rawQuestion: string, lang: Lang): string {
  const q = rawQuestion.toLowerCase().trim();

  // 1. Secundaria / enseñanza media / colegio técnico / ETE Cícero Dias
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

  // 2. MBA, PhD o posgrado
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
      return "Not yet — Moroni is currently pursuing his Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College. However, his future plan is to pursue an MBA first and then a PhD.";
    }
    if (lang === "pt") {
      return "Ainda não — Moroni está cursando o Bachelor's of Information Technology na BYU-Pathway Worldwide / Ensign College. No entanto, seu plano futuro é cursar um MBA e, posteriormente, um PhD.";
    }
    return "Aún no: Moroni está cursando su Bachelor's of Information Technology en BYU-Pathway Worldwide / Ensign College. Sin embargo, a futuro proyecta cursar un MBA y luego un PhD.";
  }

  // 3. Valores, principios, ética y estilo de trabajo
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
    q.includes("jeito de trabalh") ||
    q.includes("como trabaj") ||
    q.includes("how does he work");

  if (asksValuesOrWorkStyle) {
    if (lang === "en") {
      return "Moroni is guided by strong values and high standards rooted in obedience, respect, honesty, kindness, patience, and sincerity. In his work, he listens carefully to every offer, opportunity, and problem to solve, and loves bringing fresh ideas to improve daily workflows.";
    }
    if (lang === "pt") {
      return "Moroni é guiado por valores e altos padrões baseados em obediência, respeito, honestidade, amabilidade, paciência e sinceridade. No trabalho, gosta de ouvir com atenção e detalhes cada oferta, oportunidade ou problema a resolver, buscando sempre novas ideias para aplicar.";
    }
    return "Moroni se guía por altos estándares y valores basados en la obediencia, el respeto, la honestidad, la amabilidad, la paciencia y la sinceridad. En su trabajo le encanta escuchar con atención y detalle cada oferta, oportunidad o problema por resolver, y buscar nuevas ideas para implementar.";
  }

  // 4. Hobbies, deportes, lectura, crear/descubrir tecnología
  const asksHobbiesOrInterests =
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
    q.includes("bicicleta") ||
    q.includes("deporte") ||
    q.includes("sport") ||
    q.includes("esporte") ||
    q.includes("silla") ||
    q.includes("chair") ||
    q.includes("cadeira") ||
    q.includes("idea") ||
    q.includes("descubr") ||
    q.includes("crear") ||
    q.includes("create");

  if (asksHobbiesOrInterests) {
    if (lang === "en") {
      return "To step away from the desk chair, Moroni enjoys playing soccer, riding a bike, and other sports. He also loves reading, discovering or creating new technologies, and exploring fresh ideas to apply in both work and everyday life.";
    }
    if (lang === "pt") {
      return "Para sair um pouco da cadeira, Moroni gosta de jogar futebol, andar de bicicleta e praticar outros esportes. Também ama ler, descobrir ou criar novas tecnologias e buscar novas ideias para aplicar no trabalho e na vida.";
    }
    return "Para salir un poco de la silla, a Moroni le encanta jugar fútbol, andar en bici y hacer otros deportes. También disfruta mucho leer, descubrir o crear nuevas tecnologías y buscar nuevas ideas para implementar en el trabajo y en la vida.";
  }

  // 5. Familia, esposa, matrimonio, iglesia / comunidad religiosa
  const asksFamilyOrFaith =
    q.includes("familia") ||
    q.includes("family") ||
    q.includes("esposa") ||
    q.includes("wife") ||
    q.includes("casad") ||
    q.includes("married") ||
    q.includes("iglesia") ||
    q.includes("church") ||
    q.includes("igreja") ||
    q.includes("religi") ||
    q.includes("santos de los últimos") ||
    q.includes("santos dos últimos") ||
    q.includes("latter-day");

  if (asksFamilyOrFaith) {
    if (lang === "en") {
      return "Moroni loves spending time with his family, especially his wife — they have been happily married for a little over a year. He is also part of The Church of Jesus Christ of Latter-day Saints.";
    }
    if (lang === "pt") {
      return "Moroni ama passar tempo com a família, em especial com sua esposa — eles são casados há pouco mais de um ano e muito felizes. Ele também faz parte de A Igreja de Jesus Cristo dos Santos dos Últimos Dias.";
    }
    return "A Moroni le encanta pasar tiempo con su familia, en especial con su esposa —llevan un poco más de un año de casados y son muy felices—. También forma parte de La iglesia de Jesucristo de los santos de los ultimos dias.";
  }

  // 6. Disponibilidad, búsqueda de empleo o nuevas ofertas
  const asksAvailabilityOrOffers =
    q.includes("disponib") ||
    q.includes("availab") ||
    q.includes("busc") ||
    q.includes("looking") ||
    q.includes("procur") ||
    q.includes("oferta") ||
    q.includes("offer") ||
    q.includes("oportun") ||
    q.includes("opportun") ||
    q.includes("emplead") ||
    q.includes("employed") ||
    q.includes("empregad") ||
    q.includes("vacant") ||
    q.includes("role");

  if (asksAvailabilityOrOffers) {
    if (lang === "en") {
      return "Moroni is currently looking for new opportunities, and even when employed, he is always open to receiving offers and listening carefully to every opportunity or problem to solve.";
    }
    if (lang === "pt") {
      return "Atualmente Moroni está buscando novas oportunidades, e mesmo quando estiver empregado, continua aberto a receber ofertas e ouvir com atenção cada oportunidade ou problema a resolver.";
    }
    return "Actualmente Moroni está buscando nuevas oportunidades, e incluso si en algún momento está empleado, le gusta recibir ofertas y escuchar con atención y detalle cada oportunidad o problema por resolver.";
  }

  // 7. Estudios superiores / BYU / Udemy
  if (
    q.includes("estud") ||
    q.includes("study") ||
    q.includes("studying") ||
    q.includes("educa") ||
    q.includes("byu") ||
    q.includes("ensign") ||
    q.includes("udemy") ||
    q.includes("certif") ||
    q.includes("degree") ||
    q.includes("carrera") ||
    q.includes("facultad") ||
    q.includes("gradua")
  ) {
    if (lang === "en") {
      return "Moroni is pursuing a Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College (2026 – Present), attended the ETE Cícero Dias technical high school (ensino avançado) in Recife, Pernambuco, Brazil, and completed Udemy courses in Salesforce Administration, IT Support, Intro to AI Agents & Agentic AI, Excel + AI, and ChatGPT.";
    }
    if (lang === "pt") {
      return "Moroni cursa o Bachelor's of Information Technology na BYU-Pathway Worldwide / Ensign College (2026 – Atual), estudou na escola técnica de ensino avançado ETE Cícero Dias em Recife, Pernambuco, Brasil, e concluiu cursos na Udemy sobre Salesforce Administrator, IT Support, Intro to AI Agents & Agentic AI, Excel + AI e ChatGPT.";
    }
    return "Moroni cursa el Bachelor's of Information Technology en BYU-Pathway Worldwide / Ensign College (2026 – Presente), estudió en una escuela técnica de ensino avanzado ETE Cícero Dias en Recife, Pernambuco, Brasil, y realizó cursos en Udemy sobre Salesforce Administrator, IT Support, Intro to AI Agents & Agentic AI, Excel + AI y ChatGPT.";
  }

  // 8. Idiomas
  if (
    q.includes("idioma") ||
    q.includes("language") ||
    q.includes("inglés") ||
    q.includes("ingles") ||
    q.includes("english") ||
    q.includes("inglês") ||
    q.includes("español") ||
    q.includes("espanhol") ||
    q.includes("spanish") ||
    q.includes("portugu") ||
    q.includes("biling") ||
    q.includes("bilíng")
  ) {
    if (lang === "en") {
      return "Moroni speaks fluent Portuguese and Spanish, and has an intermediate level of English, which he actively practices and uses across bilingual support and international environments.";
    }
    if (lang === "pt") {
      return "Moroni fala português e espanhol fluentemente e possui nível intermediário de inglês, que pratica ativamente e aplica em atendimentos bilíngues e contextos internacionais.";
    }
    return "Moroni habla portugués y español con fluidez y tiene nivel intermedio de inglés, que practica activamente y aplica en soporte bilingüe y entornos internacionales.";
  }

  // 9. Cognizant
  if (
    q.includes("cognizant") ||
    q.includes("servicenow") ||
    q.includes("contraseña") ||
    q.includes("password") ||
    q.includes("senha") ||
    q.includes("ramp")
  ) {
    if (lang === "en") {
      return "At Cognizant (Sep 2024 – Sep 2026, CABA, Argentina), Moroni worked as Programmer Analyst – Help Desk Agent. He resolved bilingual ServiceNow incidents (including 60+ password resets in under an hour), improved knowledge base documentation (+18% customer satisfaction), and built dashboards and process automations that cut analyst ramp-up time by 35%.";
    }
    if (lang === "pt") {
      return "Na Cognizant (Set 2024 – Set 2026, CABA, Argentina), Moroni atuou como Programmer Analyst – Help Desk Agent. Resolveu incidentes bilíngues no ServiceNow (incluindo 60+ resets de senha em menos de 1 hora), aprimorou a base de conhecimento (+18% de satisfação de clientes) e criou dashboards e automações que reduziram o ramp-up de analistas em 35%.";
    }
    return "En Cognizant (Sep 2024 – Sep 2026, CABA, Argentina), Moroni se desempeñó como Programmer Analyst – Help Desk Agent. Resolvió incidencias bilingües en ServiceNow (incluyendo 60+ reseteos de contraseña en menos de 1 hora), mejoró la base de conocimiento (+18% de satisfacción de clientes) y creó dashboards y automatizaciones que redujeron un 35% el tiempo de adaptación de analistas.";
  }

  // 10. SETA
  if (
    q.includes("seta") ||
    q.includes("aduan") ||
    q.includes("customs") ||
    q.includes("alfândega") ||
    q.includes("factur") ||
    q.includes("invoice") ||
    q.includes("fatura") ||
    q.includes("shopify")
  ) {
    if (lang === "en") {
      return "At SETA (Jan 2024 – Jul 2024, Pernambuco, Brazil), Moroni supported Shopify stores, processed 1,000+ customs invoices in 4 days to prevent import fees and save months of extra costs, streamlined ticket and customs workflows, and improved ticket-management efficiency by 15%.";
    }
    if (lang === "pt") {
      return "Na SETA (Jan 2024 – Jul 2024, Pernambuco, Brasil), Moroni apoiou lojas Shopify, processou 1.000+ faturas aduaneiras em 4 dias evitando taxas de importação e economizando meses de custos adicionais, otimizou fluxos de tickets e processos aduaneiros e aumentou a eficiência da gestão de tickets em 15%.";
    }
    return "En SETA (Ene 2024 – Jul 2024, Pernambuco, Brasil), Moroni dio soporte a tiendas Shopify, procesó 1.000+ facturas aduaneras en 4 días evitando cargos de importación y ahorrando meses de costos adicionales, optimizó flujos de tickets y aduanas y mejoró en un 15% la eficiencia de gestión de tickets.";
  }

  // 11. Proyectos y habilidades técnicas
  if (
    q.includes("proyecto") ||
    q.includes("project") ||
    q.includes("projeto") ||
    q.includes("github") ||
    q.includes("python") ||
    q.includes("flask") ||
    q.includes("api") ||
    q.includes("fertilizer") ||
    q.includes("agrodose") ||
    q.includes("windows") ||
    q.includes("aws") ||
    q.includes("habilidad") ||
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("sabe") ||
    q.includes("know")
  ) {
    if (lang === "en") {
      return "Moroni's technical toolkit spans ServiceNow, Windows Server & Active Directory, AWS EC2 & Fleet Manager, Python, Flask, APIs, SQL, Next.js, and AI/automation workflows. On GitHub, his academic and practical projects include AgroDose Calculator (fertilizer-calculator) and four CS104 repositories at Ensign College: API Pulse Reader, Flask Route Quiz Engine, LedgerFlow Python, and NumberCraft Lab.";
    }
    if (lang === "pt") {
      return "O conjunto técnico de Moroni inclui ServiceNow, Windows Server & Active Directory, AWS EC2 & Fleet Manager, Python, Flask, APIs, SQL, Next.js e automações com IA. No GitHub, seus projetos acadêmicos e práticos incluem AgroDose Calculator (fertilizer-calculator) e quatro repositórios do CS104 na Ensign College: API Pulse Reader, Flask Route Quiz Engine, LedgerFlow Python e NumberCraft Lab.";
    }
    return "El perfil técnico de Moroni abarca ServiceNow, Windows Server y Active Directory, AWS EC2 y Fleet Manager, Python, Flask, APIs, SQL, Next.js y automatizaciones con IA. En GitHub, sus proyectos académicos y prácticos incluyen AgroDose Calculator (fertilizer-calculator) y cuatro repositorios de CS104 en Ensign College: API Pulse Reader, Flask Route Quiz Engine, LedgerFlow Python y NumberCraft Lab.";
  }

  // 12. Liderazgo y Só Motor
  if (
    q.includes("lider") ||
    q.includes("lead") ||
    q.includes("mision") ||
    q.includes("mission") ||
    q.includes("motor") ||
    q.includes("equipo") ||
    q.includes("team") ||
    q.includes("equipe") ||
    q.includes("50")
  ) {
    if (lang === "en") {
      return "Moroni led teams of up to 50 people as a full-time missionary and team leader in Brazil and Argentina (2021–2023), improving training performance by 20%+ across multicultural teams, and also supported retail/event operations at Só Motor Brazil (including Autonor 2023).";
    }
    if (lang === "pt") {
      return "Moroni liderou equipes de até 50 pessoas como missionário de tempo integral e líder de equipe no Brasil e na Argentina (2021–2023), elevando o desempenho em treinamentos em 20%+ em ambientes multiculturais, e também atuou em operações e eventos na Só Motor Brazil (incluindo a Autonor 2023).";
    }
    return "Moroni lideró equipos de hasta 50 personas como misionero de tiempo completo y líder de equipo en Brasil y Argentina (2021–2023), mejorando el rendimiento de capacitaciones en un 20%+ en entornos multiculturales, y también apoyó operaciones y eventos en Só Motor Brazil (incluyendo Autonor 2023).";
  }

  if (lang === "en") {
    return `Regarding "${rawQuestion}": Moroni Silva is a Technical Support Engineer & System Administrator in Buenos Aires, Argentina, with 2 years at Cognizant (-35% analyst ramp-up via dashboards/automations, +18% customer satisfaction), 1,000+ customs invoices in 4 days at SETA, fluent Portuguese & Spanish, intermediate English, IT studies at BYU-Pathway Worldwide / Ensign College, and a strong focus on values, attentive listening, and new ideas.`;
  }
  if (lang === "pt") {
    return `Sobre "${rawQuestion}": Moroni Silva é Technical Support Engineer & System Administrator em Buenos Aires, Argentina, com 2 anos na Cognizant (-35% de ramp-up de analistas com dashboards/automações, +18% de satisfação), 1.000+ faturas aduaneiras em 4 dias na SETA, português e espanhol fluentes, inglês intermediário, graduação em TI na BYU-Pathway Worldwide / Ensign College e foco em valores, escuta atenta e novas ideias.`;
  }
  return `Sobre "${rawQuestion}": Moroni Silva es Technical Support Engineer & System Administrator en Buenos Aires, Argentina, con 2 años en Cognizant (-35% de ramp-up de analistas con dashboards/automatizaciones, +18% de satisfacción), 1.000+ facturas aduaneras en 4 días en SETA, portugués y español fluidos, inglés intermedio, estudios de TI en BYU-Pathway Worldwide / Ensign College y foco en valores, escucha atenta y nuevas ideas.`;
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

  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: TRANSLATIONS.es.chatGreeting },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  function handleSelectLang(nextLang: Lang) {
    setLang(nextLang);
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
    }, 220);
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