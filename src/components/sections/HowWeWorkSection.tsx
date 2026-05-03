// src/components/home/HowWeWorkSection.tsx
import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Search,
  FileText,
  Code2,
  Rocket,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  Settings2,
} from 'lucide-react'
import { cn } from '../../lib/utils'

// ─── DATA ─────────────────────────────────────────────────────────────────────

interface Step {
  number: number
  id: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  subtitle: string
  description: string
  duration: string
  deliverables: string[]
  accent: string
  accentBg: string
  accentBorder: string
  dotRgb: string
}

const steps: Step[] = [
  {
    number: 1,
    id: 'diagnostico',
    icon: Search,
    title: 'Diagnóstico',
    subtitle: 'Entendemos o problema real',
    description:
      'Mapeamos seus processos atuais, identificamos os maiores gargalos operacionais e quantificamos o impacto de cada ineficiência. Sem jargão técnico — apenas clareza sobre o que está custando mais tempo e dinheiro.',
    duration: '1–2 dias',
    deliverables: ['Mapa de processos', 'Ranking de impacto', 'Relatório de oportunidades'],
    accent: 'text-gold-400',
    accentBg: 'bg-gold-500/10',
    accentBorder: 'border-gold-500/30',
    dotRgb: '212,168,67',
  },
  {
    number: 2,
    id: 'proposta',
    icon: FileText,
    title: 'Proposta',
    subtitle: 'Escopo claro, sem surpresas',
    description:
      'Desenhamos uma solução customizada com escopo detalhado, cronograma realista, entregáveis específicos e investimento transparente. Nada de "dependendo" — você sabe exatamente o que vai receber.',
    duration: '2–3 dias',
    deliverables: ['Escopo técnico', 'Cronograma de entregas', 'Contrato detalhado'],
    accent: 'text-sky-400',
    accentBg: 'bg-sky-500/10',
    accentBorder: 'border-sky-500/30',
    dotRgb: '14,165,233',
  },
  {
    number: 3,
    id: 'desenvolvimento',
    icon: Code2,
    title: 'Desenvolvimento',
    subtitle: 'Sprints curtos, validação constante',
    description:
      'Construímos em sprints de 1–2 semanas com demos ao vivo para o seu time. Cada entrega é testada com dados reais da sua empresa. Você acompanha o progresso — sem caixa preta.',
    duration: '2–6 semanas',
    deliverables: ['Demos semanais', 'Testes com dados reais', 'Documentação técnica'],
    accent: 'text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/30',
    dotRgb: '168,85,247',
  },
  {
    number: 4,
    id: 'implantacao',
    icon: Rocket,
    title: 'Implantação',
    subtitle: 'Vai a ar, treina o time, sobe direto',
    description:
      'Colocamos a solução em produção no ambiente da sua empresa, treinamos os usuários que vão operar o sistema e garantimos que a equipe esteja 100% confortável antes de encerrar o projeto.',
    duration: '1 semana',
    deliverables: ['Deploy em produção', 'Treinamento do time', 'Manual de uso'],
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    dotRgb: '16,185,129',
  },
  {
    number: 5,
    id: 'suporte',
    icon: HeartHandshake,
    title: 'Suporte Contínuo',
    subtitle: 'Evoluímos com você',
    description:
      'Monitoramos a solução em produção, atuamos proativamente em ajustes e evoluímos o sistema conforme sua operação cresce. Parceiro de longo prazo — não um fornecedor que desaparece após a entrega.',
    duration: 'Contínuo',
    deliverables: ['Monitoramento ativo', 'SLA de atendimento', 'Roadmap de evoluções'],
    accent: 'text-teal-400',
    accentBg: 'bg-teal-500/10',
    accentBorder: 'border-teal-500/30',
    dotRgb: '20,184,166',
  },
]

// ─── STEP NODE ────────────────────────────────────────────────────────────────

interface StepNodeProps {
  step: Step
  isActive: boolean
  isCompleted: boolean
  onClick: () => void
  index: number
}

function StepNode({ step, isActive, isCompleted, onClick, index }: StepNodeProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = step.icon

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={cn(
        'relative flex flex-col items-center gap-2 cursor-pointer group',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-full'
      )}
      aria-label={`Passo ${step.number}: ${step.title}`}
      aria-pressed={isActive}
    >
      {/* Node circle */}
      <div
        className={cn(
          'relative flex items-center justify-center',
          'w-14 h-14 rounded-full border-2',
          'transition-all duration-350',
          isActive
            ? [step.accentBg, step.accentBorder, 'shadow-lg']
            : isCompleted
            ? 'bg-navy-700 border-navy-500'
            : 'bg-navy-800/80 border-navy-600 group-hover:border-navy-500',
        )}
        style={isActive ? { boxShadow: `0 0 20px rgba(${step.dotRgb},0.35)` } : {}}
      >
        {isCompleted && !isActive ? (
          <CheckCircle2 className="w-6 h-6 text-slate-400" />
        ) : (
          <Icon
            className={cn(
              'w-6 h-6 transition-colors duration-250',
              isActive ? step.accent : 'text-slate-500 group-hover:text-slate-300',
            )}
          />
        )}

        {/* Active pulse ring */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: `1.5px solid rgba(${step.dotRgb},0.5)` }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>

      {/* Step number */}
      <span
        className={cn(
          'text-xs font-mono font-bold transition-colors duration-250',
          isActive ? step.accent : 'text-slate-600 group-hover:text-slate-500',
        )}
      >
        {String(step.number).padStart(2, '0')}
      </span>

      {/* Step title — desktop only */}
      <span
        className={cn(
          'hidden md:block text-xs font-semibold text-center max-w-[90px] leading-tight',
          'transition-colors duration-250',
          isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-400',
        )}
      >
        {step.title}
      </span>
    </motion.button>
  )
}

