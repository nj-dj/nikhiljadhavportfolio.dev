import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SkillMeter } from "@/components/SkillMeter";
import {
  contactLinks,
  credentials,
  education,
  experiences,
  focusAreas,
  highlights,
  profile,
  skillGroups
} from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <ProjectsSection />
      <Contact />
    </main>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center border-b border-white/10 pt-28"
    >
      <div className="hero-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-sky/10 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <Reveal className="flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded border border-mint/30 bg-mint/10 px-3 py-2 text-sm font-semibold text-mint">
            <span className="size-2 rounded-full bg-mint" />
            Available for senior full-stack and AI-enabled product work
          </div>

          <h1 className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-sky sm:text-2xl">{profile.title}</p>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-8 text-slate-300 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded bg-mint px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white"
            >
              View Projects
              <ArrowRight size={17} />
            </a>
            <a
              href={profile.resumeUrl}
              download="Resume_Nikhil_Jadhav.pdf"
              className="inline-flex items-center justify-center gap-2 rounded border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-sky hover:bg-sky/10"
            >
              <Download size={17} />
              Download Resume
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 rounded border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-mint hover:bg-mint/10"
            >
              <Mail size={17} />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {credentials.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded border border-white/10 bg-panel/80 px-3 py-2 text-sm text-slate-300"
                >
                  <Icon size={15} className="text-gold" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={120} className="self-center">
          <div className="rounded-lg border border-white/10 bg-panel/85 p-5 shadow-glow backdrop-blur">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm font-semibold text-white">Applied GenAI Workflow</p>
                <p className="mt-1 text-xs text-slate-400">Support intelligence for SaaS operations</p>
              </div>
              <span className="rounded border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-semibold text-mint">
                Live Pattern
              </span>
            </div>

            <div className="space-y-3">
              {["Ticket Context", "Device Metadata", "Role-aware Prompt", "Safe LLM API Call"].map(
                (step, index) => (
                  <div
                    key={step}
                    className="flex items-center justify-between rounded border border-white/10 bg-white/[0.03] p-4"
                  >
                    <span className="text-sm font-medium text-slate-200">{step}</span>
                    <span className="text-xs font-semibold text-sky">0{index + 1}</span>
                  </div>
                )
              )}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="rounded border border-white/10 bg-ink/70 p-4">
                  <p className="text-2xl font-semibold text-white">{item.value}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded border border-white/10 bg-ink/70 p-4">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                <span>External API Load</span>
                <span className="font-semibold text-mint">Reduced 90%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[90%] rounded-full bg-gradient-to-r from-mint via-sky to-gold" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeader
        eyebrow="About"
        title="A backend-strong full-stack engineer now applying GenAI to practical product workflows."
        description={profile.intro}
      />

      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
        {focusAreas.map((area, index) => {
          const Icon = area.icon;
          return (
            <Reveal key={area.title} delay={index * 80}>
              <article className="h-full rounded-lg border border-white/10 bg-panel p-6 shadow-card">
                <div className="mb-5 grid size-12 place-items-center rounded border border-sky/30 bg-sky/10 text-sky">
                  <Icon size={23} />
                </div>
                <h3 className="text-xl font-semibold text-white">{area.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{area.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mx-auto mt-8 grid max-w-7xl gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-lg border border-white/10 bg-panel p-6 shadow-card">
          <h3 className="text-xl font-semibold text-white">Engineering Profile</h3>
          <p className="mt-4 leading-8 text-slate-300">
            I have shipped product modules across SaaS, ecommerce, hotel booking, HR automation,
            admin systems, reporting, authentication, dashboards, and third-party integrations.
            My current focus is making AI useful inside real applications: controlled prompts,
            strong validation, clear fallbacks, measurable cost awareness, and workflows that help
            teams move faster.
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-panel p-6 shadow-card">
          <h3 className="text-xl font-semibold text-white">Education</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {education.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-shell bg-panel/35">
      <SectionHeader
        eyebrow="Skills"
        title="Modern frontend polish backed by practical backend, database, and AI integration depth."
      />

      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;
          return (
            <Reveal key={group.title} delay={index * 60}>
              <article className="h-full rounded-lg border border-white/10 bg-panel p-6 shadow-card">
                <div className="mb-6 flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded border border-mint/30 bg-mint/10 text-mint">
                    <Icon size={21} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                </div>
                <div className="space-y-5">
                  {group.skills.map((skill) => (
                    <SkillMeter key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeader
        eyebrow="Experience"
        title="5+ years building and improving production business systems."
      />

      <div className="mx-auto max-w-5xl">
        <div className="relative space-y-6 before:absolute before:bottom-0 before:left-4 before:top-0 before:w-px before:bg-white/10">
          {experiences.map((item, index) => (
            <Reveal key={`${item.company}-${item.duration}`} delay={index * 80}>
              <article className="relative pl-10">
                <span className="absolute left-[0.68rem] top-8 size-3 rounded-full border-2 border-ink bg-mint" />
                <div className="relative rounded-lg border border-white/10 bg-panel p-6 shadow-card">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                    {item.duration}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-sky">
                    {item.company}
                    {item.client ? ` | Client: ${item.client}` : ""}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                    {item.achievements.map((achievement) => (
                      <li key={achievement} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sky" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-shell border-t border-white/10 bg-panel/35">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-mint">
            Contact
          </p>
          <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
            Let’s build something useful, fast, and production-ready.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Open to senior full-stack roles, AI integration work, backend-heavy SaaS
            systems, and high-quality web builds.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 rounded bg-mint px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white"
            >
              <Mail size={17} />
              Send Email
            </a>
            <a
              href={profile.resumeUrl}
              download="Resume_Nikhil_Jadhav.pdf"
              className="inline-flex items-center justify-center gap-2 rounded border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-sky hover:bg-sky/10"
            >
              <Download size={17} />
              Resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid gap-4 sm:grid-cols-2">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group rounded-lg border border-white/10 bg-panel p-5 shadow-card transition hover:-translate-y-1 hover:border-mint/50"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded border border-sky/30 bg-sky/10 text-sky transition group-hover:border-mint/40 group-hover:text-mint">
                      <Icon size={19} />
                    </div>
                    <span className="font-semibold text-white">{link.label}</span>
                  </div>
                  <span className="break-words text-sm leading-6 text-slate-300">{link.value}</span>
                </a>
              );
            })}
            <div className="rounded-lg border border-white/10 bg-panel p-5 shadow-card sm:col-span-2">
              <div className="mb-3 flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded border border-gold/30 bg-gold/10 text-gold">
                  <MapPin size={19} />
                </div>
                <span className="font-semibold text-white">Based in Mumbai</span>
              </div>
              <p className="text-sm leading-7 text-slate-300">
                Experienced collaborating with clients, product teams, QA, UI/UX, DevOps, HR,
                management stakeholders, and business owners across production projects.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
