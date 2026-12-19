import type { Project } from '../data'

// One small mechanism diagram per project, drawn in SVG.
// Colours come from CSS variables so they follow light / dark mode.
// Layout rules: every node is 44px tall (with a subtitle) or 34px (without),
// columns are separated by >= 24px, and arrows stop 3px short of the node they point at.

const W = 360
const H = 214
const NODE_H = 44
const NODE_H_SMALL = 34
const GAP = 3 // space between an arrow tip and the node edge

type Pt = { x: number; y: number }

/**
 * Smooth curve between two points; `dir` picks the axis the curve leaves and arrives along.
 * The curve starts and ends with short straight runs so the arrowhead always sits
 * in line with the stroke (no kink where the curve meets the tip).
 */
const LEAD = 8

function curve(a: Pt, b: Pt, dir: 'h' | 'v' = 'h') {
  if (dir === 'h') {
    if (a.y === b.y) return `M${a.x},${a.y} L${b.x},${b.y}`
    const s = Math.sign(b.x - a.x) || 1
    const a2 = { x: a.x + s * LEAD, y: a.y }
    const b2 = { x: b.x - s * LEAD, y: b.y }
    const mx = (a2.x + b2.x) / 2
    return `M${a.x},${a.y} L${a2.x},${a2.y} C${mx},${a2.y} ${mx},${b2.y} ${b2.x},${b2.y} L${b.x},${b.y}`
  }
  if (a.x === b.x) return `M${a.x},${a.y} L${b.x},${b.y}`
  const s = Math.sign(b.y - a.y) || 1
  const a2 = { x: a.x, y: a.y + s * LEAD }
  const b2 = { x: b.x, y: b.y - s * LEAD }
  const my = (a2.y + b2.y) / 2
  return `M${a.x},${a.y} L${a2.x},${a2.y} C${a2.x},${my} ${b2.x},${my} ${b2.x},${b2.y} L${b.x},${b.y}`
}

function Edge({ from, to, dir = 'h', accent = false, uid }: { from: Pt; to: Pt; dir?: 'h' | 'v'; accent?: boolean; uid: string }) {
  const d = curve(from, to, dir)
  return (
    <g>
      <path
        d={d}
        fill="none"
        className={accent ? 'stroke-[var(--cobalt)]' : 'stroke-[var(--graphite)]'}
        strokeOpacity={accent ? 0.9 : 0.55}
        strokeWidth={1.5}
        strokeLinecap="round"
        markerEnd={`url(#${uid}-${accent ? 'tip-accent' : 'tip'})`}
      />
      {accent && <path d={d} fill="none" className="diagram-flow stroke-[var(--cobalt)]" strokeWidth={1.5} strokeLinecap="round" />}
    </g>
  )
}

function Node({ x, y, w, text, sub, accent = false }: { x: number; y: number; w: number; text: string; sub?: string; accent?: boolean }) {
  const h = sub ? NODE_H : NODE_H_SMALL
  return (
    <g className="diagram-node">
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={11}
        className={accent ? 'fill-[var(--cobalt-soft)] stroke-[var(--cobalt)]' : 'fill-[var(--panel)] stroke-[var(--rule)]'}
        strokeWidth={accent ? 1.5 : 1.2}
      />
      <text
        x={x + w / 2}
        y={y + (sub ? 19 : 21.5)}
        textAnchor="middle"
        className={accent ? 'fill-[var(--cobalt)] text-[12px]' : 'fill-[var(--ink)] text-[12px]'}
        fontWeight={650}
      >
        {text}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + 34} textAnchor="middle" className="fill-[var(--graphite)] text-[10.5px]">
          {sub}
        </text>
      )}
    </g>
  )
}

function Caption({ children }: { children: string }) {
  return (
    <text x={W / 2} y={H - 8} textAnchor="middle" className="fill-[var(--graphite)] text-[11px]">
      {children}
    </text>
  )
}

