// src/components/solutions/SolutionModal.tsx
import { useEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'
import {
  X,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Tag,
  Layers,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { cn } from '../../lib/utils'
import { TechBadge, CategoryBadge } from '../ui/Badge'
import type { Solution, CategorySlug } from '../../types'
import { categoryMap, activeSolutions } from '../../data/solutions'

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function SolutionIcon({
  iconName,
  categorySlug,
}: {
  iconName: string
  categorySlug: CategorySlug
}) {
  const Icon = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[iconName]

  const styles = {
    treinamento: {
      wrap: 'from-gold-500/25 to-gold-500/5 border-gold-500/30',
      glow: 'shadow-gold',
      icon: 'text-gold-400',
    },
    automacao: {
      wrap: 'from-sky-500/25 to-sky-500/5 border-sky-500/30',
      glow: 'shadow-sky',
      icon: 'text-sky-400',
    },
    'ia-aplicada': {
      wrap: 'from-emerald-500/25 to-emerald-500/5 border-emerald-500/30',
      glow: 'shadow-[0_0_20px_rgba(16,185,129,0.35)]',
      icon: 'text-emerald-400',
    },
  }

  const s = styles[categorySlug] ?? styles['automacao']

  if (!Icon) return null

  return (
    <div
      className={cn(
        'flex items-center justify-center w-14 h-14 rounded-2xl',
        'bg-gradient-to-br border',
        s.wrap,
        s.glow
      )}
    >
      <Icon className={cn('w-7 h-7', s.icon)} />
    </div>
  )
}

// ─── BENEFIT ITEM ─────────────────────────────────────────────────────────────

function BenefitItem({
  text,
  index,
  categorySlug,
}: {
  text: string
  index: number
  categorySlug: CategorySlug
}) {
  const checkColor =
    categorySlug === 'treinamento'
      ? 'text-gold-400'
      : categorySlug === 'automacao'
      ? 'text-sky-400'
      : 'text-emerald-400'

  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.25 + index * 0.07, duration: 0.3 }}
      className="flex items-start gap-3 group"
    >
      <CheckCircle2
        className={cn(
          'w-4 h-4 flex-shrink-0 mt-0.5 transition-transform duration-200',
          'group-hover:scale-110',
          checkColor
        )}
      />
      <span className="text-sm text-slate-300 leading-relaxed">{text}</span>
    </motion.li>
  )
}

// ─── NAVIGATION ARROWS ────────────────────────────────────────────────────────

function ModalNavigation({
  currentSlug,
  onNavigate,
}: {
  currentSlug: string
  onNavigate: (slug: string) => void
}) {
  const currentIndex = activeSolutions.findIndex((s) => s.slug === currentSlug)
  const prev = currentIndex > 0 ? activeSolutions[currentIndex - 1] : null
  const next = currentIndex < activeSolutions.length - 1 ? activeSolutions[currentIndex + 1] : null

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => prev && onNavigate(prev.slug)}
        disabled={!prev}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium',
          'border transition-all duration-150',
          prev
            ? 'border-navy-600 text-slate-400 hover:text-white hover:border-navy-400 hover:bg-navy-700/50'
            : 'border-navy-700 text-navy-600 cursor-not-allowed'
        )}
        aria-label={prev ? `Anterior: ${prev.title}` : 'Sem solução anterior'}
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Anterior</span>
      </button>

      <span className="text-xs text-slate-600 font-mono">
        {currentIndex + 1} / {activeSolutions.length}
      </span>

      <button
        onClick={() => next && onNavigate(next.slug)}
        disabled={!next}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium',
          'border transition-all duration-150',
          next
            ? 'border-navy-600 text-slate-400 hover:text-white hover:border-navy-400 hover:bg-navy-700/50'
            : 'border-navy-700 text-navy-600 cursor-not-allowed'
        )}
        aria-label={next ? `Próxima: ${next.title}` : 'Sem próxima solução'}
      >
        <span className="hidden sm:inline">Próxima</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface SolutionModalProps {
  solution: Solution | null
  isOpen: boolean
  onClose: () => void
  onNavigate?: (slug: string) => void
}

