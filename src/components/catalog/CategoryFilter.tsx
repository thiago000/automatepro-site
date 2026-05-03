// src/components/solutions/CategoryFilter.tsx
import { useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutGrid,
  GraduationCap,
  Zap,
  FileText,
  BarChart3,
  Brain,
  MessageSquare,
  UserPlus,
  DollarSign,
  ShieldCheck,
  GitMerge,
  Search,
  X,
  SlidersHorizontal,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import type { CategorySlug } from '../../types'

// ─── FILTER CONFIG ────────────────────────────────────────────────────────────

export type FilterId =
  | 'all'
  | CategorySlug
  | 'planilhas'
  | 'documentos'
  | 'relatorios'
  | 'atendimento'
  | 'rh'
  | 'financeiro'
  | 'compliance'
  | 'integracoes'

export interface FilterOption {
  id: FilterId
  label: string
  shortLabel?: string   // Used on mobile when space is tight
  icon: React.ComponentType<{ className?: string }>
  /** How many solutions match this filter (shown as badge) */
  count?: number
  /** Which solution slugs belong to this filter (for runtime filtering) */
  slugs?: string[]
  /** Color classes when active */
  activeColor: string
  activeText: string
  activeBorder: string
  dotColor: string
}

export const filterOptions: FilterOption[] = [
  {
    id: 'all',
    label: 'Todas as soluções',
    shortLabel: 'Todas',
    icon: LayoutGrid,
    activeColor: 'bg-navy-600',
    activeText: 'text-white',
    activeBorder: 'border-navy-400',
    dotColor: 'bg-slate-300',
  },
  {
    id: 'treinamento',
    label: 'Treinamento',
    icon: GraduationCap,
    activeColor: 'bg-gold-500/15',
    activeText: 'text-gold-400',
    activeBorder: 'border-gold-500/50',
    dotColor: 'bg-gold-400',
  },
  {
    id: 'automacao',
    label: 'Automação',
    icon: Zap,
    activeColor: 'bg-sky-500/12',
    activeText: 'text-sky-400',
    activeBorder: 'border-sky-500/50',
    dotColor: 'bg-sky-400',
  },
  {
    id: 'planilhas',
    label: 'Planilhas & Dados',
    shortLabel: 'Planilhas',
    icon: BarChart3,
    activeColor: 'bg-sky-500/12',
    activeText: 'text-sky-400',
    activeBorder: 'border-sky-500/50',
    dotColor: 'bg-sky-400',
    slugs: ['automacao-planilhas', 'relatorios-dashboards'],
  },
  {
    id: 'documentos',
    label: 'Documental',
    icon: FileText,
    activeColor: 'bg-amber-500/12',
    activeText: 'text-amber-400',
    activeBorder: 'border-amber-500/50',
    dotColor: 'bg-amber-400',
    slugs: ['processamento-documentos', 'analise-contratos'],
  },
  {
    id: 'relatorios',
    label: 'Relatórios',
    icon: BarChart3,
    activeColor: 'bg-purple-500/12',
    activeText: 'text-purple-400',
    activeBorder: 'border-purple-500/50',
    dotColor: 'bg-purple-400',
    slugs: ['relatorios-dashboards'],
  },
  {
    id: 'ia-aplicada',
    label: 'IA Aplicada',
    shortLabel: 'IA',
    icon: Brain,
    activeColor: 'bg-emerald-500/12',
    activeText: 'text-emerald-400',
    activeBorder: 'border-emerald-500/50',
    dotColor: 'bg-emerald-400',
  },
  {
    id: 'atendimento',
    label: 'Atendimento',
    icon: MessageSquare,
    activeColor: 'bg-rose-500/12',
    activeText: 'text-rose-400',
    activeBorder: 'border-rose-500/50',
    dotColor: 'bg-rose-400',
    slugs: ['chatbot-atendimento', 'controle-demandas'],
  },
  {
    id: 'rh',
    label: 'RH & Pessoas',
    shortLabel: 'RH',
    icon: UserPlus,
    activeColor: 'bg-pink-500/12',
    activeText: 'text-pink-400',
    activeBorder: 'border-pink-500/50',
    dotColor: 'bg-pink-400',
    slugs: ['onboarding-colaboradores', 'treinamento-starter', 'treinamento-pro'],
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    icon: DollarSign,
    activeColor: 'bg-teal-500/12',
    activeText: 'text-teal-400',
    activeBorder: 'border-teal-500/50',
    dotColor: 'bg-teal-400',
    slugs: ['conciliacao-financeira', 'automacao-planilhas', 'relatorios-dashboards'],
  },
  {
    id: 'compliance',
    label: 'Compliance',
    icon: ShieldCheck,
    activeColor: 'bg-amber-600/12',
    activeText: 'text-amber-400',
    activeBorder: 'border-amber-600/50',
    dotColor: 'bg-amber-500',
    slugs: ['auditoria-automatizada', 'compliance-regulatorio', 'analise-contratos'],
  },
  {
    id: 'integracoes',
    label: 'Integrações',
    icon: GitMerge,
    activeColor: 'bg-cyan-500/12',
    activeText: 'text-cyan-400',
    activeBorder: 'border-cyan-500/50',
    dotColor: 'bg-cyan-400',
    slugs: ['integracao-sistemas-legados'],
  },
]

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface CategoryFilterProps {
  activeFilter: FilterId
  onFilterChange: (id: FilterId) => void
  searchQuery: string
  onSearchChange: (q: string) => void
  resultCount: number
  totalCount: number
  className?: string
}

// ─── FILTER PILL ──────────────────────────────────────────────────────────────

interface FilterPillProps {
  option: FilterOption
  isActive: boolean
  count?: number
  onClick: () => void
}

function FilterPill({ option, isActive, count, onClick }: FilterPillProps) {
  const Icon = option.icon

  return (
    <motion.button
      layout
      onClick={onClick}
      className={cn(
        'relative flex items-center gap-1.5 px-3 py-1.5 rounded-full',
        'text-xs font-semibold whitespace-nowrap',
        'border transition-colors duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500',
        isActive
          ? [option.activeColor, option.activeText, option.activeBorder]
          : [
              'bg-navy-800/60 text-slate-400 border-navy-600/80',
              'hover:text-slate-200 hover:border-navy-500 hover:bg-navy-700/60',
            ]
      )}
      aria-pressed={isActive}
      aria-label={`Filtrar por ${option.label}`}
      whileTap={{ scale: 0.96 }}
    >
      {/* Active indicator dot */}
      {isActive && (
        <motion.span
          layoutId={`dot-${option.id}`}
          className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', option.dotColor)}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      )}

      <Icon className="w-3 h-3 flex-shrink-0" />

      <span className="hidden sm:inline">{option.label}</span>
      <span className="sm:hidden">{option.shortLabel ?? option.label}</span>

      {/* Count badge */}
      {count !== undefined && count > 0 && (
        <span
          className={cn(
            'flex items-center justify-center min-w-[18px] h-[18px] px-1',
            'rounded-full text-2xs font-bold',
            isActive
              ? 'bg-white/15 text-white'
              : 'bg-navy-700 text-slate-400'
          )}
        >
          {count}
        </span>
      )}

      {/* Active underline glow */}
      {isActive && (
        <motion.span
          layoutId="filter-active-bg"
          className="absolute inset-0 rounded-full -z-10"
          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
        />
      )}
    </motion.button>
  )
}

// ─── SEARCH BAR ───────────────────────────────────────────────────────────────

interface SearchBarProps {
  value: string
  onChange: (v: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClear = useCallback(() => {
    onChange('')
    inputRef.current?.focus()
  }, [onChange])

  return (
    <div className="relative flex items-center group">
      <Search
        className={cn(
          'absolute left-3 w-3.5 h-3.5 pointer-events-none',
          'transition-colors duration-200',
          value ? 'text-gold-400' : 'text-slate-500 group-focus-within:text-slate-300'
        )}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar solução ou tecnologia…"
        className={cn(
          'w-full sm:w-64 pl-8 pr-8 py-2 rounded-xl',
          'bg-navy-800/70 border text-sm',
          'text-slate-200 placeholder:text-slate-500',
          'transition-all duration-250',
          'focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500/50',
          value
            ? 'border-gold-500/30 bg-navy-800'
            : 'border-navy-600 hover:border-navy-500'
        )}
        aria-label="Buscar soluções"
      />
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            onClick={handleClear}
            className="absolute right-2.5 p-0.5 rounded-full text-slate-400 hover:text-white hover:bg-navy-600 transition-colors"
            aria-label="Limpar busca"
          >
            <X className="w-3 h-3" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── RESULTS COUNTER ─────────────────────────────────────────────────────────

function ResultsCounter({
  resultCount,
  totalCount,
  hasActiveFilter,
}: {
  resultCount: number
  totalCount: number
  hasActiveFilter: boolean
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${resultCount}-${hasActiveFilter}`}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 4 }}
        transition={{ duration: 0.2 }}
        className="flex items-center gap-1.5 text-xs text-slate-500"
      >
        <span className="font-bold text-slate-300">{resultCount}</span>
        <span>de</span>
        <span>{totalCount}</span>
        <span>soluções</span>
        {hasActiveFilter && (
          <span className="text-gold-500/70">· filtradas</span>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

// ─── CATEGORY FILTER ─────────────────────────────────────────────────────────

export function CategoryFilter({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  resultCount,
  totalCount,
  className,
}: CategoryFilterProps) {
  const hasActiveFilter = activeFilter !== 'all' || searchQuery.length > 0

  return (
    <div
      className={cn(
        'sticky top-14 z-sticky',
        'bg-navy-900/80 backdrop-blur-md',
        'border-b border-navy-700/60',
        'py-3',
        className
      )}
      role="toolbar"
      aria-label="Filtros do catálogo"
    >
      <div className="max-w-layout mx-auto px-4 sm:px-6">

        {/* ── TOP ROW: search + results counter ─────────────────────────── */}
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:inline">
              Filtrar por
            </span>
          </div>

          <div className="flex items-center gap-4">
            <ResultsCounter
              resultCount={resultCount}
              totalCount={totalCount}
              hasActiveFilter={hasActiveFilter}
            />
            <SearchBar value={searchQuery} onChange={onSearchChange} />
          </div>
        </div>

        {/* ── FILTER PILLS ROW ──────────────────────────────────────────── */}
        <div className="relative">
          {/* Horizontal scroll shadow masks */}
          <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-navy-900/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-navy-900/80 to-transparent z-10 pointer-events-none" />

          <div
            className="flex items-center gap-1.5 overflow-x-auto scroll-smooth pb-0.5"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filterOptions.map((option) => (
              <FilterPill
                key={option.id}
                option={option}
                isActive={activeFilter === option.id}
                onClick={() => onFilterChange(option.id)}
              />
            ))}

            {/* Reset button — only visible when filter is active */}
            <AnimatePresence>
              {hasActiveFilter && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9, x: -8 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: -8 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => {
                    onFilterChange('all')
                    onSearchChange('')
                  }}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full',
                    'text-xs font-semibold whitespace-nowrap',
                    'border border-rose-500/30 bg-rose-500/10 text-rose-400',
                    'hover:bg-rose-500/15 hover:border-rose-500/50',
                    'transition-colors duration-150',
                    'flex-shrink-0 ml-1'
                  )}
                  aria-label="Limpar todos os filtros"
                >
                  <X className="w-3 h-3" />
                  Limpar filtros
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryFilter
