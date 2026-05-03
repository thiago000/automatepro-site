// src/pages/HomePage.tsx
import { useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowRight, LayoutGrid, Sparkles, Star } from 'lucide-react'

import { cn } from '../lib/utils'
import { HeroSection }          from '../components/home/HeroSection'
import { ForWhomSection }       from '../components/home/ForWhomSection'
import { HowWeWorkSection }     from '../components/home/HowWeWorkSection'
import { DifferentialsSection } from '../components/home/DifferentialsSection'
import { SolutionCard }         from '../components/solutions/SolutionCard'
import { SolutionModal }        from '../components/solutions/SolutionModal'
import { ContactForm }          from '../components/contact/ContactForm'
import { featuredSolutions, getSolutionBySlug } from '../data/solutions'
import type { Solution } from '../types'

// ─── SECTION WRAPPER ─────────────────────────────────────────────────────────

function SectionTitle({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  eyebrowColor = 'gold',
  align = 'center',
}: {
  eyebrow: string
  title: string
  titleAccent?: string
  subtitle?: string
  eyebrowColor?: 'gold' | 'sky' | 'emerald'
  align?: 'center' | 'left'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const eyebrowStyles = {
    gold:    'bg-gold-500/10 border-gold-500/25 text-gold-400',
    sky:     'bg-sky-500/10 border-sky-500/25 text-sky-400',
    emerald: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
  }

  return (
    <div
      ref={ref}
      className={cn(
        'max-w-2xl mb-12 sm:mb-16',
        align === 'center' ? 'mx-auto text-center' : ''
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
        className={cn(
          'inline-flex items-center gap-2 mb-4 px-3 py-1.5',
          'rounded-full border text-xs font-bold uppercase tracking-wider',
          eyebrowStyles[eyebrowColor]
        )}
      >
        <Sparkles className="w-3.5 h-3.5" />
        {eyebrow}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4"
      >
        {title}{' '}
        {titleAccent && (
          <span
            style={{
              backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {titleAccent}
          </span>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="text-base text-slate-400 leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

// ─── SOLUTIONS PREVIEW ────────────────────────────────────────────────────────

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: i * 0.07,
      ease: [0.16, 1, 0.3, 1] as number[],
    },
  }),
}

function SolutionsPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const previewSolutions = featuredSolutions.slice(0, 6)

  const openModal = useCallback((solution: Solution) => {
    setSelectedSolution(solution)
    setIsModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedSolution(null), 300)
  }, [])

  const navigateModal = useCallback((slug: string) => {
    const target = getSolutionBySlug(slug)
    if (target) setSelectedSolution(target)
  }, [])

  return (
    <section
      className="relative overflow-hidden bg-navy-900 py-20 sm:py-28"
      aria-label="Soluções em destaque"
    >
      {/* BG decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(148,163,184,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-gold-500/[0.04] blur-[100px]" />
      </div>

      <div ref={ref} className="relative max-w-layout mx-auto px-4 sm:px-6">
        <SectionTitle
          eyebrow="Soluções em Destaque"
          title="Do treinamento à"
          titleAccent="automação completa"
          subtitle="14 soluções prontas para eliminar gargalos e transformar como sua equipe opera. Clique em qualquer card para ver detalhes."
        />

        {/* 6-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 mb-10">
          {previewSolutions.map((solution, i) => (
            <motion.div
              key={solution.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="h-full"
            >
              <SolutionCard
                solution={solution}
                index={i}
                onClick={openModal}
                className="h-full"
              />
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/catalogo"
            className={cn(
              'group flex items-center gap-2.5 px-6 py-3.5 rounded-xl',
              'bg-navy-700/80 border border-navy-500',
              'text-sm font-semibold text-slate-200',
              'hover:text-white hover:border-navy-400 hover:bg-navy-700',
              'transition-all duration-200'
            )}
          >
            <LayoutGrid className="w-4 h-4 text-gold-400" />
            Ver as 14 soluções
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <span className="text-xs text-slate-600 hidden sm:block">ou</span>

          <a
            href="#contato"
            className={cn(
              'flex items-center gap-2 px-6 py-3.5 rounded-xl',
              'bg-gradient-to-r from-gold-500 to-gold-300 text-navy-900',
              'text-sm font-bold shadow-gold hover:shadow-gold-lg',
              'transition-all duration-250 hover:brightness-105'
            )}
          >
            <Sparkles className="w-4 h-4" />
            Diagnóstico gratuito
          </a>
        </motion.div>
      </div>

      <SolutionModal
        solution={selectedSolution}
        isOpen={isModalOpen}
        onClose={closeModal}
        onNavigate={navigateModal}
      />
    </section>
  )
}

// ─── TESTIMONIAL STRIP ───────────────────────────────────────────────────────

const testimonials = [
  {
    quote: 'Reduzimos o tempo de fechamento contábil de 5 dias para menos de 4 horas.',
    author: 'Diretora Financeira',
    company: 'Indústria de médio porte — SP',
    stars: 5,
  },
  {
    quote: 'O chatbot agora resolve 70% das dúvidas da equipe sem intervenção do RH.',
    author: 'Gerente de RH',
    company: 'Rede de varejo — MG',
    stars: 5,
  },
  {
    quote: 'Em 3 semanas automatizamos o que levava 2 colaboradores full-time.',
    author: 'COO',
    company: 'Escritório Jurídico — RJ',
    stars: 5,
  },
]

function TestimonialsStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="bg-navy-950 border-y border-navy-700/50 py-12 sm:py-16" aria-label="Depoimentos">
      <div ref={ref} className="max-w-layout mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={cn(
                'p-6 rounded-2xl',
                'bg-navy-800/60 border border-navy-700/60',
                'flex flex-col gap-4'
              )}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-slate-300 leading-relaxed flex-1 italic">
                "{t.quote}"
              </p>

              {/* Attribution */}
              <div className="border-t border-navy-700/60 pt-3">
                <p className="text-xs font-bold text-slate-300">{t.author}</p>
                <p className="text-xs text-slate-500">{t.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT SECTION ─────────────────────────────────────────────────────────

function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="relative overflow-hidden bg-navy-900 py-20 sm:py-28"
      aria-label="Solicitar diagnóstico"
    >
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-transparent to-navy-950/50" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gold-500/[0.05] blur-[100px]" />
      </div>

      <div ref={ref} className="relative max-w-layout mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-12 lg:gap-16 items-start">

          {/* Left copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                Fale com um especialista
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4"
            >
              Chega de{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                processos manuais
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-base text-slate-400 leading-relaxed mb-8"
            >
              Preencha o formulário ao lado. Em até 4 horas úteis um especialista
              da AutomatizeMe entrará em contato para agendar o seu diagnóstico gratuito
              de 30 minutos.
            </motion.p>

            {/* What to expect */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="space-y-3"
            >
              {[
                { step: '01', text: 'Você preenche o formulário com seu desafio' },
                { step: '02', text: 'Especialista entra em contato em até 4h' },
                { step: '03', text: 'Diagnóstico de 30 min — mapeamos seus gargalos' },
                { step: '04', text: 'Proposta customizada com ROI estimado' },
              ].map(({ step, text }) => (
                <div key={step} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-gold-500/10 border border-gold-500/25 flex items-center justify-center font-mono text-xs font-bold text-gold-400">
                    {step}
                  </span>
                  <p className="text-sm text-slate-400 leading-relaxed pt-0.5">{text}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <ContactForm id="contato" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>AutomatizeMe — IA & Automação para Empresas B2B</title>
        <meta
          name="description"
          content="Transforme processos manuais em fluxos inteligentes. 14 soluções de automação e IA para médias e grandes empresas: planilhas, documentos, relatórios, chatbots e muito mais."
        />
        <meta property="og:title" content="AutomatizeMe — IA & Automação para Empresas" />
        <meta
          property="og:description"
          content="Automação inteligente de processos para empresas de médio e grande porte. Claude AI, Python, RPA e Lovable."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://automatizeme.com.br" />
      </Helmet>

      <main>
        {/* 1 — Hero: headline, CTAs, métricas */}
        <HeroSection />

        {/* 2 — Para quem é: 8 segmentos */}
        <ForWhomSection />

        {/* 3 — Preview das soluções: 6 cards em destaque */}
        <SolutionsPreview />

        {/* 4 — Depoimentos */}
        <TestimonialsStrip />

        {/* 5 — Como trabalhamos: timeline 5 passos */}
        <HowWeWorkSection />

        {/* 6 — Diferenciais: bento grid */}
        <DifferentialsSection />

        {/* 7 — Contato / diagnóstico gratuito */}
        <ContactSection />
      </main>
    </>
  )
}

export default HomePage
