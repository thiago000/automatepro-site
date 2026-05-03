// src/components/layout/Footer.tsx
import { Link } from 'react-router-dom'
import {
  Zap,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Youtube,
  ArrowRight,
  ExternalLink,
  Shield,
  Clock,
} from 'lucide-react'
import { cn } from '../../lib/utils'

// ─── DATA ─────────────────────────────────────────────────────────────────────

const footerLinks = {
  solucoes: {
    title: 'Soluções',
    links: [
      { label: 'Treinamento Starter', href: '/solucao/treinamento-starter' },
      { label: 'Treinamento Pro', href: '/solucao/treinamento-pro' },
      { label: 'Automação de Planilhas', href: '/solucao/automacao-planilhas' },
      { label: 'Processamento de Documentos', href: '/solucao/processamento-documentos' },
      { label: 'Relatórios e Dashboards', href: '/solucao/relatorios-dashboards' },
      { label: 'Chatbot Personalizado', href: '/solucao/chatbot-atendimento' },
      { label: 'Ver catálogo completo', href: '/catalogo', isAccent: true },
    ],
  },
  empresa: {
    title: 'Empresa',
    links: [
      { label: 'Sobre a AutomatizeMe', href: '/sobre' },
      { label: 'Treinamentos', href: '/treinamentos' },
      { label: 'Diagnóstico Gratuito', href: '/diagnostico', isAccent: true },
      { label: 'Contato', href: '/contato' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Política de Privacidade', href: '/privacidade' },
      { label: 'Termos de Uso', href: '/termos' },
      { label: 'LGPD & Dados', href: '/lgpd' },
    ],
  },
}

const techStack = [
  { label: 'Claude AI', color: 'text-emerald-400' },
  { label: 'Python', color: 'text-sky-400' },
  { label: 'Lovable', color: 'text-gold-400' },
  { label: 'RPA', color: 'text-slate-400' },
  { label: 'n8n', color: 'text-amber-400' },
  { label: 'Supabase', color: 'text-emerald-400' },
]

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/automatizeme',
    icon: Linkedin,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/automatizeme',
    icon: Instagram,
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@automatizeme',
    icon: Youtube,
  },
]

const trustBadges = [
  { icon: Shield, label: 'LGPD Compliant' },
  { icon: Clock, label: 'Suporte 24/7' },
]

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

interface FooterLinkItem {
  label: string
  href: string
  isAccent?: boolean
  isExternal?: boolean
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string
  links: FooterLinkItem[]
}) {
  return (
    <div>
      <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map(({ label, href, isAccent, isExternal }) => (
          <li key={href}>
            {isExternal ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group flex items-center gap-1.5 text-sm transition-colors duration-150',
                  isAccent
                    ? 'text-gold-400 hover:text-gold-300 font-medium'
                    : 'text-slate-400 hover:text-slate-200'
                )}
              >
                {label}
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ) : (
              <Link
                to={href}
                className={cn(
                  'group flex items-center gap-1.5 text-sm transition-colors duration-150',
                  isAccent
                    ? 'text-gold-400 hover:text-gold-300 font-medium'
                    : 'text-slate-400 hover:text-slate-200'
                )}
              >
                {isAccent && (
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-150" />
                )}
                {label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="bg-navy-950 border-t border-navy-700/60"
      aria-label="Rodapé"
    >
      {/* Gold top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

      {/* ── NEWSLETTER / CTA BAND ─────────────────────────────────────────── */}
      <div className="bg-navy-900/50 border-b border-navy-700/60">
        <div className="max-w-layout mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-2xs font-bold text-gold-500 uppercase tracking-widest mb-1">
                Diagnóstico gratuito
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Descubra quanto sua empresa perde com{' '}
                <span className="text-gold-400">processos manuais</span>
              </h2>
              <p className="text-sm text-slate-400 mt-1.5">
                30 minutos com um especialista · Sem compromisso · 100% personalizado
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                to="/diagnostico"
                className={cn(
                  'flex items-center gap-2 px-6 py-3.5 rounded-xl',
                  'bg-gradient-gold text-navy-900 font-bold text-sm',
                  'shadow-gold hover:shadow-gold-lg',
                  'transition-all duration-250 hover:brightness-105',
                  'whitespace-nowrap'
                )}
              >
                Agendar Diagnóstico Gratuito
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN FOOTER BODY ──────────────────────────────────────────────── */}
      <div className="max-w-layout mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column — wider */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 w-fit group mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-gold-500 to-gold-300 shadow-gold-sm">
                <Zap className="w-5 h-5 text-navy-900 fill-navy-900" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-extrabold text-white">
                  Automate<span className="text-gold-400">Pro</span>
                </span>
                <span className="text-2xs font-medium text-slate-500 tracking-wider uppercase mt-0.5">
                  IA & Automação
                </span>
              </div>
            </Link>

            {/* Tagline */}
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              Transformamos processos manuais e repetitivos em fluxos automatizados,
              auditáveis e escaláveis para médias e grandes empresas.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <a
                href="mailto:contato@automatizeme.com.br"
                className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-gold-400 transition-colors group"
              >
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-navy-800 border border-navy-600 group-hover:border-gold-500/30 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                contato@automatizeme.com.br
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-gold-400 transition-colors group"
              >
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-navy-800 border border-navy-600 group-hover:border-gold-500/30 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                +55 (11) 9 9999-9999
              </a>
              <div className="flex items-center gap-2.5 text-sm text-slate-500">
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-navy-800 border border-navy-600">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                São Paulo, SP — Brasil
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={cn(
                    'flex items-center justify-center w-8 h-8 rounded-lg',
                    'bg-navy-800 border border-navy-600',
                    'text-slate-400 hover:text-white hover:border-navy-500',
                    'transition-all duration-150'
                  )}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <FooterLinkGroup {...footerLinks.solucoes} />
          <FooterLinkGroup {...footerLinks.empresa} />
          <FooterLinkGroup {...footerLinks.legal} />
        </div>
      </div>

      {/* ── BOTTOM BAR ────────────────────────────────────────────────────── */}
      <div className="border-t border-navy-700/60">
        <div className="max-w-layout mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            {/* Copyright */}
            <p className="text-xs text-slate-500 text-center sm:text-left">
              © {currentYear}{' '}
              <span className="text-slate-400 font-medium">AutomatizeMe</span>
              {' '}— Todos os direitos reservados.
            </p>

            {/* Tech stack badges */}
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span className="text-2xs text-slate-600 mr-0.5">Tecnologia:</span>
              {techStack.map(({ label, color }) => (
                <span
                  key={label}
                  className={cn(
                    'text-2xs font-mono font-medium px-2 py-0.5 rounded-full',
                    'bg-navy-800 border border-navy-700',
                    color
                  )}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-3">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 text-2xs text-slate-500"
                >
                  <Icon className="w-3 h-3 text-emerald-500" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gold accent */}
      <div className="h-0.5 bg-gradient-to-r from-gold-500/40 via-gold-500 to-gold-500/40" />
    </footer>
  )
}

export default Footer
