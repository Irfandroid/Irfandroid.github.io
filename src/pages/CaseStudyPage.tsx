import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Link, useParams } from "react-router-dom";
import { DemoLink } from "../components/DemoLink";
import { caseStudies } from "../data/content";
import { useTitle } from "../lib/useTitle";
import { NotFound } from "./NotFound";

const blocks = [
  { key: "problem", label: "Problem" },
  { key: "build", label: "Build" },
  { key: "result", label: "Result" },
] as const;

export function CaseStudyPage() {
  const { slug } = useParams();
  const index = caseStudies.findIndex((study) => study.slug === slug);
  const study = caseStudies[index];
  const next = study ? caseStudies[(index + 1) % caseStudies.length] : null;

  useTitle(study ? `${study.title} - Muhamad Irfan Afriyansyah` : "Not found");

  if (!study) return <NotFound />;

  return (
    <main className="shell py-8 md:py-12">
      <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-ink link-quiet">
        <ArrowLeft size={14} weight="regular" />
        All work
      </Link>

      <header className="mt-8 border-b border-line pb-8 md:mt-10">
        <p className="meta">
          {study.year}, {study.role}
        </p>
        <h1 className="mt-3 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.02] tracking-[-0.035em]">
          {study.title}
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">{study.summary}</p>
        <p className="meta mt-4">{study.stack}</p>

        {study.demo || study.source ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {study.demo ? (
              <DemoLink href={study.demo} className="btn btn-primary">
                Open live demo
                <ArrowUpRight size={15} weight="regular" />
              </DemoLink>
            ) : null}
            {study.source ? (
              <a
                href={study.source}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                View source
                <ArrowUpRight size={15} weight="regular" />
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      <div className="mt-8 overflow-hidden border border-line bg-surface md:mt-10">
        <img
          src={study.heroImage ?? study.image}
          alt={study.alt}
          className="aspect-[16/10] w-full object-cover md:aspect-[19/10] dark:brightness-90"
        />
      </div>

      <div className="mt-10 md:mt-14">
        {blocks.map((block) => (
          <section
            key={block.key}
            className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8 md:py-8"
          >
            <h2 className="meta md:col-span-3 md:pt-1">{block.label}</h2>
            <p className="max-w-[68ch] text-base leading-relaxed text-muted md:col-span-8">
              {study[block.key]}
            </p>
          </section>
        ))}
      </div>

      {study.links?.length ? (
        <section className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8 md:py-8">
          <h2 className="meta md:col-span-3 md:pt-1">Repositories</h2>
          <ul className="grid gap-x-6 gap-y-2 md:col-span-8 md:grid-cols-2">
            {study.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm link-quiet"
                >
                  {link.label}
                  <ArrowUpRight size={13} weight="regular" className="text-muted" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {next ? (
        <nav aria-label="Next case study" className="mt-10 border-t border-line pt-6">
          <Link to={`/work/${next.slug}`} className="group flex items-baseline justify-between gap-4">
            <span className="meta">Next case study</span>
            <span className="flex items-center gap-2 text-lg tracking-[-0.015em]">
              {next.title}
              <ArrowRight
                size={15}
                className="text-muted transition-colors duration-150 ease-out group-hover:text-accent"
              />
            </span>
          </Link>
        </nav>
      ) : null}
    </main>
  );
}
