import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bot,
  Brain,
  BrainCircuit,
  Briefcase,
  ChartColumn,
  Check,
  Code,
  Copy,
  Database,
  FileDown,
  FlaskConical,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Server,
  Sparkles,
  Sun,
  Terminal,
  Workflow,
  X,
  type LucideIcon,
} from 'lucide-react'
import AgentTrace from './components/AgentTrace'
import ProjectDiagram from './components/ProjectDiagram'
import { GithubIcon, LinkedinIcon } from './components/Icons'
import { Background, Chip, Reveal, SectionHeading, SpotlightCard } from './components/ui'
import portrait from './assets/kaveesha.webp'
import avatar from './assets/kaveesha-avatar.webp'
import { about, experience, exploring, profile, projects, skills, type Category } from './data'

// Topic photos for project cards: put a file named <project id>.jpg (or .jpeg / .png / .webp)
// in src/assets/projects/ and it appears on that card. Missing photos are simply skipped.
const projectPhotos = import.meta.glob('./assets/projects/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>
function photoFor(id: string): string | undefined {
  const key = Object.keys(projectPhotos).find((k) => /\/([^/]+)\.(jpe?g|png|webp)$/i.exec(k)?.[1] === id)
  return key ? projectPhotos[key] : undefined
}

type Theme = 'light' | 'dark'

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    const preset = document.documentElement.dataset.theme
    if (preset === 'light' || preset === 'dark') return preset
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07080E' : '#F6F7FB')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage blocked */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

/** Tracks which section is in the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string>('')
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('section[data-nav]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.getAttribute('data-nav') ?? '')
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function Header({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cobalt via-violet to-cyan"
        style={{ scaleX: progress }}
      />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
        <div
          className={`glass mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full pl-5 pr-2 transition-shadow duration-300 ${scrolled ? 'shadow-[0_12px_40px_-16px_rgba(20,25,60,0.35)]' : ''
            }`}
        >
          <a href="#top" className="heading flex items-center gap-2 text-lg font-bold">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-cobalt to-violet text-sm text-white dark:text-[#0a0c16]">
              K
            </span>
            Kaveesha<span className="text-cobalt">.</span>
          </a>

          <nav aria-label="Main" className="flex items-center gap-1">
            <ul className="hidden items-center md:flex">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={active === n.id ? 'true' : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-[14.5px] transition-colors ${active === n.id ? 'text-ink' : 'text-graphite hover:text-ink'
                      }`}
                  >
                    {active === n.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-panel-2 ring-1 ring-rule"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onToggle}
              className="grid h-10 w-10 place-items-center rounded-full text-graphite transition-colors hover:bg-panel-2 hover:text-ink"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a href="#contact" className="btn-primary hidden rounded-full px-4 py-2 text-[14.5px] font-semibold sm:inline-flex">
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-full text-graphite hover:bg-panel-2 hover:text-ink md:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </nav>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="glass mx-auto mt-2 max-w-5xl rounded-3xl p-2 md:hidden"
            >
              <ul>
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[16px] ${active === n.id ? 'bg-panel-2 text-ink' : 'text-graphite'
                        }`}
                    >
                      {n.label}
                      <ArrowRight size={16} aria-hidden className="opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  const reduce = useReducedMotion()
  const liveDemos = projects.filter((p) => p.live).length
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  }
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 20, filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  }

  const stats: { icon: LucideIcon; label: string; value: string; sub?: string }[] = [
    { icon: GraduationCap, label: 'Degree', value: 'BSc (Hons) IT - Data Science Specialization', sub: `SLIIT · ${profile.education.note}` },
    { icon: Briefcase, label: 'Industry experience', value: 'AI Engineer Intern, SLT Digital Lab', sub: 'Mar – Sep 2026' },
    { icon: Layers, label: 'Projects', value: `${projects.length} built · ${liveDemos} live` },
    { icon: MapPin, label: 'Based in', value: profile.location },
  ]

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 sm:pt-40 lg:pb-24">
      <div className="grid gap-14 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-12">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="relative mb-6 inline-block">
            <div aria-hidden className="absolute -inset-3 rounded-full bg-gradient-to-br from-cobalt via-violet to-cyan opacity-35 blur-xl" />
            <div className="relative rounded-full bg-gradient-to-br from-cobalt via-violet to-cyan p-[3px] shadow-[0_16px_40px_-14px_rgba(40,50,140,0.6)]">
              <img
                src={avatar}
                alt={`Photo of ${profile.name}`}
                width={112}
                height={112}
                fetchPriority="high"
                className="h-24 w-24 rounded-full object-cover ring-[3px] ring-paper sm:h-28 sm:w-28"
              />
            </div>
          </motion.div>

          <motion.p
            variants={item}
            className="glass mb-7 flex w-fit items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-sm text-graphite"
          >
            <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </motion.p>

          <motion.h1 variants={item} className="display text-[clamp(3.4rem,10vw,7rem)] font-extrabold">
            Kaveesha
            <br />
            <span className="gradient-text">Divyanjalee</span>
          </motion.h1>

          <motion.p variants={item} className="heading mt-7 text-2xl font-semibold sm:text-[1.8rem] sm:leading-tight">
            AI Engineer building <span className="serif text-[1.15em] text-cobalt">agents</span>, RAG systems and ML
            apps.
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-[34rem] text-lg leading-relaxed text-graphite">
            Final-year Data Science undergraduate at SLIIT. Former AI Engineer Intern at SLT Digital Lab. I care about
            models that ship, and numbers that hold up.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold">
              See my work
              <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-semibold transition-colors hover:border-cobalt/60"
            >
              <Mail size={17} aria-hidden /> Email me
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-semibold transition-colors hover:border-cobalt/60"
            >
              <FileDown size={17} aria-hidden /> Download CV
            </a>
            <span className="flex gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="glass grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full transition-all hover:-translate-y-0.5 hover:border-cobalt/60"
              >
                <GithubIcon />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="glass grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full transition-all hover:-translate-y-0.5 hover:border-cobalt/60"
              >
                <LinkedinIcon />
              </a>
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1200 }}
        >
          <AgentTrace />
          <p className="mt-5 text-center font-mono text-xs text-graphite">↑ an example agent run, answered from this portfolio</p>
        </motion.div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-3 lg:mt-20 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.05 * i}>
            <SpotlightCard className="glass h-full rounded-2xl p-4 sm:p-5">
              <s.icon size={18} className="text-cobalt" aria-hidden />
              <dt className="mt-3 text-sm text-graphite">{s.label}</dt>
              <dd className="heading mt-0.5 font-semibold leading-tight sm:text-lg">
                {s.value}
                {s.sub && <span className="mt-1 block font-sans text-sm font-normal text-graphite">{s.sub}</span>}
              </dd>
            </SpotlightCard>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Tech marquee                                                        */
/* ------------------------------------------------------------------ */

function Marquee() {
  const items = ['LangChain', 'RAG', 'FAISS', 'Hugging Face', 'LLaMA', 'n8n', 'FastAPI', 'React', 'scikit-learn', 'Pandas', 'Streamlit', 'R', 'Power BI', 'Docker', 'Python']
  const row = [...items, ...items]
  return (
    <div className="border-y border-rule/70 bg-panel/40 py-5 backdrop-blur-sm" aria-label="Technologies I work with">
      <div className="marquee overflow-hidden">
        <ul className="marquee-track flex w-max items-center gap-10">
          {row.map((t, i) => (
            <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-10 whitespace-nowrap">
              <span className="heading text-xl font-semibold text-graphite/80 sm:text-2xl">{t}</span>
              <Sparkles size={14} className="text-cobalt/60" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

const FILTERS: ('All' | Category)[] = ['All', 'LLMs & Agents', 'Machine Learning', 'Data & BI', 'Software', 'Statistics']

function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const reduce = useReducedMotion()
  const shown = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])

  return (
    <section data-nav="work" aria-labelledby="work" className="relative">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <SectionHeading
          id="work"
          index="01"
          eyebrow="Projects"
          title={
            <>
              Selected <span className="serif font-normal text-cobalt">work</span>
            </>
          }
          intro="Each project shows how it works, not just what it uses. Three have live demos you can try now."
        />

        <Reveal className="mb-10">
          <div role="tablist" aria-label="Filter projects" className="glass inline-flex max-w-full flex-wrap gap-1 rounded-3xl p-1.5 sm:rounded-full">
            {FILTERS.map((f) => {
              const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length
              const active = f === filter
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors ${active ? 'text-white dark:text-[#0a0c16]' : 'text-graphite hover:text-ink'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cobalt to-violet shadow-[0_6px_20px_-8px_var(--cobalt)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {f}
                    <span className={`ml-1.5 font-mono text-xs ${active ? 'opacity-80' : 'opacity-50'}`}>{count}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <motion.div layout={!reduce} className="space-y-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => {
              const n = String(projects.indexOf(p) + 1).padStart(2, '0')
              return (
                <motion.article
                  key={p.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard className="glass grid gap-8 overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
                    <div className="relative">
                      <div className="flex flex-wrap items-center gap-2.5 text-sm">
                        <span className="font-mono text-graphite">{n}</span>
                        <span className="h-px w-5 bg-rule" aria-hidden />
                        <span className="text-graphite">{p.kind}</span>
                        <span className="rounded-full bg-cobalt-soft px-2.5 py-0.5 text-xs font-medium text-cobalt">{p.category}</span>
                      </div>
                      <h3 className="heading mt-3 text-[1.8rem] font-bold leading-[1.1] sm:text-[2.1rem]">{p.title}</h3>
                      <p className="mt-3 max-w-[38rem] text-[17px] leading-relaxed text-graphite">{p.summary}</p>

                      {p.metrics && (
                        <dl className="mt-6 grid grid-cols-3 gap-2.5">
                          {p.metrics.map((m) => (
                            <div key={m.label} className="flex flex-col-reverse rounded-2xl border border-rule bg-panel-2/50 p-3 sm:p-4">
                              <dt className="mt-1 text-xs leading-snug text-graphite sm:text-[13px]">{m.label}</dt>
                              <dd className="heading text-xl font-bold text-amber sm:text-[1.7rem]">{m.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <ul className="mt-6 space-y-2.5">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-3 text-[15.5px] leading-relaxed">
                            <span className="mt-[0.35em] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cobalt-soft text-cobalt" aria-hidden>
                              <Check size={10} strokeWidth={3} />
                            </span>
                            {pt}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                        {p.stack.map((s) => (
                          <Chip key={s}>{s}</Chip>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-2.5">
                        {p.live && (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary group inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-semibold"
                          >
                            Try the live demo
                            <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        )}
                        <a
                          href={p.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-rule bg-panel/60 px-4 py-2.5 text-[15px] font-semibold transition-colors hover:border-ink"
                        >
                          <GithubIcon size={16} /> View code
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 self-start lg:sticky lg:top-28">
                      {photoFor(p.id) && (
                        <img
                          src={photoFor(p.id)}
                          alt={`${p.title}: ${p.kind}`}
                          loading="lazy"
                          className="aspect-[16/10] w-full rounded-2xl border border-rule object-cover"
                        />
                      )}
                      <div className="dot-grid -mx-2 rounded-2xl border border-rule bg-paper/70 p-3 sm:mx-0 sm:p-5">
                        <p className="mb-3 flex items-center gap-2 px-1 font-mono text-xs uppercase tracking-[0.14em] text-graphite sm:px-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-cobalt shadow-[0_0_10px_var(--cobalt)]" aria-hidden />
                          How it works
                        </p>
                        <ProjectDiagram id={p.id} />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section data-nav="experience" aria-labelledby="experience">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <SectionHeading
          id="experience"
          index="02"
          eyebrow="Career"
          title={
            <>
              Industry <span className="serif font-normal text-cobalt">experience</span>
            </>
          }
        />
        <div className="relative pl-9 sm:pl-12">
          <span aria-hidden className="absolute bottom-0 left-[11px] top-3 w-px bg-gradient-to-b from-cobalt via-violet to-transparent sm:left-[15px]" />
          {experience.map((e) => (
            <Reveal as="article" key={e.company} className="relative">
              <span
                aria-hidden
                className="absolute -left-9 top-7 grid h-6 w-6 place-items-center rounded-full bg-paper ring-2 ring-cobalt sm:-left-12 sm:h-8 sm:w-8"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-cobalt shadow-[0_0_14px_var(--cobalt)]" />
              </span>
              <SpotlightCard className="glass grid gap-6 rounded-[1.75rem] p-6 sm:p-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
                <div>
                  <p className="inline-flex rounded-full border border-rule bg-panel-2/60 px-3 py-1 font-mono text-xs text-graphite">{e.period}</p>
                  <p className="heading mt-4 text-2xl font-bold">{e.company}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-graphite">
                    <MapPin size={14} aria-hidden /> {e.place}
                  </p>
                </div>
                <div>
                  <h3 className="heading text-2xl font-bold sm:text-[1.8rem]">{e.role}</h3>
                  <p className="mt-2 max-w-[40rem] text-[17px] leading-relaxed text-graphite">{e.product}</p>
                  <ul className="mt-6 space-y-3">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex max-w-[44rem] gap-3 text-[16px] leading-relaxed">
                        <span className="mt-[0.35em] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cobalt-soft text-cobalt" aria-hidden>
                          <Check size={10} strokeWidth={3} />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {e.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* About (bento)                                                       */
/* ------------------------------------------------------------------ */

const EXPLORE_ICONS: LucideIcon[] = [Bot, Sparkles, Workflow, Server, Brain]

function About() {
  return (
    <section data-nav="about" aria-labelledby="about">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <SectionHeading
          id="about"
          index="03"
          eyebrow="About me"
          title={
            <>
              Building AI for the <span className="serif font-normal text-cobalt">real world</span>
            </>
          }
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <SpotlightCard className="glass h-full rounded-[1.75rem] p-6 sm:p-9">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
                <figure className="group relative w-36 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-cobalt via-violet to-cyan p-[1.5px] shadow-[0_20px_40px_-20px_rgba(40,50,140,0.55)] sm:w-44">
                  <img
                    src={portrait}
                    alt={`Portrait of ${profile.name}`}
                    width={900}
                    height={1001}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-[calc(1rem-1.5px)] object-cover object-[50%_25%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </figure>
                <div>
                  <p className="heading text-2xl font-semibold leading-snug sm:text-[1.75rem]">{about[0]}</p>
                  <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-graphite">
                    {about.slice(1).map((a) => (
                      <p key={a}>{a}</p>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SpotlightCard className="glass h-full rounded-[1.75rem] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cobalt to-violet text-white dark:text-[#0a0c16]">
                <GraduationCap size={20} aria-hidden />
              </span>
              <p className="mt-5 text-sm text-graphite">Education · {profile.education.note}</p>
              <p className="heading mt-1 text-lg font-bold leading-snug">{profile.education.degree}</p>
              <p className="mt-1.5 text-[15px] text-graphite">{profile.education.school}</p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.14}>
            <SpotlightCard className="glass relative h-full overflow-hidden rounded-[1.75rem] p-6">
              <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <MapPin size={20} aria-hidden />
              </span>
              <p className="mt-5 text-sm text-graphite">Based in</p>
              <p className="heading mt-1 text-lg font-bold">{profile.location}</p>
              <p className="mt-1.5 flex items-center gap-2 text-[15px] text-graphite">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
                Available for new roles
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <SpotlightCard className="glass rounded-[1.75rem] p-6 sm:p-8">
              <h3 className="heading flex items-center gap-2 text-xl font-bold">
                <Sparkles size={18} className="text-cobalt" aria-hidden /> Learning now
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {exploring.map((x, i) => {
                  const Icon = EXPLORE_ICONS[i % EXPLORE_ICONS.length]
                  return (
                    <li key={x.area} className="rounded-2xl border border-rule bg-panel-2/50 p-4 transition-colors hover:border-cobalt/50">
                      <Icon size={18} className="text-cobalt" aria-hidden />
                      <p className="mt-3 font-semibold">{x.area}</p>
                      <p className="mt-1 text-sm leading-snug text-graphite">{x.detail}</p>
                    </li>
                  )
                })}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

const SKILL_ICONS: LucideIcon[] = [BrainCircuit, ChartColumn, FlaskConical, Code, Database, Terminal]

function Skills() {
  return (
    <section data-nav="skills" aria-labelledby="skills">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <SectionHeading
          id="skills"
          index="04"
          eyebrow="Toolkit"
          title={
            <>
              Tools of the <span className="serif font-normal text-cobalt">trade</span>
            </>
          }
          intro="Grouped by the job each tool does."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => {
            const Icon = SKILL_ICONS[i % SKILL_ICONS.length]
            return (
              <Reveal key={g.group} delay={0.05 * i}>
                <SpotlightCard className="glass group h-full rounded-[1.75rem] p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-rule bg-panel-2/70 text-cobalt transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-cobalt group-hover:to-violet group-hover:text-white dark:group-hover:text-[#0a0c16]">
                      <Icon size={20} aria-hidden />
                    </span>
                    <h3 className="heading text-lg font-bold capitalize">{g.group}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Contact + footer                                                    */
/* ------------------------------------------------------------------ */

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section data-nav="contact" aria-labelledby="contact">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0b0e1a] px-6 py-16 text-white sm:px-14 sm:py-24">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -left-20 -top-24 h-96 w-96 rounded-full bg-[#4353ff] opacity-50 blur-[100px]" />
              <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#8b5cf6] opacity-50 blur-[100px]" />
              <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#06b6d4] opacity-25 blur-[90px]" />
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
            </div>

            <div className="relative">
              <p className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                <span className="text-[#a5aeff]">05</span>
                <span className="h-px w-6 bg-white/25" />
                Contact
              </p>
              <h2 id="contact" className="display max-w-4xl text-[clamp(2.6rem,7vw,5.4rem)] font-extrabold">
                Let’s build AI that works in the <span className="serif font-normal text-[#c4b5fd]">real world.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg text-white/70">
                I’m looking for AI Engineer, ML Engineer and Data Science Intern roles. The fastest way to reach me is email.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 font-semibold text-[#0b0e1a] shadow-[0_10px_40px_-10px_rgba(139,151,255,0.8)] transition-transform hover:-translate-y-0.5"
                >
                  <Mail size={18} aria-hidden />
                  <span className="break-all">{profile.email}</span>
                  <ArrowUpRight size={17} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:bg-white/10"
                >
                  {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                  <span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-semibold backdrop-blur transition-colors hover:bg-white/10"
                >
                  <LinkedinIcon size={17} /> LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-semibold backdrop-blur transition-colors hover:bg-white/10"
                >
                  <GithubIcon size={17} /> GitHub
                </a>
                <a
                  href={profile.cv}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-semibold backdrop-blur transition-colors hover:bg-white/10"
                >
                  <FileDown size={17} aria-hidden /> Download CV
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-rule/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-graphite sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with React, TypeScript, Tailwind CSS and Motion.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 self-start rounded-full border border-rule px-3 py-1.5 transition-colors hover:border-ink hover:text-ink sm:self-auto">
            <ArrowUp size={14} aria-hidden /> Back to top
          </a>
        </div>
      </footer>
    </section>
  )
}

export default function App() {
  const [theme, toggle] = useTheme()
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[70] focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2"
      >
        Skip to projects
      </a>
      <Background />
      <Header theme={theme} onToggle={toggle} />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Experience />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
