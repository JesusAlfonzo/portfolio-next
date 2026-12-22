import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  ASPIRATIONS_SUMMARY,
  ASPIRATION_PILLARS,
  CERTIFICATIONS,
  CURRENT_FOCUS_METRICS,
  CURRENT_FOCUS_SUMMARY,
  PERSONAL_INFO,
  PROJECTS,
  STACK_GROUPS,
} from "@/data/portfolio";
import { ThemeToggle } from "@/components/bento/theme-toggle";
import {
  GitHubLineIcon,
  InstagramLineIcon,
  LinkedInLineIcon,
} from "@/components/bento/bento-icons";

const PROFILE_SOCIAL_BADGES = [
  {
    label: "GitHub",
    href: PERSONAL_INFO.social.github,
    icon: GitHubLineIcon,
  },
  {
    label: "Instagram",
    href: PERSONAL_INFO.social.instagram,
    icon: InstagramLineIcon,
  },
  {
    label: "LinkedIn",
    href: PERSONAL_INFO.social.linkedin,
    icon: LinkedInLineIcon,
  },
] as const;

const CONTACT_MODULES = [
  {
    label: "GITHUB",
    href: PERSONAL_INFO.social.github,
    icon: GitHubLineIcon,
    external: true,
  },
  {
    label: "LINKEDIN",
    href: PERSONAL_INFO.social.linkedin,
    icon: LinkedInLineIcon,
    external: true,
  },
  {
    label: "EMAIL",
    href: PERSONAL_INFO.social.email,
    icon: Mail,
    external: false,
  },
] as const;

export function BentoPortfolio() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <main className="mx-auto w-full max-w-4xl px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-12">
        {/* Barra superior discreta */}
        <header className="mb-3 flex items-center justify-end">
          <ThemeToggle />
        </header>

        {/* Grilla arquitectónica principal (3 filas simétricas 2+1) */}
        <section
          aria-label="Portafolio de Jesús Alfonzo"
          className="grid grid-cols-1 overflow-hidden rounded-[3px] border border-border bg-background md:grid-cols-3"
        >
          {/* FILA 1 · Celda PERFIL (2 cols) */}
          <article className="flex flex-col gap-5 border-b border-border p-6 text-left md:col-span-2 md:border-r">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>PERFIL</span>
              <span>{PERSONAL_INFO.locationShort}</span>
            </div>

            <div className="flex flex-1 flex-col gap-5 sm:flex-row sm:items-stretch">
              <div className="aspect-square w-44 shrink-0 overflow-hidden rounded-[3px] border border-border sm:w-48">
                <Image
                  src={PERSONAL_INFO.profilePhotos.primary}
                  alt={PERSONAL_INFO.name}
                  width={480}
                  height={480}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 text-left">
                <div>
                  <h1 className="text-2xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-[26px]">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {PERSONAL_INFO.role}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                    {PERSONAL_INFO.shortBio}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="inline-flex h-[26px] items-center gap-2 rounded-[3px] border border-border px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-foreground">
                    <span
                      className="h-[6px] w-[6px] shrink-0 rounded-full bg-status-active"
                      aria-hidden="true"
                    />
                    <span>DISPONIBLE PARA TRABAJAR</span>
                  </span>

                  <span className="inline-flex h-[26px] items-center rounded-[3px] border border-border px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    {PERSONAL_INFO.studies}
                  </span>

                  <div
                    className="flex items-center gap-1.5"
                    aria-label="Redes sociales"
                  >
                    {PROFILE_SOCIAL_BADGES.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          title={social.label}
                          className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-[3px] border border-border text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
                        >
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* FILA 1 · Celda ENFOQUE (1 col) */}
          <article className="flex flex-col justify-between gap-5 border-b border-border p-6 text-left md:col-span-1">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>ENFOQUE</span>
              <span>2026</span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {CURRENT_FOCUS_SUMMARY}
            </p>

            <dl className="space-y-2 border-t border-divider pt-4">
              {CURRENT_FOCUS_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em]"
                >
                  <dt className="text-muted-foreground">{metric.label}</dt>
                  <dd className="text-foreground">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          {/* FILA 2 · Celda PROYECTOS (2 cols) */}
          <article className="flex flex-col border-b border-border p-6 text-left md:col-span-2 md:border-r">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>PROYECTOS</span>
              <span>SELECCIONADOS</span>
            </div>

            <ul className="-mx-6 mt-5 divide-y divide-divider border-t border-divider">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 px-6 py-3.5 text-left transition-colors hover:bg-surface-hover"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h2 className="text-sm font-medium tracking-[-0.02em] text-foreground">
                          {project.title}
                        </h2>
                        {project.stackLabel && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                            {project.stackLabel}
                          </span>
                        )}
                        {project.year && (
                          <span className="font-mono text-[10px] tracking-[0.06em] text-muted-foreground">
                            {project.year}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </article>

          {/* FILA 2 · Celda STACK (1 col) */}
          <article className="flex flex-col gap-5 border-b border-border p-6 text-left md:col-span-1">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>STACK</span>
              <span>CORE E INFRA</span>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-6">
              {STACK_GROUPS.map((group) => (
                <div key={group.category} className="flex flex-col text-left">
                  <h2 className="mb-3 border-b border-divider pb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    {group.category}
                  </h2>
                  <ul className="space-y-2.5 font-mono text-xs text-foreground">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          {/* FILA 3 · Celda ASPIRACIONES (2 cols) */}
          <article className="flex flex-col justify-between gap-6 border-b border-border p-6 text-left md:col-span-2 md:border-b-0 md:border-r">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>ASPIRACIONES</span>
              <span>HORIZONTE</span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {ASPIRATIONS_SUMMARY}
            </p>

            <div className="grid grid-cols-1 divide-y divide-divider border-t border-divider pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {ASPIRATION_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="flex flex-col gap-1.5 py-3 text-left first:pt-0 last:pb-0 sm:px-4 sm:py-0 sm:first:pl-0 sm:last:pr-0"
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em]">
                    <span className="text-muted-foreground">{pillar.index}</span>
                    <span className="text-foreground">{pillar.title}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* FILA 3 · Celda CERTIFICACIONES (1 col) */}
          <article className="flex flex-col p-6 text-left md:col-span-1">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>CERTIFICACIONES</span>
              <span>FORMACIÓN</span>
            </div>

            <ul className="-mx-6 mt-5 divide-y divide-divider border-t border-divider">
              {CERTIFICATIONS.map((cert) => {
                const content = (
                  <>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-xs font-medium tracking-[-0.01em] text-foreground">
                        {cert.title}
                      </h2>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                    {cert.credentialUrl && (
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </>
                );

                return (
                  <li key={cert.id}>
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-3 px-6 py-3 text-left transition-colors hover:bg-surface-hover"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start justify-between gap-3 px-6 py-3 text-left">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </article>
        </section>

        {/* Barra inferior de 3 módulos clickeables */}
        <nav
          aria-label="Enlaces de contacto"
          className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {CONTACT_MODULES.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex h-[44px] items-center justify-between rounded-[3px] border border-border bg-background px-4 transition-colors hover:bg-surface-hover"
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-foreground">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>
      </main>
    </div>
  );
}
