// src/types/index.ts

// ─── CATEGORY ─────────────────────────────────────────────────────────────────

export type CategorySlug = 'treinamento' | 'automacao' | 'ia-aplicada'

export interface Category {
  id: string
  slug: CategorySlug
  name: string
  label: string          // Short display label, e.g. "Treinamento"
  description: string
  colorClass: string     // Tailwind bg color class
  textClass: string      // Tailwind text color class
  borderClass: string    // Tailwind border color class
  iconName: string       // lucide-react icon name
  count?: number         // Number of solutions in this category
}

// ─── SOLUTION ─────────────────────────────────────────────────────────────────

export type TargetSegment =
  | 'Financeiro & Contábil'
  | 'Jurídico & Compliance'
  | 'RH & Departamento Pessoal'
  | 'Operações & Logística'
  | 'Saúde & Hospitais'
  | 'Varejo & e-Commerce'
  | 'Construção Civil'
  | 'Educação & EdTech'
  | 'Todos os segmentos'

export interface Solution {
  id: string                     // e.g. "sol-01"
  slug: string                   // URL-safe, e.g. "treinamento-starter"
  number: number                 // Display number 1–14
  categorySlug: CategorySlug
  icon: string                   // lucide-react icon name
  title: string
  shortDescription: string       // ≤ 120 chars — used on cards
  fullDescription: string        // Full paragraph(s) — used in modal/detail page
  benefits: string[]             // 3–5 bullet points
  tags: string[]                 // Tech stack badges: ["Claude AI", "Python", ...]
  targetSegments: TargetSegment[]
  roiEstimate?: string           // e.g. "70–90% redução no tempo de processamento"
  isFeatured: boolean            // Show in homepage preview
  isActive: boolean
  sortOrder: number
}

// ─── LEAD / FORMS ─────────────────────────────────────────────────────────────

export type CompanySize =
  | '10-50'
  | '50-200'
  | '200-500'
  | '500-2000'
  | '2000+'

export type ContactSubject =
  | 'Solicitar proposta comercial'
  | 'Agendar diagnóstico gratuito'
  | 'Dúvida sobre uma solução'
  | 'Parceria ou indicação'
  | 'Suporte a cliente existente'
  | 'Outro'

export type PreferredContact = 'email' | 'whatsapp' | 'videocall'

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'closed' | 'lost'

export interface ContactFormData {
  name: string
  email: string
  company: string
  role?: string
  phone?: string
  subject: ContactSubject
  message: string
  // honeypot — must remain empty
  _gotcha?: string
}

export interface LeadFormData {
  name: string
  email: string
  company: string
  role?: string
  phone?: string
  companySize?: CompanySize
  mainChallenge?: string
  segmentsInterest?: TargetSegment[]
  solutionsInterest?: string[]  // solution slugs
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
}

export interface DiagnosisStep1 {
  name: string
  email: string
  company: string
  role: string
  phone: string
  companySize: CompanySize
}

export interface DiagnosisStep2 {
  monthlyDocVolume: string
  currentTools: string[]
  mainBottlenecks: string[]
  prioritySolutions: string[]   // solution slugs
}

export interface DiagnosisStep3 {
  desiredTimeline: string
  budgetRange: string
  preferredContact: PreferredContact
  preferredTime: string
  additionalNotes?: string
}

export interface DiagnosisFormData
  extends DiagnosisStep1,
    DiagnosisStep2,
    DiagnosisStep3 {}

// ─── TESTIMONIAL ──────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  segment?: TargetSegment
  testimonialText: string
  avatarUrl?: string
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
}

// ─── UI / NAVIGATION ──────────────────────────────────────────────────────────

export interface NavLink {
  label: string
  href: string
  isExternal?: boolean
  badge?: string           // Optional badge text, e.g. "Novo"
}

export interface NavItem extends NavLink {
  children?: NavLink[]     // Dropdown sub-links
}

export interface BreadcrumbItem {
  label: string
  href?: string            // Omit for current (last) item
}

// ─── FILTER / CATALOG ─────────────────────────────────────────────────────────

export interface CatalogFilters {
  search: string
  category: CategorySlug | 'all'
  segment: TargetSegment | 'all'
}

export type SortOption = 'number' | 'category' | 'featured'

// ─── API / SUPABASE RESPONSES ─────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  loading: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

// ─── STATS ────────────────────────────────────────────────────────────────────

export interface StatItem {
  value: number
  suffix: string           // e.g. "%", "+", "x"
  prefix?: string          // e.g. "até"
  label: string
  description?: string
  iconName: string
}

// ─── UTILITY TYPES ────────────────────────────────────────────────────────────

export type WithClassName<T = object> = T & {
  className?: string
}

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type Variant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'outline'
  | 'destructive'
  | 'link'
