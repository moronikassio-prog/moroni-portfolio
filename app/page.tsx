"use client";

import React, { useMemo, useState } from "react";

type Lang = "es" | "en" | "pt";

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

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const LINKEDIN_URL = "https://www.linkedin.com/in/silva-moroni";
const GITHUB_PROFILE_URL = "https://github.com"; // Reemplaza con tu URL real de GitHub, ej: https://github.com/tu-usuario
const CONTACT_EMAIL = "moronikassio@gmail.com";

const TRANSLATIONS: Record<
  Lang,
  {
    nav: {
      projects: string;
      experience: string;
      education: string;
      chat: string;
      contact: string;
    };
    badge: string;
    headline: string;
    subheadline: string;
    ctaChat: string;
    ctaProjects: string;
    linkedinLabel: string;
    githubLabel: string;
    quickCardTitle: string;
    quickLocation: string;
    quickPoints: string[];
    projectsEyebrow: string;
    projectsTitle: string;
    filterAll: string;
    viewDetails: string;
    repoLink: string;
    impactPrefix: string;
    experienceEyebrow: string;
    experienceTitle: string;
    educationEyebrow: string;
    educationTitle: string;
    chatEyebrow: string;
    chatTitle: string;
    chatSubtitle: string;
    chatGreeting: string;
    chatPlaceholder: string;
    chatSend: string;
    chatThinking: string;
    suggestedQuestions: string[];
    contactEyebrow: string;
    contactTitle: string;
    contactSubtitle: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
    formSent: string;
    footerNote: string;
    closeModal: string;
    cvSummary: string;
    projects: ProjectItem[];
    experience: ExperienceEntry[];
    education: EducationEntry[];
  }
