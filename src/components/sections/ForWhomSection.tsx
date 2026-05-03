// src/components/home/ForWhomSection.tsx
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  DollarSign,
  Scale,
  Users,
  Truck,
  Heart,
  ShoppingCart,
  HardHat,
  GraduationCap,
  ArrowRight,
  Target,
} from 'lucide-react'
import { cn } from '../../lib/utils'

// ─── DATA ─────────────────────────────────────────────────────────────────────

interface Segment {
  id: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  subtitle: string
  painPoint: string
  accent: string
  accentBg: string
  accentBorder: string
  accentGlow: string
  exampleSolutions: string[]
}

const segments: Segment[] = [
  {
    id: 'financeiro',
    icon: DollarSign,
    title: 'Financeiro & Contábil',
    subtitle: 'Bancos, contabilidades, fintechs, gestoras',
    painPoint: 'Conciliações manuais, fechamentos demorados, auditoria manual de lançamentos',
    accent: 'text-teal-400',
    accentBg: 'bg-teal-500/10',
    accentBorder: 'border-teal-500/25',
    accentGlow: 'rgba(20,184,166,0.12)',
    exampleSolutions: ['Conciliação Financeira', 'Relatórios Automáticos'],
  },
  {
    id: 'juridico',
    icon: Scale,
    title: 'Jurídico & Compliance',
    subtitle: 'Escritórios, departamentos jurídicos, compliance',
    painPoint: 'Contratos não monitorados, prazos perdidos, due diligence manual',
    accent: 'text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/25',
    accentGlow: 'rgba(168,85,247,0.12)',
    exampleSolutions: ['Análise de Contratos', 'Auditoria Automatizada'],
  },
  {
    id: 'rh',
    icon: Users,
    title: 'RH & Departamento Pessoal',
    subtitle: 'Gestão de pessoas, recrutamento, benefícios',
    painPoint: 'Onboarding lento, controle de ponto manual, folha de pagamento com erros',
    accent: 'text-pink-400',
    accentBg: 'bg-pink-500/10',
    accentBorder: 'border-pink-500/25',
    accentGlow: 'rgba(236,72,153,0.12)',
    exampleSolutions: ['Onboarding Automatizado', 'Controle de Demandas'],
  },
  {
    id: 'operacoes',
    icon: Truck,
    title: 'Operações & Logística',
    subtitle: 'Supply chain, transportadoras, distribuidoras',
    painPoint: 'Acompanhamento manual de entregas, processos em planilha, SLAs não monitorados',
    accent: 'text-amber-400',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/25',
    accentGlow: 'rgba(245,158,11,0.12)',
    exampleSolutions: ['Controle de Demandas', 'Relatórios Automáticos'],
  },
  {
    id: 'saude',
    icon: Heart,
    title: 'Saúde & Hospitais',
    subtitle: 'Clínicas, hospitais, operadoras de saúde, labs',
    painPoint: 'Prontuários manuais, faturamento TISS demorado, auditorias de glosas',
    accent: 'text-rose-400',
    accentBg: 'bg-rose-500/10',
    accentBorder: 'border-rose-500/25',
    accentGlow: 'rgba(244,63,94,0.12)',
    exampleSolutions: ['Processamento de Documentos', 'Auditoria com IA'],
  },
  {
    id: 'varejo',
    icon: ShoppingCart,
    title: 'Varejo & e-Commerce',
    subtitle: 'Redes de varejo, marketplaces, D2C brands',
    painPoint: 'Relatórios de vendas manuais, atendimento lento, conciliação de marketplaces',
    accent: 'text-sky-400',
    accentBg: 'bg-sky-500/10',
    accentBorder: 'border-sky-500/25',
    accentGlow: 'rgba(14,165,233,0.12)',
    exampleSolutions: ['Chatbot Personalizado', 'Relatórios Automáticos'],
  },
  {
    id: 'construcao',
    icon: HardHat,
    title: 'Construção Civil',
    subtitle: 'Incorporadoras, construtoras, engenharia',
    painPoint: 'Contratos de obra mal monitorados, medições manuais, documentação dispersa',
    accent: 'text-orange-400',
    accentBg: 'bg-orange-500/10',
    accentBorder: 'border-orange-500/25',
    accentGlow: 'rgba(249,115,22,0.12)',
    exampleSolutions: ['Análise de Contratos', 'Integração de Sistemas'],
  },
  {
    id: 'educacao',
    icon: GraduationCap,
    title: 'Educação & EdTech',
    subtitle: 'Universidades, cursos online, corporate learning',
    painPoint: 'Atendimento ao aluno manual, relatórios de desempenho demorados',
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/25',
    accentGlow: 'rgba(16,185,129,0.12)',
    exampleSolutions: ['Treinamento Starter', 'Chatbot Personalizado'],
  },
]

// ─── CIRCUIT LINES (background decoration) ───────────────────────────────────

