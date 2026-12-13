import { ArrowLeft, DownloadSimple, EnvelopeSimple, Printer } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import {
  certifications,
  cvProjects,
  education,
  experience,
  profile,
  skillGroups,
} from "../data/content";
import { useTitle } from "../lib/useTitle";

function SectionTitle({ children }: { children: string }) {
  return <h2 className="font-mono text-[11px] tracking-[0.04em] text-muted">{children}</h2>;
}

function projectUrl(href: string) {
  return href.startsWith("http") ? href : `${profile.portfolio}${href}`;
}

export function CV() {
  useTitle("CV - Muhamad Irfan Afriyansyah");
  const appSlugs = ["circle", "kios", "reel", "relay", "slate"];
  const coreProjects = cvProjects.filter((project) => !appSlugs.includes(project.slug));
  const appProjects = cvProjects.filter((project) => appSlugs.includes(project.slug));

  return (
    <main id="konten" className="cv-page shell py-8 md:py-12">
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-ink link-quiet">
          <ArrowLeft size={14} weight="regular" />
          Back
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button type="button" onClick={() => window.print()} className="btn btn-secondary">
            <Printer size={15} weight="regular" />
            Print
          </button>
          <a
            href="/cv/muhamad-irfan-afriyansyah-cv.pdf?v=6"
            download
            className="btn btn-primary"
          >
            <DownloadSimple size={15} weight="regular" />
            Download PDF
          </a>
        </div>
      </div>

      <header className="border-b border-line pb-8">
        <p className="meta">{profile.role}</p>
        <h1 className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] leading-[0.98] tracking-[-0.04em]">
          {profile.name}
        </h1>
        <p className="mt-5 max-w-[68ch] text-[15px] leading-relaxed text-muted">
          Front-end developer with a BSc in Computer Science and two years of experience across data
          and machine learning. I build web interfaces with{" "}
          <strong className="font-semibold text-ink">React, TypeScript, and CSS</strong>, including
          data tools, static pages, and this portfolio. Comfortable with real datasets,
          documentation, and evaluating results.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 link-quiet">
            <EnvelopeSimple size={14} weight="regular" className="text-muted" />
            {profile.email}
          </a>
          <span className="text-muted">{profile.city}</span>
          <a href={profile.github} target="_blank" rel="noreferrer" className="link-quiet">
            {profile.githubLabel}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-quiet">
            {profile.linkedinLabel}
          </a>
          <a href={profile.portfolio} target="_blank" rel="noreferrer" className="link-quiet">
            {profile.portfolioLabel}
          </a>
        </div>
      </header>

      <div className="cv-grid mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="cv-main space-y-10 md:col-span-8">
          <section>
            <SectionTitle>Work Experience</SectionTitle>
            <div className="mt-5 space-y-7">
              {experience.map((job) => (
                <article key={`${job.role}-${job.org}`} className="cv-entry border-t border-line pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{job.org}</h3>
                    <span className="meta">{job.place}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-sm italic text-muted">{job.role}</p>
                    <span className="meta">{job.period}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
                    {job.points.map((point) => (
                      <li key={point} className="list-disc">
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Projects</SectionTitle>
            <div className="mt-5 space-y-5">
              {coreProjects.map((project) => (
                <article key={project.slug} className="cv-entry border-t border-line pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em]">
                      {project.href ? (
                        <a href={projectUrl(project.href)} className="link-quiet">
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <span className="meta">{project.year}</span>
                  </div>
                  <p className="meta mt-1">{project.stack}</p>
                  <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                    {project.href ? (
                      <a
                        href={projectUrl(project.href)}
                        className="link-quiet underline decoration-line underline-offset-2"
                      >
                        Live: {projectUrl(project.href).replace(/^https?:\/\//, "")}
                      </a>
                    ) : null}
                    {project.repo ? (
                      <a
                        href={project.repo}
                        className="link-quiet underline decoration-line underline-offset-2"
                      >
                        Code: {project.repo.replace(/^https?:\/\//, "")}
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
              <article className="cv-entry border-t border-line pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[15px] font-semibold tracking-[-0.01em]">
                    React app studies
                  </h3>
                  <span className="meta">2026</span>
                </div>
                <p className="meta mt-1">React, TypeScript, CSS</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Five standalone apps from freeCodeCamp's list: social, commerce, entertainment,
                  messaging, and productivity.
                </p>
                <ul className="mt-1.5 space-y-0.5 text-xs">
                  {appProjects.map((project) => (
                    <li key={project.slug}>
                      <a
                        href={projectUrl(project.href)}
                        className="link-quiet underline decoration-line underline-offset-2"
                      >
                        {project.title}
                      </a>
                      <span className="text-muted">
                        {" - Live: "}
                        {project.href.replace(/^\/demos\//, "irfandroid.github.io/demos/")}
                        {" / Code: "}
                        {project.repo?.replace(/^https?:\/\//, "")}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section>
            <SectionTitle>Education</SectionTitle>
            <article className="cv-entry mt-5 border-t border-line pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{education.school}</h3>
                <span className="meta">{education.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {education.degree}, {education.gpa}
              </p>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
                {education.thesis}
              </p>
            </article>
          </section>
        </div>

        <aside className="cv-aside space-y-8 md:col-span-4">
          <section>
            <SectionTitle>Skills</SectionTitle>
            <dl className="mt-5 space-y-4">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <dt className="meta">{group.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed">{group.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <SectionTitle>Certifications</SectionTitle>
            <ul className="mt-5 space-y-3">
              {certifications.map((cert) => (
                <li key={cert.title} className="border-t border-line pt-3">
                  <p className="text-sm leading-snug">
                    {cert.title} - {cert.issuer}, {cert.year}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </main>
  );
}
