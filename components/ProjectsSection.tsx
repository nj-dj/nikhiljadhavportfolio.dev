"use client";

import { ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import { projects } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const filters = ["All", "SaaS", "Ecommerce", "Booking", "Enterprise", "WordPress"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [tabPulse, setTabPulse] = useState("");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="section-shell bg-panel/35">
      <SectionHeader
        eyebrow="Selected Work"
        title="Production projects across SaaS, ecommerce, booking, enterprise systems, and WordPress."
        description="A focused view of systems shipped from the resume, plus public WordPress projects with live demo links."
      />

      <div className="mx-auto mb-10 flex max-w-5xl flex-wrap justify-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => {
              setActiveFilter(filter);
              setTabPulse(filter);
              window.setTimeout(() => setTabPulse(""), 320);
            }}
            className={`project-tab rounded border px-4 py-2 text-sm font-semibold transition ${
              activeFilter === filter
                ? "border-mint bg-mint text-ink"
                : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-sky/60 hover:text-white"
            } ${tabPulse === filter ? "tab-clicked" : ""}`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div
        key={activeFilter}
        className="project-grid mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {filteredProjects.map((project, index) => (
          <Reveal key={project.title} delay={index * 55}>
            <article className="group flex h-full flex-col rounded-lg border border-white/10 bg-panel p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-sky/45">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-mint">
                    {project.category === "WordPress" ? "WordPress Project" : project.category}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
                </div>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="grid size-10 shrink-0 place-items-center rounded border border-white/10 text-slate-300 transition hover:border-mint hover:bg-mint hover:text-ink"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <ExternalLink size={18} />
                  </a>
                ) : null}
              </div>

              <p className="text-sm leading-7 text-slate-300">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {project.metrics.map((metric) => (
                  <li key={metric} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-sky transition group-hover:text-mint"
                >
                  Live Demo
                  <ExternalLink size={15} />
                </a>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
