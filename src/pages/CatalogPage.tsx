// src/pages/CatalogPage.tsx
import { useState, useMemo, useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  LayoutGrid,
  Sparkles,
  ArrowRight,
  BookOpen,
  Zap,
  Brain,
  SearchX,
} from 'lucide-react'

import { cn } from '../lib/utils'
import { SolutionCard, SolutionCardSkeleton } from '../components/solutions/SolutionCard'
import { CategoryFilter, filterOptions } from '../components/solutions/CategoryFilter'
import type { FilterId } from '../components/solutions/CategoryFilter'
import { SolutionModal } from '../components/solutions/SolutionModal'
import { activeSolutions, getSolutionBySlug } from '../data/solutions'
import type { Solution } from '../types'

// ─── FILTER LOGIC ─────────────────────────────────────────────────────────────

function filterSolutions(
  solutions: Solution[],
  filterId: FilterId,
  query: string
): Solution[] {
  let result = solutions

  // Category-based filter
  if (filterId !== 'all') {
    const option = filterOptions.find((f) => f.id === filterId)

    if (option?.slugs) {
      // Sub-filter: match specific slugs
      result = result.filter((s) => option.slugs!.includes(s.slug))
    } else if (
      filterId === 'treinamento' ||
      filterId === 'automacao' ||
      filterId === 'ia-aplicada'
    ) {
      // Top-level category filter
      result = result.filter((s) => s.categorySlug === filterId)
    }
  }

  // Text search
  if (query.trim()) {
    const q = query.toLowerCase().trim()
    result = result.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q)) ||
        s.targetSegments.some((seg) => seg.toLowerCase().includes(q))
    )
  }

  return result
}

// ─── STATS STRIP ─────────────────────────────────────────────────────────────

const catalogStats = [
  { icon: LayoutGrid, value: '14', label: 'Soluções', color: 'text-gold-400' },
  { icon: BookOpen,   value: '2',  label: 'Treinamentos', color: 'text-gold-400' },
  { icon: Zap,        value: '8',  label: 'Automações', color: 'text-sky-400' },
  { icon: Brain,      value: '4',  label: 'IA Aplicada', color: 'text-emerald-400' },
]

function StatsStrip() {
  return (
    <div className="flex flex-wrap items-center gap-6 sm:gap-10">
      {catalogStats.map(({ icon: Icon, value, label, color }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
          className="flex items-center gap-2"
        >
          <Icon className={cn('w-4 h-4', color)} />
          <span className="text-lg font-bold text-white font-mono">{value}</span>
          <span className="text-sm text-slate-500">{label}</span>
        </motion.div>
      ))}
    </div>
  )
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────

function EmptyState({
  query,
  onReset,
}: {
  query: string
  onReset: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-700/60 border border-navy-600 mb-6">
        <SearchX className="w-8 h-8 text-slate-500" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">
        Nenhuma solução encontrada
      </h3>
      <p className="text-sm text-slate-500 max-w-xs mb-6 leading-relaxed">
        {query
          ? `Sua busca por "${query}" não retornou resultados. Tente outros termos.`
          : 'Este filtro não possui soluções correspondentes.'}
      </p>
      <button
        onClick={onReset}
        className={cn(
          'flex items-center gap-2 px-5 py-2.5 rounded-xl',
          'bg-navy-700 border border-navy-500 text-slate-300',
          'hover:text-white hover:border-navy-400 hover:bg-navy-600',
          'text-sm font-semibold transition-all duration-200'
        )}
      >
        Ver todas as soluções
      </button>
    </motion.div>
  )
}

// ─── GRID ANIMATIONS ─────────────────────────────────────────────────────────

const gridContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
}

// ─── CATALOG GRID ─────────────────────────────────────────────────────────────

