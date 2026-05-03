// src/components/contact/ContactForm.tsx
import { useState, useId } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Building2,
  Briefcase,
  Mail,
  Phone,
  ChevronDown,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowRight,
  Clock,
  Shield,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { insertLead } from '../../lib/supabase'
import type { TargetSegment } from '../../types'

// ─── VALIDATION SCHEMA ────────────────────────────────────────────────────────

const SEGMENTS: [TargetSegment, ...TargetSegment[]] = [
  'Financeiro & Contábil',
  'Jurídico & Compliance',
  'RH & Departamento Pessoal',
  'Operações & Logística',
  'Saúde & Hospitais',
  'Varejo & e-Commerce',
  'Construção Civil',
  'Educação & EdTech',
]

const schema = z.object({
  name: z
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(80, 'Nome muito longo'),
  company: z
    .string()
    .min(2, 'Nome da empresa deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo'),
  role: z
    .string()
    .min(2, 'Cargo deve ter pelo menos 2 caracteres')
    .max(80, 'Cargo muito longo'),
  email: z
    .string()
    .email('E-mail inválido')
    .refine(
      (v) => !v.endsWith('@gmail.com') && !v.endsWith('@hotmail.com') && !v.endsWith('@yahoo.com'),
      'Use seu e-mail corporativo'
    ),
  phone: z
    .string()
    .regex(/^[\d\s()\-+]{10,20}$/, 'Telefone inválido')
    .optional()
    .or(z.literal('')),
  segment: z.enum(SEGMENTS, { required_error: 'Selecione uma área de interesse' }),
  challenge: z
    .string()
    .min(20, 'Descreva seu desafio com pelo menos 20 caracteres')
    .max(1000, 'Máximo de 1000 caracteres'),
  // Honeypot — must stay empty
  _hp: z.string().max(0).optional(),
})

type FormValues = z.infer<typeof schema>

// ─── FORM FIELD COMPONENTS ────────────────────────────────────────────────────

interface FieldProps {
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
  hint?: string
}

