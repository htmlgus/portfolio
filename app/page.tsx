"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  Globe2,
  GraduationCap,
  Laptop,
  MapPin,
  Menu,
  Palette,
  Phone,
  Send,
  Server,
  Sparkles,
  Smartphone,
  UserRound,
  X
} from "lucide-react";
import type { CSSProperties, FormEvent } from "react";
import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

type Locale = "pt" | "en";
type FormStatus = "idle" | "sending" | "success" | "error";

const profile = {
  email: "xgusta.dev@gmail.com",
  phone: "(53) 98107-0940",
  phoneHref: "tel:+5553981070940",
  location: "Pelotas, RS - Brasil",
  github: "https://github.com/htmlgus",
  linkedin: "https://www.linkedin.com/in/xgustavosz/",
  website: "https://htmlgus.github.io/portfolio/",
  company: "Brainny Smart Solutions",
  education: "UniCesumar"
};

const copy = {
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
        "Desenvolvedor de Software Full Stack com mais de 4 anos de experiência em aplicações web e mobile, atuando do entendimento das regras de negócio até a entrega de soluções.",
      profileTitle: "Perfil",
      profileText:
        "Trabalho principalmente com TypeScript, React, React Native, Next.js, Node.js, PostgreSQL e GraphQL, mantendo proximidade com times e clientes para construir produtos que gerem resultados reais.",
      facts: [
        ["Nome", "Gustavo Silva"],
        ["Cargo", "Desenvolvedor de Software Full Stack"],
        ["Experiência", "Mais de 4 anos"],
        ["Empresa", profile.company],
        ["Formação", profile.education],
        ["Telefone", profile.phone],
        ["Localização", profile.location],
        ["Website", profile.website]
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
              role: "Desenvolvedor de Software Full Stack Pleno",
              period: "Agosto 2025 - atual",
              place: profile.company,
              text:
                "Desenvolvimento de aplicações web e mobile com TypeScript, React, React Native, Next.js, Node.js, PostgreSQL e GraphQL, participando do entendimento das regras de negócio, entregas, reuniões com clientes, alinhamento de requisitos e sugestão de melhorias."
            },
            {
              role: "Desenvolvedor de Software Full Stack Júnior",
              period: "Abril 2023 - Julho 2024",
              place: profile.company,
              text:
                "Atuação em aplicações web no frontend e backend com TypeScript, React, Next.js e Node.js, incluindo trabalho com PostgreSQL e GraphQL."
            },
            {
              role: "Desenvolvedor de Software Estágio",
              period: "Outubro 2022 - Março 2023",
              place: profile.company,
              text:
                "Primeira experiência profissional como desenvolvedor full stack, contribuindo em aplicações web com React, Next.js, Node.js, PostgreSQL e GraphQL."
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
      title: "Projeto em destaque",
      lead: "Uma experiência web publicada para apresentar, vender e acompanhar a restauração de memórias familiares.",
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
        "Full Stack Software Developer with 4+ years of experience in web and mobile applications, working from business-rule discovery through solution delivery.",
      profileTitle: "Profile",
      profileText:
        "I mainly work with TypeScript, React, React Native, Next.js, Node.js, PostgreSQL and GraphQL, staying close to teams and clients to build products that create real outcomes.",
      facts: [
        ["Name", "Gustavo Silva"],
        ["Role", "Full Stack Software Developer"],
        ["Experience", "4+ years"],
        ["Company", profile.company],
        ["Education", profile.education],
        ["Phone", profile.phone],
        ["Location", profile.location],
        ["Website", profile.website]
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
              role: "Full Stack Software Developer, Mid-Level",
              period: "August 2025 - present",
              place: profile.company,
              text:
                "Developing web and mobile applications with TypeScript, React, React Native, Next.js, Node.js, PostgreSQL and GraphQL, contributing to business-rule discovery, delivery, client meetings, requirement alignment and improvement proposals."
            },
            {
              role: "Full Stack Software Developer, Junior",
              period: "April 2023 - July 2024",
              place: profile.company,
              text:
                "Worked on web applications across frontend and backend using TypeScript, React, Next.js and Node.js, also working with PostgreSQL and GraphQL."
            },
            {
              role: "Software Developer Intern",
              period: "October 2022 - March 2023",
              place: profile.company,
              text:
                "First professional development role as a full stack developer, contributing to web applications with React, Next.js, Node.js, PostgreSQL and GraphQL."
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
      title: "Featured project",
      lead: "A published web experience for presenting, selling and tracking restored family memories.",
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

const skillBars = [
  ["TypeScript", 92],
  ["React / Next.js", 90],
  ["React Native", 84],
  ["Node.js / GraphQL", 86],
  ["PostgreSQL", 82]
] as const;

const techItems = [
  { label: "React / Next.js", icon: Code2 },
  { label: "TypeScript", icon: Sparkles },
  { label: "React Native", icon: Smartphone },
  { label: "Node.js", icon: Server },
  { label: "PostgreSQL", icon: Database },
  { label: "GraphQL", icon: GitBranch },
  { label: "TailwindCSS", icon: Palette },
  { label: "Git/GitHub", icon: BriefcaseBusiness }
] as const;

const serviceIcons = [Laptop, Smartphone, Server] as const;

const navOrder = ["home", "about", "resume", "work", "services", "contact"] as const;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const contactEndpoint = `https://formsubmit.co/ajax/${profile.email}`;
const contactFallbackEndpoint = `https://formsubmit.co/${profile.email}`;

function assetPath(path: `/${string}`) {
  return `${basePath}${path}`;
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const t = copy[locale];
  const assetStyles: CSSProperties = {
    "--logo-image": `url("${assetPath("/gs-favicon-circular.png")}")`,
    "--hero-image": `url("${assetPath("/header-photo.jpeg")}")`,
    "--profile-image": `url("${assetPath("/profile-photo.jpeg")}")`
  } as CSSProperties;

  function handleLocaleChange(nextLocale: Locale) {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale === "pt" ? "pt-BR" : "en";
  }

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const subject = String(formData.get("subject") || "Portfolio");
    formData.set("_subject", `Novo contato pelo portfolio: ${subject}`);
    formData.set("_template", "table");
    formData.set("_captcha", "false");
    formData.set("_next", `${profile.website}#contact`);

    const body = new URLSearchParams();
    formData.forEach((value, key) => {
      if (typeof value === "string") {
        body.append(key, value);
      }
    });

    setFormStatus("sending");

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body
      });

      if (!response.ok) {
        throw new Error("Contact request failed");
      }

      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <main id="top" style={assetStyles}>
      <header className="site-header" aria-label="Portfolio navigation">
        <div className="top-bar">
          <button
            className="icon-button menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            title={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <a className="logo-mark" href="#top" aria-label={t.nav.home} title={t.hero.name}>
            <span className="sr-only">{t.hero.name}</span>
          </a>

          <div className="language-switch" aria-label="Language selector">
            <Globe2 aria-hidden="true" />
            <button
              type="button"
              className={locale === "pt" ? "active" : ""}
              onClick={() => handleLocaleChange("pt")}
            >
              PT
            </button>
            <button
              type="button"
              className={locale === "en" ? "active" : ""}
              onClick={() => handleLocaleChange("en")}
            >
              EN
            </button>
          </div>
        </div>

        <nav className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Main menu">
          {navOrder.map((item) => (
            <a key={item} href={item === "home" ? "#top" : `#${item}`} onClick={() => setMenuOpen(false)}>
              {t.nav[item]}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">{t.hero.kicker}</p>
          <h1>{t.hero.name}</h1>
          <p className="role-line">
            {t.hero.roles.map((role) => (
              <span key={role}>{role}</span>
            ))}
          </p>
          <div className="hero-actions">
            <a className="button button-outline" href="#about">
              {t.hero.primary}
              <ArrowDown aria-hidden="true" />
            </a>
            <a className="button button-solid" href="#work">
              {t.hero.secondary}
              <ExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-social" aria-label="Social links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
            <FaGithub aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <FaLinkedinIn aria-hidden="true" />
          </a>
          {profile.email ? (
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
              <SiGmail aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </section>

      <section className="section section-light" id="about">
        <div className="section-intro">
          <p className="eyebrow">{t.about.kicker}</p>
          <h2>{t.about.title}</h2>
          <div className="about-lead">
            <div className="avatar avatar-photo" aria-label={t.hero.name} />
            <p>{t.about.lead}</p>
          </div>
        </div>

        <div className="about-grid">
          <div>
            <h3>{t.about.profileTitle}</h3>
            <p>{t.about.profileText}</p>
            <ul className="fact-list">
              {t.about.facts.map(([label, value]) => (
                <li key={label}>
                  <strong>{label}:</strong>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{t.about.skillsTitle}</h3>
            <p>{t.about.skillsLead}</p>
            <div className="skill-list">
              {skillBars.map(([name, value]) => (
                <div className="skill" key={name}>
                  <div className="skill-header">
                    <strong>{name}</strong>
                    <span>{value}%</span>
                  </div>
                  <div className="skill-track" aria-hidden="true">
                    <div style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="section-actions">
          <a className="button button-outline dark" href="#contact">
            {t.nav.contact}
            <Send aria-hidden="true" />
          </a>
          <a className="button button-solid dark" href={profile.website} target="_blank" rel="noreferrer">
            Website
            <ExternalLink aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="section section-mist" id="resume">
        <div className="section-intro">
          <p className="eyebrow">{t.resume.kicker}</p>
          <h2>{t.resume.title}</h2>
          <p>{t.resume.lead}</p>
        </div>

        <div className="timeline-layout">
          {t.resume.sections.map((section, sectionIndex) => (
            <div className="timeline-column" key={section.title}>
              <h3>{section.title}</h3>
              <div className="timeline">
                {section.items.map((item) => (
                  <article className="timeline-item" key={`${item.role}-${item.period}`}>
                    <div className="timeline-icon" aria-hidden="true">
                      {sectionIndex === 0 ? <BriefcaseBusiness /> : <GraduationCap />}
                    </div>
                    <div>
                      <div className="timeline-meta">
                        <strong>{item.role}</strong>
                        <span>{item.period}</span>
                      </div>
                      <h4>{item.place}</h4>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-light" id="skills">
        <div className="section-intro">
          <p className="eyebrow">{t.tech.kicker}</p>
          <h2>{t.tech.title}</h2>
        </div>

        <div className="tech-grid">
          {techItems.map(({ label, icon: Icon }) => (
            <article className="tech-card" key={label}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-mist" id="work">
        <div className="section-intro">
          <p className="eyebrow">{t.work.kicker}</p>
          <h2>{t.work.title}</h2>
          <p>{t.work.lead}</p>
        </div>

        <div className="work-grid">
          {t.work.items.map((item) => (
            <article className="work-card" key={item.title}>
              <div className="work-preview">
                <Image src={assetPath(item.image)} alt={item.imageAlt} fill sizes="(max-width: 900px) 100vw, 760px" />
              </div>
              <p className="work-type">{item.type}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a className="work-link" href={item.link} target="_blank" rel="noreferrer">
                {item.action}
                <ExternalLink aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-dark" id="services">
        <div className="section-intro">
          <p className="eyebrow">{t.services.kicker}</p>
          <h2>{t.services.title}</h2>
          <p>{t.services.lead}</p>
        </div>

        <div className="service-grid">
          {t.services.items.map(([title, text], index) => {
            const Icon = serviceIcons[index] ?? Laptop;
            return (
              <article className="service-card" key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section-contact" id="contact">
        <div className="section-intro">
          <p className="eyebrow">{t.contact.kicker}</p>
          <h2>{t.contact.title}</h2>
          <p>{t.contact.lead}</p>
        </div>

        {profile.email ? (
          <form
            className="contact-form"
            action={contactFallbackEndpoint}
            method="POST"
            onSubmit={handleContactSubmit}
          >
            <input type="hidden" name="_subject" value="Novo contato pelo portfolio" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value={`${profile.website}#contact`} />
            <input
              type="text"
              name="_honey"
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <label>
              <span>{t.contact.name}</span>
              <input name="name" type="text" required onChange={() => setFormStatus("idle")} />
            </label>
            <label>
              <span>{t.contact.email}</span>
              <input name="email" type="email" required onChange={() => setFormStatus("idle")} />
            </label>
            <label>
              <span>{t.contact.subject}</span>
              <input name="subject" type="text" required onChange={() => setFormStatus("idle")} />
            </label>
            <label className="full">
              <span>{t.contact.message}</span>
              <textarea name="message" rows={6} required onChange={() => setFormStatus("idle")} />
            </label>
            {formStatus !== "idle" ? (
              <p className={`form-status ${formStatus === "error" ? "error" : ""}`} role="status" aria-live="polite">
                {t.contact[formStatus]}
              </p>
            ) : null}
            <button className="button button-solid submit-button" type="submit" disabled={formStatus === "sending"}>
              {formStatus === "sending" ? t.contact.sending : t.contact.submit}
              <Send aria-hidden="true" />
            </button>
          </form>
        ) : (
          <div className="contact-note">
            <p>{t.contact.noEmail}</p>
            <a className="button button-solid" href={profile.linkedin} target="_blank" rel="noreferrer">
              {t.contact.cta}
              <ExternalLink aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="contact-info">
          <a href={`https://www.google.com/maps/search/${encodeURIComponent(profile.location)}`} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" />
            <strong>{t.contact.location}</strong>
            <span>{profile.location}</span>
          </a>
          <a href={`mailto:${profile.email}`}>
            <SiGmail aria-hidden="true" />
            <strong>{t.contact.email}</strong>
            <span>{profile.email}</span>
          </a>
          <a href={profile.phoneHref}>
            <Phone aria-hidden="true" />
            <strong>{t.contact.phone}</strong>
            <span>{profile.phone}</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedinIn aria-hidden="true" />
            <strong>{t.contact.linkedin}</strong>
            <span>linkedin.com/in/xgustavosz</span>
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" />
            <strong>{t.contact.github}</strong>
            <span>github.com/htmlgus</span>
          </a>
        </div>
      </section>

      <footer className="footer">
        <div>
          <UserRound aria-hidden="true" />
          <span>© {new Date().getFullYear()} {t.hero.name}. {t.footer}</span>
        </div>
        <a className="go-top" href="#top" aria-label="Back to top" title="Back to top">
          <ArrowUp aria-hidden="true" />
        </a>
      </footer>
    </main>
  );
}
