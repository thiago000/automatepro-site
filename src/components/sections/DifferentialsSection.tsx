// src/components/home/DifferentialsSection.tsx
import { useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  Rocket,
  BrainCircuit,
  LineChart,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Award,
} from 'lucide-react'
import { cn } from '../../lib/utils'

// ─── DATA ─────────────────────────────────────────────────────────────────────

interface Differential {
  id: string
  number: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  tagline: string
  description: string
  stat: string
  statLabel: string
  bullets: string[]
  accent: string
  accentBg: string
  accentBorder: string
  accentGlow: string
  dotRgb: string
  /** Bento grid span: 'wide' = col-span-2, 'tall' = row-span-2, 'normal' */
  size: 'wide' | 'tall' | 'normal'
}

const differentials: Differential[] = [
  {
    id: 'implantacao',
    number: '01',
    icon: Rocket,
    title: 'Rápida Implantação',
    tagline: 'Em semanas, não meses',
    description:
      'Nosso método de sprints curtos com validações constantes garante que você veja resultados reais em 2 a 6 semanas — não meses. Sem longos projetos que nunca terminam.',
    stat: '≤6',
    statLabel: 'semanas para ir ao ar',
    bullets: [
      'Sprints de 1–2 semanas com demos ao vivo',
      'Metodologia ágil adaptada para automação',
      'Sem dependência de TI interna para começar',
    ],
    accent: 'text-gold-400',
    accentBg: 'bg-gold-500/10',
    accentBorder: 'border-gold-500/25',
    accentGlow: '212,168,67',
    dotRgb: '212,168,67',
    size: 'wide',
  },
  {
    id: 'ia-ponta',
    number: '02',
    icon: BrainCircuit,
    title: 'IA de Ponta',
    tagline: 'Claude AI + stack moderna',
    description:
      'Utilizamos Claude (Anthropic), a LLM mais capaz para tarefas complexas de raciocínio, combinada com Python, RPA e Lovable para criar soluções que realmente entendem seu negócio.',
    stat: 'Claude',
    statLabel: 'Anthropic — LLM líder',
    bullets: [
      'Claude AI para tarefas cognitivas complexas',
      'Integração com seus sistemas via API',
      'Modelos fine-tuned para seu vocabulário',
    ],
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/25',
    accentGlow: '16,185,129',
    dotRgb: '16,185,129',
    size: 'tall',
  },
  {
    id: 'roi',
    number: '03',
    icon: LineChart,
    title: 'ROI Mensurável',
    tagline: 'Números, não promessas',
    description:
      'Cada projeto começa com métricas-base: quanto tempo você gasta hoje, quantos erros ocorrem, qual o custo operacional. E termina com os mesmos números — para provar o retorno.',
    stat: '80%',
    statLabel: 'redução média de retrabalho',
    bullets: [
      'Baseline de métricas antes de começar',
      'Dashboard de resultados em tempo real',
      'Relatório de ROI mensal para a diretoria',
    ],
    accent: 'text-sky-400',
    accentBg: 'bg-sky-500/10',
    accentBorder: 'border-sky-500/25',
    accentGlow: '14,165,233',
    dotRgb: '14,165,233',
    size: 'normal',
  },
  {
    id: 'governanca',
    number: '04',
    icon: ShieldCheck,
    title: 'Governança & Auditoria',
    tagline: 'Rastreável, seguro, confiável',
    description:
      'Toda automação é construída com logs completos, trilha de auditoria e controles de acesso. Você sabe o que o sistema fez, quando e por quê — essencial para compliance e certificações.',
    stat: '100%',
    statLabel: 'rastreabilidade das ações',
    bullets: [
      'Logs imutáveis de todas as operações',
      'Conformidade com LGPD e normas setoriais',
      'Controle de acesso granular por função',
    ],
    accent: 'text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/25',
    accentGlow: '168,85,247',
    dotRgb: '168,85,247',
    size: 'normal',
  },
]

// ─── SCANLINE ANIMATION ───────────────────────────────────────────────────────

