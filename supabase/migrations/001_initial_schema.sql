-- 001_initial_schema.sql
-- AutomatizeMe — Supabase Schema

-- categories
CREATE TABLE categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  color_hex text NOT NULL,
  icon_name text,
  created_at timestamptz DEFAULT now()
);

-- solutions
CREATE TABLE solutions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  number int2 NOT NULL,
  category_id uuid REFERENCES categories(id),
  title text NOT NULL,
  short_description text NOT NULL,
  full_description text NOT NULL,
  benefits text[] NOT NULL,
  tech_tags text[] NOT NULL,
  target_segments text[],
  roi_estimate text,
  is_featured boolean DEFAULT false,
  is_active boolean DEFAULT true,
  sort_order int2 DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- leads
CREATE TABLE leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  role text,
  phone text,
  company_size text,
  main_challenge text,
  segments_interest text[],
  solutions_interest text[],
  source_page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text DEFAULT 'new',
  notes text,
  created_at timestamptz DEFAULT now()
);

-- contact_messages
CREATE TABLE contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- testimonials
CREATE TABLE testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  company text NOT NULL,
  segment text,
  testimonial_text text NOT NULL,
  avatar_url text,
  is_featured boolean DEFAULT false,
  is_active boolean DEFAULT true,
  sort_order int2 DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- diagnosis_requests
CREATE TABLE diagnosis_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id),
  company_size text,
  monthly_doc_volume text,
  current_tools text[],
  main_bottlenecks text[],
  priority_solutions text[],
  desired_timeline text,
  budget_range text,
  preferred_contact text,
  preferred_time text,
  created_at timestamptz DEFAULT now()
);

-- RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE solutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE diagnosis_requests ENABLE ROW LEVEL SECURITY;

-- Leitura pública
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read solutions" ON solutions FOR SELECT USING (is_active = true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (is_active = true);

-- Escrita anônima (formulários)
CREATE POLICY "Anon insert leads" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Anon insert contact" ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Anon insert diagnosis" ON diagnosis_requests FOR INSERT WITH CHECK (true);