// ─── MODAL ────────────────────────────────────────────────────────────────────

export function SolutionModal({
  solution,
  isOpen,
  onClose,
  onNavigate,
}: SolutionModalProps) {
  const shouldReduceMotion = useReducedMotion()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  // ESC to close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKey)
      // Focus close button when modal opens
      setTimeout(() => closeButtonRef.current?.focus(), 50)
    }
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Click outside to close
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === overlayRef.current) onClose()
    },
    [onClose]
  )

  const handleNavigate = useCallback(
    (slug: string) => {
      onNavigate?.(slug)
    },
    [onNavigate]
  )

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  }

  const panelVariants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 32, scale: 0.97 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }

  if (!solution) return null

  const {
    slug,
    number,
    title,
    shortDescription,
    fullDescription,
    categorySlug,
    icon,
    tags,
    benefits,
    targetSegments,
    roiEstimate,
  } = solution

  const category = categoryMap[categorySlug]

  const accentBorderTop =
    categorySlug === 'treinamento'
      ? 'from-transparent via-gold-500 to-transparent'
      : categorySlug === 'automacao'
      ? 'from-transparent via-sky-500 to-transparent'
      : 'from-transparent via-emerald-500 to-transparent'

  const ctaGradient =
    categorySlug === 'treinamento'
      ? 'bg-gradient-gold text-navy-900'
      : categorySlug === 'automacao'
      ? 'bg-gradient-to-r from-sky-600 to-sky-400 text-white'
      : 'bg-gradient-to-r from-emerald-600 to-emerald-400 text-white'

  const ctaShadow =
    categorySlug === 'treinamento'
      ? 'shadow-gold hover:shadow-gold-lg'
      : categorySlug === 'automacao'
      ? 'shadow-sky hover:shadow-sky-lg'
      : 'hover:shadow-[0_0_30px_rgba(16,185,129,0.45)]'

  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        // ── OVERLAY ──────────────────────────────────────────────────────────
        <motion.div
          ref={overlayRef}
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{ duration: 0.25 }}
          onClick={handleOverlayClick}
          className={cn(
            'fixed inset-0 z-modal',
            'bg-navy-950/80 backdrop-blur-md',
            'flex items-end sm:items-center justify-center',
            'p-0 sm:p-4 md:p-8'
          )}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* ── PANEL ──────────────────────────────────────────────────────── */}
          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'relative w-full max-w-4xl max-h-[96vh] sm:max-h-[88vh]',
              'bg-navy-800 rounded-t-3xl sm:rounded-3xl',
              'border border-navy-600/80',
              'flex flex-col overflow-hidden',
              'shadow-card-hover'
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top accent line */}
            <div
              className={cn(
                'absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r',
                accentBorderTop
              )}
              aria-hidden="true"
            />

            {/* ── HEADER ─────────────────────────────────────────────────── */}
            <div className="flex-shrink-0 flex items-start justify-between p-6 pb-4 border-b border-navy-700/60">
              <div className="flex items-center gap-4">
                <SolutionIcon iconName={icon} categorySlug={categorySlug} />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-slate-500">
                      #{String(number).padStart(2, '0')}
                    </span>
                    <CategoryBadge category={categorySlug} size="xs" />
                  </div>
                  <h2
                    id="modal-title"
                    className="text-lg sm:text-xl font-bold text-white leading-snug max-w-md"
                  >
                    {title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                {onNavigate && (
                  <ModalNavigation
                    currentSlug={slug}
                    onNavigate={handleNavigate}
                  />
                )}
                <button
                  ref={closeButtonRef}
                  onClick={onClose}
                  className={cn(
                    'flex items-center justify-center w-9 h-9 rounded-xl',
                    'border border-navy-600 text-slate-400',
                    'hover:text-white hover:bg-navy-700 hover:border-navy-500',
                    'transition-all duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500'
                  )}
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ── BODY (split layout on md+) ─────────────────────────────── */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-0 min-h-full">

                {/* ── LEFT COLUMN: content ───────────────────────────────── */}
                <div className="p-6 space-y-6 border-r border-navy-700/40">

                  {/* Short intro */}
                  <p className="text-sm font-medium text-slate-300 leading-relaxed border-l-2 border-navy-500 pl-4">
                    {shortDescription}
                  </p>

                  {/* Full description */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="w-4 h-4 text-slate-500" />
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Como funciona
                      </h3>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {fullDescription}
                    </p>
                  </div>

                  {/* Benefits */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle2 className="w-4 h-4 text-slate-500" />
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Principais benefícios
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {benefits.map((b, i) => (
                        <BenefitItem
                          key={i}
                          text={b}
                          index={i}
                          categorySlug={categorySlug}
                        />
                      ))}
                    </ul>
                  </div>

                  {/* ROI estimate */}
                  {roiEstimate && (
                    <div
                      className={cn(
                        'flex items-start gap-3 p-4 rounded-xl',
                        'border',
                        categorySlug === 'treinamento'
                          ? 'bg-gold-500/8 border-gold-500/20'
                          : categorySlug === 'automacao'
                          ? 'bg-sky-500/8 border-sky-500/20'
                          : 'bg-emerald-500/8 border-emerald-500/20'
                      )}
                    >
                      <TrendingUp
                        className={cn(
                          'w-4 h-4 flex-shrink-0 mt-0.5',
                          categorySlug === 'treinamento' && 'text-gold-400',
                          categorySlug === 'automacao' && 'text-sky-400',
                          categorySlug === 'ia-aplicada' && 'text-emerald-400'
                        )}
                      />
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                          ROI estimado
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {roiEstimate}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Tech tags */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-4 h-4 text-slate-500" />
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Stack tecnológica
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <TechBadge key={tag} size="sm">
                          {tag}
                        </TechBadge>
                      ))}
                    </div>
                  </div>

                  {/* Segments */}
                  {targetSegments.length > 0 && (
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                        Segmentos atendidos
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {targetSegments.map((seg) => (
                          <span
                            key={seg}
                            className="text-xs text-slate-400 px-2.5 py-1 rounded-full bg-navy-700/60 border border-navy-600"
                          >
                            {seg}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* ── RIGHT COLUMN: sticky CTA sidebar ──────────────────── */}
                <div className="p-6 flex flex-col gap-4 bg-navy-800/40 md:bg-transparent">

                  {/* Category info block */}
                  <div className="p-4 rounded-xl bg-navy-700/40 border border-navy-600/60">
                    <p className="text-2xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      Categoria
                    </p>
                    <CategoryBadge category={categorySlug} size="sm" dot />
                    {category && (
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                        {category.description}
                      </p>
                    )}
                  </div>

                  {/* CTA - primary */}
                  <a
                    href="/contato#proposta"
                    className={cn(
                      'flex items-center justify-center gap-2',
                      'w-full px-4 py-3.5 rounded-xl',
                      'font-bold text-sm',
                      'transition-all duration-250',
                      'hover:brightness-105 active:scale-[0.98]',
                      ctaGradient,
                      ctaShadow
                    )}
                  >
                    Solicitar proposta
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  {/* CTA - secondary */}
                  <a
                    href="/diagnostico"
                    className={cn(
                      'flex items-center justify-center gap-2',
                      'w-full px-4 py-3 rounded-xl',
                      'font-semibold text-sm text-slate-300',
                      'border border-navy-500 bg-navy-700/50',
                      'hover:text-white hover:border-navy-400 hover:bg-navy-600/50',
                      'transition-all duration-200'
                    )}
                  >
                    Diagnóstico gratuito
                  </a>

                  {/* Trust note */}
                  <p className="text-center text-2xs text-slate-600 leading-relaxed">
                    Respondemos em até 4h em dias úteis.
                    <br />
                    Diagnóstico inicial sem custo.
                  </p>

                  {/* Detail page link */}
                  <a
                    href={`/solucao/${slug}`}
                    className={cn(
                      'flex items-center justify-center gap-1.5',
                      'text-xs text-slate-500 hover:text-slate-300',
                      'transition-colors duration-150 mt-auto'
                    )}
                  >
                    Ver página completa
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default SolutionModal