function CircuitLines() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="circuit" width="80" height="80" patternUnits="userSpaceOnUse">
          {/* Horizontal */}
          <line x1="0" y1="40" x2="30" y2="40" stroke="#94A3B8" strokeWidth="0.8" />
          <line x1="50" y1="40" x2="80" y2="40" stroke="#94A3B8" strokeWidth="0.8" />
          {/* Vertical */}
          <line x1="40" y1="0" x2="40" y2="30" stroke="#94A3B8" strokeWidth="0.8" />
          <line x1="40" y1="50" x2="40" y2="80" stroke="#94A3B8" strokeWidth="0.8" />
          {/* Junction dot */}
          <circle cx="40" cy="40" r="2" fill="#94A3B8" opacity="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  )
}

// ─── SEGMENT CARD ─────────────────────────────────────────────────────────────

function SegmentCard({ segment, index }: { segment: Segment; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: '-50px' })
  const Icon = segment.icon

  const col = index % 4
  const row = Math.floor(index / 4)

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.45,
        delay: col * 0.07 + row * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative"
    >
      <div
        className={cn(
          'relative overflow-hidden h-full',
          'flex flex-col gap-3 p-5 rounded-2xl',
          'bg-navy-800/60 border border-navy-600/70',
          'backdrop-blur-sm',
          'transition-all duration-300',
          'hover:-translate-y-1 hover:border-opacity-100',
          segment.accentBorder,
          'cursor-default'
        )}
        style={{ '--glow': segment.accentGlow } as React.CSSProperties}
      >
        {/* Corner circuit accent — top right */}
        <svg
          className="absolute top-0 right-0 opacity-0 group-hover:opacity-40 transition-opacity duration-400"
          width="60" height="60"
          viewBox="0 0 60 60"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M 60 0 L 60 30 L 45 30 L 45 15 L 30 15 L 30 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className={segment.accent}
          />
          <circle cx="30" cy="0" r="2" className={cn('fill-current', segment.accent)} />
          <circle cx="60" cy="30" r="2" className={cn('fill-current', segment.accent)} />
        </svg>

        {/* Glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 30% 30%, ${segment.accentGlow} 0%, transparent 70%)` }}
        />

        {/* Icon */}
        <div className={cn(
          'relative flex items-center justify-center w-10 h-10 rounded-xl',
          'border transition-colors duration-300',
          segment.accentBg, segment.accentBorder,
          'group-hover:shadow-card'
        )}>
          <Icon className={cn('w-5 h-5', segment.accent)} />
        </div>

        {/* Title block */}
        <div className="relative flex-1">
          <h3 className={cn(
            'text-sm font-bold text-white leading-snug mb-0.5',
            'transition-colors duration-200',
          )}>
            {segment.title}
          </h3>
          <p className="text-xs text-slate-500 leading-snug mb-3">
            {segment.subtitle}
          </p>

          {/* Pain point */}
          <div className={cn(
            'p-2.5 rounded-lg',
            segment.accentBg,
            'border', segment.accentBorder
          )}>
            <p className={cn('text-xs leading-snug', segment.accent, 'font-medium opacity-90')}>
              {segment.painPoint}
            </p>
          </div>
        </div>

        {/* Solutions hints */}
        <div className="relative flex flex-col gap-1">
          {segment.exampleSolutions.map((sol) => (
            <div key={sol} className="flex items-center gap-1.5 text-xs text-slate-500">
              <ArrowRight className={cn('w-3 h-3', segment.accent, 'opacity-70')} />
              {sol}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────

function SectionHeader() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45 }}
        className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25"
      >
        <Target className="w-3.5 h-3.5 text-sky-400" />
        <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">
          Público-alvo
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4"
      >
        Empresas que não podem{' '}
        <span
          style={{
            backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          desperdiçar tempo
        </span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.16 }}
        className="text-base text-slate-400 leading-relaxed"
      >
        Atendemos médias e grandes empresas com alto volume documental e processos burocráticos
        que sufocam os times operacionais. Se a sua empresa está aqui, temos uma solução.
      </motion.p>
    </div>
  )
}

// ─── FOR WHOM SECTION ─────────────────────────────────────────────────────────

export function ForWhomSection() {
  return (
    <section
      className="relative overflow-hidden bg-navy-950 py-20 sm:py-28"
      aria-label="Segmentos atendidos"
    >
      {/* Background */}
      <CircuitLines />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-900 pointer-events-none" />

      {/* Left edge glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-gold-500/[0.04] blur-[80px] pointer-events-none" />
      {/* Right edge */}
      <div className="absolute right-0 top-1/3 w-60 h-60 rounded-full bg-sky-500/[0.05] blur-[70px] pointer-events-none" />

      <div className="relative max-w-layout mx-auto px-4 sm:px-6">
        <SectionHeader />

        {/* 8-segment grid: 2 cols mobile → 4 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {segments.map((seg, i) => (
            <SegmentCard key={seg.id} segment={seg} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: 0.3 }}
          className="text-center text-xs text-slate-600 mt-10"
        >
          Não encontrou seu segmento?{' '}
          <a href="/contato" className="text-gold-500/70 hover:text-gold-400 underline underline-offset-2 transition-colors">
            Entre em contato
          </a>{' '}
          — provavelmente temos uma solução para você.
        </motion.p>
      </div>
    </section>
  )
}

export default ForWhomSection
