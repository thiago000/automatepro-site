// src/components/solutions/SolutionCard.tsx
import { memo, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { cn } from '../../lib/utils'
import { TechBadge, CategoryBadge } from '../ui/Badge'
import type { Solution, CategorySlug } from '../../types'
import { categoryMap } from '../../data/solutions'

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface SolutionCardProps {
  solution: Solution
  index?: number
  onClick?: (solution: Solution) => void
  className?: string
  /** If true, renders a compact version for the homepage preview grid */
  compact?: boolean
}

// ─── ICON RESOLVER ────────────────────────────────────────────────────────────

function SolutionIcon({
  iconName,
  categorySlug,
  className,
}: {
  iconName: string
  categorySlug: CategorySlug
  className?: string
}) {
  const Icon = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[iconName]

  const glowColor =
    categorySlug === 'treinamento'
      ? 'shadow-gold-sm'
      : categorySlug === 'automacao'
      ? 'shadow-sky'
      : 'shadow-[0_0_16px_rgba(16,185,129,0.30)]'

  const bgGradient =
    categorySlug === 'treinamento'
      ? 'from-gold-500/20 to-gold-500/5 border-gold-500/25'
      : categorySlug === 'automacao'
      ? 'from-sky-500/20 to-sky-500/5 border-sky-500/25'
      : 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/25'

  const iconColor =
    categorySlug === 'treinamento'
      ? 'text-gold-400'
      : categorySlug === 'automacao'
      ? 'text-sky-400'
      : 'text-emerald-400'

  if (!Icon) return null

  return (
    <div
      className={cn(
        'flex items-center justify-center w-10 h-10 rounded-xl',
        'bg-gradient-to-br border',
        bgGradient,
        glowColor,
        className
      )}
    >
      <Icon className={cn('w-5 h-5', iconColor)} />
    </div>
  )
}

// ─── NUMBER BADGE ─────────────────────────────────────────────────────────────

function NumberBadge({ number }: { number: number }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center',
        'w-6 h-6 rounded-full',
        'bg-navy-700 border border-navy-500',
        'font-mono text-2xs font-bold text-slate-400',
        'transition-colors duration-250 group-hover:border-gold-500/40 group-hover:text-gold-400'
      )}
    >
      {String(number).padStart(2, '0')}
    </div>
  )
}

// ─── CARD SHIMMER BORDER ──────────────────────────────────────────────────────
// Subtle gradient border that "lights up" on hover

function CardBorderGlow({ categorySlug }: { categorySlug: CategorySlug }) {
  const glowColor =
    categorySlug === 'treinamento'
      ? 'from-gold-500/0 via-gold-500/60 to-gold-500/0'
      : categorySlug === 'automacao'
      ? 'from-sky-500/0 via-sky-500/60 to-sky-500/0'
      : 'from-emerald-500/0 via-emerald-500/60 to-emerald-500/0'

  return (
    <div
      className={cn(
        'absolute inset-x-0 top-0 h-px',
        'bg-gradient-to-r opacity-0 group-hover:opacity-100',
        'transition-opacity duration-400',
        glowColor
      )}
      aria-hidden="true"
    />
  )
}

// ─── SOLUTION CARD ────────────────────────────────────────────────────────────