> = {
  es: {
    nav: {
      projects: "Proyectos",
      experience: "Experiencia",
      education: "Educación",
      chat: "Habla con mi CV",
      contact: "Contacto",
    },
    badge: "Soporte Técnico • Automatización e IA • Operaciones",
    headline: "Resuelvo incidencias técnicas y automatizo procesos que ahorran tiempo.",
    subheadline:
      "Analista de soporte técnico y operaciones con experiencia bilingüe (ES/PT) en Cognizant, creación de dashboards y automatizaciones que redujeron el tiempo de adaptación de analistas en un 35%, y procesamiento de más de 1.000 facturas aduaneras en 4 días.",
    ctaChat: "Habla con mi CV (IA)",
    ctaProjects: "Ver proyectos",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    quickCardTitle: "Perfil Profesional",
    quickLocation: "Buenos Aires, Argentina • Portugués y Español nativos / Inglés intermedio",
    quickPoints: [
      "2 años en Cognizant resolviendo incidencias bilingües en ServiceNow (+60 reseteos de contraseña en <1 h).",
      "Dashboards y automatizaciones que redujeron en 35% el ramp-up de analistas.",
      "Cursando Bachelor of Information Technology en BYU-Pathway Worldwide / Ensign College.",
    ],
    projectsEyebrow: "Portafolio y Repositorios",
    projectsTitle: "Proyectos Destacados",
    filterAll: "Todos",
    viewDetails: "Ver detalles →",
    repoLink: "Ver en GitHub ↗",
    impactPrefix: "Impacto:",
    experienceEyebrow: "Trayectoria",
    experienceTitle: "Experiencia Profesional y Liderazgo",
    educationEyebrow: "Formación",
    educationTitle: "Educación y Certificaciones",
    chatEyebrow: "Asistente Interactivo",
    chatTitle: "Habla con mi CV (IA)",
    chatSubtitle:
      "Consulta sobre mi experiencia en Cognizant, SETA, Só Motor, automatización, idiomas o formación en TI.",
    chatGreeting:
      "¡Hola! Soy el asistente del CV de Moroni Silva. Pregúntame por su experiencia en soporte técnico, automatización, idiomas o estudios.",
    chatPlaceholder: "Escribe una pregunta sobre mi CV, experiencia o proyectos...",
    chatSend: "Enviar",
    chatThinking: "Consultando información del CV...",
    suggestedQuestions: [
      "¿Qué logros tuvo Moroni en Cognizant?",
      "¿Qué automatizaciones y métricas destaca?",
      "¿Qué idiomas habla y qué está estudiando?",
      "¿Qué proyectos académicos tiene en GitHub?",
    ],
    contactEyebrow: "Contacto",
    contactTitle: "Hablemos de tu equipo o vacante",
    contactSubtitle:
      "Busco aportar mejora de procesos, documentación, soporte técnico y coordinación en entornos de tecnología, operaciones o finanzas.",
    formName: "Tu nombre",
    formEmail: "tu@correo.com",
    formMessage: "Cuéntame sobre el puesto, equipo o proyecto...",
    formSubmit: "Enviar mensaje",
    formSent: "Mensaje listo. También puedes escribirme directo a moronikassio@gmail.com o por LinkedIn.",
    footerNote: "Moroni Silva • Buenos Aires, Argentina",
    closeModal: "Cerrar ✕",
    cvSummary:
      "Moroni Silva es analista de soporte técnico y operaciones con 2 años en Cognizant gestionando incidencias bilingües en ServiceNow (incluyendo 60+ reseteos de contraseña en menos de una hora), construyendo dashboards y automatizaciones que redujeron en 35% el tiempo de adaptación de analistas y contribuyeron a un aumento del 18% en satisfacción del cliente. También trabajó en SETA (procesando 1.000+ facturas aduaneras en 4 días y mejorando la eficiencia de tickets en 15%), Só Motor Brazil, y lideró equipos de hasta 50 personas como misionero de tiempo completo en Brasil y Argentina. Habla portugués y español con fluidez, inglés intermedio, y cursa el Bachelor of Information Technology en BYU-Pathway Worldwide / Ensign College.",
    projects: [
      {
        id: "cognizant-automations",
        title: "Dashboards y Automatización de Flujos (Cognizant)",
        period: "Sep 2024 – Sep 2026",
        category: "AI & Automation",
        categoryLabel: "Automatización e IA",
        summary:
          "Diseño de dashboards y automatizaciones de procesos para soporte y análisis técnico bilingüe, estandarizando tareas y acelerando la capacitación del equipo.",
        impact: "Redujo en 35% el tiempo de adaptación (ramp-up) de analistas y apoyó un +18% en satisfacción de clientes.",
        stack: ["ServiceNow", "Excel + AI", "Dashboards", "Process Automation", "Knowledge Base"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Gestión y resolución de incidencias técnicas bilingües en ServiceNow, incluyendo 60+ reseteos de contraseña en menos de una hora.",
          "Mejora continua de la base de conocimiento y análisis de programas para detectar y corregir errores.",
          "Uso práctico de IA y automatización para reducir fricción operativa.",
        ],
      },
      {
        id: "seta-customs-workflow",
        title: "Optimización de Tickets y Facturación Aduanera (SETA)",
        period: "Ene 2024 – Jul 2024",
        category: "Operations & Support",
        categoryLabel: "Soporte y Operaciones",
        summary:
          "Optimización de flujos de tickets y procesos aduaneros para tiendas Shopify en Pernambuco, Brasil, reduciendo costos y riesgos operativos.",
        impact: "Procesó más de 1.000 facturas aduaneras en 4 días y mejoró la eficiencia de gestión de tickets en 15%.",
        stack: ["Shopify Support", "Workflow Optimization", "Customs Ops", "Task Coordination"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Previno cargos por importación y ahorró meses de costos adicionales al negocio.",
          "Coordinó tareas del equipo para ordenar prioridades y tiempos de respuesta.",
        ],
      },
      {
        id: "academic-apps-github",
        title: "Aplicaciones y Scripts Académicos (GitHub)",
        period: "2025 – 2026",
        category: "Academic Apps",
        categoryLabel: "Apps Académicas",
        summary:
          "Conjunto de aplicaciones y ejercicios desarrollados para materias de programación y tecnología (lógica, estructuras de datos y automatización).",
        impact: "Demuestra práctica continua en código, resolución de problemas y control de versiones en GitHub.",
        stack: ["Python", "Git & GitHub", "Logic & Problem Solving", "Next.js"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Proyectos creados durante la formación académica para practicar lógica y desarrollo de aplicaciones.",
          "Listos para enlazar cada repositorio individual a medida que se suban y documenten.",
        ],
      },
    ],
    experience: [
      {
        role: "Programmer Analyst – Help Desk Agent",
        company: "Cognizant",
        period: "Sep 2024 – Sep 2026",
        location: "CABA, Argentina",
        description:
          "Análisis técnico bilingüe, resolución de incidencias en ServiceNow (60+ reseteos de contraseña en <1 hora), mejora de base de conocimiento (+18% satisfacción de clientes) y creación de dashboards/automatizaciones (-35% ramp-up de analistas).",
        tags: ["ServiceNow", "Bilingual Support", "Dashboards", "Automation"],
      },
      {
        role: "Customer Service and Technical Support",
        company: "SETA",
        period: "Ene 2024 – Jul 2024",
        location: "Pernambuco, Brasil",
        description:
          "Soporte operativo y de clientes para tiendas Shopify, procesando 1.000+ facturas aduaneras en 4 días y optimizando flujos de tickets (+15% eficiencia).",
        tags: ["Shopify", "Customs & Billing", "Ticket Workflows", "Coordination"],
      },
      {
        role: "Retail Operations & Event Marketing Support",
        company: "Só Motor Brazil",
        period: "Ago 2023 – Ene 2024",
        location: "Pernambuco, Brasil",
        description:
          "Operación en tienda y eventos, incluyendo el stand de marca en Autonor 2023 (50+ asistentes) y atención en simulador de carreras.",
        tags: ["Operations", "Customer Engagement", "Events"],
      },
      {
        role: "Full-time Missionary & Team Leader",
        company: "The Church of Jesus Christ of Latter-day Saints",
        period: "Jun 2021 – Jun 2023",
        location: "Cuiabá (Brasil) y Buenos Aires Sur (Argentina)",
        description:
          "Liderazgo de equipos de hasta 50 miembros, capacitaciones a gran escala (+20% en rendimiento), cumplimiento de KPIs y adaptación intercultural.",
        tags: ["Leadership (50+)", "Training (+20% KPIs)", "Cross-Cultural"],
      },
    ],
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
        title: "Multimedia Technician",
        institution: "ETE Cícero Dias",
        period: "2017 – 2020",
        location: "Pernambuco, Brasil",
      },
      {
        title: "IT and Technical Support Professional",
        institution: "EnNET",
        period: "2015 – 2017",
        location: "Pernambuco, Brasil",
      },
    ],
  },
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      chat: "Chat with my CV",
      contact: "Contact",
    },
    badge: "Technical Support • AI & Automation • Operations",
    headline: "I resolve technical incidents and build automations that save time.",
    subheadline:
      "Operations and technical support analyst with 2 years at Cognizant handling bilingual incidents (PT/ES), building dashboards and process automations that cut analyst ramp-up time by 35%, and processing 1,000+ customs invoices in 4 days.",
    ctaChat: "Chat with my CV (AI)",
    ctaProjects: "View projects",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    quickCardTitle: "Profile Snapshot",
    quickLocation: "Buenos Aires, Argentina • Fluent Portuguese & Spanish / Intermediate English",
    quickPoints: [
      "2 years at Cognizant resolving bilingual ServiceNow incidents (60+ password resets in under an hour).",
      "Built dashboards and automations that cut analyst ramp-up time by 35%.",
      "Pursuing a Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College.",
    ],
    projectsEyebrow: "Portfolio & Repositories",
    projectsTitle: "Featured Projects",
    filterAll: "All",
    viewDetails: "View details →",
    repoLink: "View on GitHub ↗",
    impactPrefix: "Impact:",
    experienceEyebrow: "Career Path",
    experienceTitle: "Experience & Leadership",
    educationEyebrow: "Credentials",
    educationTitle: "Education & Certifications",
    chatEyebrow: "Interactive Assistant",
    chatTitle: "Chat with my CV (AI)",
    chatSubtitle:
      "Ask about my experience at Cognizant, SETA, Só Motor, process automation, languages, or IT studies.",
    chatGreeting:
      "Hi! I'm Moroni Silva's CV assistant. Ask me about his technical support experience, automations, languages, or education.",
    chatPlaceholder: "Ask a question about my CV, experience, or projects...",
    chatSend: "Send",
    chatThinking: "Checking CV details...",
    suggestedQuestions: [
      "What were Moroni's key wins at Cognizant?",
      "Which automations and metrics stand out?",
      "What languages does he speak and what is he studying?",
      "What academic apps are on his GitHub?",
    ],
    contactEyebrow: "Contact",
    contactTitle: "Let's talk about your team or role",
    contactSubtitle:
      "Bringing process improvement, documentation, technical support, and cross-team coordination to technology, operations, or finance workflows.",
    formName: "Your name",
    formEmail: "you@email.com",
    formMessage: "Tell me about the role, team, or project...",
    formSubmit: "Send message",
    formSent: "Message ready. You can also reach out directly at moronikassio@gmail.com or via LinkedIn.",
    footerNote: "Moroni Silva • Buenos Aires, Argentina",
    closeModal: "Close ✕",
    cvSummary:
      "Moroni Silva is an operations and technical support analyst with 2 years at Cognizant managing bilingual ServiceNow incidents (including 60+ password resets in under an hour), building dashboards and process automations that cut analyst ramp-up time by 35%, and contributing to an 18% increase in customer satisfaction. He also worked at SETA (processing 1,000+ customs invoices in 4 days and improving ticket-management efficiency by 15%), Só Motor Brazil, and led teams of up to 50 members as a full-time missionary in Brazil and Argentina. He speaks fluent Portuguese and Spanish, intermediate English, and is pursuing a Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College.",
    projects: [
      {
        id: "cognizant-automations",
        title: "Dashboards & Workflow Automation (Cognizant)",
        period: "Sep 2024 – Sep 2026",
        category: "AI & Automation",
        categoryLabel: "AI & Automation",
        summary:
          "Built dashboards and process automations supporting bilingual technical analysis and operations, standardizing workflows and speeding up onboarding.",
        impact: "Cut analyst ramp-up time by 35% and supported an 18% increase in customer satisfaction.",
        stack: ["ServiceNow", "Excel + AI", "Dashboards", "Process Automation", "Knowledge Base"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Managed and resolved bilingual ServiceNow incidents, including 60+ password resets in under an hour.",
          "Improved knowledge base documentation and identified/fixed program errors.",
          "Applied AI tools and automation to streamline recurring tasks.",
        ],
      },
      {
        id: "seta-customs-workflow",
        title: "Ticket & Customs Invoice Streamlining (SETA)",
        period: "Jan 2024 – Jul 2024",
        category: "Operations & Support",
        categoryLabel: "Support & Operations",
        summary:
          "Streamlined ticket workflows and customs processes for Shopify stores in Pernambuco, Brazil, reducing costs and operational risk.",
        impact: "Processed 1,000+ customs invoices in 4 days and improved ticket-management efficiency by 15%.",
        stack: ["Shopify Support", "Workflow Optimization", "Customs Ops", "Task Coordination"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Prevented import fees and saved the business months of additional costs.",
          "Planned and coordinated team tasks to keep operations organized.",
        ],
      },
      {
        id: "academic-apps-github",
        title: "Academic Apps & Coding Exercises (GitHub)",
        period: "2025 – 2026",
        category: "Academic Apps",
        categoryLabel: "Academic Apps",
        summary:
          "Apps and exercises built for coursework covering programming logic, problem solving, and foundational software tasks.",
        impact: "Shows hands-on coding practice, structured problem solving, and GitHub version control.",
        stack: ["Python", "Git & GitHub", "Programming Logic", "Next.js"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Created during academic studies to practice logic and building functional apps.",
          "Ready to link each individual repository URL once shared.",
        ],
      },
    ],
    experience: [
      {
        role: "Programmer Analyst – Help Desk Agent",
        company: "Cognizant",
        period: "Sep 2024 – Sep 2026",
        location: "CABA, Argentina",
        description:
          "Led bilingual technical program analysis, resolved ServiceNow incidents (60+ password resets in <1 hour), improved knowledge base (+18% customer satisfaction), and built dashboards/automations (-35% analyst ramp-up time).",
        tags: ["ServiceNow", "Bilingual Support", "Dashboards", "Automation"],
      },
      {
        role: "Customer Service and Technical Support",
        company: "SETA",
        period: "Jan 2024 – Jul 2024",
        location: "Pernambuco, Brazil",
        description:
          "Delivered Shopify customer and operational support, processing 1,000+ customs invoices in 4 days and improving ticket-management efficiency by 15%.",
        tags: ["Shopify", "Customs & Billing", "Ticket Workflows", "Coordination"],
      },
      {
        role: "Retail Operations & Event Marketing Support",
        company: "Só Motor Brazil",
        period: "Aug 2023 – Jan 2024",
        location: "Pernambuco, Brazil",
        description:
          "Supported retail and event operations, including the Autonor 2023 booth (50+ attendees) and racing simulator operations.",
        tags: ["Operations", "Customer Engagement", "Events"],
      },
      {
        role: "Full-time Missionary & Team Leader",
        company: "The Church of Jesus Christ of Latter-day Saints",
        period: "Jun 2021 – Jun 2023",
        location: "Cuiabá, Brazil & Buenos Aires South, Argentina",
        description:
          "Led teams of up to 50 members, delivered large-scale training (+20% performance improvement), met KPIs, and adapted across cultures and languages.",
        tags: ["Leadership (50+)", "Training (+20% KPIs)", "Cross-Cultural"],
      },
    ],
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
        title: "Multimedia Technician",
        institution: "ETE Cícero Dias",
        period: "2017 – 2020",
        location: "Pernambuco, Brazil",
      },
      {
        title: "IT and Technical Support Professional",
        institution: "EnNET",
        period: "2015 – 2017",
        location: "Pernambuco, Brazil",
      },
    ],
  },
  pt: {
    nav: {
      projects: "Projetos",
      experience: "Experiência",
      education: "Educação",
      chat: "Fale com meu CV",
      contact: "Contato",
    },
    badge: "Suporte Técnico • Automação e IA • Operações",
    headline: "Resolvo incidentes técnicos e crio automações que economizam tempo.",
    subheadline:
      "Analista de suporte técnico e operações com 2 anos na Cognizant atuando com incidentes bilíngues (PT/ES), criação de dashboards e automações que reduziram o tempo de adaptação de analistas em 35%, e processamento de mais de 1.000 faturas aduaneiras em 4 dias.",
    ctaChat: "Fale com meu CV (IA)",
    ctaProjects: "Ver projetos",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    quickCardTitle: "Resumo do Perfil",
    quickLocation: "Buenos Aires, Argentina • Português e Espanhol fluentes / Inglês intermediário",
    quickPoints: [
      "2 anos na Cognizant resolvendo incidentes bilíngues no ServiceNow (+60 resets de senha em <1h).",
      "Dashboards e automações que reduziram em 35% o ramp-up de analistas.",
      "Cursando Bachelor of Information Technology na BYU-Pathway Worldwide / Ensign College.",
    ],
    projectsEyebrow: "Portfólio e Repositórios",
    projectsTitle: "Projetos em Destaque",
    filterAll: "Todos",
    viewDetails: "Ver detalhes →",
    repoLink: "Ver no GitHub ↗",
    impactPrefix: "Impacto:",
    experienceEyebrow: "Trajetória",
    experienceTitle: "Experiência Profissional e Liderança",
    educationEyebrow: "Formação",
    educationTitle: "Educação e Certificações",
    chatEyebrow: "Assistente Interativo",
    chatTitle: "Fale com meu CV (IA)",
    chatSubtitle:
      "Pergunte sobre minha experiência na Cognizant, SETA, Só Motor, automação, idiomas ou formação em TI.",
    chatGreeting:
      "Olá! Sou o assistente do CV de Moroni Silva. Pergunte sobre sua experiência em suporte técnico, automações, idiomas ou estudos.",
    chatPlaceholder: "Digite uma pergunta sobre meu CV, experiência ou projetos...",
    chatSend: "Enviar",
    chatThinking: "Consultando informações do CV...",
    suggestedQuestions: [
      "Quais foram os principais resultados de Moroni na Cognizant?",
      "Quais automações e métricas ele destaca?",
      "Quais idiomas ele fala e o que está estudando?",
      "Quais apps acadêmicos ele tem no GitHub?",
    ],
    contactEyebrow: "Contato",
    contactTitle: "Vamos conversar sobre sua equipe ou vaga",
    contactSubtitle:
      "Busco agregar melhoria de processos, documentação, suporte técnico e coordenação em ambientes de tecnologia, operações ou finanças.",
    formName: "Seu nome",
    formEmail: "voce@email.com",
    formMessage: "Conte sobre a vaga, equipe ou projeto...",
    formSubmit: "Enviar mensagem",
    formSent: "Mensagem pronta. Você também pode falar comigo direto em moronikassio@gmail.com ou pelo LinkedIn.",
    footerNote: "Moroni Silva • Buenos Aires, Argentina",
    closeModal: "Fechar ✕",
    cvSummary:
      "Moroni Silva é analista de suporte técnico e operações com 2 anos na Cognizant gerenciando incidentes bilíngues no ServiceNow (incluindo 60+ resets de senha em menos de uma hora), criando dashboards e automações que reduziram em 35% o tempo de adaptação de analistas e contribuíram para aumento de 18% na satisfação de clientes. Também atuou na SETA (processando 1.000+ faturas aduaneiras em 4 dias e melhorando a eficiência de tickets em 15%), Só Motor Brazil, e liderou equipes de até 50 pessoas como missionário de tempo integral no Brasil e na Argentina. Fala português e espanhol fluentemente, inglês intermediário, e cursa Bachelor of Information Technology na BYU-Pathway Worldwide / Ensign College.",
    projects: [
      {
        id: "cognizant-automations",
        title: "Dashboards e Automação de Processos (Cognizant)",
        period: "Set 2024 – Set 2026",
        category: "AI & Automation",
        categoryLabel: "Automação e IA",
        summary:
          "Criação de dashboards e automações de processos para análise técnica bilíngue e suporte, padronizando rotinas e acelerando o onboarding.",
        impact: "Reduziu em 35% o tempo de adaptação (ramp-up) de analistas e apoiou +18% na satisfação de clientes.",
        stack: ["ServiceNow", "Excel + AI", "Dashboards", "Process Automation", "Knowledge Base"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Gestão e resolução de incidentes bilíngues no ServiceNow, incluindo 60+ resets de senha em menos de uma hora.",
          "Melhoria da base de conhecimento e correção de erros em programas de clientes.",
          "Uso prático de IA e automação para ganhar velocidade operacional.",
        ],
      },
      {
        id: "seta-customs-workflow",
        title: "Otimização de Tickets e Faturas Aduaneiras (SETA)",
        period: "Jan 2024 – Jul 2024",
        category: "Operations & Support",
        categoryLabel: "Suporte e Operações",
        summary:
          "Otimização de fluxos de tickets e processos aduaneiros para lojas Shopify em Pernambuco, Brasil, reduzindo custos e riscos operacionais.",
        impact: "Processou mais de 1.000 faturas aduaneiras em 4 dias e aumentou a eficiência de tickets em 15%.",
        stack: ["Shopify Support", "Workflow Optimization", "Customs Ops", "Task Coordination"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Evitou taxas de importação e economizou meses de custos adicionais para o negócio.",
          "Organizou e coordenou tarefas da equipe para maior clareza operacional.",
        ],
      },
      {
        id: "academic-apps-github",
        title: "Aplicações e Exercícios Acadêmicos (GitHub)",
        period: "2025 – 2026",
        category: "Academic Apps",
        categoryLabel: "Apps Acadêmicos",
        summary:
          "Aplicações e scripts desenvolvidos em atividades acadêmicas envolvendo lógica de programação, resolução de problemas e desenvolvimento.",
        impact: "Demonstra prática contínua de programação, raciocínio lógico e versionamento no GitHub.",
        stack: ["Python", "Git & GitHub", "Programming Logic", "Next.js"],
        githubUrl: GITHUB_PROFILE_URL,
        highlights: [
          "Criados durante a graduação para praticar lógica e construção de apps.",
          "Prontos para vincular cada link de repositório assim que você enviar.",
        ],
      },
    ],
    experience: [
      {
        role: "Programmer Analyst – Help Desk Agent",
        company: "Cognizant",
        period: "Set 2024 – Set 2026",
        location: "CABA, Argentina",
        description:
          "Análise técnica bilíngue, resolução de incidentes no ServiceNow (60+ resets de senha em <1h), melhoria da base de conhecimento (+18% satisfação) e criação de dashboards/automações (-35% ramp-up de analistas).",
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
          "Apoio operacional em loja e eventos, incluindo estande na Autonor 2023 (50+ participantes) e operação de simulador de corrida.",
        tags: ["Operações", "Engajamento", "Eventos"],
      },
      {
        role: "Full-time Missionary & Team Leader",
        company: "The Church of Jesus Christ of Latter-day Saints",
        period: "Jun 2021 – Jun 2023",
        location: "Cuiabá (Brasil) e Buenos Aires Sul (Argentina)",
        description:
          "Liderança de equipes de até 50 membros, treinamentos em larga escala (+20% de desempenho), metas/KPIs e adaptação multicultural.",
        tags: ["Liderança (50+)", "Treinamento (+20% KPIs)", "Multicultural"],
      },
    ],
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
        title: "Multimedia Technician",
        institution: "ETE Cícero Dias",
        period: "2017 – 2020",
        location: "Pernambuco, Brasil",
      },
      {
        title: "IT and Technical Support Professional",
        institution: "EnNET",
        period: "2015 – 2017",
        location: "Pernambuco, Brasil",
      },
    ],
  },
};