function Field({ label, error, required, children, hint }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
        {label}
        {required && <span className="text-gold-400" aria-label="obrigatório">*</span>}
      </label>
      {children}
      <AnimatePresence mode="wait">
        {error ? (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-1.5 text-xs text-rose-400"
            role="alert"
          >
            <AlertCircle className="w-3 h-3 flex-shrink-0" />
            {error}
          </motion.p>
        ) : hint ? (
          <p className="text-xs text-slate-600">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ComponentType<{ className?: string }>
  hasError?: boolean
}

function Input({ icon: Icon, hasError, className, ...props }: InputProps) {
  return (
    <div className="relative">
      {Icon && (
        <Icon className={cn(
          'absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none',
          'transition-colors duration-200',
          hasError ? 'text-rose-500' : 'text-slate-500'
        )} />
      )}
      <input
        className={cn(
          'w-full rounded-xl border bg-navy-900/60 text-sm text-slate-200',
          'placeholder:text-slate-600',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2',
          Icon ? 'pl-10 pr-4 py-3' : 'px-4 py-3',
          hasError
            ? 'border-rose-500/50 focus:ring-rose-500/25 focus:border-rose-500/70'
            : 'border-navy-600 focus:ring-gold-500/25 focus:border-gold-500/50 hover:border-navy-500',
          className
        )}
        {...props}
      />
    </div>
  )
}

// ─── SUCCESS STATE ────────────────────────────────────────────────────────────

function SuccessState({ name }: { name: string }) {
  const firstName = name.split(' ')[0]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center py-8 px-4 gap-6"
    >
      {/* Animated checkmark */}
      <div className="relative">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5, type: 'spring', stiffness: 200 }}
          className="flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40"
        >
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
        </motion.div>
        {/* Pulse rings */}
        {[1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border border-emerald-500/20"
            animate={{ scale: [1, 1.6 + i * 0.3], opacity: [0.5, 0] }}
            transition={{ duration: 1.8, delay: i * 0.3, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}
      </div>

      <div>
        <h3 className="text-2xl font-extrabold text-white mb-2">
          Recebido, {firstName}! 🎉
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
          Sua solicitação foi registrada com sucesso. Um especialista da AutomatizeMe
          entrará em contato em até{' '}
          <span className="text-white font-semibold">4 horas úteis</span>{' '}
          para agendar o diagnóstico gratuito.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 text-xs text-slate-500 bg-navy-800/60 border border-navy-700 rounded-xl px-5 py-4 w-full max-w-xs">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
          <span>Resposta em até 4h úteis</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
          <span>Dados protegidos — LGPD</span>
        </div>
      </div>

      <a
        href="/catalogo"
        className={cn(
          'inline-flex items-center gap-2 px-5 py-3 rounded-xl',
          'bg-navy-700/80 border border-navy-600',
          'text-sm font-semibold text-slate-300 hover:text-white',
          'hover:border-navy-500 hover:bg-navy-700',
          'transition-all duration-200'
        )}
      >
        Explorar soluções enquanto isso
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </motion.div>
  )
}

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────

interface ContactFormProps {
  /** Anchor id so CTAs can link here */
  id?: string
  /** Compact mode — for embedding inside a page section */
  compact?: boolean
  className?: string
}

export function ContactForm({ id = 'contato', compact = false, className }: ContactFormProps) {
  const formId = useId()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [submittedName, setSubmittedName] = useState('')
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isValid, dirtyFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      company: '',
      role: '',
      email: '',
      phone: '',
      challenge: '',
      _hp: '',
    },
  })

  const challengeValue = watch('challenge', '')
  const maxChars = 1000

  const onSubmit = async (data: FormValues) => {
    // Honeypot check — bots fill hidden fields
    if (data._hp) return

    setStatus('loading')
    setServerError(null)

    try {
      await insertLead({
        name: data.name,
        email: data.email,
        company: data.company,
        role: data.role || null,
        phone: data.phone || null,
        main_challenge: data.challenge,
        segments_interest: [data.segment],
      })

      setSubmittedName(data.name)
      setStatus('success')

      // Track conversion event (if analytics is set up)
      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', 'lead_form_submit', {
          event_category: 'conversion',
          event_label: data.segment,
        })
      }
    } catch (err) {
      console.error('[ContactForm] Submit error:', err)
      setServerError(
        'Ocorreu um erro ao enviar. Tente novamente ou entre em contato pelo WhatsApp.'
      )
      setStatus('error')
    }
  }

  // ── RENDER SUCCESS ─────────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <section id={id} className={cn('relative', className)}>
        <SuccessState name={submittedName} />
      </section>
    )
  }

  return (
    <section
      id={id}
      className={cn('relative', className)}
      aria-labelledby={`${formId}-title`}
    >
      {/* Form card */}
      <div className={cn(
        'relative overflow-hidden rounded-2xl',
        'bg-navy-800/70 border border-navy-600/80',
        'backdrop-blur-sm',
        !compact && 'p-6 sm:p-8 lg:p-10'
      )}>

        {/* Top gold accent */}
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500/70 to-transparent" aria-hidden="true" />

        {/* Background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold-500/[0.04] blur-[80px] pointer-events-none" aria-hidden="true" />

        {!compact && (
          <div className="relative mb-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                Diagnóstico Gratuito
              </span>
            </div>

            <h2
              id={`${formId}-title`}
              className="text-2xl sm:text-3xl font-extrabold text-white mb-2 leading-snug"
            >
              Solicite seu diagnóstico{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #D4A843 0%, #F0C060 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                gratuito
              </span>
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
              Em 30 minutos mapeamos os maiores gargalos da sua operação e indicamos
              quais automações geram mais retorno para o seu contexto específico.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-4">
              {[
                { icon: Clock,   text: 'Resposta em até 4h' },
                { icon: Shield,  text: 'LGPD compliant' },
                { icon: CheckCircle2, text: 'Sem compromisso' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Icon className="w-3.5 h-3.5 text-emerald-500" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── FORM ──────────────────────────────────────────────────────────── */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="relative"
          aria-label="Formulário de diagnóstico gratuito"
        >
          {/* Honeypot field — invisible to humans */}
          <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true">
            <input
              {...register('_hp')}
              tabIndex={-1}
              autoComplete="off"
              type="text"
            />
          </div>

          {/* ── ROW 1: Name + Company ────────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Field label="Nome completo" error={errors.name?.message} required>
              <Input
                icon={User}
                placeholder="Maria Silva"
                hasError={!!errors.name}
                aria-invalid={!!errors.name}
                autoComplete="name"
                {...register('name')}
              />
            </Field>

            <Field label="Empresa" error={errors.company?.message} required>
              <Input
                icon={Building2}
                placeholder="Empresa Ltda."
                hasError={!!errors.company}
                aria-invalid={!!errors.company}
                autoComplete="organization"
                {...register('company')}
              />
            </Field>
          </div>

          {/* ── ROW 2: Role + Email ──────────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Field label="Cargo" error={errors.role?.message} required>
              <Input
                icon={Briefcase}
                placeholder="Diretor de Operações"
                hasError={!!errors.role}
                aria-invalid={!!errors.role}
                autoComplete="organization-title"
                {...register('role')}
              />
            </Field>

            <Field
              label="E-mail corporativo"
              error={errors.email?.message}
              hint={!dirtyFields.email ? 'Use seu e-mail da empresa' : undefined}
              required
            >
              <Input
                icon={Mail}
                type="email"
                placeholder="maria@empresa.com.br"
                hasError={!!errors.email}
                aria-invalid={!!errors.email}
                autoComplete="email"
                {...register('email')}
              />
            </Field>
          </div>

          {/* ── ROW 3: Phone + Segment ───────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Field label="Telefone / WhatsApp" error={errors.phone?.message}>
              <Input
                icon={Phone}
                type="tel"
                placeholder="(11) 9 9999-9999"
                hasError={!!errors.phone}
                autoComplete="tel"
                {...register('phone')}
              />
            </Field>

            <Field label="Área de interesse" error={errors.segment?.message} required>
              <Controller
                name="segment"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <select
                      {...field}
                      aria-invalid={!!errors.segment}
                      className={cn(
                        'w-full appearance-none rounded-xl border bg-navy-900/60',
                        'text-sm px-4 py-3 pr-10',
                        'transition-all duration-200',
                        'focus:outline-none focus:ring-2',
                        !field.value && 'text-slate-600',
                        field.value && 'text-slate-200',
                        errors.segment
                          ? 'border-rose-500/50 focus:ring-rose-500/25'
                          : 'border-navy-600 focus:ring-gold-500/25 focus:border-gold-500/50 hover:border-navy-500'
                      )}
                    >
                      <option value="" disabled>Selecione seu segmento…</option>
                      {SEGMENTS.map((seg) => (
                        <option key={seg} value={seg} className="bg-navy-900 text-slate-200">
                          {seg}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                )}
              />
            </Field>
          </div>

          {/* ── Challenge textarea ───────────────────────────────────────── */}
          <div className="mb-6">
            <Field
              label="Descreva seu desafio"
              error={errors.challenge?.message}
              required
            >
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                <textarea
                  placeholder="Ex: Nosso time gasta 3 horas por dia preenchendo planilhas de conciliação manualmente. Temos 200+ documentos para processar mensalmente e o processo é todo manual…"
                  rows={4}
                  maxLength={maxChars}
                  aria-invalid={!!errors.challenge}
                  className={cn(
                    'w-full rounded-xl border bg-navy-900/60 text-sm text-slate-200',
                    'placeholder:text-slate-600 resize-none',
                    'pl-10 pr-4 pt-3 pb-8',
                    'transition-all duration-200',
                    'focus:outline-none focus:ring-2',
                    errors.challenge
                      ? 'border-rose-500/50 focus:ring-rose-500/25 focus:border-rose-500/70'
                      : 'border-navy-600 focus:ring-gold-500/25 focus:border-gold-500/50 hover:border-navy-500'
                  )}
                  {...register('challenge')}
                />
                {/* Char counter */}
                <span className={cn(
                  'absolute bottom-2.5 right-3 text-2xs font-mono',
                  challengeValue.length > maxChars * 0.9 ? 'text-amber-500' : 'text-slate-600'
                )}>
                  {challengeValue.length}/{maxChars}
                </span>
              </div>
            </Field>
          </div>

          {/* ── Server error ─────────────────────────────────────────────── */}
          <AnimatePresence>
            {status === 'error' && serverError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  'flex items-start gap-3 mb-4 p-4 rounded-xl',
                  'bg-rose-500/10 border border-rose-500/25 text-sm text-rose-300'
                )}
                role="alert"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
                <div>
                  <p className="font-semibold text-rose-200 mb-0.5">Erro ao enviar</p>
                  <p>{serverError}</p>
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-rose-300 hover:text-white underline mt-1"
                  >
                    Contato via WhatsApp
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Submit ───────────────────────────────────────────────────── */}
          <motion.button
            type="submit"
            disabled={status === 'loading'}
            whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
            className={cn(
              'relative w-full flex items-center justify-center gap-2.5',
              'px-6 py-4 rounded-xl overflow-hidden',
              'font-bold text-base transition-all duration-300',
              status === 'loading'
                ? 'bg-gold-500/50 text-navy-900/70 cursor-not-allowed'
                : [
                    'bg-gradient-to-r from-gold-500 to-gold-300 text-navy-900',
                    'shadow-gold hover:shadow-gold-lg',
                    'hover:brightness-105',
                  ]
            )}
            aria-busy={status === 'loading'}
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Enviando…</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Solicitar diagnóstico gratuito</span>
                <Send className="w-4 h-4 ml-1" />
              </>
            )}
          </motion.button>

          <p className="text-center text-xs text-slate-600 mt-3">
            Ao enviar você concorda com nossa{' '}
            <a href="/privacidade" className="text-slate-500 hover:text-slate-300 underline">
              Política de Privacidade
            </a>
            . Dados tratados conforme a LGPD.
          </p>
        </form>
      </div>
    </section>
  )
}

export default ContactForm