function CatalogGrid({
  solutions,
  onCardClick,
  isLoading = false,
}: {
  solutions: Solution[]
  onCardClick: (s: Solution) => void
  isLoading?: boolean
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <SolutionCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  return (
    <motion.div
      variants={gridContainerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5"
    >
      <AnimatePresence mode="popLayout">
        {solutions.map((solution, index) => (
          <motion.div
            key={solution.id}
            layout
            variants={cardVariants}
            exit="exit"
            className="h-full"
          >
            <SolutionCard
              solution={solution}
              index={index}
              onClick={onCardClick}
              className="h-full"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────

function CatalogHero() {
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 300], [0, 60])
  const heroOpacity = useTransform(scrollY, [0, 200], [1, 0.5])

  return (
    <section className="relative overflow-hidden bg-navy-900 border-b border-navy-700/60">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Radial glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
        <div className="absolute top-1/2 -left-48 w-80 h-80 rounded-full bg-sky-500/5 blur-3xl" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(148,163,184,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Animated particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold-400/40"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -12, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative max-w-layout mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <motion.div style={{ y: heroY, opacity: heroOpacity }}>

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-5"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                Catálogo Completo
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4 max-w-2xl"
          >
            Soluções de{' '}
            <span
              className="bg-gradient-text-gold bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 50%, #D4A843 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              IA & Automação
            </span>{' '}
            para Empresas
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.5 }}
            className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed mb-8"
          >
            14 soluções desenvolvidas para eliminar gargalos operacionais —
            de treinamento de times a automações complexas com Claude AI.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.5 }}
          >
            <StatsStrip />
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
    </section>
  )
}

// ─── CATALOG PAGE ─────────────────────────────────────────────────────────────

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Sync filter state with URL params
  const activeFilter = (searchParams.get('categoria') as FilterId) ?? 'all'
  const searchQuery  = searchParams.get('q') ?? ''

  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null)
  const [isModalOpen, setIsModalOpen]           = useState(false)
  const [isLoading, setIsLoading]               = useState(false)

  // Simulate brief loading on filter change for UX polish
  const setFilter = useCallback(
    (id: FilterId) => {
      setIsLoading(true)
      const params = new URLSearchParams(searchParams)
      if (id === 'all') {
        params.delete('categoria')
      } else {
        params.set('categoria', id)
      }
      setSearchParams(params, { replace: true })
      setTimeout(() => setIsLoading(false), 200)
    },
    [searchParams, setSearchParams]
  )

  const setSearch = useCallback(
    (q: string) => {
      const params = new URLSearchParams(searchParams)
      if (q) {
        params.set('q', q)
      } else {
        params.delete('q')
      }
      setSearchParams(params, { replace: true })
    },
    [searchParams, setSearchParams]
  )

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true })
  }, [setSearchParams])

  // Filtered solutions
  const filteredSolutions = useMemo(
    () => filterSolutions(activeSolutions, activeFilter, searchQuery),
    [activeFilter, searchQuery]
  )

  // Modal handlers
  const openModal = useCallback((solution: Solution) => {
    setSelectedSolution(solution)
    setIsModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsModalOpen(false)
    // Keep solution mounted briefly for exit animation
    setTimeout(() => setSelectedSolution(null), 300)
  }, [])

  const navigateModal = useCallback((slug: string) => {
    const target = getSolutionBySlug(slug)
    if (target) setSelectedSolution(target)
  }, [])

  // Open modal if slug param is present (deep-link support)
  useEffect(() => {
    const slugParam = searchParams.get('solucao')
    if (slugParam) {
      const target = getSolutionBySlug(slugParam)
      if (target) {
        setSelectedSolution(target)
        setIsModalOpen(true)
      }
    }
  }, []) // Only on mount

  return (
    <>
      <Helmet>
        <title>Catálogo de Soluções — AutomatizeMe</title>
        <meta
          name="description"
          content="14 soluções de IA e Automação para médias e grandes empresas: treinamentos, automações de processos, auditoria com IA, chatbots e muito mais."
        />
      </Helmet>

      {/* Hero */}
      <CatalogHero />

      {/* Filter bar (sticky) */}
      <CategoryFilter
        activeFilter={activeFilter}
        onFilterChange={setFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearch}
        resultCount={filteredSolutions.length}
        totalCount={activeSolutions.length}
      />

      {/* Main content */}
      <main className="max-w-layout mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* Section label when filter is active */}
        <AnimatePresence mode="wait">
          {activeFilter !== 'all' && (
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px flex-1 bg-navy-700/60" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">
                {filterOptions.find((f) => f.id === activeFilter)?.label ?? activeFilter}
              </span>
              <div className="h-px flex-1 bg-navy-700/60" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid or empty state */}
        <AnimatePresence mode="wait">
          {filteredSolutions.length > 0 ? (
            <motion.div
              key={`${activeFilter}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CatalogGrid
                solutions={filteredSolutions}
                onCardClick={openModal}
                isLoading={isLoading}
              />
            </motion.div>
          ) : (
            <EmptyState query={searchQuery} onReset={resetFilters} />
          )}
        </AnimatePresence>

        {/* Bottom CTA band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className={cn(
            'mt-16 sm:mt-20 p-8 sm:p-10 rounded-3xl',
            'bg-navy-800/60 border border-navy-600/80',
            'text-center relative overflow-hidden'
          )}
        >
          {/* Glow bg */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(212,168,67,0.12) 0%, transparent 70%)',
            }}
            aria-hidden="true"
          />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                Diagnóstico Gratuito
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Não sabe por onde começar?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
              Em 30 minutos nossos especialistas mapeiam os maiores gargalos da sua
              operação e indicam as soluções com maior retorno.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="/diagnostico"
                className={cn(
                  'flex items-center gap-2 px-6 py-3.5 rounded-xl',
                  'bg-gradient-to-r from-gold-500 to-gold-300 text-navy-900',
                  'font-bold text-sm shadow-gold hover:shadow-gold-lg',
                  'transition-all duration-250 hover:brightness-105'
                )}
              >
                Agendar diagnóstico gratuito
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/contato"
                className={cn(
                  'flex items-center gap-2 px-6 py-3.5 rounded-xl',
                  'border border-navy-500 text-slate-300',
                  'font-semibold text-sm',
                  'hover:text-white hover:border-navy-400 hover:bg-navy-700/50',
                  'transition-all duration-200'
                )}
              >
                Falar com especialista
              </a>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Solution modal */}
      <SolutionModal
        solution={selectedSolution}
        isOpen={isModalOpen}
        onClose={closeModal}
        onNavigate={navigateModal}
      />
    </>
  )
}

export default CatalogPage
