export type Locale = "pt" | "en";

export const profile = {
  email: "xgusta.dev@gmail.com",
  phone: "(53) 98107-0940",
  phoneHref: "tel:+5553981070940",
  location: "Pelotas, RS - Brasil",
  github: "https://github.com/htmlgus",
  linkedin: "https://www.linkedin.com/in/xgustavosz/",
  website: "https://htmlgus.github.io/portfolio/",
  company: "Brainny Smart Solutions / Alavance System",
  education: "UniCesumar"
};

export const copy = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      resume: "Resumo",
      work: "Portfolio",
      services: "Serviços",
      contact: "Contato"
    },
    hero: {
      kicker: "Portfolio",
      name: "Gustavo Silva",
      roles: ["Desenvolvedor Full Stack", "Software Developer"],
      primary: "Saiba Mais",
      secondary: "Ver Projetos"
    },
    about: {
      kicker: "Sobre",
      title: "Vou contar um pouco sobre meu trabalho...",
      lead:
        "Desenvolvedor Full Stack com mais de 4 anos de experiência construindo produtos web e mobile em produção: sistema de gestão imobiliária, SaaS de marketing de performance, aplicativo de marketplace publicado nas lojas e páginas com checkout e rastreamento.",
      profileTitle: "Perfil",
      profileText:
        "Trabalho principalmente com TypeScript, React, React Native, Next.js, Node.js, NestJS, PostgreSQL e GraphQL. Transformo designs do Figma em interfaces responsivas, integro com APIs REST e GraphQL e entrego em fluxo de pull requests revisados, com testes manuais contra o ambiente real.",
      facts: [
        ["Nome", "Gustavo Silva"],
        ["Cargo", "Desenvolvedor de Software Full Stack"],
        ["Experiência", "Mais de 4 anos"],
        ["Empresa", profile.company],
        ["Formação", profile.education],
        ["Telefone", profile.phone],
        ["Localização", profile.location],
        ["Website", profile.website],
        ["Idiomas", "Português nativo · Inglês B2 (EF SET)"]
      ],
      skillsTitle: "Skills",
      skillsLead: "Minhas especialidades"
    },
    resume: {
      kicker: "Resumo",
      title: "Minhas qualificações",
      lead: "Minha trajetória no desenvolvimento de software full stack, produtos digitais e soluções para clientes",
      sections: [
        {
          title: "Experiência Profissional",
          items: [
            {
              role: "Desenvolvedor Full Stack",
              period: "Dezembro 2026 - atual",
              place: "Alavance System",
              text:
                "Desenvolvimento de SaaS de marketing de performance, em equipe com fluxo de pull requests revisados e CI. Implementei login, sessão e troca de empresa na aplicação web, com testes manuais contra a API real, e entregas mergeadas após revisão do líder técnico."
            },
            {
              role: "Desenvolvedor de Software Full Stack Pleno",
              period: "Agosto 2025 - atual",
              place: profile.company,
              text:
                "Sistema de gestão imobiliária: listagens, formulários, chat e painel administrativo, com rebranding a partir de designs no Figma e conferência tela a tela. Atuação também no back-end com NestJS, TypeScript, GraphQL, TypeORM e PostgreSQL."
            },
            {
              role: "Desenvolvedor de Software Full Stack Júnior",
              period: "Abril 2023 - Junho 2024",
              place: profile.company,
              text:
                "Atuação em aplicações web no frontend e backend com TypeScript, React, Next.js e Node.js, incluindo trabalho com PostgreSQL e GraphQL."
            },
            {
              role: "Desenvolvedor de Software Estágio",
              period: "Outubro 2022 - Março 2023",
              place: profile.company,
              text:
                "Atuação no desenvolvimento de aplicações web com React, Next.js, Node.js, PostgreSQL e GraphQL."
            },
            {
              role: "Estágio em Desenvolvimento Front-end",
              period: "Abril 2022 - Junho 2022",
              place: "Enext, a Wunderman Thompson Company",
              text: "Desenvolvimento front-end em agência."
            }
          ]
        },
        {
          title: "Formação",
          items: [
            {
              role: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
              period: "Janeiro 2022 - Dezembro 2024",
              place: profile.education,
              text:
                "Formação concluída, com base acadêmica em tecnologia, desenvolvimento de sistemas e construção de soluções digitais."
            },
            {
              role: "EF SET English Certificate - B2 Upper Intermediate",
              period: "2024",
              place: "EF Standard English Test",
              text: "Inglês B2 (52/100), com leitura e escuta mais fortes e conversação em desenvolvimento."
            }
          ]
        }
      ]
    },
    tech: {
      kicker: "Skills",
      title: "Tecnologias que uso para tirar ideias do papel"
    },
    work: {
      kicker: "Portfolio",
      title: "Projetos em destaque",
      lead: "Produtos reais em produção: web, mobile e funil de vendas.",
      items: [
        {
          title: "Tempo Restaurado",
          type: "Aplicação Web",
          text:
            "Plataforma para restaurar, colorizar e animar fotos antigas, com apresentação de pacotes, fluxo de envio pelo celular e entrega digital para famílias.",
          link: "https://tempo-restaurado.vercel.app/",
          image: "/tempo-restaurado-preview.png",
          imageAlt: "Tela inicial do projeto Tempo Restaurado",
          action: "Acessar projeto"
        },
        {
          title: "Aplicativo mobile de marketplace",
          type: "Aplicação Mobile · Brainny",
          text:
            "Marketplace de máquinas e veículos comerciais publicado na Play Store e na App Store: anúncios de máquinas pesadas, implementos agrícolas, caminhões e peças/serviços, com Google Sign-In, busca e filtros, planos de destaque e pagamentos Pagar.me com QR Code PIX. React Native, Expo, TypeScript, Apollo Client (GraphQL), React Hook Form e Zod.",
          link: "",
          image: "",
          imageAlt: "",
          action: ""
        },
        {
          title: "Funil de vendas digital",
          type: "Aplicação Web · Produção",
          text:
            "Publicação de quiz e página de vendas em produção, com checkout Stripe e pixel de rastreamento funcionando.",
          link: "",
          image: "",
          imageAlt: "",
          action: ""
        }
      ]
    },
    services: {
      kicker: "Serviços",
      title: "Como posso te ajudar?",
      lead: "Aplicações web e mobile, interfaces, APIs e integrações pensadas para produtos reais.",
      items: [
        ["Aplicação Web", "Produtos em React/Next com estrutura escalável, responsiva e performática."],
        ["Aplicação Mobile", "Experiências em React Native conectadas a regras de negócio, APIs e fluxos de uso reais."],
        ["Full Stack", "Frontend e backend com TypeScript, Node.js, PostgreSQL, GraphQL e foco em entrega ponta a ponta."]
      ]
    },
    contact: {
      kicker: "Contato",
      title: "Vamos construir algo?",
      lead: "Me conte sobre sua ideia e eu retorno com os próximos passos.",
      name: "Nome",
      email: "Email",
      subject: "Assunto",
      message: "Mensagem",
      submit: "Enviar",
      sending: "Enviando...",
      success: "Mensagem enviada! Obrigado pelo contato.",
      error: "Não consegui enviar agora. Tente novamente ou mande direto por e-mail.",
      location: "Localização",
      phone: "Telefone",
      linkedin: "LinkedIn",
      github: "GitHub",
      noEmail:
        "Não encontrei um e-mail público no LinkedIn/GitHub. Por enquanto, os melhores caminhos de contato são LinkedIn e GitHub.",
      cta: "Falar no LinkedIn"
    },
    footer: "Todos os direitos reservados."
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      resume: "Resume",
      work: "Portfolio",
      services: "Services",
      contact: "Contact"
    },
    hero: {
      kicker: "Portfolio",
      name: "Gustavo Silva",
      roles: ["Full Stack Developer", "Software Developer"],
      primary: "Learn More",
      secondary: "View Work"
    },
    about: {
      kicker: "About",
      title: "A little bit about the work I do...",
      lead:
        "Full Stack Developer with 4+ years of experience building web and mobile products in production: a real-estate management system, a performance-marketing SaaS, a marketplace app published on the stores, and pages with checkout and tracking.",
      profileTitle: "Profile",
      profileText:
        "I mainly work with TypeScript, React, React Native, Next.js, Node.js, NestJS, PostgreSQL and GraphQL. I turn Figma designs into responsive interfaces, integrate with REST and GraphQL APIs, and ship through reviewed pull requests with manual testing against the real environment.",
      facts: [
        ["Name", "Gustavo Silva"],
        ["Role", "Full Stack Software Developer"],
        ["Experience", "4+ years"],
        ["Company", profile.company],
        ["Education", profile.education],
        ["Phone", profile.phone],
        ["Location", profile.location],
        ["Website", profile.website],
        ["Languages", "Portuguese native · English B2 (EF SET)"]
      ],
      skillsTitle: "Skills",
      skillsLead: "My specialties"
    },
    resume: {
      kicker: "Resume",
      title: "My qualifications",
      lead: "My path in full stack software development, digital products and client-facing solutions",
      sections: [
        {
          title: "Professional Experience",
          items: [
            {
              role: "Full Stack Developer",
              period: "December 2026 - present",
              place: "Alavance System",
              text:
                "Developing a performance-marketing SaaS in a team with reviewed pull requests and CI. I implemented login, session handling and company switching in the web app, with manual testing against the real API and deliveries merged after tech-lead review."
            },
            {
              role: "Full Stack Software Developer, Mid-Level",
              period: "August 2025 - present",
              place: profile.company,
              text:
                "Real-estate management system: listings, forms, chat and an admin panel, including a Figma-based rebranding checked screen by screen. Also working on the backend with NestJS, TypeScript, GraphQL, TypeORM and PostgreSQL."
            },
            {
              role: "Full Stack Software Developer, Junior",
              period: "April 2023 - June 2024",
              place: profile.company,
              text:
                "Worked on web applications across frontend and backend using TypeScript, React, Next.js and Node.js, also working with PostgreSQL and GraphQL."
            },
            {
              role: "Software Developer Intern",
              period: "October 2022 - March 2023",
              place: profile.company,
              text:
                "Worked on web application development with React, Next.js, Node.js, PostgreSQL and GraphQL."
            },
            {
              role: "Front-end Development Intern",
              period: "April 2022 - June 2022",
              place: "Enext, a Wunderman Thompson Company",
              text: "Front-end development at an agency."
            }
          ]
        },
        {
          title: "Education",
          items: [
            {
              role: "Associate Degree in Systems Analysis and Development",
              period: "January 2022 - December 2024",
              place: profile.education,
              text:
                "Completed academic training focused on technology, systems development and building digital solutions."
            },
            {
              role: "EF SET English Certificate - B2 Upper Intermediate",
              period: "2024",
              place: "EF Standard English Test",
              text: "English B2 (52/100), with stronger reading and listening and conversation in progress."
            }
          ]
        }
      ]
    },
    tech: {
      kicker: "Skills",
      title: "Technologies I use to bring ideas to life"
    },
    work: {
      kicker: "Portfolio",
      title: "Featured projects",
      lead: "Real products in production: web, mobile and a sales funnel.",
      items: [
        {
          title: "Tempo Restaurado",
          type: "Web Application",
          text:
            "A platform for restoring, colorizing and animating old photos, with package presentation, mobile photo submission and digital delivery for families.",
          link: "https://tempo-restaurado.vercel.app/",
          image: "/tempo-restaurado-preview.png",
          imageAlt: "Homepage of the Tempo Restaurado project",
          action: "Open project"
        },
        {
          title: "Mobile marketplace app",
          type: "Mobile Application · Brainny",
          text:
            "Marketplace for heavy machinery and commercial vehicles, published on the Play Store and the App Store: listings for heavy machines, agricultural implements, trucks and parts/services, with Google Sign-In, search and filters, featured-listing plans and Pagar.me payments with PIX QR codes. React Native, Expo, TypeScript, Apollo Client (GraphQL), React Hook Form and Zod.",
          link: "",
          image: "",
          imageAlt: "",
          action: ""
        },
        {
          title: "Digital sales funnel",
          type: "Web Application · Production",
          text:
            "Published quiz and sales page in production, with Stripe checkout and tracking pixel working.",
          link: "",
          image: "",
          imageAlt: "",
          action: ""
        }
      ]
    },
    services: {
      kicker: "Services",
      title: "How can I help?",
      lead: "Web and mobile applications, interfaces, APIs and integrations designed for real products.",
      items: [
        ["Web Application", "React/Next products with scalable, responsive and high-performance structure."],
        ["Mobile Application", "React Native experiences connected to business rules, APIs and real usage flows."],
        ["Full Stack", "Frontend and backend with TypeScript, Node.js, PostgreSQL, GraphQL and end-to-end delivery focus."]
      ]
    },
    contact: {
      kicker: "Contact",
      title: "Shall we build something?",
      lead: "Tell me about your idea and I will get back with the next steps.",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      submit: "Send",
      sending: "Sending...",
      success: "Message sent! Thanks for reaching out.",
      error: "I could not send it right now. Please try again or email me directly.",
      location: "Location",
      phone: "Phone",
      linkedin: "LinkedIn",
      github: "GitHub",
      noEmail:
        "I could not find a public email on LinkedIn/GitHub. For now, the best contact paths are LinkedIn and GitHub.",
      cta: "Message on LinkedIn"
    },
    footer: "All rights reserved."
  }
} as const;

export const skillBars = [
  ["TypeScript", 92],
  ["React / Next.js", 90],
  ["React Native", 84],
  ["Node.js / GraphQL", 86],
  ["PostgreSQL", 82]
] as const;

