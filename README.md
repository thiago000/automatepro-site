# AutomatizeMe — Site Corporativo B2B

Site de portfólio e geração de leads para a **AutomatizeMe**, empresa especializada em IA e automação de processos para médias e grandes empresas.

**Stack:** React 18 · TypeScript · Tailwind CSS · Framer Motion · Supabase · Vite

---

## Índice

1. [Pré-requisitos](#pré-requisitos)
2. [Variáveis de ambiente](#variáveis-de-ambiente)
3. [Instalação e execução local](#instalação-e-execução-local)
4. [Schema do banco de dados (Supabase)](#schema-do-banco-de-dados)
5. [Estrutura do projeto](#estrutura-do-projeto)
6. [Como importar no Lovable](#como-importar-no-lovable)
7. [Deploy (Vercel)](#deploy-vercel)
8. [Scripts disponíveis](#scripts-disponíveis)
9. [Customização](#customização)

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|------------|---------------|
| Node.js    | 18.x ou superior |
| npm        | 9.x ou superior |
| Conta Supabase | Free tier suficiente |

---

## Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto (copie de `.env.example`):

```bash
cp .env.example .env.local
```

Preencha com suas credenciais do Supabase:

```env
# .env.local

# ── Supabase ───────────────────────────────────────────────────────────────
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ── Opcional: Analytics ────────────────────────────────────────────────────
# VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Como obter as credenciais Supabase

1. Acesse [supabase.com](https://supabase.com) e faça login
2. Crie um novo projeto (ou use um existente)
3. Vá em **Settings → API**
4. Copie o valor de **Project URL** → `VITE_SUPABASE_URL`
5. Copie o valor de **anon public** (em Project API keys) → `VITE_SUPABASE_ANON_KEY`

> ⚠️ **Nunca** suba o arquivo `.env.local` para o repositório. Ele já está no `.gitignore`.

---

## Instalação e execução local

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/automatizeme-site.git
cd automatizeme-site

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com suas credenciais

# 4. Execute o servidor de desenvolvimento
npm run dev

# O site estará disponível em: http://localhost:5173
```

---

## Schema do banco de dados

Execute o SQL abaixo no **SQL Editor** do Supabase (Settings → SQL Editor → New query):

```sql
-- ── EXTENSÕES ────────────────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── TABELA: categories ───────────────────────────────────────────────────────
create table if not exists public.categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  color_hex   text not null,
  icon_name   text,
  created_at  timestamptz not null default now()
);

-- ── TABELA: solutions ────────────────────────────────────────────────────────
create table if not exists public.solutions (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null unique,
  number            smallint not null,
  category_id       uuid references public.categories(id),
  title             text not null,
  short_description text not null,
  full_description  text not null,
  benefits          text[] not null default '{}',
  tech_tags         text[] not null default '{}',
  target_segments   text[] not null default '{}',
  roi_estimate      text,
  is_featured       boolean not null default false,
  is_active         boolean not null default true,
  sort_order        smallint not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- ── TABELA: leads ────────────────────────────────────────────────────────────
create table if not exists public.leads (
  id                  uuid primary key default gen_random_uuid(),
  name                text not null,
  email               text not null,
  company             text not null,
  role                text,
  phone               text,
  company_size        text,
  main_challenge      text,
  segments_interest   text[],
  solutions_interest  text[],
  source_page         text,
  utm_source          text,
  utm_medium          text,
  utm_campaign        text,
  status              text not null default 'new'
                        check (status in ('new','contacted','qualified','proposal','closed','lost')),
  notes               text,
  created_at          timestamptz not null default now()
);

-- ── TABELA: contact_messages ─────────────────────────────────────────────────
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  company    text,
  subject    text not null,
  message    text not null,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

-- ── TABELA: testimonials ─────────────────────────────────────────────────────
create table if not exists public.testimonials (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  role             text not null,
  company          text not null,
  segment          text,
  testimonial_text text not null,
  avatar_url       text,
  is_featured      boolean not null default false,
  is_active        boolean not null default true,
  sort_order       smallint not null default 0,
  created_at       timestamptz not null default now()
);

-- ── ROW LEVEL SECURITY ───────────────────────────────────────────────────────

-- Ativa RLS em todas as tabelas
alter table public.categories       enable row level security;
alter table public.solutions        enable row level security;
alter table public.leads            enable row level security;
alter table public.contact_messages enable row level security;
alter table public.testimonials     enable row level security;

-- Leitura pública para catálogo e depoimentos
create policy "Leitura pública — categories"
  on public.categories for select using (true);

create policy "Leitura pública — solutions ativas"
  on public.solutions for select using (is_active = true);

create policy "Leitura pública — testimonials ativos"
  on public.testimonials for select using (is_active = true);

-- Inserção pública para leads (formulários do site)
create policy "Inserção pública — leads"
  on public.leads for insert with check (true);

-- Inserção pública para mensagens de contato
create policy "Inserção pública — contact_messages"
  on public.contact_messages for insert with check (true);

-- ── ÍNDICES ──────────────────────────────────────────────────────────────────
create index if not exists idx_solutions_category on public.solutions(category_id);
create index if not exists idx_solutions_featured  on public.solutions(is_featured) where is_active = true;
create index if not exists idx_leads_email         on public.leads(email);
create index if not exists idx_leads_status        on public.leads(status);
create index if not exists idx_leads_created       on public.leads(created_at desc);
```

### Verificar se o schema foi criado corretamente

```sql
-- Deve listar 5 tabelas
select table_name
from information_schema.tables
where table_schema = 'public'
order by table_name;
```

### Gerar tipos TypeScript automaticamente (opcional mas recomendado)

```bash
# Instalar a CLI do Supabase
npm install -D supabase

# Fazer login
npx supabase login

# Gerar tipos (substituir SEU_PROJECT_ID)
npx supabase gen types typescript \
  --project-id SEU_PROJECT_ID \
  > src/lib/supabaseTypes.ts
```

---

## Estrutura do projeto

```
automatizeme-site/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/               # Imagens e ícones estáticos
│   ├── components/
│   │   ├── contact/
│   │   │   └── ContactForm.tsx       # Formulário de diagnóstico + Supabase
│   │   ├── home/
│   │   │   ├── HeroSection.tsx       # Hero com word reveal e métricas
│   │   │   ├── ForWhomSection.tsx    # 8 segmentos de mercado
│   │   │   ├── HowWeWorkSection.tsx  # Timeline 5 passos
│   │   │   └── DifferentialsSection.tsx  # Bento grid de diferenciais
│   │   ├── layout/
│   │   │   ├── Header.tsx            # Navbar fixa com dropdown e mobile menu
│   │   │   └── Footer.tsx            # Rodapé completo
│   │   ├── solutions/
│   │   │   ├── SolutionCard.tsx      # Card com tilt 3D
│   │   │   ├── CategoryFilter.tsx    # Filtros animados com Framer Motion
│   │   │   └── SolutionModal.tsx     # Modal split-column com navegação
│   │   └── ui/
│   │       └── Badge.tsx             # TechBadge, CategoryBadge, StatusBadge
│   ├── data/
│   │   └── solutions.ts              # Array com as 14 soluções
│   ├── lib/
│   │   ├── supabase.ts               # Cliente Supabase tipado
│   │   └── utils.ts                  # cn(), slugify(), formatNumber()
│   ├── pages/
│   │   ├── HomePage.tsx              # Monta todas as seções
│   │   └── CatalogPage.tsx           # Catálogo com filtros e URL sync
│   ├── types/
│   │   └── index.ts                  # Tipos TypeScript globais
│   ├── App.tsx                       # Router + Layout + AnimatePresence
│   └── main.tsx                      # Entry point
├── .env.example                      # Template de variáveis de ambiente
├── .env.local                        # ⚠️ Não versionar — credenciais locais
├── tailwind.config.ts                # Paleta AutomatizeMe + tokens
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## Como importar no Lovable

O **Lovable** aceita projetos React existentes via GitHub. Siga estes passos:

### 1. Preparar o repositório

```bash
# Inicializar git (se ainda não feito)
git init
git add .
git commit -m "feat: projeto AutomatizeMe inicial"

# Criar repositório no GitHub e fazer push
gh repo create automatizeme-site --private --push --source=.
# ou use a interface do GitHub
```

### 2. Importar no Lovable

1. Acesse [lovable.dev](https://lovable.dev) e faça login
2. Clique em **"Import from GitHub"**
3. Selecione o repositório `automatizeme-site`
4. Lovable detecta automaticamente o Vite + React

### 3. Configurar variáveis de ambiente no Lovable

No painel do projeto no Lovable:
1. Vá em **Settings → Environment Variables**
2. Adicione:
   - `VITE_SUPABASE_URL` = `https://xxxx.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `eyJhbGci...`
3. Clique em **Save & Redeploy**

### 4. Integração Supabase nativa (opcional)

O Lovable tem integração nativa com Supabase:
1. No painel do Lovable → **Integrations → Supabase**
2. Cole sua Project URL e Anon Key
3. O Lovable sincroniza o schema automaticamente

> 💡 **Dica:** Após importar, você pode pedir ao Lovable para criar novas páginas
> (ex: `/sobre`, `/treinamentos`) usando os componentes já existentes como referência.

---

## Deploy (Vercel)

### Deploy automático via GitHub

1. Acesse [vercel.com](https://vercel.com) e faça login com GitHub
2. Clique em **"Add New Project"**
3. Importe o repositório `automatizeme-site`
4. Configure:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Em **Environment Variables**, adicione:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Clique em **Deploy**

### Deploy manual

```bash
# Instalar Vercel CLI
npm install -g vercel

# Build e deploy
npm run build
vercel --prod
```

### Domínio customizado

No painel da Vercel:
1. **Settings → Domains**
2. Adicione `automatizeme.com.br`
3. Configure o DNS no seu provedor:
   ```
   CNAME  www    cname.vercel-dns.com
   A      @      76.76.21.21
   ```

---

## Scripts disponíveis

```bash
npm run dev        # Servidor de desenvolvimento (localhost:5173)
npm run build      # Build de produção (saída em /dist)
npm run preview    # Preview do build de produção
npm run lint       # ESLint
npm run type-check # TypeScript sem emissão
```

---

## Customização

### Trocar nome e dados da empresa

1. **`src/data/solutions.ts`** — edite as 14 soluções
2. **`src/components/layout/Header.tsx`** — logo e links
3. **`src/components/layout/Footer.tsx`** — contato, social, copyright
4. **`src/pages/HomePage.tsx`** — testimonials e copy institucional

### Adicionar uma nova solução

```typescript
// src/data/solutions.ts
{
  id: 'sol-15',
  slug: 'nova-solucao',
  number: 15,
  categorySlug: 'automacao',  // 'treinamento' | 'automacao' | 'ia-aplicada'
  icon: 'NomeDoIconeLucide',
  title: 'Título da Solução',
  shortDescription: 'Descrição curta para o card (≤120 chars)',
  fullDescription: 'Descrição completa para o modal/página de detalhe.',
  benefits: [
    'Benefício 1',
    'Benefício 2',
    'Benefício 3',
  ],
  tags: ['Claude AI', 'Python'],
  targetSegments: ['Financeiro & Contábil'],
  roiEstimate: 'Redução de X% em Y',
  isFeatured: false,
  isActive: true,
  sortOrder: 15,
}
```

### Alterar a paleta de cores

Edite `tailwind.config.ts` — todas as cores estão em `theme.extend.colors`.
O sistema usa tokens semânticos como `brand.accent` e `gold.500` para facilitar troca global.

### Conectar formulário a outros serviços

Por padrão o formulário envia para o **Supabase**. Para usar outro serviço:

```typescript
// src/lib/supabase.ts — substitua insertLead por:

export async function insertLead(lead: DbLead): Promise<string> {
  // Exemplo: enviar para webhook do n8n
  const res = await fetch('https://seu-n8n.com/webhook/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  })
  if (!res.ok) throw new Error('Falha ao enviar lead')
  const data = await res.json()
  return data.id
}
```

---

## Checklist antes do go-live

- [ ] Variáveis de ambiente configuradas no host
- [ ] Schema Supabase criado e RLS ativado
- [ ] Domínio configurado com HTTPS
- [ ] `og:image` em `/public/og-image.png` (1200×630px)
- [ ] Google Analytics configurado (`VITE_GA_MEASUREMENT_ID`)
- [ ] Teste de formulário: lead aparece na tabela `leads` do Supabase
- [ ] Lighthouse score ≥ 85 em mobile (Performance, Acessibilidade, SEO)
- [ ] robots.txt e sitemap.xml atualizados com domínio real

---

## Licença

Código proprietário — AutomatizeMe © 2025. Todos os direitos reservados.