function Defs({ uid }: { uid: string }) {
  const tip = (id: string, cls: string) => (
    <marker id={`${uid}-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
      <path d="M1,1 L9,5 L1,9 Z" className={cls} />
    </marker>
  )
  return (
    <defs>
      {tip('tip', 'fill-[var(--graphite)] opacity-70')}
      {tip('tip-accent', 'fill-[var(--cobalt)]')}
    </defs>
  )
}

/* ---------------- diagrams ---------------- */

function JobAgent({ uid }: { uid: string }) {
  // Row 1: advert + CV → skill gaps → draft letter   Row 2: PDF ← you review ← fact check
  // "revise" loops from the review back up to the draft
  const w = 88
  const xs = [4, 136, 268]
  const r1 = 14
  const r2 = 116
  const mid1 = r1 + NODE_H / 2
  const mid2 = r2 + NODE_H / 2
  return (
    <>
      <Node x={xs[0]} y={r1} w={w} text="Advert + CV" sub="MCP read_cv" />
      <Node x={xs[1]} y={r1} w={w} text="Skill gaps" sub="MCP + search" />
      <Node x={xs[2]} y={r1} w={w} text="Draft letter" sub="Gemini" accent />
      <Edge uid={uid} from={{ x: xs[0] + w, y: mid1 }} to={{ x: xs[1] - GAP, y: mid1 }} />
      <Edge uid={uid} from={{ x: xs[1] + w, y: mid1 }} to={{ x: xs[2] - GAP, y: mid1 }} />
      <Edge uid={uid} accent dir="v" from={{ x: xs[2] + w / 2 + 14, y: r1 + NODE_H }} to={{ x: xs[2] + w / 2 + 14, y: r2 - GAP }} />

      <Node x={xs[2]} y={r2} w={w} text="Fact check" sub="claims vs CV" accent />
      <Node x={xs[1]} y={r2} w={w} text="You review" sub="interrupt()" accent />
      <Node x={xs[0]} y={r2} w={w} text="PDF letter" sub="approved" />
      <Edge uid={uid} accent from={{ x: xs[2], y: mid2 }} to={{ x: xs[1] + w + GAP, y: mid2 }} />
      <Edge uid={uid} from={{ x: xs[1], y: mid2 }} to={{ x: xs[0] + w + GAP, y: mid2 }} />

      {/* revise loop: review → back to the draft */}
      <Edge uid={uid} dir="v" from={{ x: xs[1] + w / 2 + 20, y: r2 }} to={{ x: xs[2] + 22, y: r1 + NODE_H + GAP }} />
      <text x={xs[1] + w / 2 + 14} y={r2 - 10} textAnchor="end" className="fill-[var(--graphite)] text-[9.5px]" fontWeight={700}>
        revise
      </text>
      <Caption>Nothing is saved until a person approves</Caption>
    </>
  )
}

function Rag({ uid }: { uid: string }) {
  // Row 1: repo → chunks → embeddings   Row 2: report ← LLaMA ← FAISS
  // narrower nodes + wide (46px) gaps so the "top-k" label fits between FAISS and LLaMA
  const w = 88
  const xs = [4, 136, 268]
  const r1 = 14
  const r2 = 116
  const mid1 = r1 + NODE_H / 2
  const mid2 = r2 + NODE_H / 2
  return (
    <>
      <Node x={xs[0]} y={r1} w={w} text="GitHub repo" sub="GitPython" />
      <Node x={xs[1]} y={r1} w={w} text="Code chunks" sub="text splitter" />
      <Node x={xs[2]} y={r1} w={w} text="Embeddings" sub="MiniLM, local" />
      <Edge uid={uid} from={{ x: xs[0] + w, y: mid1 }} to={{ x: xs[1] - GAP, y: mid1 }} />
      <Edge uid={uid} from={{ x: xs[1] + w, y: mid1 }} to={{ x: xs[2] - GAP, y: mid1 }} />
      <Edge uid={uid} dir="v" from={{ x: xs[2] + w / 2, y: r1 + NODE_H }} to={{ x: xs[2] + w / 2, y: r2 - GAP }} />

      <Node x={xs[2]} y={r2} w={w} text="FAISS index" sub="vector search" />
      <Node x={xs[1]} y={r2} w={w} text="LLaMA 3.3" sub="70B on Groq" accent />
      <Node x={xs[0]} y={r2} w={w} text="Report" sub="bugs + fixes" />
      <Edge uid={uid} accent from={{ x: xs[2], y: mid2 }} to={{ x: xs[1] + w + GAP, y: mid2 }} />
      <Edge uid={uid} accent from={{ x: xs[1], y: mid2 }} to={{ x: xs[0] + w + GAP, y: mid2 }} />

      {/* "top-k" label sits in the gap between FAISS and LLaMA, on the arrow */}
      <text x={(xs[1] + w + xs[2]) / 2} y={mid2 - 6} textAnchor="middle" className="fill-[var(--cobalt)] text-[9.5px]" fontWeight={700}>
        top-k
      </text>
      <Caption>Only the relevant chunks reach the model</Caption>
    </>
  )
}

function Churn({ uid }: { uid: string }) {
  const segs = [
    { y: 6, t: 'High risk', s: 'retention offer', a: true },
    { y: 70, t: 'Medium risk', s: 'monitor', a: false },
    { y: 134, t: 'Low risk', s: 'no action', a: false },
  ]
  const cy = 70 + NODE_H / 2
  return (
    <>
      <Node x={4} y={70} w={86} text="Customer" sub="29+ features" />
      <Edge uid={uid} from={{ x: 90, y: cy }} to={{ x: 116 - GAP, y: cy }} />
      <Node x={116} y={70} w={102} text="Random Forest" sub="GridSearchCV" accent />
      {segs.map((s) => (
        <g key={s.t}>
          <Edge uid={uid} accent={s.a} from={{ x: 218, y: cy }} to={{ x: 268 - GAP, y: s.y + NODE_H / 2 }} />
          <Node x={268} y={s.y} w={88} text={s.t} sub={s.s} accent={s.a} />
        </g>
      ))}
      <Caption>Batch CSV or one customer at a time</Caption>
    </>
  )
}

function Fraud({ uid }: { uid: string }) {
  const models = ['Isolation Forest', 'Random Forest', 'Logistic Reg.']
  const ys = [10, 75, 140] // model rows (34px tall)
  const rowY = 70
  const mid = rowY + NODE_H / 2
  // three separate landing points on Decision so arrowheads never stack
  const lands = [mid - 13, mid, mid + 13]
  return (
    <>
      <Node x={4} y={rowY} w={84} text="Transaction" sub="live input" />
      {models.map((m, i) => {
        const my = ys[i] + NODE_H_SMALL / 2
        return (
          <g key={m}>
            <Edge uid={uid} accent={i === 0} from={{ x: 88, y: mid }} to={{ x: 130 - GAP, y: my }} />
            <Node x={130} y={ys[i]} w={104} text={m} accent={i === 0} />
            <Edge uid={uid} accent={i === 0} from={{ x: 234, y: my }} to={{ x: 276 - GAP, y: lands[i] }} />
          </g>
        )
      })}
      <Node x={276} y={rowY} w={80} text="Decision" sub="fraud / legit" accent />
      <Caption>Anomaly detector + supervised classifiers</Caption>
    </>
  )
}

function Budget({ uid }: { uid: string }) {
  const w = 104
  const agents = [
    { x: 4, t: 'Data Collector', s: 'income & expenses' },
    { x: 128, t: 'Chart Agent', s: 'visualises' },
    { x: 252, t: 'Insight Agent', s: 'recommends' },
  ]
  const userX = 128
  const userY = 10
  const agentY = 116
  const linkY = agentY + NODE_H / 2
  return (
    <>
      <Node x={userX} y={userY} w={w} text="User" sub="Flask app" />
      {agents.map((a) => (
        <g key={a.t}>
          <Edge uid={uid} accent dir="v" from={{ x: userX + w / 2, y: userY + NODE_H }} to={{ x: a.x + w / 2, y: agentY - GAP }} />
          <Node x={a.x} y={agentY} w={w} text={a.t} sub={a.s} accent />
        </g>
      ))}
      {/* shared-data links between neighbouring agents */}
      {[agents[0].x + w, agents[1].x + w].map((x1) => (
        <g key={x1}>
          <line x1={x1 + 3} y1={linkY} x2={x1 + 21} y2={linkY} className="stroke-[var(--graphite)]" strokeOpacity={0.6} strokeWidth={1.3} strokeDasharray="2 3" strokeLinecap="round" />
          <circle cx={x1 + 12} cy={linkY} r={2.4} className="fill-[var(--cobalt)]" />
        </g>
      ))}
      <Caption>Each agent owns one job; they share data</Caption>
    </>
  )
}

function Fifa() {
  // Relative RMSE: raw = 100%, clean = 57–70% (a 30–43% reduction)
  const x0 = 64
  const full = 286
  const bar = 22
  return (
    <>
      <text x={8} y={20} className="fill-[var(--graphite)] text-[11px]">
        RMSE relative to raw data (lower is better)
      </text>

      <text x={8} y={56} className="fill-[var(--ink)] text-[12px]" fontWeight={650}>
        Raw
      </text>
      <rect x={x0} y={41} width={full} height={bar} rx={6} className="fill-[var(--rule)]" />
      <text x={x0 + full - 8} y={56} textAnchor="end" className="fill-[var(--graphite)] text-[11px]" fontWeight={600}>
        100%
      </text>

      <text x={8} y={98} className="fill-[var(--ink)] text-[12px]" fontWeight={650}>
        Clean
      </text>
      <rect x={x0} y={83} width={full * 0.7} height={bar} rx={6} className="fill-[var(--amber-soft)] stroke-[var(--amber)]" strokeWidth={1} strokeDasharray="3 2" />
      <rect x={x0} y={83} width={full * 0.57} height={bar} rx={6} className="fill-[var(--amber)]" />
      <text x={x0 + full * 0.57 - 8} y={98} textAnchor="end" className="fill-[var(--panel)] text-[11px]" fontWeight={700}>
        57%
      </text>
      <text x={x0 + full * 0.7 + 8} y={98} className="fill-[var(--amber)] text-[11px]" fontWeight={650}>
        to 70%
      </text>

      <line x1={8} y1={126} x2={W - 10} y2={126} className="stroke-[var(--rule)]" strokeWidth={1} />

      <text x={8} y={152} className="fill-[var(--graphite)] text-[11px]">
        Paired t-test on R²
      </text>
      <text x={W - 10} y={152} textAnchor="end" className="fill-[var(--amber)] text-[12px]" fontWeight={700}>
        p = 2.57 × 10<tspan dy={-5} className="text-[8.5px]">−10</tspan>
      </text>
      <text x={8} y={178} className="fill-[var(--graphite)] text-[11px]">
        Effect size (Hedges g)
      </text>
      <text x={W - 10} y={178} textAnchor="end" className="fill-[var(--amber)] text-[12px]" fontWeight={700}>
        9.84
      </text>
      <Caption>Every model improved after preprocessing</Caption>
    </>
  )
}


function MediVoice({ uid }: { uid: string }) {
  const w = 88
  const xs = [4, 136, 268]
  const r1 = 14
  const r2 = 116
  const mid1 = r1 + NODE_H / 2
  const mid2 = r2 + NODE_H / 2
  return (
    <>
      <Node x={xs[0]} y={r1} w={w} text="Patient speaks" sub="EN / SI / TA" />
      <Node x={xs[1]} y={r1} w={w} text="Speech to text" sub="Whisper int8" />
      <Node x={xs[2]} y={r1} w={w} text="Gemini agent" sub="function calling" accent />
      <Edge uid={uid} from={{ x: xs[0] + w, y: mid1 }} to={{ x: xs[1] - GAP, y: mid1 }} />
      <Edge uid={uid} from={{ x: xs[1] + w, y: mid1 }} to={{ x: xs[2] - GAP, y: mid1 }} />
      <Edge uid={uid} accent dir="v" from={{ x: xs[2] + w / 2, y: r1 + NODE_H }} to={{ x: xs[2] + w / 2, y: r2 - GAP }} />

      <Node x={xs[2]} y={r2} w={w} text="Booking tools" sub="SQLite" accent />
      <Node x={xs[1]} y={r2} w={w} text="Confirm" sub="two-step" />
      <Node x={xs[0]} y={r2} w={w} text="Voice reply" sub="own language" />
      <Edge uid={uid} accent from={{ x: xs[2], y: mid2 }} to={{ x: xs[1] + w + GAP, y: mid2 }} />
      <Edge uid={uid} from={{ x: xs[1], y: mid2 }} to={{ x: xs[0] + w + GAP, y: mid2 }} />
      <text x={(xs[1] + w + xs[2]) / 2} y={mid1 - 6} textAnchor="middle" className="fill-[var(--cobalt)] text-[9.5px]" fontWeight={700}>
        intent
      </text>
      <Caption>Falls back to a local Qwen3 model if the cloud fails</Caption>
    </>
  )
}

function Dwbi({ uid }: { uid: string }) {
  const w = 88
  const xs = [4, 136, 268]
  const r1 = 14
  const r2 = 116
  const mid1 = r1 + NODE_H / 2
  const mid2 = r2 + NODE_H / 2
  return (
    <>
      <Node x={xs[0]} y={r1} w={w} text="3 sources" sub="CSV, SQL, Excel" />
      <Node x={xs[1]} y={r1} w={w} text="SSIS ETL" sub="8 packages" accent />
      <Node x={xs[2]} y={r1} w={w} text="Star schema" sub="SQL Server DW" accent />
      <Edge uid={uid} from={{ x: xs[0] + w, y: mid1 }} to={{ x: xs[1] - GAP, y: mid1 }} />
      <Edge uid={uid} accent from={{ x: xs[1] + w, y: mid1 }} to={{ x: xs[2] - GAP, y: mid1 }} />
      <Edge uid={uid} accent dir="v" from={{ x: xs[2] + w / 2, y: r1 + NODE_H }} to={{ x: xs[2] + w / 2, y: r2 - GAP }} />

      <Node x={xs[2]} y={r2} w={w} text="SSAS cube" sub="hierarchies" />
      <Node x={xs[1]} y={r2} w={w} text="Excel OLAP" sub="slice, dice" />
      <Node x={xs[0]} y={r2} w={w} text="Power BI" sub="4 reports" accent />
      <Edge uid={uid} from={{ x: xs[2], y: mid2 }} to={{ x: xs[1] + w + GAP, y: mid2 }} />
      <Edge uid={uid} accent from={{ x: xs[1], y: mid2 }} to={{ x: xs[0] + w + GAP, y: mid2 }} />
      <Caption>4.6M+ rows from three data sources</Caption>
    </>
  )
}

function Campus({ uid }: { uid: string }) {
  const w = 88
  const xs = [4, 136, 268]
  const r1 = 14
  const r2 = 116
  const mid1 = r1 + NODE_H / 2
  const mid2 = r2 + NODE_H / 2
  return (
    <>
      <Node x={xs[0]} y={r1} w={w} text="Student" sub="searches slots" />
      <Node x={xs[1]} y={r1} w={w} text="Conflict check" sub="real time" accent />
      <Node x={xs[2]} y={r1} w={w} text="Booking" sub="pending" />
      <Edge uid={uid} from={{ x: xs[0] + w, y: mid1 }} to={{ x: xs[1] - GAP, y: mid1 }} />
      <Edge uid={uid} accent from={{ x: xs[1] + w, y: mid1 }} to={{ x: xs[2] - GAP, y: mid1 }} />
      <Edge uid={uid} dir="v" from={{ x: xs[2] + w / 2, y: r1 + NODE_H }} to={{ x: xs[2] + w / 2, y: r2 - GAP }} />

      <Node x={xs[2]} y={r2} w={w} text="Admin" sub="approves" />
      <Node x={xs[1]} y={r2} w={w} text="QR code" sub="per booking" />
      <Node x={xs[0]} y={r2} w={w} text="Check-in" sub="staff PIN" accent />
      <Edge uid={uid} from={{ x: xs[2], y: mid2 }} to={{ x: xs[1] + w + GAP, y: mid2 }} />
      <Edge uid={uid} accent from={{ x: xs[1], y: mid2 }} to={{ x: xs[0] + w + GAP, y: mid2 }} />
      <Caption>Students cannot check themselves in</Caption>
    </>
  )
}

function Recommender({ uid }: { uid: string }) {
  const w = 88
  const xs = [4, 136, 268]
  const r1 = 14
  const r2 = 116
  const mid1 = r1 + NODE_H / 2
  const mid2 = r2 + NODE_H / 2
  return (
    <>
      <Node x={xs[0]} y={r1} w={w} text="Amazon ratings" sub="Electronics" />
      <Node x={xs[1]} y={r1} w={w} text="SVD model" sub="matrix factor." accent />
      <Node x={xs[2]} y={r1} w={w} text="Top-N picks" sub="per user" />
      <Edge uid={uid} from={{ x: xs[0] + w, y: mid1 }} to={{ x: xs[1] - GAP, y: mid1 }} />
      <Edge uid={uid} accent from={{ x: xs[1] + w, y: mid1 }} to={{ x: xs[2] - GAP, y: mid1 }} />
      <Edge uid={uid} accent dir="v" from={{ x: xs[2] + w / 2, y: r1 + NODE_H }} to={{ x: xs[2] + w / 2, y: r2 - GAP }} />

      <Node x={xs[2]} y={r2} w={w} text="Gradio app" sub="login + images" />
      <Node x={xs[1]} y={r2} w={w} text="Like / dislike" sub="feedback" accent />
      <Node x={xs[0]} y={r2} w={w} text="SQLite" sub="users + feedback" />
      <Edge uid={uid} accent from={{ x: xs[2], y: mid2 }} to={{ x: xs[1] + w + GAP, y: mid2 }} />
      <Edge uid={uid} from={{ x: xs[1], y: mid2 }} to={{ x: xs[0] + w + GAP, y: mid2 }} />
      <Caption>Collaborative filtering, evaluated with RMSE</Caption>
    </>
  )
}

const DESCRIPTIONS: Record<Project['id'], string> = {
  jobagent: 'Diagram: the agent reads the job advert and CV through an MCP server, finds skill gaps, drafts a letter with Gemini and fact-checks it against the CV; a person reviews it, can send it back for revision, and only an approved letter becomes a PDF.',
  rag: 'Diagram: a GitHub repo is split into chunks, embedded locally, stored in FAISS; the top matching chunks go to LLaMA 3.3 on Groq, which writes the report.',
  churn: 'Diagram: customer features go into a tuned Random Forest, which sorts customers into high, medium and low churn risk.',
  fraud: 'Diagram: a transaction is scored by Isolation Forest, Random Forest and Logistic Regression, which together produce a fraud decision.',
  budget: 'Diagram: the user talks to three agents, a data collector, a chart agent and an insight agent, which share data.',
  medivoice: 'Diagram: a patient speaks in English, Sinhala or Tamil; Whisper turns speech into text; a Gemini agent picks the intent and calls booking tools on SQLite; after a two-step confirmation the agent replies by voice in the patient\'s language.',
  dwbi: 'Diagram: data from CSV, SQL Server and Excel goes through 8 SSIS ETL packages into a star-schema warehouse, then into an SSAS cube, explored in Excel OLAP and reported in 4 Power BI reports.',
  campus: 'Diagram: a student searches for a slot, a real-time conflict check runs, the booking waits for admin approval, an approved booking gets a QR code, and check-in needs a staff PIN.',
  recommender: 'Diagram: Amazon Electronics ratings train an SVD model that gives top-N picks per user in a Gradio app; likes and dislikes are saved to SQLite.',
  fifa: 'Chart: after preprocessing, RMSE fell to 57 to 70 percent of the raw-data value. Paired t-test p equals 2.57 times ten to the minus ten; Hedges g 9.84.',
}

export default function ProjectDiagram({ id }: { id: Project['id'] }) {
  const uid = `dg-${id}`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full font-sans" role="img" aria-label={DESCRIPTIONS[id]}>
      <Defs uid={uid} />
      {id === 'jobagent' && <JobAgent uid={uid} />}
      {id === 'rag' && <Rag uid={uid} />}
      {id === 'churn' && <Churn uid={uid} />}
      {id === 'fraud' && <Fraud uid={uid} />}
      {id === 'budget' && <Budget uid={uid} />}
      {id === 'fifa' && <Fifa />}
      {id === 'medivoice' && <MediVoice uid={uid} />}
      {id === 'dwbi' && <Dwbi uid={uid} />}
      {id === 'campus' && <Campus uid={uid} />}
      {id === 'recommender' && <Recommender uid={uid} />}
    </svg>
  )
}
