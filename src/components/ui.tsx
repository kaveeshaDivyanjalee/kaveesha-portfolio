import { useRef, type ElementType, type PointerEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/** Fixed decorative backdrop: soft aurora glows, a fading grid and film grain. */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid-lines absolute inset-0" />
      <div
        className="aurora left-[-10%] top-[-15%] h-[38rem] w-[38rem] bg-cobalt"
        style={{ animation: 'float-a 18s ease-in-out infinite' }}
      />
      <div
        className="aurora right-[-12%] top-[5%] h-[32rem] w-[32rem] bg-violet"
        style={{ animation: 'float-b 22s ease-in-out infinite' }}
      />
      <div
        className="aurora bottom-[-20%] left-[30%] h-[28rem] w-[28rem] bg-cyan"
        style={{ animation: 'float-a 26s ease-in-out infinite reverse', opacity: 'calc(var(--glow) * 0.5)' }}
      />
      <div className="noise absolute inset-0" />
    </div>
  )
}

/** Fades and lifts its children into view once, when scrolled into the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'article'
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}

/** A surface whose border and wash light up under the pointer. */
export function SpotlightCard({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  as?: ElementType
}) {
  const ref = useRef<HTMLElement>(null)
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Tag ref={ref} onPointerMove={onMove} className={`spotlight ${className}`}>
      {children}
    </Tag>
  )
}

/** Section title with a small mono eyebrow ("01 / Work"). */
export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  intro,
}: {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  intro?: string
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-graphite">
        <span className="text-cobalt">{index}</span>
        <span className="h-px w-6 bg-rule" />
        {eyebrow}
      </p>
      <h2 id={id} className="heading text-4xl font-bold sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-graphite">{intro}</p>}
    </Reveal>
  )
}

/** Small rounded label used for tech stacks. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-rule bg-panel-2/60 px-3 py-1 text-[13px] text-graphite transition-colors hover:border-cobalt/50 hover:text-ink">
      {children}
    </li>
  )
}
