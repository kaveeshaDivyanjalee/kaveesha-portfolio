import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'

// The hero's one orchestrated moment: a recruiter asks an agent a question,
// the agent plans, calls tools against this portfolio, then answers.

type Step =
  | { kind: 'query'; text: string }
  | { kind: 'plan'; text: string }
  | { kind: 'tool'; call: string; result: string }
  | { kind: 'answer'; text: string }

const STEPS: Step[] = [
  { kind: 'query', text: 'Who can build our AI agents and RAG features?' },
  { kind: 'plan', text: 'search experience, then projects, then verify with metrics' },
  { kind: 'tool', call: 'search_experience("AI agents")', result: 'AI Engineer Intern, SLT Digital Lab (n8n, FastAPI)' },
  { kind: 'tool', call: 'search_projects("RAG OR multi-agent")', result: '2 matches, 1 live demo' },
  { kind: 'tool', call: 'get_metrics("churn_model")', result: 'accuracy 93.48%, ROC-AUC 0.963' },
  {
    kind: 'answer',
    text: 'Kaveesha Divyanjalee. She has shipped agent workflows in an industry team, built a RAG code analyzer you can try today, and backs her models with honest evaluation.',
  },
]

const STEP_DELAY = 650
const CHAR_DELAY = 16

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function AgentTrace() {
  const [visible, setVisible] = useState(0) // how many steps are shown
  const [typed, setTyped] = useState(0) // characters of the answer typed so far
  const [run, setRun] = useState(0)
  const timers = useRef<number[]>([])

  const answer = STEPS[STEPS.length - 1] as Extract<Step, { kind: 'answer' }>
  const done = visible === STEPS.length && typed >= answer.text.length

  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []

    if (prefersReducedMotion()) {
      setVisible(STEPS.length)
      setTyped(answer.text.length)
      return
    }

    setVisible(0)
    setTyped(0)
    STEPS.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setVisible(i + 1), 400 + i * STEP_DELAY))
    })
    const answerStart = 400 + (STEPS.length - 1) * STEP_DELAY + 150
    for (let c = 1; c <= answer.text.length; c++) {
      timers.current.push(window.setTimeout(() => setTyped(c), answerStart + c * CHAR_DELAY))
    }
    return () => timers.current.forEach(clearTimeout)
  }, [run, answer.text.length])

  const progress = Math.round((Math.min(visible, STEPS.length - 1) / (STEPS.length - 1)) * 100)

  return (
    <div className="relative">
      {/* glow behind the window */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cobalt via-violet to-cyan opacity-30 blur-3xl dark:opacity-40"
      />
      <figure
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cobalt/60 via-white/10 to-violet/60 p-px shadow-[0_40px_80px_-30px_rgba(40,50,140,0.6)]"
        aria-label="Animated example: an AI agent answering a recruiter's question using this portfolio"
      >
        <div className="rounded-[15px] bg-trace font-mono text-[12.5px] leading-relaxed text-trace-ink sm:text-[13px]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="text-trace-dim">recruiter-agent</span>
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-trace-dim/80">run {run + 1}</span>
            </div>
            <button
              type="button"
              onClick={() => setRun((r) => r + 1)}
              disabled={!done}
              className="flex items-center gap-1.5 rounded-md px-2 py-1 text-trace-dim transition-colors hover:bg-white/5 hover:text-trace-ink disabled:opacity-0"
            >
              <RotateCcw size={13} aria-hidden />
              Replay
            </button>
          </div>

          <ol className="min-h-[340px] space-y-3.5 px-4 py-5 sm:min-h-[310px] sm:px-5" aria-live="polite">
            {STEPS.slice(0, visible).map((step, i) => (
              <li key={`${run}-${i}`} className="animate-[fadeIn_.3s_ease-out]">
                {step.kind === 'query' && (
                  <p>
                    <span className="mr-2 rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-trace-dim">user</span>
                    <span className="text-white">{step.text}</span>
                  </p>
                )}
                {step.kind === 'plan' && (
                  <p className="text-trace-dim">
                    <span className="mr-2 rounded bg-[#f0b45a]/15 px-1.5 py-0.5 text-[11px] text-[#f0b45a]">plan</span>
                    {step.text}
                  </p>
                )}
                {step.kind === 'tool' && (
                  <div>
                    <p>
                      <span className="mr-2 rounded bg-[#8b97ff]/15 px-1.5 py-0.5 text-[11px] text-[#a5aeff]">call</span>
                      {step.call}
                    </p>
                    <p className="mt-1 pl-[3.1rem] text-trace-dim">
                      <span className="text-[#7ee0a8]">✓</span> {step.result}
                    </p>
                  </div>
                )}
                {step.kind === 'answer' && (
                  <p className="mt-1 rounded-xl border border-[#8b97ff]/30 bg-gradient-to-br from-[#8b97ff]/15 to-[#b794ff]/5 p-3.5 font-sans text-[15px] leading-snug text-white sm:text-base">
                    <span className={done ? '' : 'caret'}>{step.text.slice(0, typed)}</span>
                  </p>
                )}
              </li>
            ))}
          </ol>

          <div className="flex items-center gap-3 border-t border-white/10 px-4 py-2.5 text-[11px] text-trace-dim">
            <span className={`h-1.5 w-1.5 rounded-full ${done ? 'bg-[#7ee0a8]' : 'animate-pulse bg-[#f0b45a]'}`} aria-hidden />
            <span>{done ? 'completed' : 'thinking…'}</span>
            <span className="ml-auto h-1 w-24 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <span
                className="block h-full rounded-full bg-gradient-to-r from-[#8b97ff] to-[#b794ff] transition-[width] duration-500"
                style={{ width: `${done ? 100 : progress}%` }}
              />
            </span>
          </div>
        </div>
        <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
      </figure>
    </div>
  )
}
