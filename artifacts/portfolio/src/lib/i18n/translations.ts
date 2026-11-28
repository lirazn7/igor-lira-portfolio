export const locales = ["pt", "en", "es"] as const;
export type Locale = (typeof locales)[number];

export type TimelineEntry = {
  type: "work" | "education";
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  current?: boolean;
};

export type ProjectCategory = "pwa" | "ai" | "backend" | "web";

export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  gradient: string;
  live?: string;
  category: ProjectCategory;
  featured?: boolean;
  badge?: string;
};

export type SkillItem = {
  title: string;
  description: string;
  icon: string;
  highlights?: string[];
};

export type Translation = {
  meta: { description: string };
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
    contactCta: string;
  };
  hero: {
    greeting: string;
    available: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    locationLabel: string;
  };
  about: {
    title: string;
    eyebrow: string;
    description: string;
    technologies: string;
    highlights: { label: string; value: string }[];
  };
  experience: {
    title: string;
    eyebrow: string;
    subtitle: string;
    work: string;
    education: string;
    current: string;
    inProgress: string;
    linkedinCta: string;
    linkedinFull: string;
    timeline: TimelineEntry[];
  };
  projects: {
    title: string;
    eyebrow: string;
    subtitle: string;
    filters: {
      all: string;
      pwa: string;
      ai: string;
      backend: string;
      web: string;
    };
    liveLabel: string;
    codeLabel: string;
    featuredLabel: string;
    items: ProjectItem[];
  };
  skills: {
    title: string;
    eyebrow: string;
    subtitle: string;
    items: SkillItem[];
  };
  contact: {
    title: string;
    eyebrow: string;
    description: string;
    connect: string;
    emailDirect: string;
    copyEmail: string;
    emailCopied: string;
    name: string;
    email: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    errorConfig: string;
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
  developer: {
    name: string;
    role: string;
    roleBadges: string[];
    tagline: string;
  };
};

