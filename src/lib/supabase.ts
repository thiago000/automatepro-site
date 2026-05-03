// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

// ─── ENV VALIDATION ───────────────────────────────────────────────────────────

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    '[AutomatizeMe] Variáveis de ambiente Supabase não configuradas.\n' +
    'Crie um arquivo .env.local com:\n' +
    '  VITE_SUPABASE_URL=https://xxxx.supabase.co\n' +
    '  VITE_SUPABASE_ANON_KEY=eyJhbGci...'
  )
}

// ─── DATABASE TYPES ───────────────────────────────────────────────────────────
// Subset of types — extend as needed or replace with generated types
// from: npx supabase gen types typescript --project-id YOUR_ID

export interface DbLead {
  id?: string
  name: string
  email: string
  company: string
  role?: string | null
  phone?: string | null
  company_size?: string | null
  main_challenge?: string | null
  segments_interest?: string[] | null
  solutions_interest?: string[] | null
  source_page?: string | null
  utm_source?: string | null
  utm_medium?: string | null
  utm_campaign?: string | null
  status?: 'new' | 'contacted' | 'qualified' | 'proposal' | 'closed' | 'lost'
  created_at?: string
}

export interface DbContactMessage {
  id?: string
  name: string
  email: string
  company?: string | null
  subject: string
  message: string
  is_read?: boolean
  created_at?: string
}

export interface Database {
  public: {
    Tables: {
      leads: {
        Row: DbLead
        Insert: Omit<DbLead, 'id' | 'created_at'>
        Update: Partial<Omit<DbLead, 'id' | 'created_at'>>
      }
      contact_messages: {
        Row: DbContactMessage
        Insert: Omit<DbContactMessage, 'id' | 'created_at'>
        Update: Partial<Omit<DbContactMessage, 'id' | 'created_at'>>
      }
    }
  }
}

// ─── CLIENT ───────────────────────────────────────────────────────────────────

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false,   // public-facing site, no user auth needed
    autoRefreshToken: false,
  },
  global: {
    headers: {
      'x-application-name': 'automatizeme-site',
    },
  },
})

// ─── HELPER FUNCTIONS ─────────────────────────────────────────────────────────

/**
 * Insert a new lead record.
 * Returns the created lead id or throws on error.
 */
export async function insertLead(
  lead: Database['public']['Tables']['leads']['Insert']
): Promise<string> {
  const { data, error } = await supabase
    .from('leads')
    .insert({
      ...lead,
      status: 'new',
      source_page: window.location.pathname,
      utm_source:   getUTMParam('utm_source'),
      utm_medium:   getUTMParam('utm_medium'),
      utm_campaign: getUTMParam('utm_campaign'),
    })
    .select('id')
    .single()

  if (error) {
    console.error('[Supabase] insertLead error:', error)
    throw new Error(error.message)
  }

  return data.id as string
}

/**
 * Insert a contact message.
 */
export async function insertContactMessage(
  msg: Database['public']['Tables']['contact_messages']['Insert']
): Promise<void> {
  const { error } = await supabase
    .from('contact_messages')
    .insert(msg)

  if (error) {
    console.error('[Supabase] insertContactMessage error:', error)
    throw new Error(error.message)
  }
}

// ─── UTM HELPERS ─────────────────────────────────────────────────────────────

function getUTMParam(key: string): string | null {
  try {
    return new URLSearchParams(window.location.search).get(key)
  } catch {
    return null
  }
}
