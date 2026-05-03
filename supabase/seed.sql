-- seed.sql — Dados iniciais das 14 soluções AutomatizeMe

INSERT INTO categories (name, slug, color_hex, icon_name) VALUES
  ('Treinamento',  'treinamento',  '#D4A843', 'GraduationCap'),
  ('Automação',    'automacao',    '#0EA5E9', 'Zap'),
  ('IA Aplicada',  'ia-aplicada',  '#10B981', 'Brain');

-- As 14 soluções são populadas via solutions.ts no front-end
-- ou via INSERT baseado no catálogo completo