function answerFromCv(question: string, lang: Lang, t: (typeof TRANSLATIONS)["es"]): string {
  const q = question.toLowerCase();

  if (q.includes("cognizant") || q.includes("servicenow") || q.includes("wins") || q.includes("logros") || q.includes("resultados")) {
    if (lang === "en") {
      return "At Cognizant (Sep 2024 – Sep 2026), Moroni handled bilingual ServiceNow incidents (including 60+ password resets in under an hour), improved knowledge base documentation (+18% customer satisfaction), and built dashboards and automations that cut analyst ramp-up time by 35%.";
    }
    if (lang === "pt") {
      return "Na Cognizant (Set 2024 – Set 2026), Moroni atuou com incidentes bilíngues no ServiceNow (incluindo 60+ resets de senha em menos de 1 hora), melhorou a base de conhecimento (+18% de satisfação de clientes) e criou dashboards e automações que reduziram em 35% o ramp-up de analistas.";
    }
    return "En Cognizant (Sep 2024 – Sep 2026), Moroni gestionó incidentes bilingües en ServiceNow (incluyendo 60+ reseteos de contraseña en menos de 1 hora), mejoró la base de conocimiento (+18% de satisfacción de clientes) y creó dashboards y automatizaciones que redujeron en 35% el ramp-up de analistas.";
  }

  if (q.includes("automat") || q.includes("seta") || q.includes("metric") || q.includes("métric") || q.includes("1,000") || q.includes("1.000")) {
    if (lang === "en") {
      return "Key operational results include cutting analyst ramp-up time by 35% via dashboards and automations at Cognizant, and processing 1,000+ customs invoices in 4 days plus improving ticket efficiency by 15% at SETA.";
    }
    if (lang === "pt") {
      return "Entre os destaques operacionais estão a redução de 35% no tempo de adaptação de analistas com dashboards e automações na Cognizant, e o processamento de 1.000+ faturas aduaneiras em 4 dias além de +15% de eficiência em tickets na SETA.";
    }
    return "Entre sus resultados operativos destacan la reducción del 35% en el tiempo de adaptación de analistas con dashboards y automatizaciones en Cognizant, y el procesamiento de 1.000+ facturas aduaneras en 4 días más un +15% en eficiencia de tickets en SETA.";
  }

  if (q.includes("idioma") || q.includes("language") || q.includes("estud") || q.includes("study") || q.includes("studying") || q.includes("byu") || q.includes("english") || q.includes("inglés") || q.includes("inglês")) {
    if (lang === "en") {
      return "Moroni speaks fluent Portuguese and Spanish, with intermediate English. He is pursuing a Bachelor's of Information Technology at BYU-Pathway Worldwide / Ensign College and completed courses on Udemy covering Salesforce Administration, IT Support, Excel + AI, ChatGPT, and AI Agents.";
    }
    if (lang === "pt") {
      return "Moroni fala português e espanhol fluentemente, com inglês intermediário. Cursa o Bachelor of Information Technology na BYU-Pathway Worldwide / Ensign College e fez cursos na Udemy sobre Salesforce Administrator, Suporte de TI, Excel + AI, ChatGPT e AI Agents.";
    }
    return "Moroni habla portugués y español con fluidez, e inglés intermedio. Cursa el Bachelor of Information Technology en BYU-Pathway Worldwide / Ensign College y realizó cursos en Udemy sobre Salesforce Administrator, Soporte de TI, Excel + AI, ChatGPT y AI Agents.";
  }

  if (q.includes("github") || q.includes("app") || q.includes("proyecto") || q.includes("project") || q.includes("projeto")) {
    if (lang === "en") {
      return "His portfolio highlights his workflow/automation work at Cognizant and SETA alongside academic apps and coding exercises stored on GitHub. Share your individual project URLs and I can link each one directly.";
    }
    if (lang === "pt") {
      return "O portfólio destaca seu trabalho de automação e operações na Cognizant e na SETA junto com apps acadêmicos e exercícios no GitHub. Envie os links de cada repositório para adicionarmos diretamente.";
    }
    return "El portafolio destaca su trabajo de automatización y operaciones en Cognizant y SETA junto con apps y ejercicios académicos en GitHub. Pásame los enlaces de cada repo para sumarlos directo.";
  }

  return t.cvSummary;
}

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("es");
  const t = TRANSLATIONS[lang];

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: TRANSLATIONS.es.chatGreeting },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sentNotice, setSentNotice] = useState(false);

  function handleSelectLang(nextLang: Lang) {
    setLang(nextLang);
    setSentNotice(false);
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === "assistant") {
        return [{ role: "assistant", content: TRANSLATIONS[nextLang].chatGreeting }];
      }
      return prev;
    });
  }

  const filterOptions = useMemo(
    () => [
      { key: "ALL", label: t.filterAll },
      { key: "AI & Automation", label: lang === "es" ? "Automatización e IA" : lang === "pt" ? "Automação e IA" : "AI & Automation" },
      { key: "Operations & Support", label: lang === "es" ? "Soporte y Operaciones" : lang === "pt" ? "Suporte e Operações" : "Support & Operations" },
      { key: "Academic Apps", label: lang === "es" ? "Apps Académicas" : lang === "pt" ? "Apps Acadêmicos" : "Academic Apps" },
    ],
    [t.filterAll, lang]
  );

  const visibleProjects = useMemo(() => {
    if (selectedCategory === "ALL") return t.projects;
    return t.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, t.projects]);

  function askCv(questionText?: string) {
    const text = (questionText ?? input).trim();
    if (!text || isSending) return;

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    if (!questionText) setInput("");
    setIsSending(true);

    const reply = answerFromCv(text, lang, t);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setIsSending(false);
    }, 200);
  }

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;
    setSentNotice(true);
    setContactForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 selection:bg-cyan-400/20 selection:text-cyan-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-1/3 right-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Top Bar + Idiomas ES / EN / PT */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b14]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-xs font-bold text-cyan-300">
              MS
            </span>
            <span>Moroni Silva</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
            <a href="#projects" className="transition hover:text-cyan-300">
              {t.nav.projects}
            </a>
            <a href="#experience" className="transition hover:text-cyan-300">
              {t.nav.experience}
            </a>
            <a href="#education" className="transition hover:text-cyan-300">
              {t.nav.education}
            </a>
            <a href="#chat-cv" className="transition hover:text-cyan-300">
              {t.nav.chat}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Selector de idioma arriba */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center rounded-lg border border-white/15 bg-slate-900/90 p-1 text-xs font-semibold"
            >
              {(["es", "en", "pt"] as Lang[]).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleSelectLang(code)}
                    className={`rounded-md px-2.5 py-1 uppercase transition ${
                      active
                        ? "bg-cyan-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              className="rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300 sm:text-sm"
            >
              {t.nav.contact}
            </a>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="py-16 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                {t.badge}
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {t.headline}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.subheadline}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#chat-cv"
                  className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  {t.ctaChat}
                </a>
                <a
                  href="#projects"
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
                >
                  {t.ctaProjects}
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  {t.linkedinLabel} ↗
                </a>
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  {t.githubLabel} ↗
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                {t.quickCardTitle}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-white">Moroni Silva</h2>
              <p className="mt-1 text-sm text-slate-400">{t.quickLocation}</p>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
                {t.quickPoints.map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Proyectos */}
        <section id="projects" className="scroll-mt-24 border-t border-white/10 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                {t.projectsEyebrow}
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">
                {t.projectsTitle}
              </h2>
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
                        : "border border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 font-medium text-cyan-300">
                      {project.categoryLabel}
                    </span>
                    <span>{project.period}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>
                  <p className="mt-3 text-xs font-medium text-cyan-200/90">
                    {t.impactPrefix} {project.impact}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                    >
                      {t.viewDetails}
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-slate-400 transition hover:text-white"
                    >
                      {t.repoLink}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experiencia */}
        <section id="experience" className="scroll-mt-24 border-t border-white/10 py-16">
          <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            {t.experienceEyebrow}
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">
            {t.experienceTitle}
          </h2>

          <div className="mt-8 space-y-5">
            {t.experience.map((item) => (
              <div
                key={`${item.company}-${item.period}`}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                    <p className="text-sm text-cyan-300">
                      {item.company} • <span className="text-slate-400">{item.location}</span>
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{item.period}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Educación */}
        <section id="education" className="scroll-mt-24 border-t border-white/10 py-16">
          <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            {t.educationEyebrow}
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">
            {t.educationTitle}
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {t.education.map((ed) => (
              <div
                key={`${ed.title}-${ed.period}`}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-cyan-300">
                  <span>{ed.period}</span>
                  <span className="text-slate-400">{ed.location}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-white">{ed.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{ed.institution}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Habla con mi CV */}
        <section id="chat-cv" className="scroll-mt-24 border-t border-white/10 py-16">
          <div className="rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-6 sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                {t.chatEyebrow}
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">{t.chatTitle}</h2>
              <p className="mt-2 text-sm text-slate-300">{t.chatSubtitle}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {t.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askCv(q)}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="mt-6 max-h-80 space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-[#070b14] p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-cyan-400 font-medium text-slate-950"
                        : "border border-white/10 bg-slate-900 text-slate-200"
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
                className="flex-1 rounded-xl border border-white/15 bg-[#070b14] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={isSending}
                className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
              >
                {t.chatSend}
              </button>
            </form>
          </div>
        </section>

        {/* Contacto */}
        <section id="contact" className="scroll-mt-24 border-t border-white/10 py-16">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                {t.contactEyebrow}
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">
                {t.contactTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{t.contactSubtitle}</p>
              <p className="mt-4 text-xs text-slate-400">
                {CONTACT_EMAIL} •{" "}
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="text-cyan-300 underline">
                  LinkedIn
                </a>
              </p>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6 md:col-span-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder={t.formName}
                  className="rounded-xl border border-white/15 bg-[#070b14] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
                />
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder={t.formEmail}
                  className="rounded-xl border border-white/15 bg-[#070b14] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
                />
              </div>

              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder={t.formMessage}
                className="w-full rounded-xl border border-white/15 bg-[#070b14] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
              />

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  {t.formSubmit}
                </button>
                {sentNotice && <span className="text-xs text-cyan-300">{t.formSent}</span>}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <span>{t.footerNote}</span>
          <span>Next.js • Tailwind CSS • ES / EN / PT</span>
        </div>
      </footer>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-slate-900 p-6 text-slate-100"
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
                className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 hover:bg-white/10"
              >
                {t.closeModal}
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{activeProject.summary}</p>
            <p className="mt-3 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-xs text-cyan-200">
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

            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.stack.map((s) => (
                <span key={s} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}