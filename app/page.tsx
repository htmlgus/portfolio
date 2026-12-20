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
import { copy, profile, type Locale } from "./content";

type FormStatus = "idle" | "sending" | "success" | "error";

const techItems = [
  { label: "React / Next.js", icon: Code2 },
  { label: "TypeScript", icon: Sparkles },
  { label: "React Native", icon: Smartphone },
  { label: "Node.js", icon: Server },
  { label: "PostgreSQL", icon: Database },
  { label: "GraphQL", icon: GitBranch },
  { label: "NestJS", icon: Server },
  { label: "Expo", icon: Smartphone },
  { label: "TailwindCSS", icon: Palette },
  { label: "Figma", icon: Palette },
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

      const result = (await response.json().catch(() => null)) as { success?: string | boolean } | null;

      if (!response.ok || (result && String(result.success) !== "true")) {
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
              {t.about.facts.map(([label, value]) => {
                const href =
                  label === "Telefone" || label === "Phone"
                    ? profile.phoneHref
                    : label === "Localização" || label === "Location"
                      ? `https://www.google.com/maps/search/${encodeURIComponent(profile.location)}`
                      : label === "Website"
                        ? profile.website
                        : null;
                return (
                  <li key={label}>
                    <strong>{label}:</strong>
                    {href ? (
                      <a
                        className="fact-link"
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <span>{value}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3>{t.about.skillsTitle}</h3>
            <p>{t.about.skillsLead}</p>
            <div className="skill-list">
              {t.about.skills.map(([name, description]) => (
                <div className="skill" key={name}>
                  <strong>{name}</strong>
                  <span>{description}</span>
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
              {item.image ? (
                <div className="work-preview">
                  <Image src={assetPath(item.image as `/${string}`)} alt={item.imageAlt} fill sizes="(max-width: 900px) 100vw, 760px" />
                </div>
              ) : null}
              <p className="work-type">{item.type}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.link ? (
                <a className="work-link" href={item.link} target="_blank" rel="noreferrer">
                  {item.action}
                  <ExternalLink aria-hidden="true" />
                </a>
              ) : null}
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
