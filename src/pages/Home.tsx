import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { DemoLink } from "../components/DemoLink";
import { Reveal } from "../components/Reveal";
import { StackLogos } from "../components/StackLogos";
import { makePalette } from "../lib/palette";
import { useTitle } from "../lib/useTitle";
import {
  caseStudies,
  education,
  experience,
  practices,
  profile,
  skills,
  type CaseStudy,
} from "../data/content";

function ProjectCard({ study, index }: { study: CaseStudy; index: number }) {
  const height = index < 2 || index === 4 ? "h-[280px] md:h-[420px]" : "h-[260px] md:h-[340px]";

  return (
    <article>
      <Link to={`/work/${study.slug}`} className="group block">
        <div className={`overflow-hidden border border-line bg-surface ${height}`}>
          <img
            src={study.image}
            alt={study.alt}
            loading="lazy"
            className={`h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.02] dark:brightness-90 ${
              study.color ? "" : "grayscale group-hover:grayscale-0"
            }`}
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="flex items-center gap-1.5 text-lg tracking-[-0.015em]">
            {study.title}
            <ArrowRight
              size={14}
              className="mt-0.5 text-muted transition-colors duration-150 ease-out group-hover:text-accent"
            />
          </h3>
          <span className="meta">{study.year}</span>
        </div>
      </Link>
      <p className="meta mt-1">{study.stack}</p>
      <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">{study.summary}</p>
      {study.demo || study.source ? (
        <div className="mt-3 flex items-center gap-5 text-sm">
          {study.demo ? (
            <DemoLink href={study.demo} className="link-quiet inline-flex items-center gap-1">
              Live demo
              <ArrowUpRight size={12} weight="regular" />
            </DemoLink>
          ) : null}
          {study.source ? (
            <a
              href={study.source}
              target="_blank"
              rel="noreferrer"
              className="link-quiet inline-flex items-center gap-1"
            >
              Source
              <ArrowUpRight size={12} weight="regular" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export function Home({ onOpenPalette }: { onOpenPalette: () => void }) {
  useTitle("Muhamad Irfan Afriyansyah - Front-End Developer");
  const appSlugs = ["circle", "kios", "reel", "relay", "slate"];
  const appStudies = caseStudies.filter((study) => appSlugs.includes(study.slug));
  const demos = caseStudies.filter((study) => study.demo && !appSlugs.includes(study.slug));
  const featured = caseStudies.find((study) => study.slug === "tint");
  const work = caseStudies.filter((study) => study.slug !== "tint" && !appSlugs.includes(study.slug));
  const featuredPalette = makePalette(featured?.seed ?? "#B4552D");
  const workSpans = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
    "md:col-span-7",
    "md:col-span-5",
  ];

  return (
    <main>
      <section className="shell pt-12 pb-14 md:pt-20 md:pb-24">
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
          <div className="md:col-span-7">
            <h1 className="text-[clamp(2.5rem,5vw,4.1rem)] leading-[1.02] tracking-[-0.035em]">
              Front-end for <span className="text-accent">AI</span> and data products.
            </h1>
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted md:text-lg">
              I'm Irfan, a React and TypeScript developer in Tangerang. I build fast, accessible
              interfaces that are easy to maintain.
            </p>
            <p className="meta mt-4">Open to front-end roles · React + TypeScript</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                View work
                <ArrowDown size={15} weight="regular" />
              </a>
              <a
                href="/cv/muhamad-irfan-afriyansyah-cv.pdf?v=8"
                download
                className="btn btn-secondary"
              >
                <DownloadSimple size={15} weight="regular" />
                Download CV
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="aspect-[16/10] overflow-hidden border border-line bg-surface md:aspect-[4/5]">
              <img
                src="/img/hero-keyboard.jpg"
                srcSet="/img/hero-keyboard-640.jpg 640w, /img/hero-keyboard.jpg 960w"
                sizes="(min-width: 768px) 40vw, 100vw"
                alt="White keyboard and a dotted notebook on a pale desk"
                width={960}
                height={640}
                fetchPriority="high"
                className="h-full w-full object-cover object-[32%_50%] grayscale dark:brightness-90"
              />
            </div>
          </div>
        </div>
      </section>

      {featured ? (
        <section
          id="featured"
          className="border-y border-line"
          style={{ backgroundColor: featuredPalette.scale[8].hex }}
        >
          <div className="shell grid gap-10 py-14 md:grid-cols-12 md:items-center md:py-20">
            <div className="md:col-span-5">
              <p className="meta text-[#FAF7F4]/75">Featured project</p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.04] tracking-[-0.03em] text-[#FAF7F4]">
                {featured.title}
              </h2>
              <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-[#FAF7F4]/75">
                {featured.summary}
              </p>
              <p className="meta mt-3 text-[#FAF7F4]/75">{featured.stack}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <DemoLink
                  href={featured.demo!}
                  className="btn bg-[#FAF7F4] text-[#1B120D] hover:bg-white"
                >
                  Open the tool
                  <ArrowUpRight size={15} weight="regular" />
                </DemoLink>
                <Link
                  to={`/work/${featured.slug}`}
                  className="text-sm text-[#FAF7F4]/75 underline decoration-[#FAF7F4]/30 underline-offset-4 transition-colors duration-150 ease-out hover:text-[#FAF7F4]"
                >
                  Case study
                </Link>
              </div>
            </div>

            <div className="md:col-span-7">
              <DemoLink
                href={featured.demo!}
                className="block border border-[#FAF7F4]/25 bg-[#FAF7F4] text-[#17110E]"
              >
                <div className="grid grid-cols-5 gap-px bg-[#17110E]/10 sm:grid-cols-10">
                  {featuredPalette.scale.map((swatch) => (
                    <span
                      key={swatch.step}
                      className="h-16 md:h-24"
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                  <span className="meta">Seed {featuredPalette.seed}</span>
                  <span className="meta">10 steps, WCAG checked</span>
                </div>
              </DemoLink>
            </div>
          </div>
        </section>
      ) : null}

      <section id="work" className="shell scroll-mt-20 pb-16 md:pb-24">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.03em]">
            Selected work
          </h2>
          <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted">
            Five more builds, all live. Each title opens a short case study.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-12 md:mt-12 md:grid-cols-12">
          {work.map((study, index) => (
            <Reveal
              key={study.slug}
              delay={(index % 2) * 0.06}
              className={workSpans[index]}
            >
              <ProjectCard study={study} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="apps" aria-labelledby="apps-title" className="shell scroll-mt-20 py-16 md:py-24">
        <Reveal>
          <h2
            id="apps-title"
            className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.03em]"
          >
            React app studies
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-muted">
            Five small apps from freeCodeCamp's list: social, commerce, entertainment, messaging,
            and productivity. Each is a standalone repo with a live demo.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-12 md:mt-12 md:grid-cols-2">
          {appStudies.map((study, index) => (
            <Reveal key={study.slug} delay={(index % 2) * 0.06}>
              <article>
                <Link to={`/work/${study.slug}`} className="group block">
                  <div className="aspect-[3/2] overflow-hidden border border-line bg-surface">
                    <img
                      src={study.image}
                      alt={study.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="flex items-center gap-1.5 text-lg tracking-[-0.015em]">
                      {study.title}
                      <ArrowRight
                        size={14}
                        className="mt-0.5 text-muted transition-colors duration-150 ease-out group-hover:text-accent"
                      />
                    </h3>
                    <span className="meta">{study.year}</span>
                  </div>
                </Link>
                <p className="mt-1 text-sm leading-relaxed text-muted">{study.summary}</p>
                <div className="mt-3 flex items-center gap-5 text-sm">
                  {study.demo ? (
                    <DemoLink href={study.demo} className="link-quiet inline-flex items-center gap-1">
                      Live demo
                      <ArrowUpRight size={12} weight="regular" />
                    </DemoLink>
                  ) : null}
                  {study.source ? (
                    <a
                      href={study.source}
                      target="_blank"
                      rel="noreferrer"
                      className="link-quiet inline-flex items-center gap-1"
                    >
                      Source
                      <ArrowUpRight size={12} weight="regular" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <Reveal>
          <p className="max-w-[32ch] text-[clamp(1.55rem,3.2vw,2.5rem)] leading-[1.22] tracking-[-0.025em] md:max-w-[36ch]">
            I prefer quiet interfaces: one primary action, visible state, and nothing competing for
            attention.
          </p>
          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-muted">
            I came to front-end through data and machine learning, where messy states are normal.
            That is why empty, loading, and error states get the same attention as the happy path.
          </p>
        </Reveal>

        <dl className="mt-12 grid gap-8 md:mt-16">
          {practices.map((item) => (
            <div key={item.label} className="grid gap-2 md:grid-cols-12 md:gap-8">
              <dt className="meta md:col-span-3 md:pt-1">{item.label}</dt>
              <dd className="max-w-[62ch] text-base leading-relaxed text-muted md:col-span-8">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="playground" className="shell scroll-mt-20 py-16 md:py-24">
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:pt-12">
          <div className="md:col-span-6">
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.1] tracking-[-0.03em]">
              Playground
            </h2>
            <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-muted">
              Six live builds. Five use this site's components; one is a standalone client-side app.
              Try them, then read how they were made.
            </p>
            <button type="button" onClick={onOpenPalette} className="btn btn-secondary mt-6">
              Open command menu
              <span className="font-mono text-[10px] text-muted">Ctrl K</span>
            </button>
          </div>

          <ul className="md:col-span-5 md:col-start-8">
            {demos.map((study) => (
              <li key={study.slug} className="border-t border-line">
                <DemoLink
                  href={study.demo!}
                  className="group flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="text-base">{study.title}</span>
                  <span className="flex items-center gap-2">
                    <span className="meta">Live demo</span>
                    <ArrowUpRight
                      size={13}
                      className="text-muted transition-colors duration-150 ease-out group-hover:text-accent"
                    />
                  </span>
                </DemoLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills" className="shell scroll-mt-20 py-16 md:py-24">
        <div className="border-t border-line pt-10 md:pt-12">
          <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.1] tracking-[-0.03em]">
            Toolbox
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-line py-5">
            <p className="meta">core stack</p>
            <StackLogos />
          </div>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {skills.map((group) => (
              <div key={group.label}>
                <p className="meta">{group.label}</p>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed">{group.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="shell scroll-mt-20 py-16 md:py-24">
        <div className="border-t border-line pt-10 md:pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.1] tracking-[-0.03em]">
              Experience
            </h2>
            <Link to="/cv" className="text-sm text-ink link-quiet">
              Full CV
            </Link>
          </div>

          <ul className="mt-8 border-t border-line">
            {experience.map((job) => (
              <li
                key={`${job.role}-${job.org}`}
                className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-8"
              >
                <span className="meta md:col-span-3 md:pt-1">{job.period}</span>
                <div className="md:col-span-9">
                  <p className="text-base">
                    {job.role}, <span className="text-muted">{job.org}</span>
                  </p>
                  <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted">
                    {job.points[0]}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className="meta mt-6">
            {education.degree}, {education.school}, {education.period}. {education.gpa}.
          </p>
        </div>
      </section>

      <section id="contact" className="shell scroll-mt-20 py-20 md:py-28">
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:pt-14">
          <div className="md:col-span-7">
            <h2 className="max-w-[20ch] text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] tracking-[-0.035em]">
              Need a front-end who can ship AI products?
            </h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-muted">
              I am open to front-end roles in Jabodetabek, hybrid, or remote. 30-day notice.
            </p>
            <a href={`mailto:${profile.email}`} className="btn btn-primary mt-8">
              <EnvelopeSimple size={16} weight="regular" />
              Email
            </a>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <dl className="grid gap-4 text-sm">
              <div>
                <dt className="meta">Location</dt>
                <dd className="mt-1">{profile.city}</dd>
              </div>
              <div>
                <dt className="meta">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${profile.email}`} className="link-quiet">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="meta">GitHub</dt>
                <dd className="mt-1 flex items-center gap-1.5">
                  <GithubLogo size={14} weight="regular" className="text-muted" />
                  <a href={profile.github} target="_blank" rel="noreferrer" className="link-quiet">
                    {profile.githubLabel}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="meta">LinkedIn</dt>
                <dd className="mt-1 flex items-center gap-1.5">
                  <LinkedinLogo size={14} weight="regular" className="text-muted" />
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link-quiet"
                  >
                    {profile.linkedinLabel}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
