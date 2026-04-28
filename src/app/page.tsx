import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MessagesSquare,
  NotebookPen,
  Phone,
  Rocket,
  Workflow,
  Wrench
} from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { SkillsRadarLazy } from "@/components/skills-radar-lazy";
import { TypingRoles } from "@/components/typing-roles";
import {
  achievements,
  education,
  experience,
  focusAreas,
  getBlogs,
  getProjects,
  profile,
  radarSkills,
  skillGroups
} from "@/lib/content";
import { cn } from "@/lib/utils";

const iconMap = {
  Code2,
  BrainCircuit,
  Cpu,
  MessagesSquare,
  BarChart3,
  Wrench,
  Database,
  Cloud,
  Workflow
};

function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="text-sm uppercase tracking-[0.28em] text-text-medium">{eyebrow}</p>
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-text-secondary">{description}</p>
    </div>
  );
}

export default async function HomePage() {
  const [projects, blogs] = await Promise.all([getProjects(), getBlogs()]);

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />

      <header className="sticky top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="font-heading text-sm font-semibold tracking-[0.24em] text-white">
            NEERAJ KUMAR
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-text-secondary md:flex">
            {["About", "Experience", "Projects", "Blogs", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white px-4 py-2 text-sm font-medium text-black transition hover:-translate-y-0.5"
          >
            Let&apos;s Build
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl items-center px-6 py-20 lg:px-8">
        <div className="absolute inset-x-0 top-10 mx-auto h-72 max-w-5xl rounded-full bg-white/[0.05] blur-3xl" />
        <div className="grid w-full gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="relative z-10 space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-text-secondary backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                 AI + DevOps Engineer portfolio
              </div>
              <h1 className="max-w-4xl font-heading text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">
                {profile.heroTitle}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-text-secondary md:text-xl">
                {profile.heroSubtitle}
              </p>
              <TypingRoles />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white bg-white px-6 py-3 text-sm font-medium text-black transition hover:-translate-y-1 hover:bg-neutral-100"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center justify-center rounded-full border border-divider bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:shadow-glow"
              >
                Download Resume
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Focus", value: "AI Agents + LLM Systems" },
                { label: "Infrastructure", value: "DevOps, Cloud, CI/CD" },
                { label: "Delivery", value: "Fast, scalable, production-minded" }
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-divider bg-white/[0.03] p-4 transition hover:-translate-y-1 hover:shadow-glow"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-text-muted">{item.label}</p>
                  <p className="mt-2 text-sm text-text-light">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-white/10 blur-3xl animate-pulseGlow" />
              <div className="absolute -inset-6 rounded-full border border-white/10 gradient-stroke opacity-60 blur-2xl" />
              <div className="relative overflow-hidden rounded-full border border-white/15 bg-[#080808] p-3 shadow-soft">
                <div className="rounded-full border border-white/10 bg-[#101010] p-2">
                  <Image
                    src={profile.avatarUrl}
                    alt={profile.name}
                    width={380}
                    height={380}
                    priority
                    className="h-72 w-72 rounded-full object-cover md:h-[380px] md:w-[380px]"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 left-1/2 w-[92%] -translate-x-1/2 rounded-[28px] border border-white/10 bg-black/75 p-4 backdrop-blur-xl">
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { metric: "AI", value: "Agents" },
                    { metric: "RAG", value: "Pipelines" },
                    { metric: "DevOps", value: "Scale" }
                  ].map((item) => (
                    <div key={item.metric}>
                      <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
                        {item.metric}
                      </p>
                      <p className="mt-1 text-sm text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-24 px-6 pb-24 lg:px-8">
        <AnimatedSection id="about" className="section-shell px-6 py-10 md:px-10 md:py-12">
          <SectionTitle
            eyebrow="About"
            title="Engineering-first AI delivery with production sensibilities."
            description={profile.summary}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-[28px] border border-divider bg-black/40 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-text-muted">Profile Snapshot</p>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-text-light">
                {profile.experienceLabel}. I focus on turning models and ideas into usable systems:
                robust pipelines, deployable interfaces, and cloud-aware workflows that make AI
                actually useful.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((item) => (
                <div
                  key={item}
                  className="rounded-[28px] border border-divider bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:shadow-glow"
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-text-muted">Focus Area</p>
                  <p className="mt-3 text-lg font-medium text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="experience" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle
            eyebrow="Experience"
            title="Applied AI impact in real-world healthcare analytics."
            description="Building intelligent systems that make healthcare smarter and more accessible."
          />
          <div className="rounded-[32px] border border-divider bg-surface/90 p-8 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-divider pb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-text-muted">
                  {experience.company}
                </p>
                <h3 className="mt-2 flex items-center gap-3 font-heading text-2xl font-semibold text-white">
                  <BriefcaseBusiness className="h-6 w-6 text-text-secondary" />
                  {experience.role}
                </h3>
              </div>
              <p className="rounded-full border border-divider px-4 py-2 text-sm text-text-secondary">
                {experience.period}
              </p>
            </div>
            <div className="mt-6 grid gap-5">
              {[
                [ experience.situation],
                [ experience.task]
              ].map(([label, value]) => (
                <div key={label} className="rounded-3xl border border-divider bg-black/30 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-text-muted">{label}</p>
                  <p className="mt-3 leading-7 text-text-light">{value}</p>
                </div>
              ))}
              <div className="rounded-3xl border border-divider bg-black/30 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-text-muted"></p>
                <ul className="mt-3 grid gap-3">
                  {experience.action.map((item) => (
                    <li key={item} className="flex gap-3 leading-7 text-text-light">
                      <span className="mt-2 h-2 w-2 rounded-full bg-white/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-divider bg-black/30 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-text-muted"></p>
                <ul className="mt-3 grid gap-3">
                  {experience.result.map((item) => (
                    <li key={item} className="flex gap-3 leading-7 text-text-light">
                      <span className="mt-2 h-2 w-2 rounded-full bg-white/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle
            eyebrow="Education"
            title="Strong foundations in computer science and intelligent systems."
            description="Built on formal academic grounding in AI, machine learning, and software engineering."
          />
          <div className="rounded-[32px] border border-divider bg-surface/90 p-8 shadow-soft">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-divider bg-white/[0.03] p-3">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-semibold text-white">{education.degree}</h3>
                <p className="mt-2 text-text-secondary">{education.stream}</p>
                <p className="mt-3 inline-flex rounded-full border border-divider px-4 py-2 text-sm text-text-light">
                  Specialization: {education.specialization}
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <SectionTitle
            eyebrow="Skills"
            title="A hands-on stack across AI, analytics, cloud, and DevOps."
            description="Grouped the way recruiters and engineering leads actually scan capabilities: by execution domain, not keyword dumping."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = iconMap[group.icon as keyof typeof iconMap] ?? Code2;

              return (
                <div
                  key={group.title}
                  className="rounded-[28px] border border-divider bg-surface/85 p-6 transition hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl border border-divider bg-white/[0.04] p-3">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-white">{group.title}</h3>
                      <p className="text-sm text-text-muted">{group.skills.length} capabilities</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-divider bg-black/40 px-3 py-2 text-sm text-text-light"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection id="projects">
          <SectionTitle
            eyebrow="Projects"
            title="GitHub-backed work, rewritten into outcome-focused case studies."
            description="The repos are real. The framing is recruiter-friendly: situation, task, action, and result with clear stack signals."
          />
          <div className="mt-10 grid gap-5 xl:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group rounded-[30px] border border-divider bg-surface/90 p-7 transition hover:-translate-y-1.5 hover:shadow-glow"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-text-muted">Updated {project.updatedAt}</p>
                    <h3 className="mt-2 font-heading text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href={project.repoUrl}
                      target="_blank"
                      className="rounded-full border border-divider p-2 text-text-secondary transition hover:text-white"
                      aria-label={`${project.title} GitHub`}
                    >
                      <Github className="h-4 w-4" />
                    </Link>
                    {project.demoUrl ? (
                      <Link
                        href={project.demoUrl}
                        target="_blank"
                        className="rounded-full border border-divider p-2 text-text-secondary transition hover:text-white"
                        aria-label={`${project.title} live demo`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    ) : null}
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[project.language, ...project.badges].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-divider bg-black/50 px-3 py-1.5 text-xs text-text-light"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <div className="mt-6 grid gap-4 text-sm leading-7 text-text-secondary">
                  {[
                    [ project.situation],
                    [ project.task],
                    [ project.action],
                    [ project.result]
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-divider bg-black/30 px-4 py-3"
                    >
                      <span className="font-medium text-white">{label}: </span>
                      {value}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection id="blogs" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle
            eyebrow="Blogs"
            title="Writing that reflects systems thinking, not just code output."
            description="Latest Medium posts on AI products, recommendation systems, data science, and applied analysis."
          />
          <div className="grid gap-4">
            {blogs.slice(0, 5).map((blog) => (
              <article
                key={blog.link}
                className="rounded-[28px] border border-divider bg-surface/85 p-5 transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="flex h-full flex-col gap-4 md:flex-row">
                  {blog.image ? (
                    <div className="relative h-36 overflow-hidden rounded-2xl border border-divider md:w-56">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 224px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
                        {blog.publishedAt}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                        {blog.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-text-secondary">{blog.preview}</p>
                    </div>
                    <Link
                      href={blog.link}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white"
                    >
                      Read article
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <SectionTitle
            eyebrow="Achievements"
            title="Signals that support the story beyond a resume bullet list."
            description="Public proof points across learning velocity, applied writing, shipped demos, and community-facing technical work."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[32px] border border-divider bg-surface/90 p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-divider bg-white/[0.04] p-3">
                  <Award className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-white">
                  Certifications & Growth
                </h3>
              </div>
              <ul className="mt-6 grid gap-4">
                {achievements.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-divider bg-black/35 p-4 leading-7 text-text-light"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[32px] border border-divider bg-surface/90 p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-divider bg-white/[0.04] p-3">
                  <Github className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    GitHub Contribution Graph
                  </h3>
                  <p className="text-sm text-text-secondary">Public activity snapshot</p>
                </div>
              </div>
              <div className="mt-6 overflow-hidden rounded-3xl border border-divider bg-black/50 p-4">
                <img
                  src="https://ghchart.rshah.org/eeeeee/neekuujii2"
                  alt="GitHub contribution graph for neekuujii2"
                  className="w-full rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <SectionTitle
            eyebrow="Extra"
            title="Visual proof of stack breadth and systems thinking."
            description="A compact analytics section that makes the portfolio feel engineered, not templated."
          />
          <div className="mt-10 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[32px] border border-divider bg-surface/90 p-6 shadow-soft">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-2xl border border-divider bg-white/[0.04] p-3">
                  <Rocket className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-white">Skills Radar</h3>
                  <p className="text-sm text-text-secondary">
                    Relative strength distribution across core delivery areas
                  </p>
                </div>
              </div>
              <SkillsRadarLazy data={radarSkills} />
            </div>

            <div className="grid gap-5">
              <div className="rounded-[32px] border border-divider bg-surface/90 p-6 shadow-soft">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-2xl border border-divider bg-white/[0.04] p-3">
                    <Workflow className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-white">
                      DevOps Pipeline View
                    </h3>
                    <p className="text-sm text-text-secondary">
                      A lightweight representation of the delivery style I favor
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-4">
                  {["Code", "CI/CD", "Containerize", "Observe"].map((item, index) => (
                    <div
                      key={item}
                      className={cn(
                        "rounded-2xl border border-divider bg-black/35 p-4 text-center transition hover:-translate-y-1",
                        index < 3 && "relative"
                      )}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
                        Step {index + 1}
                      </p>
                      <p className="mt-3 font-medium text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-divider bg-surface/90 p-6 shadow-soft">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-2xl border border-divider bg-white/[0.04] p-3">
                    <BrainCircuit className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-white">
                      AI System Architecture
                    </h3>
                    <p className="text-sm text-text-secondary">
                      Typical flow for an agentic, retrieval-aware application
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-4">
                  {["User Input", "Agent Layer", "RAG + Tools", "Response + Feedback"].map(
                    (item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-divider bg-black/35 p-4 text-center text-sm text-text-light"
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="contact" className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <SectionTitle
              eyebrow="Contact"
              title="Open to AI engineering, MLOps, DevOps, and intelligent product work."
              description="Reach out for full-time roles, freelance projects, AI builds, or platform engineering collaboration."
            />
            <div className="rounded-[32px] border border-divider bg-surface/90 p-6 shadow-soft">
              <div className="grid gap-4">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: profile.email,
                    href: `mailto:${profile.email}`
                  },
                  {
                    icon: Phone,
                    label: "Mobile",
                    value: profile.phone,
                    href: `tel:${profile.phone.replace(/\s+/g, "")}`
                  }
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-3 rounded-2xl border border-divider bg-black/35 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl border border-divider bg-white/[0.04] p-3">
                        <item.icon className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
                          {item.label}
                        </p>
                        <a href={item.href} className="mt-1 block text-text-light hover:text-white">
                          {item.value}
                        </a>
                      </div>
                    </div>
                    <CopyButton value={item.value} label={item.label.toLowerCase()} />
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "GitHub", href: profile.github, Icon: Github },
                  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
                  { label: "Medium", href: profile.medium, Icon: NotebookPen },
                  { label: "Kaggle", href: profile.kaggle, Icon: BarChart3 }
                ].map(({ label, href, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    className="inline-flex items-center justify-between rounded-2xl border border-divider bg-black/35 px-4 py-4 text-sm text-text-light transition hover:-translate-y-1 hover:shadow-glow"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className="h-4 w-4 text-white" />
                      {label}
                    </span>
                    <ExternalLink className="h-4 w-4 text-text-secondary" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <ContactForm />
        </AnimatedSection>
      </div>
    </main>
  );
}
