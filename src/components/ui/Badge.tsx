// src/components/ui/Badge.tsx
import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'
import type { CategorySlug } from '../../types'

// ─── TYPES ────────────────────────────────────────────────────────────────────

type BadgeVariant =
  | 'default'
  | 'category'
  | 'tech'
  | 'outline'
  | 'success'
  | 'warning'
  | 'danger'
  | 'muted'

type BadgeSize = 'xs' | 'sm' | 'md'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  /** For category variant — drives color automatically */
  category?: CategorySlug
  /** Dot indicator before label */
  dot?: boolean
  /** Icon element rendered before label */
  icon?: React.ReactNode
}

// ─── CATEGORY COLOR MAP ───────────────────────────────────────────────────────

const categoryStyles: Record<CategorySlug, string> = {
  treinamento: [
    'bg-gold-500/12 text-gold-400 border border-gold-500/30',
    'hover:bg-gold-500/20 hover:border-gold-500/50',
  ].join(' '),
  automacao: [
    'bg-sky-500/12 text-sky-400 border border-sky-500/30',
    'hover:bg-sky-500/20 hover:border-sky-500/50',
  ].join(' '),
  'ia-aplicada': [
    'bg-emerald-500/12 text-emerald-400 border border-emerald-500/30',
    'hover:bg-emerald-500/20 hover:border-emerald-500/50',
  ].join(' '),
}

const categoryDotColor: Record<CategorySlug, string> = {
  treinamento:  'bg-gold-400',
  automacao:    'bg-sky-400',
  'ia-aplicada':'bg-emerald-400',
}

// ─── TECH TAG COLOR MAP ───────────────────────────────────────────────────────

/** Specific colors for well-known tech tools */
const techColorMap: Record<string, string> = {
  'Claude AI':        'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'Python':           'bg-sky-500/10 text-sky-400 border-sky-500/30',
  'RPA':              'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'Lovable':          'bg-gold-500/10 text-gold-400 border-gold-500/30',
  'Lovable Pro':      'bg-gold-500/10 text-gold-400 border-gold-500/30',
  'LLM':              'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'Agentes':          'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  'No-Code':          'bg-purple-500/10 text-purple-400 border-purple-500/30',
  'Workshops':        'bg-rose-500/10 text-rose-400 border-rose-500/30',
  'Certificação':     'bg-gold-500/10 text-gold-400 border-gold-500/30',
  'Excel':            'bg-emerald-600/10 text-emerald-400 border-emerald-600/30',
  'Google Sheets':    'bg-sky-500/10 text-sky-400 border-sky-500/30',
  'ETL':              'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Pandas':           'bg-sky-600/10 text-sky-300 border-sky-600/30',
  'OCR':              'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'GED':              'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'IDP':              'bg-purple-500/10 text-purple-400 border-purple-500/30',
  'PDF':              'bg-rose-500/10 text-rose-400 border-rose-500/30',
  'Power BI':         'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'Metabase':         'bg-sky-500/10 text-sky-400 border-sky-500/30',
  'Looker':           'bg-purple-500/10 text-purple-400 border-purple-500/30',
  'SMTP':             'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'WhatsApp API':     'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'Teams':            'bg-purple-600/10 text-purple-400 border-purple-600/30',
  'Slack':            'bg-rose-500/10 text-rose-400 border-rose-500/30',
  'RAG':              'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'Jira':             'bg-sky-600/10 text-sky-400 border-sky-600/30',
  'Trello':           'bg-sky-500/10 text-sky-300 border-sky-500/30',
  'Webhooks':         'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'Asana':            'bg-rose-500/10 text-rose-400 border-rose-500/30',
  'REST API':         'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Middleware':       'bg-slate-500/15 text-slate-400 border-slate-500/30',
  'SAP':              'bg-sky-600/10 text-sky-300 border-sky-600/30',
  'TOTVS':            'bg-amber-600/10 text-amber-400 border-amber-600/30',
  'Active Directory': 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  'Google Workspace': 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  'HRIS':             'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'OFX':              'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'CNAB':             'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  'SQL':              'bg-sky-600/10 text-sky-400 border-sky-600/30',
  'Open Finance':     'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'Compliance':       'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'LGPD':             'bg-amber-500/10 text-amber-300 border-amber-500/25',
  'SOX':              'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'NLP':              'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'LegalTech':        'bg-purple-500/10 text-purple-400 border-purple-500/30',
  'GRC':              'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'APIs Gov':         'bg-sky-500/10 text-sky-400 border-sky-500/30',
  'Whisper':          'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Templates':        'bg-slate-500/15 text-slate-400 border-slate-500/30',
  'Promptflow':       'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'APIs REST':        'bg-slate-500/15 text-slate-300 border-slate-500/30',
}

/** Fallback for unknown tech tags */
const FALLBACK_TECH = 'bg-navy-700/80 text-slate-300 border-navy-600'

// ─── SIZE MAP ─────────────────────────────────────────────────────────────────

const sizeMap: Record<BadgeSize, string> = {
  xs: 'text-2xs px-1.5 py-0.5 gap-1',
  sm: 'text-xs  px-2   py-0.5 gap-1.5',
  md: 'text-sm  px-2.5 py-1   gap-2',
}

const dotSizeMap: Record<BadgeSize, string> = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2   h-2',
  md: 'w-2   h-2',
}

// ─── BASE VARIANT STYLES ─────────────────────────────────────────────────────

const variantBase: Record<BadgeVariant, string> = {
  default:  'bg-navy-700 text-slate-300 border border-navy-600',
  category: '', // driven by `category` prop
  tech:     '', // driven by label lookup
  outline:  'bg-transparent text-slate-300 border border-navy-500 hover:border-navy-400',
  success:  'bg-emerald-500/12 text-emerald-400 border border-emerald-500/30',
  warning:  'bg-amber-500/12 text-amber-400 border border-amber-500/30',
  danger:   'bg-rose-500/12 text-rose-400 border border-rose-500/30',
  muted:    'bg-navy-800/60 text-slate-500 border border-navy-700',
}

// ─── COMPONENT ────────────────────────────────────────────────────────────────

/**
 * Badge — pill/tag component for tech labels, categories and status indicators.
 *
 * @example
 * // Tech tag (auto-colored by label)
 * <Badge variant="tech">Claude AI</Badge>
 *
 * // Category badge (auto-colored by category slug)
 * <Badge variant="category" category="automacao">Automação</Badge>
 *
 * // With dot indicator
 * <Badge variant="success" dot>Ativo</Badge>
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'default',
      size = 'sm',
      category,
      dot,
      icon,
      className,
      children,
      ...props
    },
    ref
  ) => {
    // Resolve color classes based on variant
    let colorClasses = variantBase[variant]

    if (variant === 'category' && category) {
      colorClasses = categoryStyles[category] ?? variantBase.default
    }

    if (variant === 'tech' && typeof children === 'string') {
      colorClasses = `${techColorMap[children] ?? FALLBACK_TECH} border`
    }

    // Dot color
    const dotColor =
      variant === 'category' && category
        ? categoryDotColor[category]
        : variant === 'success'
        ? 'bg-emerald-400'
        : variant === 'warning'
        ? 'bg-amber-400'
        : variant === 'danger'
        ? 'bg-rose-400'
        : 'bg-slate-400'

    return (
      <span
        ref={ref}
        className={cn(
          // Base layout
          'inline-flex items-center rounded-full font-medium',
          'font-mono tracking-tight',
          'select-none whitespace-nowrap',
          'transition-colors duration-150',
          // Size
          sizeMap[size],
          // Colors
          colorClasses,
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              'rounded-full flex-shrink-0 animate-pulse',
              dotSizeMap[size],
              dotColor
            )}
            aria-hidden="true"
          />
        )}
        {icon && (
          <span className="flex-shrink-0" aria-hidden="true">
            {icon}
          </span>
        )}
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

// ─── CONVENIENCE WRAPPERS ─────────────────────────────────────────────────────

/**
 * TechBadge — convenience wrapper for tech stack tags.
 * Automatically colors based on the technology name.
 */
export function TechBadge({
  children,
  size = 'xs',
  className,
  ...props
}: Omit<BadgeProps, 'variant'>) {
  return (
    <Badge
      variant="tech"
      size={size}
      className={cn('cursor-default', className)}
      {...props}
    >
      {children}
    </Badge>
  )
}

/**
 * CategoryBadge — convenience wrapper for solution category labels.
 */
export function CategoryBadge({
  category,
  children,
  size = 'xs',
  dot = true,
  className,
  ...props
}: Omit<BadgeProps, 'variant'> & { category: CategorySlug }) {
  const label =
    typeof children === 'string'
      ? children
      : category === 'treinamento'
      ? 'Treinamento'
      : category === 'automacao'
      ? 'Automação'
      : 'IA Aplicada'

  return (
    <Badge
      variant="category"
      category={category}
      size={size}
      dot={dot}
      className={cn('uppercase tracking-wider', className)}
      {...props}
    >
      {label}
    </Badge>
  )
}

/**
 * StatusBadge — for lead or system status indicators.
 */
type StatusBadgeProps = {
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'closed' | 'lost' | 'active' | 'inactive'
  size?: BadgeSize
  className?: string
}

const statusConfig: Record<StatusBadgeProps['status'], { variant: BadgeVariant; label: string }> = {
  new:       { variant: 'warning', label: 'Novo' },
  contacted: { variant: 'default', label: 'Contatado' },
  qualified: { variant: 'success', label: 'Qualificado' },
  proposal:  { variant: 'success', label: 'Proposta' },
  closed:    { variant: 'success', label: 'Fechado' },
  lost:      { variant: 'danger',  label: 'Perdido' },
  active:    { variant: 'success', label: 'Ativo' },
  inactive:  { variant: 'muted',   label: 'Inativo' },
}

export function StatusBadge({ status, size = 'sm', className }: StatusBadgeProps) {
  const { variant, label } = statusConfig[status]
  return (
    <Badge variant={variant} size={size} dot className={className}>
      {label}
    </Badge>
  )
}

export default Badge