export const SolutionCard = memo(function SolutionCard({
  solution,
  index = 0,
  onClick,
  className,
  compact = false,
}: SolutionCardProps) {
  const {
    number,
    title,
    shortDescription,
    categorySlug,
    icon,
    tags,
    isFeatured,
  } = solution

  const category = categoryMap[categorySlug]

  // Subtle 3-D tilt on mouse move
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springConfig = { stiffness: 300, damping: 30 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [3, -3]), springConfig)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-3, 3]), springConfig)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  // Tags to show — cap at 4 in compact, 5 in full
  const visibleTags = compact ? tags.slice(0, 3) : tags.slice(0, 5)
  const remainingTags = tags.length - visibleTags.length

  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('relative group cursor-pointer', className)}
      onClick={() => onClick?.(solution)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.(solution)}
      aria-label={`Ver detalhes: ${title}`}
    >
      {/* ── OUTER WRAPPER (handles border glow) ───────────────────────────── */}
      <div
        className={cn(
          'relative h-full rounded-2xl overflow-hidden',
          'border border-navy-600/80',
          'bg-navy-800/60 backdrop-blur-sm',
          'transition-all duration-300 ease-out',
          'group-hover:border-navy-500/80',
          'group-hover:shadow-card-hover',
          'group-hover:-translate-y-0.5',
        )}
      >
        {/* Top gradient border (lights up on hover) */}
        <CardBorderGlow categorySlug={categorySlug} />

        {/* Subtle grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(148,163,184,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px',
          }}
          aria-hidden="true"
        />

        {/* Featured glow bg */}
        {isFeatured && (
          <div
            className={cn(
              'absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none',
              'opacity-[0.06] blur-2xl',
              categorySlug === 'treinamento' && 'bg-gold-400',
              categorySlug === 'automacao'   && 'bg-sky-400',
              categorySlug === 'ia-aplicada' && 'bg-emerald-400'
            )}
            aria-hidden="true"
          />
        )}

        {/* ── CARD CONTENT ──────────────────────────────────────────────── */}
        <div className={cn('relative flex flex-col h-full', compact ? 'p-5' : 'p-6')}>

          {/* Top row: number + category badge + featured star */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <NumberBadge number={number} />
              <CategoryBadge category={categorySlug} size="xs" />
            </div>
            {isFeatured && (
              <div className="flex items-center gap-1 text-gold-500/60 group-hover:text-gold-400 transition-colors duration-250">
                <Sparkles className="w-3 h-3" />
                <span className="text-2xs font-bold uppercase tracking-wider">Destaque</span>
              </div>
            )}
          </div>

          {/* Icon + Title */}
          <div className="flex items-start gap-3 mb-3">
            <SolutionIcon
              iconName={icon}
              categorySlug={categorySlug}
              className="flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110"
            />
            <h3
              className={cn(
                'font-bold text-white leading-snug',
                'transition-colors duration-200',
                'group-hover:text-slate-50',
                compact ? 'text-sm' : 'text-base'
              )}
            >
              {title}
            </h3>
          </div>

          {/* Description — clamped to 2 lines */}
          {!compact && (
            <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 mb-4 flex-1">
              {shortDescription}
            </p>
          )}

          {/* Divider */}
          <div className="h-px bg-navy-600/60 mb-4" />

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {visibleTags.map((tag) => (
              <TechBadge key={tag} size="xs">
                {tag}
              </TechBadge>
            ))}
            {remainingTags > 0 && (
              <span className="text-2xs font-mono text-slate-500 px-1.5 py-0.5 rounded-full bg-navy-700/60 border border-navy-600 self-center">
                +{remainingTags}
              </span>
            )}
          </div>

          {/* CTA */}
          <div
            className={cn(
              'flex items-center gap-1.5 mt-auto',
              'text-sm font-semibold',
              categorySlug === 'treinamento' && 'text-gold-400',
              categorySlug === 'automacao'   && 'text-sky-400',
              categorySlug === 'ia-aplicada' && 'text-emerald-400',
              'group-hover:gap-2.5 transition-all duration-200'
            )}
          >
            <span>Saiba mais</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </motion.div>
  )
})

// ─── SKELETON CARD ────────────────────────────────────────────────────────────

export function SolutionCardSkeleton() {
  return (
    <div className="rounded-2xl border border-navy-600/50 bg-navy-800/40 p-6 animate-pulse">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-6 h-6 rounded-full bg-navy-600" />
        <div className="w-20 h-4 rounded-full bg-navy-600" />
      </div>
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-navy-600 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 rounded bg-navy-600 w-4/5" />
          <div className="h-4 rounded bg-navy-600 w-3/5" />
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3.5 rounded bg-navy-700 w-full" />
        <div className="h-3.5 rounded bg-navy-700 w-5/6" />
      </div>
      <div className="h-px bg-navy-600 mb-4" />
      <div className="flex gap-1.5 mb-4">
        {[80, 60, 70].map((w) => (
          <div key={w} className={`h-5 rounded-full bg-navy-600 w-${w < 70 ? 14 : 16}`} />
        ))}
      </div>
      <div className="h-4 rounded bg-navy-700 w-20" />
    </div>
  )
}

export default SolutionCard
