// src/components/home/HeroSection.tsx
import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp,
  Clock,
  BarChart3,
  ChevronDown,
} from 'lucide-react'
import { cn } from '../../lib/utils'

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────

function AnimatedCounter({
  target,
  suffix = '',
  prefix = '',
  duration = 1.8,
}: {
  target: number
  suffix?: string
  prefix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [displayed, setDisplayed] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const startTime = performance.now()
    const step = (now: number) => {
      const elapsed = (now - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.round(eased * target)
      setDisplayed(start)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isInView, target, duration])

  return (
    <span ref={ref}>
      {prefix}
      {displayed}
      {suffix}
    </span>
  )
}

// ─── METRIC CARD ─────────────────────────────────────────────────────────────

interface MetricProps {
  icon: React.ComponentType<{ className?: string }>
  value: string | React.ReactNode
  label: string
  sublabel?: string
  delay?: number
  accent?: 'gold' | 'sky' | 'emerald' | 'rose'
}

function MetricCard({ icon: Icon, value, label, sublabel, delay = 0, accent = 'gold' }: MetricProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  const accentMap = {
    gold:    { icon: 'text-gold-400',    border: 'border-gold-500/20',    glow: 'from-gold-500/8' },
    sky:     { icon: 'text-sky-400',     border: 'border-sky-500/20',     glow: 'from-sky-500/8'  },
    emerald: { icon: 'text-emerald-400', border: 'border-emerald-500/20', glow: 'from-emerald-500/8' },
    rose:    { icon: 'text-rose-400',    border: 'border-rose-500/20',    glow: 'from-rose-500/8' },
  }
  const a = accentMap[accent]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'relative group overflow-hidden',
        'flex flex-col gap-2 p-4 sm:p-5 rounded-2xl',
        'bg-navy-800/70 border', a.border,
        'backdrop-blur-sm',
        'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-md'
      )}
    >
      {/* Glow bg */}
      <div className={cn('absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-400', a.glow, 'to-transparent')} />

      <div className={cn('relative flex items-center justify-center w-9 h-9 rounded-xl bg-navy-700/80 border', a.border)}>
        <Icon className={cn('w-4.5 h-4.5', a.icon)} />
      </div>

      <div className="relative">
        <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono leading-none tracking-tight">
          {value}
        </div>
        <div className="text-sm font-semibold text-slate-300 mt-1">{label}</div>
        {sublabel && <div className="text-xs text-slate-500 mt-0.5">{sublabel}</div>}
      </div>
    </motion.div>
  )
}

// ─── WORD REVEAL ─────────────────────────────────────────────────────────────

function WordReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(' ')
  return (
    <span className={cn('inline-flex flex-wrap gap-x-[0.3em]', className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.55,
            delay: delay + i * 0.07,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

// ─── TECH PILL ────────────────────────────────────────────────────────────────

function TechPill({ label, color = 'slate' }: { label: string; color?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full',
      'text-xs font-mono font-semibold border',
      'transition-colors duration-200',
      color
    )}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {label}
    </span>
  )
}

// ─── SVG GRID BACKGROUND ─────────────────────────────────────────────────────

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Base grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#94A3B8" strokeWidth="0.8" />
          </pattern>
          <radialGradient id="grid-fade" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="grid-mask">
            <rect width="100%" height="100%" fill="url(#grid-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" mask="url(#grid-mask)" />
      </svg>

      {/* Dot accent layer */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-dots" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="1.2" fill="#D4A843" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dots)" />
      </svg>

      {/* Radial glow — center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gold-500/[0.06] blur-[120px]" />
      {/* Right teal accent */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-sky-500/[0.05] blur-[100px]" />
      {/* Bottom left */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-emerald-500/[0.04] blur-[80px]" />

      {/* Diagonal scan line */}
      <motion.div
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent"
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
      />

      {/* Floating nodes */}
      {[
        { x: '8%',  y: '20%', delay: 0 },
        { x: '88%', y: '15%', delay: 1.2 },
        { x: '15%', y: '75%', delay: 2.4 },
        { x: '82%', y: '70%', delay: 0.6 },
        { x: '50%', y: '88%', delay: 1.8 },
      ].map((node, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-gold-400/50"
          style={{ left: node.x, top: node.y }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.6, 1] }}
          transition={{ duration: 3, delay: node.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Connecting lines between nodes (SVG) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <line x1="8%" y1="20%" x2="88%" y2="15%" stroke="#D4A843" strokeWidth="0.8" strokeDasharray="4 8" />
        <line x1="88%" y1="15%" x2="82%" y2="70%" stroke="#0EA5E9" strokeWidth="0.8" strokeDasharray="4 8" />
        <line x1="15%" y1="75%" x2="50%" y2="88%" stroke="#10B981" strokeWidth="0.8" strokeDasharray="4 8" />
      </svg>
    </div>
  )
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const parallaxY  = useTransform(scrollYProgress, [0, 1], [0, 80])
  const fadeOut    = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const metrics: MetricProps[] = [
    {
      icon: Zap,
      value: <AnimatedCounter target={14} suffix="" />,
      label: 'Soluções prontas',
      sublabel: 'Treinamento, Automação e IA',
      delay: 0.3,
      accent: 'gold',
    },
    {
      icon: TrendingUp,
      value: <><AnimatedCounter target={80} suffix="%" /></>,
      label: 'Redução de retrabalho',
      sublabel: 'Média entre nossos clientes',
      delay: 0.4,
      accent: 'emerald',
    },
    {
      icon: Clock,
      value: 'Semanas',
      label: 'Para implantação',
      sublabel: 'Não meses — entregamos rápido',
      delay: 0.5,
      accent: 'sky',
    },
    {
      icon: BarChart3,
      value: 'ROI',
      label: 'Mensurável',
      sublabel: 'Métricas claras desde o dia 1',
      delay: 0.6,
      accent: 'rose',
    },
  ]

  const techPills = [
    { label: 'Claude AI',  color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/8'  },
    { label: 'Python',     color: 'text-sky-400 border-sky-500/30 bg-sky-500/8'               },
    { label: 'Lovable',    color: 'text-gold-400 border-gold-500/30 bg-gold-500/8'            },
    { label: 'RPA',        color: 'text-amber-400 border-amber-500/30 bg-amber-500/8'         },
    { label: 'n8n',        color: 'text-purple-400 border-purple-500/30 bg-purple-500/8'      },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden bg-navy-900"
      aria-label="Hero — AutomatizeMe"
    >
      <GridBackground />

      {/* Content */}
      <motion.div
        style={{ y: parallaxY, opacity: fadeOut }}
        className="relative max-w-layout mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Main copy ─────────────────────────────────────────── */}
          <div>

            {/* Eyebrow pill */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                IA & Automação para Empresas B2B
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight mb-6">
              {/* Line 1 — white */}
              <span className="block text-white">
                <WordReveal text="Transforme processos" delay={0.05} />
              </span>
              {/* Line 2 — gold gradient */}
              <span
                className="block"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 45%, #D4A843 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                <WordReveal text="manuais em fluxos" delay={0.22} />
              </span>
              {/* Line 3 — white */}
              <span className="block text-white">
                <WordReveal text="inteligentes." delay={0.39} />
              </span>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-lg mb-4"
            >
              Somos especializados em{' '}
              <span className="text-slate-200 font-medium">automação inteligente de processos</span>{' '}
              e treinamentos em IA para médias e grandes empresas com operacional sufocado por burocracia.
            </motion.p>

            {/* Tech pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.78, duration: 0.5 }}
              className="flex flex-wrap gap-2 mb-10"
            >
              {techPills.map(({ label, color }) => (
                <TechPill key={label} label={label} color={color} />
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.88, duration: 0.45 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              {/* Primary CTA */}
              <Link
                to="/catalogo"
                className={cn(
                  'group relative flex items-center justify-center gap-2.5',
                  'px-6 py-4 rounded-xl overflow-hidden',
                  'bg-gradient-to-r from-gold-500 to-gold-300',
                  'text-navy-900 font-bold text-base',
                  'shadow-gold hover:shadow-gold-lg',
                  'transition-all duration-300 hover:brightness-105',
                  'active:scale-[0.98]'
                )}
              >
                {/* Shimmer overlay */}
                <span className="absolute inset-0 bg-shimmer bg-[length:200%_100%] animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Zap className="relative w-4.5 h-4.5 fill-navy-900" />
                <span className="relative">Ver catálogo de soluções</span>
                <ArrowRight className="relative w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              {/* Secondary CTA */}
              <Link
                to="/diagnostico"
                className={cn(
                  'group flex items-center justify-center gap-2.5',
                  'px-6 py-4 rounded-xl',
                  'bg-navy-800/60 backdrop-blur-sm',
                  'border border-navy-500 hover:border-gold-500/40',
                  'text-slate-200 hover:text-white font-semibold text-base',
                  'transition-all duration-250',
                )}
              >
                <Sparkles className="w-4 h-4 text-gold-400 group-hover:text-gold-300 transition-colors" />
                Diagnóstico gratuito
                <span className="text-xs font-normal text-slate-500 group-hover:text-slate-400 transition-colors">
                  · 30 min
                </span>
              </Link>
            </motion.div>

            {/* Social proof micro-text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.4 }}
              className="mt-5 text-xs text-slate-600"
            >
              Sem compromisso · Resposta em até 4h · Especialista dedicado
            </motion.p>
          </div>

          {/* ── RIGHT: Metrics grid ──────────────────────────────────────── */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-3">
            {metrics.map((m, i) => (
              <MetricCard key={i} {...m} />
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 hidden sm:flex"
          aria-hidden="true"
        >
          <span className="text-2xs text-slate-600 font-medium tracking-wider uppercase">Explorar</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-slate-600" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-navy-900 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-navy-600/60 to-transparent" />
    </section>
  )
}

export default HeroSection
