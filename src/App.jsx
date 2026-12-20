import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Avatar from "./components/Avatar";
import { Waving, Juggling, PeekServer, Presenting, Graduate, PaperPlane } from "./components/Characters";
import { Reveal, Section, TiltCard } from "./components/ui";
import { profile, about, skills, projects, experience, education, certifications, footer } from "./data/content";

const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Chrome ───────────────────────── */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-teal-400 to-blush-300" />;
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { /* storage unavailable */ }
  }, [dark]);
  return (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-teal-400 hover:text-teal-500 dark:border-white/10 dark:text-slate-300"
    >
      {dark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      )}
    </button>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-slate-200/70 bg-white/75 backdrop-blur-lg dark:border-white/5 dark:bg-ink-950/75" : ""}`}>
      <nav className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-extrabold tracking-tight text-slate-900 dark:text-white">
          Riyanka<span className="text-teal-400">.</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="text-sm text-slate-600 transition hover:text-teal-500 dark:text-slate-400 dark:hover:text-teal-300">
              {label}
            </a>
          ))}
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 dark:border-white/10">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </div>
      </nav>
      {open && (
        <div className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/5">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
          <motion.p variants={item} className="chip gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
            </span>
            Open to Forward Deployed Engineer & Applied AI roles
          </motion.p>

          <motion.h1 variants={item} className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-6xl">
            Hi, I'm {profile.firstName}.
            <br />
            <span className="gradient-text">{profile.pitch}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 text-sm font-semibold text-slate-500 dark:text-slate-400 sm:text-base">
            {profile.headline}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">
            <span className="font-mono text-xs uppercase tracking-wider text-teal-500 dark:text-teal-300">Currently · </span>
            {profile.currently}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:bg-teal-300">
              View projects
            </a>
            <a href={profile.links.resume} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-teal-400 dark:border-white/15">
              Download resume
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-full px-4 py-3 text-sm font-semibold text-slate-600 transition hover:text-teal-500 dark:text-slate-300">
              GitHub →
            </a>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <Avatar />
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="Banking know-how, engineering discipline." character={<Waving />}>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">{profile.summary}</p>
        </Reveal>
        <div className="grid gap-4">
          {about.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="card p-5 transition hover:border-teal-400/50">
                <h3 className="font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="02 · Skills & Stack" title="What I build with." character={<Juggling />}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.07}>
            <div className="card h-full p-6 transition hover:-translate-y-1 hover:border-teal-400/50">
              <h3 className="font-mono text-xs uppercase tracking-wider text-teal-500 dark:text-teal-300">{g.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="chip transition hover:border-teal-400 hover:text-teal-600 dark:hover:text-teal-300">{s}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="03 · Featured Projects" title="Systems built for regulated banking." character={<PeekServer />}>
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1} className="h-full">
            <TiltCard className="h-full">
              <article className="card relative flex h-full flex-col p-6 transition-colors group-hover:border-teal-400/60">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">0{i + 1} · {p.short}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${p.status === "Live" ? "bg-teal-400/15 text-teal-600 dark:text-teal-300" : "bg-amber-300/15 text-amber-700 dark:text-amber-300"}`}>
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white">{p.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-slate-700 dark:text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-white/5 dark:text-slate-400">{s}</span>
                  ))}
                </div>
                <div className="mt-auto flex gap-4 pt-6 text-sm font-semibold">
                  <a href={p.repo} target="_blank" rel="noreferrer" className="text-teal-600 hover:underline dark:text-teal-300">Code →</a>
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="text-blush-400 hover:underline">Live demo →</a>}
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="04 · Experience" title="Where I've worked." character={<Presenting />}>
      <div className="relative ml-2 border-l border-slate-200 pl-8 dark:border-white/10">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.1} className="relative pb-12 last:pb-0">
            <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-slate-50 bg-teal-400 dark:border-ink-950" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {e.role} <span className="text-teal-500 dark:text-teal-300">· {e.company}</span>
              </h3>
              <span className="font-mono text-xs text-slate-500">{e.dates} · {e.location}</span>
            </div>
            <ul className="mt-4 space-y-2">
              {e.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-slate-600 dark:text-slate-400">
                  <span className="mt-2.5 h-1 w-3 shrink-0 rounded bg-teal-400/70" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="05 · Education & Certifications" title="Always learning." character={<Graduate />}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid content-start gap-4">
          {education.map((ed, i) => (
            <Reveal key={ed.degree} delay={i * 0.1}>
              <div className="card p-6">
                <p className="font-mono text-xs text-slate-500">{ed.dates}</p>
                <h3 className="mt-1 font-bold text-slate-900 dark:text-white">{ed.degree}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{ed.school}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <div className="card h-full p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-teal-500 dark:text-teal-300">Certifications & training</h3>
            <ul className="mt-4 divide-y divide-slate-200 dark:divide-white/5">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-start justify-between gap-4 py-3">
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">{c.name}</p>
                    <p className="text-sm text-slate-500">{c.issuer}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${c.status === "Completed" ? "bg-teal-400/15 text-teal-600 dark:text-teal-300" : "bg-amber-300/15 text-amber-700 dark:text-amber-300"}`}>
                    {c.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Contact() {
  const links = [
    ["Email", `mailto:${profile.links.email}`, profile.links.email],
    ["LinkedIn", profile.links.linkedin, "Connect on LinkedIn"],
    ["GitHub", profile.links.github, "See the code"],
  ];
  return (
    <Section id="contact" eyebrow="06 · Contact" title="Let's build something trustworthy." character={<PaperPlane />}>
      <Reveal>
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blush-300/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />
          <p className="relative max-w-xl text-lg text-slate-600 dark:text-slate-300">
            Hiring for forward deployed, solutions or applied AI roles — especially in financial services? I'd love to talk.
          </p>
          <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
            {links.map(([label, href, text]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="rounded-xl border border-slate-200 bg-white/60 p-4 transition hover:-translate-y-1 hover:border-teal-400 dark:border-white/10 dark:bg-white/5"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-teal-500 dark:text-teal-300">{label}</p>
                <p className="mt-1 break-all text-sm font-semibold text-slate-800 dark:text-slate-100">{text}</p>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-white/5">
      <div className="container-x flex flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
        <p>{footer}</p>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