function ScanLineEffect({ dotRgb }: { dotRgb: string }) {
  return (
    <motion.div
      className="absolute inset-x-0 h-16 pointer-events-none opacity-0 group-hover:opacity-100"
      style={{
        background: `linear-gradient(180deg, transparent 0%, rgba(${dotRgb},0.06) 50%, transparent 100%)`,
      }}
      animate={{ top: ['-20%', '120%'] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
    />
  )
}

// ─── DIFFERENTIAL CARD ────────────────────────────────────────────────────────

function DifferentialCard({
  diff,
  index,
}: {
  diff: Differential
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = diff.icon

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 200, damping: 25 })
  const springY = useSpring(mouseY, { stiffness: 200, damping: 25 })

  // Spotlight effect that follows mouse
  const spotlightX = useTransform(springX, (v) => `${v}%`)
  const spotlightY = useTransform(springY, (v) => `${v}%`)

  function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100)
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100)
  }

  function handleLeave() {
    mouseX.set(50)
    mouseY.set(50)
  }

  const isWide = diff.size === 'wide'
  const isTall = diff.size === 'tall'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className={cn(
        'group relative overflow-hidden rounded-2xl',
        'border transition-all duration-350',
        'bg-navy-800/70 backdrop-blur-sm',
        diff.accentBorder,
        'hover:-translate-y-1',
        isWide  && 'sm:col-span-2',
        isTall  && 'sm:row-span-2',
      )}
    >
      {/* Mouse spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 200px at ${spotlightX} ${spotlightY}, rgba(${diff.dotRgb},0.08) 0%, transparent 100%)`,
        }}
      />

      {/* Scan line */}
      <ScanLineEffect dotRgb={diff.dotRgb} />

      {/* Top accent bar */}
      <div
        className="absolute inset-x-0 top-0 h-0.5 opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, rgba(${diff.dotRgb},0.7), transparent)` }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className={cn('relative flex flex-col h-full', isWide ? 'p-7 sm:p-8' : 'p-6 sm:p-7')}>
        {/* Top row */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className={cn(
              'flex items-center justify-center w-11 h-11 rounded-xl border',
              diff.accentBg, diff.accentBorder
            )}>
              <Icon className={cn('w-5.5 h-5.5', diff.accent)} />
            </div>
          </div>

          <span
            className="font-mono text-4xl font-black leading-none tracking-tighter opacity-[0.08] group-hover:opacity-[0.14] transition-opacity duration-300"
            style={{ color: `rgb(${diff.dotRgb})` }}
            aria-hidden="true"
          >
            {diff.number}
          </span>
        </div>

        {/* Stat block — hero number */}
        <div className="mb-4">
          <div className={cn('text-3xl sm:text-4xl font-extrabold font-mono leading-none', diff.accent)}>
            {diff.stat}
          </div>
          <div className="text-xs text-slate-500 font-medium mt-0.5">{diff.statLabel}</div>
        </div>

        {/* Title & tagline */}
        <div className="mb-3">
          <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{diff.title}</h3>
          <p className={cn('text-sm font-medium mt-0.5', diff.accent)}>{diff.tagline}</p>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">
          {diff.description}
        </p>

        {/* Divider */}
        <div className={cn('h-px mb-4', diff.accentBg, 'opacity-40')} />

        {/* Bullets */}
        <ul className="space-y-2">
          {diff.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-xs text-slate-400">
              <ArrowRight className={cn('w-3.5 h-3.5 flex-shrink-0 mt-px', diff.accent, 'opacity-80')} />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────

function SectionHeader() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div ref={ref} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-14">
      <div className="max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25"
        >
          <Award className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
            Por que AutomatizeMe
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.07 }}
          className="text-3xl sm:text-4xl font-extrabold text-white leading-tight"
        >
          O que nos torna{' '}
          <span
            style={{
              backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            diferentes
          </span>
        </motion.h2>
      </div>

      <motion.a
        href="/diagnostico"
        initial={{ opacity: 0, x: 16 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.45, delay: 0.18 }}
        className={cn(
          'group inline-flex items-center gap-2 px-5 py-3 rounded-xl flex-shrink-0',
          'bg-gradient-to-r from-gold-500 to-gold-300 text-navy-900',
          'font-bold text-sm shadow-gold hover:shadow-gold-lg',
          'transition-all duration-250 hover:brightness-105'
        )}
      >
        <Sparkles className="w-4 h-4" />
        Comprovar na prática
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </motion.a>
    </div>
  )
}

// ─── DIFFERENTIALS SECTION ────────────────────────────────────────────────────

export function DifferentialsSection() {
  return (
    <section
      className="relative overflow-hidden bg-navy-950 py-20 sm:py-28"
      aria-label="Diferenciais da AutomatizeMe"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Subtle diagonal stripes */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="diag" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="40" stroke="#94A3B8" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diag)" />
        </svg>

        {/* Glow blobs */}
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-gold-500/[0.04] blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 rounded-full bg-emerald-500/[0.04] blur-[100px]" />
      </div>

      <div className="relative max-w-layout mx-auto px-4 sm:px-6">
        <SectionHeader />

        {/*
          Bento grid:
          Mobile: single column
          Tablet: 2 columns, normal flow
          Desktop: 3-column bento
            [wide  (col 1-2)] [tall  (col 3, rows 1-2)]
            [normal (col 1)]  [normal (col 2)]
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 auto-rows-auto">
          {differentials.map((diff, i) => (
            <DifferentialCard key={diff.id} diff={diff} index={i} />
          ))}
        </div>

        {/* Bottom trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={cn(
            'mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10',
            'py-6 px-6 rounded-2xl',
            'bg-navy-800/40 border border-navy-700/40'
          )}
        >
          {[
            { label: 'Sem lock-in de fornecedor', detail: 'O código é seu' },
            { label: 'Implantação no seu ambiente', detail: 'Cloud ou on-premise' },
            { label: 'Dados nunca saem da empresa', detail: 'LGPD compliant' },
            { label: 'Suporte em português', detail: 'Time 100% nacional' },
          ].map(({ label, detail }) => (
            <div key={label} className="flex flex-col items-center text-center gap-0.5">
              <span className="text-xs font-bold text-slate-300">{label}</span>
              <span className="text-2xs text-slate-600">{detail}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default DifferentialsSection