export const translations: Record<Locale, Translation> = {
  pt: {
    meta: {
      description:
        "Portfólio de Igor Lira — Desenvolvedor Backend & Full-Stack em Java, Spring, Node.js, PWAs e IA.",
    },
    nav: {
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      skills: "Habilidades",
      contact: "Contato",
      contactCta: "Falar comigo",
    },
    hero: {
      greeting: "Olá, eu sou",
      available: "Disponível para novos projetos & oportunidades",
      ctaPrimary: "Explorar Projetos",
      ctaSecondary: "Entrar em Contato",
      scroll: "Rolar para explorar",
      locationLabel: "São Paulo, SP · Brasil",
    },
    about: {
      eyebrow: "Quem sou eu",
      title: "Sobre mim",
      description:
        "Me chamo Igor Nathan Lira, tenho 20 anos e sou de São Paulo - Zona Sul. Concluí o ensino médio no Senac Nações Unidas integrado ao técnico em Multimídia, curso Gestão da Tecnologia da Informação no Centro Universitário Senac Santo Amaro e realizo a Carreira Desenvolvedor Backend Java na Alura. Atuo com soluções de IA corporativa no Grupo QuintoAndar e construo aplicações ponta a ponta — de APIs e bancos distribuídos a PWAs instaláveis em tempo real. Após a graduação, planejo cursar pós-graduação em Engenharia de Software e DevOps.",
      technologies: "Stack & Ecossistema em Movimento",
      highlights: [
        { label: "Repositórios", value: "15+" },
        { label: "Apps & PWAs Live", value: "7+" },
        { label: "Formação Java", value: "Alura" },
        { label: "Graduação TI", value: "Senac" },
      ],
    },
    experience: {
      eyebrow: "Trajetória",
      title: "Experiência & Formação",
      subtitle: "Evolução profissional, adoção de IA em escala e base acadêmica em engenharia e TI.",
      work: "Experiência Profissional",
      education: "Formação Acadêmica",
      current: "Atual",
      inProgress: "Em andamento",
      linkedinCta: "Ver perfil no LinkedIn",
      linkedinFull: "Ver trajetória completa no LinkedIn",
      timeline: [
        {
          type: "work",
          title: "Young Apprentice - AI Solutions | AI Enterprise Adoption",
          organization: "Grupo QuintoAndar",
          period: "mar de 2026 — Presente",
          location: "São Paulo, Brasil · Remoto",
          description:
            "Apoio ao Program Manager na experimentação de ferramentas de IA e na adoção de soluções internas, impactando produtividade e eficiência. Criação de projeto para automatizar o fluxo de submissão de PoCs internos. Parceria com times de RPA, People Insights, Cybersecurity e engenharia. Gestão de planilhas de despesas, análise de adoção de IA e testes com Gemini Enterprise e Claude Cowork. Liderança de pesquisa com focus group e desenvolvimento de dashboard interativo para o time executivo visualizar uso do Gemini.",
          current: true,
        },
        {
          type: "work",
          title: "Assistente de Loja e HUB",
          organization: "Cia. Hering",
          period: "fev de 2025 — fev de 2026 · 1 ano 1 mês",
          location: "São Paulo, Brasil · Presencial",
          description:
            "Responsável pelas operações de e-commerce, gerenciando todo o ciclo de fulfillment de pedidos online: recebimento e auditoria de solicitações, separação, entrada de dados no sistema, gestão de estoque, coordenação de embalagem e logística de expedição até o despacho para transportadoras.",
          current: false,
        },
        {
          type: "work",
          title: "Jovem Aprendiz",
          organization: "Metrô de São Paulo",
          period: "nov de 2022 — nov de 2024 · 2 anos 1 mês",
          location: "São Paulo, Brasil · Presencial",
          description:
            "Atendimento ao cliente e gestão operacional em ambiente de alto fluxo. Assistência a passageiros com deficiência, orientação aos usuários, coordenação de filas, fechamento de bilheterias, monitoramento de catracas e organização do movimento nas plataformas.",
          current: false,
        },
        {
          type: "education",
          title: "Gestão da Tecnologia da Informação",
          organization: "Centro Universitário Senac Santo Amaro",
          period: "Em andamento",
          description:
            "Graduação em Gestão de TI com foco em desenvolvimento de software, arquitetura de sistemas, gestão de projetos e infraestrutura tecnológica.",
          current: true,
        },
        {
          type: "education",
          title: "Carreira Desenvolvedor Backend Java",
          organization: "Alura",
          period: "Em andamento",
          description:
            "Formação intensiva em Java, Spring Framework, APIs REST, modelagem orientada a objetos e boas práticas de engenharia backend.",
          current: true,
        },
        {
          type: "education",
          title: "Ensino Médio + Técnico em Multimídia",
          organization: "Senac Nações Unidas",
          period: "Concluído",
          description:
            "Formação técnica em multimídia integrada ao ensino médio, unindo comunicação visual, design de interfaces e produção criativa.",
          current: false,
        },
      ],
    },
    projects: {
      eyebrow: "Portfólio Selecionado",
      title: "Projetos em Destaque",
      subtitle: "Aplicações reais construídas do zero ao deploy em nuvem — PWAs, IA, Backend e Web.",
      filters: {
        all: "Todos",
        pwa: "PWAs & Tempo Real",
        ai: "IA & Full-Stack",
        backend: "Java & Backend",
        web: "Web & UI",
      },
      liveLabel: "Abrir App",
      codeLabel: "Código",
      featuredLabel: "Destaque",
      items: [
        {
          title: "AprendeJunto — Microtutoria & Rede de Estudos (PWA)",
          description:
            "Plataforma EdTech PWA instalável de aprendizagem colaborativa peer-to-peer. Conta com salas de estudo ao vivo de 15 minutos via WebSockets (Socket.IO), economia gamificada de moedas com transações ACID no Turso Cloud (LibSQL), Rede de Estudos para buscar e seguir alunos/tutores, chat direto 1:1 em tempo real e cache offline via Service Worker.",
          tags: ["Node.js", "Express", "Socket.IO", "Turso (SQLite)", "PWA", "WebSockets"],
          github: "https://github.com/lirazn7/app-aprende-junto",
          live: "https://aprende-junto.onrender.com",
          gradient: "from-indigo-600/90 via-blue-700/85 to-slate-950/95",
          category: "pwa",
          featured: true,
          badge: "PWA · Tempo Real",
        },
        {
          title: "DressCode — Rede Social Fashion & AI Stylist (PWA)",
          description:
            "Rede social de moda instalável construída com Expo e React Native Web. Reúne vitrine interativa de looks, closet digital pessoal, assistente Personal Stylist com IA, autenticação híbrida por @username, e-mail ou Google OAuth, busca de perfis, configurações avançadas de conta e compressão client-side de fotos via Canvas integrada ao Cloud Firestore.",
          tags: ["React Native Web", "Expo PWA", "Firebase Auth", "Cloud Firestore", "AI Stylist"],
          github: "https://github.com/lirazn7/dresscode-pwa",
          live: "https://dresscode-pwa.onrender.com",
          gradient: "from-fuchsia-600/85 via-violet-800/85 to-zinc-950/95",
          category: "pwa",
          featured: true,
          badge: "PWA Social + IA",
        },
        {
          title: "Assistente Financeiro IA",
          description:
            "Aplicação mobile-first para gestão automatizada de gastos. Utiliza Visão Computacional (Llama 4 Vision via Groq) para ler notas fiscais, extraindo valores e categorizando despesas automaticamente, com dashboard analítico de gráficos, banco assíncrono no Supabase e autenticação privada.",
          tags: ["Next.js", "Tailwind CSS", "Supabase", "Groq AI", "Chart.js"],
          github: "https://github.com/lirazn7/app-financas",
          gradient: "from-emerald-500/80 to-green-900/80",
          live: "https://app-financas-opal-psi.vercel.app",
          category: "ai",
          featured: true,
          badge: "Visão Computacional",
        },
        {
          title: "Prompt Architect",
          description:
            "Ferramenta web de IA que transforma descrições em linguagem natural em prompts estruturados de alta precisão. O usuário descreve o objetivo e a IA (Groq) arquiteta o prompt ideal, com suporte multilíngue (PT, EN, ES) e integração serverless.",
          tags: ["JavaScript", "HTML", "CSS", "Groq AI", "REST API"],
          github: "https://github.com/lirazn7/projeto-shiva",
          live: "https://projeto-shiva.vercel.app",
          gradient: "from-violet-500/80 to-indigo-900/80",
          category: "ai",
          badge: "IA Generativa",
        },
        {
          title: "Sistema de Lanchonete",
          description:
            "Sistema completo para gestão de pedidos e cardápio de lanchonete desenvolvido em Java, aplicando regras de negócio sólidas, encapsulamento e arquitetura orientada a objetos.",
          tags: ["Java", "POO", "Lógica de Programação"],
          github: "https://github.com/lirazn7/Sistema-de-Lanchonete",
          gradient: "from-orange-500/80 to-red-900/80",
          category: "backend",
        },
        {
          title: "Cadastro de Usuário",
          description:
            "Aplicação de gerenciamento e persistência de usuários em Java, exercitando validações de domínio, manipulação estruturada de dados e fundamentos de backend.",
          tags: ["Java", "Backend", "POO"],
          github: "https://github.com/lirazn7/cadastro-usuario",
          gradient: "from-violet-500/80 to-purple-900/80",
          category: "backend",
        },
        {
          title: "Repositório de Aprendizagem Java",
          description:
            "Coleção estruturada de algoritmos, estruturas de dados e exercícios de Programação Orientada a Objetos em Java desenvolvidos ao longo da formação backend.",
          tags: ["Java", "POO", "Algoritmos"],
          github: "https://github.com/lirazn7/Repositorio-de-Aprendizagem",
          gradient: "from-emerald-500/80 to-teal-900/80",
          category: "backend",
        },
        {
          title: "Beach House Juquehy",
          description:
            "Aplicação web moderna para apresentação de uma casa de temporada na praia de Juquehy, com galeria interativa, comodidades e layout responsivo desenvolvido com TypeScript e React.",
          tags: ["TypeScript", "React", "Vite", "Tailwind CSS"],
          github: "https://github.com/lirazn7/Beach-House-Display",
          live: "https://beach-house-display-casa-juquehy.vercel.app/",
          gradient: "from-sky-400/80 to-cyan-900/80",
          category: "web",
        },
        {
          title: "DressCode — App Mobile & Protótipo",
          description:
            "Base mobile do ecossistema DressCode voltada à experiência nativa de navegação de moda, componentização e fluxos sociais.",
          tags: ["React Native", "JavaScript", "Mobile UI"],
          github: "https://github.com/lirazn7/DressCode---Atualizado",
          gradient: "from-blue-500/80 to-cyan-900/80",
          category: "web",
        },
        {
          title: "DressCode — Landing Page",
          description:
            "Landing page institucional para a marca DressCode com vitrine virtual, feed conceitual e telas de apresentação construídas em HTML5 e CSS3 responsivos.",
          tags: ["HTML5", "CSS3", "Web Design", "UI/UX"],
          github: "https://github.com/lirazn7/LandingPage-DressCode",
          live: "https://landing-page-dress-code.vercel.app/",
          gradient: "from-pink-500/80 to-rose-900/80",
          category: "web",
        },
        {
          title: "Igor's Store",
          description:
            "Vitrine de e-commerce tecnológico com showcase interativo de produtos, transições visuais e layout escuro refinado em HTML e CSS.",
          tags: ["HTML", "CSS", "Web Design"],
          github: "https://github.com/lirazn7/Site-de-Loja-Igor-s-Store",
          gradient: "from-rose-500/80 to-red-950/80",
          category: "web",
        },
        {
          title: "Lira Burger",
          description:
            "Experiência web gastronômica fictícia com cardápio interativo, animações fluidas e carrinho dinâmico construída com HTML, Tailwind CSS e JavaScript.",
          tags: ["HTML", "Tailwind CSS", "JavaScript"],
          github: "https://github.com/lirazn7/projeto-ficticio-hamburgueria",
          live: "https://lira-burger.netlify.app/",
          gradient: "from-yellow-500/80 to-amber-900/80",
          category: "web",
        },
      ],
    },
    skills: {
      eyebrow: "Competências",
      title: "Domínio Técnico",
      subtitle: "Arquitetura backend sólida combinada com interfaces reativas, PWAs e integração de IA.",
      items: [
        {
          title: "Backend & APIs",
          description:
            "Desenvolvimento de sistemas e APIs RESTful com Java, Spring, Node.js/Express e comunicação bidirecional em tempo real via Socket.IO.",
          icon: "Server",
          highlights: ["Java & Spring", "Node.js & Express", "WebSockets"],
        },
        {
          title: "PWAs & Multiplataforma",
          description:
            "Aplicações progressivas instaláveis (offline-first, Service Workers) e apps com React, TypeScript, Expo e React Native Web.",
          icon: "Smartphone",
          highlights: ["React & Next.js", "Expo / RN Web", "Service Workers"],
        },
        {
          title: "Dados & Cloud",
          description:
            "Modelagem relacional e NoSQL com Turso (LibSQL/SQLite), Supabase, Cloud Firestore, Firebase Auth, AWS e deploys contínuos.",
          icon: "Database",
          highlights: ["Turso & SQL", "Firebase & Supabase", "AWS & CI/CD"],
        },
        {
          title: "IA Aplicada & Automação",
          description:
            "Integração de LLMs e Visão Computacional (Groq, Gemini, Claude), engenharia de prompts, automação de fluxos e dashboards executivos.",
          icon: "Sparkles",
          highlights: ["LLMs & Vision", "AI Adoption", "Python & Git"],
        },
      ],
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos construir algo juntos?",
      description:
        "Estou aberto a novas oportunidades, estágios e projetos desafiadores em Backend, Full-Stack e IA. Envie uma mensagem ou conecte-se pelas redes!",
      connect: "Redes & canais diretos",
      emailDirect: "Ou envie um e-mail direto para",
      copyEmail: "Copiar e-mail",
      emailCopied: "Copiado!",
      name: "Nome",
      email: "Email",
      message: "Mensagem",
      namePlaceholder: "Seu nome completo",
      emailPlaceholder: "seu@email.com",
      messagePlaceholder: "Conte sobre a oportunidade, ideia ou projeto...",
      submit: "Enviar Mensagem",
      submitting: "Enviando...",
      success: "Mensagem enviada com sucesso! Responderei em breve.",
      error: "Não foi possível enviar. Tente novamente ou use o email direto.",
      errorConfig: "Formulário temporariamente indisponível. Use o email direto ao lado.",
    },
    footer: {
      copyright: "© 2026 Igor Lira · Construído com React, Tailwind v4, GSAP & Framer Motion.",
      backToTop: "Voltar ao topo",
    },
    developer: {
      name: "Igor Lira",
      role: "Desenvolvedor Backend & Full-Stack",
      roleBadges: [
        "Backend Java & Spring",
        "PWAs & WebSockets em Tempo Real",
        "Soluções & Integrações com IA",
        "Node.js, Cloud & Bancos Distribuídos",
      ],
      tagline:
        "Construo soluções robustas em Java, Spring e Node.js — conectando arquiteturas backend confiáveis, PWAs instaláveis em tempo real e experiências inteligentes com IA.",
    },
  },

  en: {
    meta: {
      description:
        "Igor Lira's portfolio — Backend & Full-Stack Developer working with Java, Spring, Node.js, PWAs, and AI solutions.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      contactCta: "Let's talk",
    },
    hero: {
      greeting: "Hi, I'm",
      available: "Available for new projects & opportunities",
      ctaPrimary: "Explore Projects",
      ctaSecondary: "Get in Touch",
      scroll: "Scroll to explore",
      locationLabel: "São Paulo, Brazil",
    },
    about: {
      eyebrow: "Who I am",
      title: "About me",
      description:
        "My name is Igor Nathan Lira, I'm 20 years old and based in São Paulo's South Zone. I completed high school integrated with a Multimedia technical degree at Senac Nações Unidas, and I'm currently pursuing a degree in IT Management at Centro Universitário Senac Santo Amaro alongside the Java Backend Developer track at Alura. I work on Enterprise AI Solutions at Grupo QuintoAndar and build end-to-end software — from resilient APIs and cloud databases to real-time installable PWAs. Next, I plan to pursue a postgraduate degree in Software Engineering and DevOps.",
      technologies: "Tech Stack & Ecosystem",
      highlights: [
        { label: "Repositories", value: "15+" },
        { label: "Live Apps & PWAs", value: "7+" },
        { label: "Java Track", value: "Alura" },
        { label: "IT Degree", value: "Senac" },
      ],
    },
    experience: {
      eyebrow: "Journey",
      title: "Experience & Education",
      subtitle: "Professional growth, enterprise AI adoption, and academic foundation in software and IT.",
      work: "Work Experience",
      education: "Education",
      current: "Current",
      inProgress: "In progress",
      linkedinCta: "View LinkedIn profile",
      linkedinFull: "View full journey on LinkedIn",
      timeline: [
        {
          type: "work",
          title: "Young Apprentice - AI Solutions | AI Enterprise Adoption",
          organization: "Grupo QuintoAndar",
          period: "Mar 2026 — Present",
          location: "São Paulo, Brazil · Remote",
          description:
            "Assisting the Program Manager in experimenting with new AI tools and supporting internal AI adoption to improve productivity and efficiency. Built a project to automate the internal Proof of Concept submission flow. Partnered with RPA, People Insights, Cybersecurity, and engineering teams. Managed expense spreadsheets, analyzed AI tool adoption, and tested Gemini Enterprise and Claude Cowork. Led focus group research and built an interactive dashboard for the executive team to visualize Gemini usage.",
          current: true,
        },
        {
          type: "work",
          title: "Store & HUB Assistant",
          organization: "Cia. Hering",
          period: "Feb 2025 — Feb 2026 · 1 yr 1 mo",
          location: "São Paulo, Brazil · On-site",
          description:
            "Dedicated to e-commerce operations, managing the entire online order fulfillment cycle: receiving and auditing requests, order picking, system data entry, inventory management, packing coordination, and outbound shipping logistics up to carrier dispatch.",
          current: false,
        },
        {
          type: "work",
          title: "Young Apprentice",
          organization: "São Paulo Metro",
          period: "Nov 2022 — Nov 2024 · 2 yrs 1 mo",
          location: "São Paulo, Brazil · On-site",
          description:
            "Developed customer service and operational management skills in a high-traffic environment. Assisted passengers with disabilities, guided subway riders, coordinated queue flows, managed ticketing areas, monitored turnstiles, and organized passenger movement on platforms.",
          current: false,
        },
        {
          type: "education",
          title: "Information Technology Management",
          organization: "Centro Universitário Senac Santo Amaro",
          period: "In progress",
          description:
            "Undergraduate degree in IT Management focused on software development, systems architecture, project management, and technology infrastructure.",
          current: true,
        },
        {
          type: "education",
          title: "Java Backend Developer Career Path",
          organization: "Alura",
          period: "In progress",
          description:
            "Intensive training in Java, Spring Framework, REST APIs, object-oriented design, and backend engineering best practices.",
          current: true,
        },
        {
          type: "education",
          title: "High School + Multimedia Technical Course",
          organization: "Senac Nações Unidas",
          period: "Completed",
          description:
            "Technical multimedia degree integrated with high school, combining visual communication, UI design, and creative production.",
          current: false,
        },
      ],
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Featured Projects",
      subtitle: "Real-world applications built from concept to cloud deployment — PWAs, AI, Backend, and Web.",
      filters: {
        all: "All",
        pwa: "PWAs & Real-Time",
        ai: "AI & Full-Stack",
        backend: "Java & Backend",
        web: "Web & UI",
      },
      liveLabel: "Live App",
      codeLabel: "Source",
      featuredLabel: "Featured",
      items: [
        {
          title: "AprendeJunto — Peer Microtutoring & Study Network (PWA)",
          description:
            "Installable EdTech PWA for peer-to-peer collaborative learning. Features live 15-minute study rooms over WebSockets (Socket.IO), an ACID virtual coin economy powered by Turso Cloud (distributed LibSQL/SQLite), a Study Network to search and follow students/tutors, 1-on-1 real-time direct messaging, and offline Service Worker caching.",
          tags: ["Node.js", "Express", "Socket.IO", "Turso (SQLite)", "PWA", "WebSockets"],
          github: "https://github.com/lirazn7/app-aprende-junto",
          live: "https://aprende-junto.onrender.com",
          gradient: "from-indigo-600/90 via-blue-700/85 to-slate-950/95",
          category: "pwa",
          featured: true,
          badge: "Real-Time PWA",
        },
        {
          title: "DressCode — Fashion Social Network & AI Stylist (PWA)",
          description:
            "Installable fashion social network PWA built with Expo and React Native Web. Combines an interactive outfit showcase, digital personal closet, AI Personal Stylist chat, hybrid @username / email / Google OAuth login, profile discovery, account settings, and client-side Canvas image compression backed by Cloud Firestore.",
          tags: ["React Native Web", "Expo PWA", "Firebase Auth", "Cloud Firestore", "AI Stylist"],
          github: "https://github.com/lirazn7/dresscode-pwa",
          live: "https://dresscode-pwa.onrender.com",
          gradient: "from-fuchsia-600/85 via-violet-800/85 to-zinc-950/95",
          category: "pwa",
          featured: true,
          badge: "Social PWA + AI",
        },
        {
          title: "AI Finance Assistant",
          description:
            "Mobile-first application for automated expense management. Uses Computer Vision (Llama 4 Vision via Groq) to scan receipts, extract amounts, and categorize spending with an analytical chart dashboard and private Supabase persistence.",
          tags: ["Next.js", "Tailwind CSS", "Supabase", "Groq AI", "Chart.js"],
          github: "https://github.com/lirazn7/app-financas",
          gradient: "from-emerald-500/80 to-green-900/80",
          live: "https://app-financas-opal-psi.vercel.app",
          category: "ai",
          featured: true,
          badge: "Computer Vision",
        },
        {
          title: "Prompt Architect",
          description:
            "AI web tool that transforms plain-language goals into structured, high-precision prompts using Groq LLMs, featuring multilingual support (PT, EN, ES) and serverless API integration.",
          tags: ["JavaScript", "HTML", "CSS", "Groq AI", "REST API"],
          github: "https://github.com/lirazn7/projeto-shiva",
          live: "https://projeto-shiva.vercel.app",
          gradient: "from-violet-500/80 to-indigo-900/80",
          category: "ai",
          badge: "Generative AI",
        },
        {
          title: "Snack Bar Management System",
          description:
            "Complete order and menu management system built in Java, applying domain rules, encapsulation, and object-oriented architecture.",
          tags: ["Java", "OOP", "Programming Logic"],
          github: "https://github.com/lirazn7/Sistema-de-Lanchonete",
          gradient: "from-orange-500/80 to-red-900/80",
          category: "backend",
        },
        {
          title: "User Registration System",
          description:
            "Java user management application applying backend validation rules, structured data handling, and OOP fundamentals.",
          tags: ["Java", "Backend", "OOP"],
          github: "https://github.com/lirazn7/cadastro-usuario",
          gradient: "from-violet-500/80 to-purple-900/80",
          category: "backend",
        },
        {
          title: "Java Learning Repository",
          description:
            "Curated collection of algorithms, data structures, and Object-Oriented Programming exercises in Java.",
          tags: ["Java", "OOP", "Algorithms"],
          github: "https://github.com/lirazn7/Repositorio-de-Aprendizagem",
          gradient: "from-emerald-500/80 to-teal-900/80",
          category: "backend",
        },
        {
          title: "Beach House Juquehy",
          description:
            "Modern web showcase for a vacation rental beach house in Juquehy featuring photo galleries, amenities, and responsive UI built with TypeScript and React.",
          tags: ["TypeScript", "React", "Vite", "Tailwind CSS"],
          github: "https://github.com/lirazn7/Beach-House-Display",
          live: "https://beach-house-display-casa-juquehy.vercel.app/",
          gradient: "from-sky-400/80 to-cyan-900/80",
          category: "web",
        },
        {
          title: "DressCode — Mobile App Prototype",
          description:
            "Mobile codebase in the DressCode ecosystem exploring native navigation flows, social UI components, and mobile UX.",
          tags: ["React Native", "JavaScript", "Mobile UI"],
          github: "https://github.com/lirazn7/DressCode---Atualizado",
          gradient: "from-blue-500/80 to-cyan-900/80",
          category: "web",
        },
        {
          title: "DressCode — Brand Landing Page",
          description:
            "Responsive brand landing page for DressCode featuring a virtual storefront, product feed, and presentation screens crafted with pure HTML5 and CSS3.",
          tags: ["HTML5", "CSS3", "Web Design", "UI/UX"],
          github: "https://github.com/lirazn7/LandingPage-DressCode",
          live: "https://landing-page-dress-code.vercel.app/",
          gradient: "from-pink-500/80 to-rose-900/80",
          category: "web",
        },
        {
          title: "Igor's Store",
          description:
            "Tech e-commerce showcase with interactive product highlights, smooth visual transitions, and a sleek dark UI in HTML and CSS.",
          tags: ["HTML", "CSS", "Web Design"],
          github: "https://github.com/lirazn7/Site-de-Loja-Igor-s-Store",
          gradient: "from-rose-500/80 to-red-950/80",
          category: "web",
        },
        {
          title: "Lira Burger",
          description:
            "Fictional gourmet burger web experience with an interactive menu, animations, and responsive Tailwind CSS layout.",
          tags: ["HTML", "Tailwind CSS", "JavaScript"],
          github: "https://github.com/lirazn7/projeto-ficticio-hamburgueria",
          live: "https://lira-burger.netlify.app/",
          gradient: "from-yellow-500/80 to-amber-900/80",
          category: "web",
        },
      ],
    },
    skills: {
      eyebrow: "Capabilities",
      title: "Technical Expertise",
      subtitle: "Solid backend engineering paired with reactive web interfaces, installable PWAs, and applied AI.",
      items: [
        {
          title: "Backend & APIs",
          description:
            "Building resilient services and RESTful APIs with Java, Spring, Node.js/Express, and real-time bidirectional Socket.IO channels.",
          icon: "Server",
          highlights: ["Java & Spring", "Node.js & Express", "WebSockets"],
        },
        {
          title: "PWAs & Cross-Platform",
          description:
            "Installable Progressive Web Apps (offline-first, Service Workers) and modern interfaces with React, TypeScript, Expo, and React Native Web.",
          icon: "Smartphone",
          highlights: ["React & Next.js", "Expo / RN Web", "Service Workers"],
        },
        {
          title: "Cloud & Databases",
          description:
            "Relational and NoSQL data modeling with Turso (LibSQL/SQLite), Supabase, Cloud Firestore, Firebase Auth, AWS, and cloud deployments.",
          icon: "Database",
          highlights: ["Turso & SQL", "Firebase & Supabase", "AWS & CI/CD"],
        },
        {
          title: "Applied AI & Automation",
          description:
            "Integrating LLMs and Computer Vision (Groq, Gemini, Claude), prompt engineering, workflow automation, and executive analytics.",
          icon: "Sparkles",
          highlights: ["LLMs & Vision", "AI Adoption", "Python & Git"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something together?",
      description:
        "I'm open to new opportunities, internships, and Backend, Full-Stack, or AI projects. Drop a message or connect with me directly!",
      connect: "Socials & direct channels",
      emailDirect: "Or email me directly at",
      copyEmail: "Copy email",
      emailCopied: "Copied!",
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Your full name",
      emailPlaceholder: "you@email.com",
      messagePlaceholder: "Tell me about your opportunity, idea, or project...",
      submit: "Send Message",
      submitting: "Sending...",
      success: "Message sent successfully! I'll reply soon.",
      error: "Could not send. Please try again or use the direct email.",
      errorConfig: "Form temporarily unavailable. Please use the direct email beside it.",
    },
    footer: {
      copyright: "© 2026 Igor Lira · Built with React, Tailwind v4, GSAP & Framer Motion.",
      backToTop: "Back to top",
    },
    developer: {
      name: "Igor Lira",
      role: "Backend & Full-Stack Developer",
      roleBadges: [
        "Java & Spring Backend",
        "Real-Time PWAs & WebSockets",
        "AI Solutions & Integrations",
        "Node.js, Cloud & Distributed Databases",
      ],
      tagline:
        "I build resilient software with Java, Spring, and Node.js — bridging clean backend architecture, real-time installable PWAs, and intelligent AI experiences.",
    },
  },

  es: {
    meta: {
      description:
        "Portafolio de Igor Lira — Desarrollador Backend & Full-Stack en Java, Spring, Node.js, PWAs e Inteligencia Artificial.",
    },
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Habilidades",
      contact: "Contacto",
      contactCta: "Hablemos",
    },
    hero: {
      greeting: "Hola, soy",
      available: "Disponible para nuevos proyectos y oportunidades",
      ctaPrimary: "Explorar Proyectos",
      ctaSecondary: "Contactar",
      scroll: "Desliza para explorar",
      locationLabel: "São Paulo, Brasil",
    },
    about: {
      eyebrow: "Quién soy",
      title: "Sobre mí",
      description:
        "Me llamo Igor Nathan Lira, tengo 20 años y soy de la Zona Sur de São Paulo. Completé el bachillerato integrado al técnico en Multimedia en Senac Nações Unidas, curso Gestión de TI en el Centro Universitário Senac Santo Amaro y realizo la Carrera Desarrollador Backend Java en Alura. Trabajo con soluciones de IA corporativa en Grupo QuintoAndar y construyo aplicaciones de punta a punta — desde APIs y bases de datos en la nube hasta PWAs instalables en tiempo real.",
      technologies: "Stack & Ecosistema Técnico",
      highlights: [
        { label: "Repositorios", value: "15+" },
        { label: "Apps & PWAs Live", value: "7+" },
        { label: "Ruta Java", value: "Alura" },
        { label: "Grado TI", value: "Senac" },
      ],
    },
    experience: {
      eyebrow: "Trayectoria",
      title: "Experiencia y Formación",
      subtitle: "Evolución profesional, adopción de IA empresarial y formación académica en software y TI.",
      work: "Experiencia Profesional",
      education: "Formación Académica",
      current: "Actual",
      inProgress: "En curso",
      linkedinCta: "Ver perfil en LinkedIn",
      linkedinFull: "Ver trayectoria completa en LinkedIn",
      timeline: [
        {
          type: "work",
          title: "Young Apprentice - AI Solutions | AI Enterprise Adoption",
          organization: "Grupo QuintoAndar",
          period: "mar 2026 — Actualidad",
          location: "São Paulo, Brasil · Remoto",
          description:
            "Apoyo al Program Manager en la experimentación de herramientas de IA y adopción de soluciones internas para elevar la productividad. Creación de un proyecto para automatizar el flujo de envío de PoCs internos. Colaboración con equipos de RPA, People Insights, Cybersecurity e ingeniería. Análisis de adopción de IA, pruebas con Gemini Enterprise y Claude Cowork, liderazgo de focus groups y creación de dashboard ejecutivo.",
          current: true,
        },
        {
          type: "work",
          title: "Asistente de Tienda y HUB",
          organization: "Cia. Hering",
          period: "feb 2025 — feb 2026 · 1 año 1 mes",
          location: "São Paulo, Brasil · Presencial",
          description:
            "Responsable de operaciones de e-commerce, gestionando todo el ciclo de fulfillment de pedidos online: recepción y auditoría, separación, registro en sistema, control de inventario, embalaje y logística de despacho.",
          current: false,
        },
        {
          type: "work",
          title: "Joven Aprendiz",
          organization: "Metro de São Paulo",
          period: "nov 2022 — nov 2024 · 2 años 1 mes",
          location: "São Paulo, Brasil · Presencial",
          description:
            "Atención al público y gestión operativa en entorno de alto flujo. Asistencia a pasajeros con discapacidad, orientación, coordinación de filas, cierre de taquillas y organización en plataformas.",
          current: false,
        },
        {
          type: "education",
          title: "Gestión de la Tecnología de la Información",
          organization: "Centro Universitário Senac Santo Amaro",
          period: "En curso",
          description:
            "Grado en Gestión de TI con enfoque en desarrollo de software, arquitectura de sistemas, gestión de proyectos e infraestructura tecnológica.",
          current: true,
        },
        {
          type: "education",
          title: "Carrera Desarrollador Backend Java",
          organization: "Alura",
          period: "En curso",
          description:
            "Formación intensiva en Java, Spring Framework, APIs REST, diseño orientado a objetos y buenas prácticas de ingeniería backend.",
          current: true,
        },
        {
          type: "education",
          title: "Bachillerato + Técnico en Multimedia",
          organization: "Senac Nações Unidas",
          period: "Completado",
          description:
            "Formación técnica en multimedia integrada al bachillerato, uniendo comunicación visual, diseño de interfaces y producción digital.",
          current: false,
        },
      ],
    },
    projects: {
      eyebrow: "Portafolio Seleccionado",
      title: "Proyectos Destacados",
      subtitle: "Aplicaciones reales construidas desde el concepto hasta el deploy en la nube — PWAs, IA, Backend y Web.",
      filters: {
        all: "Todos",
        pwa: "PWAs & Tiempo Real",
        ai: "IA & Full-Stack",
        backend: "Java & Backend",
        web: "Web & UI",
      },
      liveLabel: "Abrir App",
      codeLabel: "Código",
      featuredLabel: "Destacado",
      items: [
        {
          title: "AprendeJunto — Microtutoría & Red de Estudios (PWA)",
          description:
            "Plataforma EdTech PWA instalable de aprendizaje colaborativo entre pares. Incluye salas de estudio en vivo de 15 minutos vía WebSockets (Socket.IO), economía virtual de monedas con transacciones ACID en Turso Cloud (LibSQL/SQLite), Red de Estudios para buscar y guardar compañeros/tutores, chat directo 1:1 en tiempo real y soporte offline con Service Worker.",
          tags: ["Node.js", "Express", "Socket.IO", "Turso (SQLite)", "PWA", "WebSockets"],
          github: "https://github.com/lirazn7/app-aprende-junto",
          live: "https://aprende-junto.onrender.com",
          gradient: "from-indigo-600/90 via-blue-700/85 to-slate-950/95",
          category: "pwa",
          featured: true,
          badge: "PWA · Tiempo Real",
        },
        {
          title: "DressCode — Red Social Fashion & AI Stylist (PWA)",
          description:
            "Red social de moda instalable (PWA) creada con Expo y React Native Web. Reúne vitrina interactiva de outfits, armario virtual personal, asistente Personal Stylist con IA, login híbrido con @username, correo o Google OAuth, búsqueda de perfiles, ajustes avanzados y compresión client-side de imágenes en Cloud Firestore.",
          tags: ["React Native Web", "Expo PWA", "Firebase Auth", "Cloud Firestore", "AI Stylist"],
          github: "https://github.com/lirazn7/dresscode-pwa",
          live: "https://dresscode-pwa.onrender.com",
          gradient: "from-fuchsia-600/85 via-violet-800/85 to-zinc-950/95",
          category: "pwa",
          featured: true,
          badge: "PWA Social + IA",
        },
        {
          title: "Asistente Financiero IA",
          description:
            "Aplicación mobile-first para gestión automatizada de gastos. Utiliza Visión Computacional (Llama 4 Vision vía Groq) para leer recibos, extraer valores y categorizar gastos con dashboard analítico y base de datos en Supabase.",
          tags: ["Next.js", "Tailwind CSS", "Supabase", "Groq AI", "Chart.js"],
          github: "https://github.com/lirazn7/app-financas",
          gradient: "from-emerald-500/80 to-green-900/80",
          live: "https://app-financas-opal-psi.vercel.app",
          category: "ai",
          featured: true,
          badge: "Visión Computacional",
        },
        {
          title: "Prompt Architect",
          description:
            "Herramienta web de IA que convierte descripciones en lenguaje natural en prompts estructurados y optimizados con Groq AI y soporte multilingüe (PT, EN, ES).",
          tags: ["JavaScript", "HTML", "CSS", "Groq AI", "REST API"],
          github: "https://github.com/lirazn7/projeto-shiva",
          live: "https://projeto-shiva.vercel.app",
          gradient: "from-violet-500/80 to-indigo-900/80",
          category: "ai",
          badge: "IA Generativa",
        },
        {
          title: "Sistema de Cafetería",
          description:
            "Sistema completo de gestión de pedidos y menú desarrollado en Java con lógica de negocio y estructura orientada a objetos.",
          tags: ["Java", "POO", "Lógica de Programación"],
          github: "https://github.com/lirazn7/Sistema-de-Lanchonete",
          gradient: "from-orange-500/80 to-red-900/80",
          category: "backend",
        },
        {
          title: "Registro de Usuarios",
          description:
            "Aplicación de gestión de usuarios en Java aplicando validaciones backend y manipulación estructurada de datos.",
          tags: ["Java", "Backend", "POO"],
          github: "https://github.com/lirazn7/cadastro-usuario",
          gradient: "from-violet-500/80 to-purple-900/80",
          category: "backend",
        },
        {
          title: "Repositorio de Aprendizaje Java",
          description:
            "Colección de algoritmos, estructuras de datos y ejercicios de Programación Orientada a Objetos en Java.",
          tags: ["Java", "POO", "Algoritmos"],
          github: "https://github.com/lirazn7/Repositorio-de-Aprendizagem",
          gradient: "from-emerald-500/80 to-teal-900/80",
          category: "backend",
        },
        {
          title: "Beach House Juquehy",
          description:
            "Aplicación web moderna para exhibir una casa de alquiler vacacional en la playa de Juquehy con galería interactiva y diseño responsivo en TypeScript y React.",
          tags: ["TypeScript", "React", "Vite", "Tailwind CSS"],
          github: "https://github.com/lirazn7/Beach-House-Display",
          live: "https://beach-house-display-casa-juquehy.vercel.app/",
          gradient: "from-sky-400/80 to-cyan-900/80",
          category: "web",
        },
        {
          title: "DressCode — Prototipo Mobile",
          description:
            "Base móvil del ecosistema DressCode enfocada en navegación nativa de moda, componentes sociales y experiencia de usuario.",
          tags: ["React Native", "JavaScript", "Mobile UI"],
          github: "https://github.com/lirazn7/DressCode---Atualizado",
          gradient: "from-blue-500/80 to-cyan-900/80",
          category: "web",
        },
        {
          title: "DressCode — Landing Page",
          description:
            "Landing page para la marca DressCode con vitrina virtual, feed de productos y pantallas responsivas en HTML5 y CSS3 puros.",
          tags: ["HTML5", "CSS3", "Web Design", "UI/UX"],
          github: "https://github.com/lirazn7/LandingPage-DressCode",
          live: "https://landing-page-dress-code.vercel.app/",
          gradient: "from-pink-500/80 to-rose-900/80",
          category: "web",
        },
        {
          title: "Igor's Store",
          description:
            "Vitrina de e-commerce tecnológico con presentación interactiva de productos y diseño oscuro en HTML y CSS.",
          tags: ["HTML", "CSS", "Web Design"],
          github: "https://github.com/lirazn7/Site-de-Loja-Igor-s-Store",
          gradient: "from-rose-500/80 to-red-950/80",
          category: "web",
        },
        {
          title: "Lira Burger",
          description:
            "Sitio web gastronómico ficticio con menú interactivo, animaciones modernas y diseño responsivo con Tailwind CSS.",
          tags: ["HTML", "Tailwind CSS", "JavaScript"],
          github: "https://github.com/lirazn7/projeto-ficticio-hamburgueria",
          live: "https://lira-burger.netlify.app/",
          gradient: "from-yellow-500/80 to-amber-900/80",
          category: "web",
        },
      ],
    },
    skills: {
      eyebrow: "Competencias",
      title: "Dominio Técnico",
      subtitle: "Ingeniería backend sólida combinada con interfaces reactivas, PWAs instalables e IA aplicada.",
      items: [
        {
          title: "Backend & APIs",
          description:
            "Desarrollo de servicios y APIs RESTful con Java, Spring, Node.js/Express y comunicación en tiempo real con Socket.IO.",
          icon: "Server",
          highlights: ["Java & Spring", "Node.js & Express", "WebSockets"],
        },
        {
          title: "PWAs & Multiplataforma",
          description:
            "Aplicaciones web progresivas instalables (offline-first, Service Workers) e interfaces con React, TypeScript, Expo y React Native Web.",
          icon: "Smartphone",
          highlights: ["React & Next.js", "Expo / RN Web", "Service Workers"],
        },
        {
          title: "Datos & Cloud",
          description:
            "Modelado SQL y NoSQL con Turso (LibSQL/SQLite), Supabase, Cloud Firestore, Firebase Auth, AWS y despliegues continuos.",
          icon: "Database",
          highlights: ["Turso & SQL", "Firebase & Supabase", "AWS & CI/CD"],
        },
        {
          title: "IA Aplicada & Automatización",
          description:
            "Integración de LLMs y Visión Computacional (Groq, Gemini, Claude), ingeniería de prompts, automatización y dashboards ejecutivos.",
          icon: "Sparkles",
          highlights: ["LLMs & Vision", "AI Adoption", "Python & Git"],
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Construimos algo juntos?",
      description:
        "Estoy abierto a nuevas oportunidades, pasantías y proyectos desafiantes en Backend, Full-Stack e IA. ¡Envía un mensaje o conéctate por mis redes!",
      connect: "Redes y canales directos",
      emailDirect: "O envíame un correo directo a",
      copyEmail: "Copiar correo",
      emailCopied: "¡Copiado!",
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      namePlaceholder: "Tu nombre completo",
      emailPlaceholder: "tu@email.com",
      messagePlaceholder: "Cuéntame sobre la oportunidad, idea o proyecto...",
      submit: "Enviar Mensaje",
      submitting: "Enviando...",
      success: "¡Mensaje enviado con éxito! Responderé pronto.",
      error: "No se pudo enviar. Inténtalo de nuevo o usa el correo directo.",
      errorConfig: "Formulario temporalmente no disponible. Usa el correo directo al lado.",
    },
    footer: {
      copyright: "© 2026 Igor Lira · Creado con React, Tailwind v4, GSAP y Framer Motion.",
      backToTop: "Volver arriba",
    },
    developer: {
      name: "Igor Lira",
      role: "Desarrollador Backend & Full-Stack",
      roleBadges: [
        "Backend Java & Spring",
        "PWAs & WebSockets en Tiempo Real",
        "Soluciones e Integraciones con IA",
        "Node.js, Cloud & Bases Distribuidas",
      ],
      tagline:
        "Construyo software robusto con Java, Spring y Node.js — conectando arquitecturas backend confiables, PWAs instalables en tiempo real y experiencias inteligentes con IA.",
    },
  },
};

export const localeLabels: Record<Locale, string> = {
  pt: "PT",
  en: "EN",
  es: "ES",
};

export const htmlLang: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
  es: "es",
};