// ─── STEP DETAIL PANEL ────────────────────────────────────────────────────────

function StepDetail({ step }: { step: Step }) {
  const Icon = step.icon

  return (
    <motion.div
      key={step.id}
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'relative overflow-hidden',
        'grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6',
        'p-6 sm:p-8 rounded-2xl',
        'bg-navy-800/70 border',
        step.accentBorder,
        'backdrop-blur-sm'
      )}
    >
      {/* Corner glow */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none opacity-[0.06] blur-2xl"
        style={{ background: `rgb(${step.dotRgb})` }}
        aria-hidden="true"
      />

      {/* Top accent line */}
      <div
        className="absolute inset-x-0 top-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, rgba(${step.dotRgb},0.6), transparent)` }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative">
        {/* Icon + title */}
        <div className="flex items-center gap-3 mb-4">
          <div className={cn(
            'flex items-center justify-center w-10 h-10 rounded-xl border',
            step.accentBg, step.accentBorder
          )}>
            <Icon className={cn('w-5 h-5', step.accent)} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-slate-500">Passo {step.number}</span>
              <span className={cn('text-xs font-bold px-2 py-0.5 rounded-full', step.accentBg, step.accent, 'border', step.accentBorder)}>
                {step.duration}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">{step.title}</h3>
            <p className={cn('text-sm font-medium', step.accent)}>{step.subtitle}</p>
          </div>
        </div>

        <p className="text-sm text-slate-400 leading-relaxed mb-5">
          {step.description}
        </p>

        {/* CTA */}
        <a
          href="/diagnostico"
          className={cn(
            'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl',
            'text-sm font-semibold',
            step.accentBg, step.accent,
            'border', step.accentBorder,
            'hover:brightness-110 transition-all duration-200',
            'group/cta'
          )}
        >
          Começar pelo diagnóstico
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
        </a>
      </div>

      {/* Deliverables */}
      <div className={cn(
        'md:min-w-[200px] p-4 rounded-xl',
        'bg-navy-900/60 border border-navy-700/60',
        'self-start'
      )}>
        <div className="flex items-center gap-2 mb-3">
          <Settings2 className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Entregáveis</span>
        </div>
        <ul className="space-y-2.5">
          {step.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2">
              <CheckCircle2 className={cn('w-3.5 h-3.5 mt-0.5 flex-shrink-0', step.accent)} />
              <span className="text-xs text-slate-400 leading-snug">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

// ─── PROGRESS LINE ────────────────────────────────────────────────────────────

function ProgressLine({ activeIndex }: { activeIndex: number }) {
  const progress = ((activeIndex) / (steps.length - 1)) * 100

  return (
    <div className="relative flex-1 h-0.5 mx-2">
      {/* Track */}
      <div className="absolute inset-0 bg-navy-700 rounded-full" />
      {/* Fill */}
      <motion.div
        className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold-500 to-gold-300 rounded-full"
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}

// ─── HOW WE WORK SECTION ──────────────────────────────────────────────────────

export function HowWeWorkSection() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  // Auto-advance when section enters view
  useEffect(() => {
    if (!isInView) return
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev))
    }, 3500)
    return () => clearInterval(timer)
  }, [isInView])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-navy-900 py-20 sm:py-28"
      aria-label="Como trabalhamos"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(148,163,184,1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
        <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-gold-500/[0.05] blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-60 h-60 rounded-full bg-sky-500/[0.05] blur-[80px]" />
      </div>

      <div className="relative max-w-layout mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25"
          >
            <Settings2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Nosso Processo
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4"
          >
            Como{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              transformamos
            </span>{' '}
            sua operação
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-base text-slate-400 leading-relaxed"
          >
            Cinco etapas claras, sem caixas-pretas. Você acompanha cada passo
            e sabe exatamente o que esperar — do primeiro diagnóstico ao suporte contínuo.
          </motion.p>
        </div>

        {/* Timeline nav */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={cn(
            'flex items-center justify-between mb-8 sm:mb-10',
            'p-4 sm:p-5 rounded-2xl',
            'bg-navy-800/50 border border-navy-700/60',
            'backdrop-blur-sm'
          )}
        >
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center flex-1">
              <StepNode
                step={step}
                isActive={activeStep === i}
                isCompleted={activeStep > i}
                onClick={() => setActiveStep(i)}
                index={i}
              />
              {i < steps.length - 1 && (
                <ProgressLine activeIndex={activeStep >= i + 1 ? 1 : 0} />
              )}
            </div>
          ))}
        </motion.div>

        {/* Active step mobile label */}
        <div className="md:hidden text-center mb-5">
          <span className="text-sm font-bold text-white">{steps[activeStep].title}</span>
          <span className="text-xs text-slate-500 ml-2">— {steps[activeStep].subtitle}</span>
        </div>

        {/* Step detail panel */}
        <AnimatePresence mode="wait">
          <StepDetail key={steps[activeStep].id} step={steps[activeStep]} />
        </AnimatePresence>

        {/* Step dots for mobile quick navigation */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={cn(
                'transition-all duration-250 rounded-full',
                activeStep === i
                  ? 'w-6 h-2 bg-gold-400'
                  : 'w-2 h-2 bg-navy-600 hover:bg-navy-500'
              )}
              aria-label={`Ir para passo ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowWeWorkSection
