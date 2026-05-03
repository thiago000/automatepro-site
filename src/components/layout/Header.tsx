// src/components/layout/Header.tsx
import { useState, useEffect, useCallback } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  Zap,
  ChevronDown,
  LayoutGrid,
  GraduationCap,
  Phone,
  Info,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import type { NavItem } from '../../types'

// ─── NAVIGATION CONFIG ────────────────────────────────────────────────────────

const navItems: NavItem[] = [
  {
    label: 'Soluções',
    href: '/catalogo',
    children: [
      {
        label: 'Ver Catálogo Completo',
        href: '/catalogo',
      },
      {
        label: 'Treinamentos',
        href: '/treinamentos',
      },
      {
        label: 'Automações',
        href: '/catalogo?categoria=automacao',
      },
      {
        label: 'IA Aplicada',
        href: '/catalogo?categoria=ia-aplicada',
      },
    ],
  },
  {
    label: 'Sobre',
    href: '/sobre',
  },
  {
    label: 'Contato',
    href: '/contato',
  },
]

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

interface DropdownProps {
  item: NavItem
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}

function NavDropdown({ item, isOpen, onToggle, onClose }: DropdownProps) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={cn(
          'flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium',
          'transition-colors duration-200',
          'text-slate-300 hover:text-white hover:bg-navy-700/50',
          isOpen && 'text-white bg-navy-700/50'
        )}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {item.label}
        <ChevronDown
          className={cn(
            'w-3.5 h-3.5 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {/* Dropdown panel */}
      {isOpen && item.children && (
        <div
          className={cn(
            'absolute top-full left-0 mt-2 w-56',
            'bg-navy-800 border border-navy-600 rounded-xl',
            'shadow-card-md overflow-hidden',
            'animate-fade-down'
          )}
          onMouseLeave={onClose}
        >
          {/* Top accent line */}
          <div className="h-0.5 bg-gradient-gold w-full" />

          <div className="p-1.5">
            {item.children.map((child, i) => (
              <Link
                key={i}
                to={child.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-2.5 px-3 py-2.5 rounded-lg',
                  'text-sm text-slate-300 hover:text-white',
                  'hover:bg-navy-700/70 transition-colors duration-150',
                  'group'
                )}
              >
                <ArrowRight className="w-3.5 h-3.5 text-gold-500 opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all duration-150" />
                {child.label}
                {child.badge && (
                  <span className="ml-auto text-2xs font-bold text-gold-400 bg-gold-500/15 px-1.5 py-0.5 rounded-full">
                    {child.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── LOGO ─────────────────────────────────────────────────────────────────────

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-lg"
      aria-label="AutomatizeMe — Página Inicial"
    >
      {/* Icon mark */}
      <div
        className={cn(
          'relative flex items-center justify-center rounded-xl',
          'bg-gradient-to-br from-gold-500 to-gold-300',
          'shadow-gold-sm group-hover:shadow-gold transition-shadow duration-300',
          compact ? 'w-7 h-7' : 'w-9 h-9'
        )}
      >
        <Zap
          className={cn(
            'text-navy-900 fill-navy-900',
            compact ? 'w-4 h-4' : 'w-5 h-5'
          )}
        />
        {/* Subtle shine overlay */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
      </div>

      {/* Wordmark */}
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-base font-extrabold text-white tracking-tight">
            Automate
            <span className="text-gold-400">Pro</span>
          </span>
          <span className="text-2xs font-medium text-slate-400 tracking-wider uppercase mt-0.5">
            IA & Automação
          </span>
        </div>
      )}
    </Link>
  )
}

// ─── MOBILE MENU ──────────────────────────────────────────────────────────────

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const location = useLocation()

  // Close on route change
  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const menuLinks = [
    { label: 'Catálogo de Soluções', href: '/catalogo', icon: LayoutGrid },
    { label: 'Treinamentos', href: '/treinamentos', icon: GraduationCap },
    { label: 'Sobre', href: '/sobre', icon: Info },
    { label: 'Contato', href: '/contato', icon: Phone },
  ]

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-overlay bg-navy-950/80 backdrop-blur-sm',
          'transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={cn(
          'fixed top-0 right-0 h-full w-[85vw] max-w-sm z-modal',
          'bg-navy-800 border-l border-navy-600',
          'flex flex-col',
          'transition-transform duration-350 ease-out-expo',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-600">
          <Logo />
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-navy-700 transition-colors"
            aria-label="Fechar menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gold accent line */}
        <div className="h-0.5 bg-gradient-gold" />

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-6 px-4">
          <p className="text-2xs font-bold text-slate-500 uppercase tracking-widest px-2 mb-3">
            Navegação
          </p>
          <ul className="space-y-1">
            {menuLinks.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <NavLink
                  to={href}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-3 rounded-xl',
                      'text-sm font-medium transition-colors duration-150',
                      isActive
                        ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                        : 'text-slate-300 hover:text-white hover:bg-navy-700/70'
                    )
                  }
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA block */}
        <div className="p-4 border-t border-navy-600">
          <Link
            to="/diagnostico"
            onClick={onClose}
            className={cn(
              'flex items-center justify-center gap-2 w-full',
              'px-4 py-3.5 rounded-xl',
              'bg-gradient-gold text-navy-900 font-bold text-sm',
              'shadow-gold transition-all duration-250',
              'hover:shadow-gold-lg hover:brightness-105',
              'active:scale-[0.98]'
            )}
          >
            <Sparkles className="w-4 h-4" />
            Diagnóstico Gratuito
          </Link>
          <p className="text-center text-2xs text-slate-500 mt-2">
            30 min · Sem compromisso · Com especialista
          </p>
        </div>
      </div>
    </>
  )
}

// ─── HEADER ───────────────────────────────────────────────────────────────────

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 16)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label))
  }

  const closeDropdown = () => setOpenDropdown(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('[data-nav]')) {
        closeDropdown()
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-fixed',
          'transition-all duration-400',
          isScrolled
            ? [
                'bg-navy-900/95 backdrop-blur-md',
                'border-b border-navy-600/80',
                'shadow-card',
                'py-0',
              ]
            : ['bg-transparent', 'py-0']
        )}
      >
        {/* Top accent bar (visible only when not scrolled) */}
        {!isScrolled && (
          <div className="h-0.5 bg-gradient-gold animate-fade-in" />
        )}

        <div className="max-w-layout mx-auto px-4 sm:px-6">
          <div
            className={cn(
              'flex items-center justify-between',
              'transition-all duration-400',
              isScrolled ? 'h-14' : 'h-18'
            )}
          >
            {/* Logo */}
            <Logo />

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              data-nav
              aria-label="Navegação principal"
            >
              {navItems.map((item) =>
                item.children ? (
                  <NavDropdown
                    key={item.label}
                    item={item}
                    isOpen={openDropdown === item.label}
                    onToggle={() => toggleDropdown(item.label)}
                    onClose={closeDropdown}
                  />
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        'px-3 py-2 rounded-md text-sm font-medium',
                        'transition-colors duration-200',
                        isActive
                          ? 'text-gold-400 bg-gold-500/10'
                          : 'text-slate-300 hover:text-white hover:bg-navy-700/50'
                      )
                    }
                  >
                    {item.label}
                    {item.badge && (
                      <span className="ml-1.5 text-2xs font-bold text-gold-400 bg-gold-500/15 px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <NavLink
                to="/contato"
                className={({ isActive }) =>
                  cn(
                    'px-4 py-2 rounded-lg text-sm font-semibold',
                    'border transition-all duration-200',
                    isActive
                      ? 'border-gold-500/50 text-gold-400 bg-gold-500/10'
                      : 'border-navy-500 text-slate-300 hover:text-white hover:border-navy-400'
                  )
                }
              >
                Falar com especialista
              </NavLink>

              <Link
                to="/diagnostico"
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg',
                  'bg-gradient-gold text-navy-900 text-sm font-bold',
                  'shadow-gold-sm hover:shadow-gold',
                  'transition-all duration-250',
                  'hover:brightness-105 active:scale-[0.97]'
                )}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Diagnóstico Gratuito
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className={cn(
                'md:hidden p-2 rounded-lg',
                'text-slate-400 hover:text-white hover:bg-navy-700',
                'transition-colors duration-150'
              )}
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Spacer so page content clears the fixed header */}
      <div className="h-18" aria-hidden="true" />
    </>
  )
}

export default Header
