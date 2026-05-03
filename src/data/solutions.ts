// src/data/solutions.ts
import type { Solution, Category } from '../types'

// ─── CATEGORIES ───────────────────────────────────────────────────────────────

export const categories: Category[] = [
  {
    id: 'cat-treinamento',
    slug: 'treinamento',
    name: 'Treinamento',
    label: 'Treinamento',
    description: 'Capacitação de times para criar e operar automações com IA',
    colorClass: 'bg-gold-500/15',
    textClass: 'text-gold-400',
    borderClass: 'border-gold-500/40',
    iconName: 'GraduationCap',
    count: 2,
  },
  {
    id: 'cat-automacao',
    slug: 'automacao',
    name: 'Automação',
    label: 'Automação',
    description: 'Robôs e fluxos que eliminam tarefas manuais e repetitivas',
    colorClass: 'bg-sky-500/15',
    textClass: 'text-sky-400',
    borderClass: 'border-sky-500/40',
    iconName: 'Zap',
    count: 8,
  },
  {
    id: 'cat-ia-aplicada',
    slug: 'ia-aplicada',
    name: 'IA Aplicada',
    label: 'IA Aplicada',
    description: 'Inteligência Artificial para auditoria, análise e geração de conteúdo',
    colorClass: 'bg-emerald-500/15',
    textClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/40',
    iconName: 'Brain',
    count: 4,
  },
]

export const categoryMap = Object.fromEntries(
  categories.map((c) => [c.slug, c])
) as Record<string, Category>

// ─── SOLUTIONS ────────────────────────────────────────────────────────────────

export const solutions: Solution[] = [
  // ── TREINAMENTO (2) ────────────────────────────────────────────────────────
  {
    id: 'sol-01',
    slug: 'treinamento-starter',
    number: 1,
    categorySlug: 'treinamento',
    icon: 'BookOpen',
    title: 'Treinamento Starter — Primeiras Automações',
    shortDescription:
      'Capacitação hands-on para times que nunca criaram automações. Do zero ao primeiro fluxo funcionando em 4 a 8 semanas.',
    fullDescription:
      'Programa de capacitação hands-on para times que nunca criaram automações. Em módulos progressivos, os colaboradores aprendem a identificar processos automatizáveis, utilizar ferramentas no-code e criar seus primeiros fluxos com Claude AI e plataformas visuais como o Lovable. O treinamento inclui material didático completo, ambiente de prática isolado, exercícios com dados reais da empresa e suporte técnico pós-treinamento por 30 dias. Ideal para times operacionais, financeiros, jurídicos e de RH que lidam com tarefas manuais e repetitivas diariamente.',
    benefits: [
      'Capacita times sem background técnico em 4 a 8 semanas',
      'Reduz dependência de TI para automações simples e médias',
      'Gera cultura interna de inovação e eficiência operacional',
      'Material didático, ambiente de prática e suporte pós-treinamento inclusos',
      'Certificado de conclusão individual por colaborador',
    ],
    tags: ['Claude AI', 'Lovable', 'No-Code', 'Workshops', 'Certificação'],
    targetSegments: ['Todos os segmentos'],
    roiEstimate: 'Redução de até 60% no volume de tarefas manuais pós-capacitação',
    isFeatured: true,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 'sol-02',
    slug: 'treinamento-pro',
    number: 2,
    categorySlug: 'treinamento',
    icon: 'Code2',
    title: 'Treinamento Pro — Claude, APIs e Lovable Avançado',
    shortDescription:
      'Para times com maturidade técnica. Criação de agentes autônomos, integração com APIs e sistemas legados.',
    fullDescription:
      'Para times com alguma maturidade técnica que desejam criar automações mais robustas integrando APIs externas, modelos de linguagem (LLMs) e plataformas low-code avançadas. O programa aborda criação de agentes autônomos com Claude, prompt engineering avançado, integração com ERPs e sistemas legados via API REST, além de boas práticas de governança, monitoramento e logging de automações em produção. Turmas de até 12 pessoas com sessões semanais e projetos práticos baseados em desafios reais da empresa.',
    benefits: [
      'Criação de agentes autônomos e pipelines com Claude AI',
      'Integração com ERPs, CRMs e APIs REST de sistemas legados',
      'Técnicas avançadas de prompt engineering e context management',
      'Módulo de monitoramento, logs e gestão de falhas em produção',
      'Projeto final com entrega de automação real implantada',
    ],
    tags: ['Claude AI', 'APIs REST', 'Python', 'LLM', 'Lovable Pro', 'Agentes'],
    targetSegments: ['Financeiro & Contábil', 'Jurídico & Compliance', 'Operações & Logística'],
    roiEstimate: 'Times passam a entregar automações complexas sem dependência de TI',
    isFeatured: true,
    isActive: true,
    sortOrder: 2,
  },

  // ── AUTOMAÇÃO (8) ──────────────────────────────────────────────────────────
  {
    id: 'sol-03',
    slug: 'automacao-planilhas',
    number: 3,
    categorySlug: 'automacao',
    icon: 'Table2',
    title: 'Automação de Preenchimento de Planilhas',
    shortDescription:
      'Robôs que coletam dados de múltiplas fontes e preenchem, consolidam e validam planilhas automaticamente.',
    fullDescription:
      'Eliminamos o preenchimento manual de planilhas Excel e Google Sheets através de robôs que coletam dados de múltiplas fontes — e-mails, PDFs, formulários, sistemas internos, APIs — e preenchem, consolidam e atualizam planilhas automaticamente, com validação de dados e alertas de inconsistência em tempo real. Suporte a planilhas complexas com múltiplas abas, fórmulas e formatação condicional. Execução agendada ou por gatilho (novo e-mail, upload de arquivo, webhook).',
    benefits: [
      'Elimina erros de digitação e necessidade de retrabalho manual',
      'Execução agendada: diária, semanal, mensal ou por gatilho de evento',
      'Consolidação de dados de 5 a 20+ fontes diferentes em uma planilha mestre',
      'Validação automática com alertas de inconsistência por e-mail ou WhatsApp',
      'Suporte a Excel, Google Sheets, LibreOffice e planilhas de ERP',
    ],
    tags: ['Python', 'Excel', 'Google Sheets', 'RPA', 'ETL', 'Pandas'],
    targetSegments: ['Financeiro & Contábil', 'RH & Departamento Pessoal', 'Operações & Logística'],
    roiEstimate: 'Redução de 85–95% no tempo de preenchimento manual de planilhas',
    isFeatured: true,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 'sol-04',
    slug: 'processamento-documentos',
    number: 4,
    categorySlug: 'automacao',
    icon: 'FileText',
    title: 'Automação de Processamento de Documentos',
    shortDescription:
      'Extração, classificação e roteamento inteligente de documentos — contratos, NFs, certidões, laudos — sem intervenção humana.',
    fullDescription:
      'Solução completa para extração, interpretação e roteamento inteligente de documentos: contratos, notas fiscais, certidões, formulários e laudos. Com IA e OCR avançado, o sistema lê, classifica, extrai campos-chave e alimenta sistemas downstream sem intervenção humana. Suporta PDF, imagens digitalizadas (inclusive de baixa qualidade), arquivos Word e e-mails com anexos. Integração direta com sistemas de gestão documental (GED), ERPs e SharePoint.',
    benefits: [
      'Extração automática de dados de PDFs e imagens com OCR + IA',
      'Classificação e roteamento inteligente por tipo, urgência e área responsável',
      'Integração direta com sistemas de gestão (ERP, GED, SharePoint)',
      'Processamento de documentos digitalizados com baixa qualidade de imagem',
      'Redução de 70–90% no tempo de processamento documental por colaborador',
    ],
    tags: ['OCR', 'Claude AI', 'Python', 'GED', 'IDP', 'PDF'],
    targetSegments: ['Jurídico & Compliance', 'Financeiro & Contábil', 'Saúde & Hospitais'],
    roiEstimate: 'Redução de 70–90% no tempo de processamento documental',
    isFeatured: true,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: 'sol-05',
    slug: 'relatorios-dashboards',
    number: 5,
    categorySlug: 'automacao',
    icon: 'BarChart3',
    title: 'Automação de Relatórios e Dashboards',
    shortDescription:
      'Geração e disparo automático de relatórios gerenciais com dashboards atualizados em tempo real e narrativa em linguagem natural.',
    fullDescription:
      'Geração, consolidação e disparo automático de relatórios gerenciais e operacionais. Dashboards são atualizados em tempo real ou em agendamento, e relatórios em PDF ou Excel são enviados por e-mail com lista de destinatários configurável conforme periodicidade definida. Diferencial: geração de narrativa analítica em linguagem natural com Claude AI — o relatório explica os números, aponta anomalias e sugere ações, transformando dados em insights acionáveis sem intervenção humana.',
    benefits: [
      'Dashboards atualizados automaticamente (Power BI, Looker, Metabase, Tableau)',
      'Relatórios em PDF e Excel disparados por e-mail com lista configurável',
      'Narrativa analítica automática em linguagem natural gerada por Claude AI',
      'Detecção e alerta automático de anomalias e desvios de metas',
      'Agendamento flexível: diário, semanal, mensal ou por gatilho de dados',
    ],
    tags: ['Power BI', 'Python', 'Claude AI', 'SMTP', 'Metabase', 'Looker'],
    targetSegments: ['Financeiro & Contábil', 'Operações & Logística', 'Varejo & e-Commerce'],
    roiEstimate: 'Fechamento de relatórios reduzido de 2 dias para 20 minutos',
    isFeatured: true,
    isActive: true,
    sortOrder: 5,
  },
  {
    id: 'sol-06',
    slug: 'chatbot-atendimento',
    number: 6,
    categorySlug: 'automacao',
    icon: 'MessageSquare',
    title: 'Chatbot e Sistema de Atendimento Personalizado',
    shortDescription:
      'Chatbots treinados com a base de conhecimento da empresa para atendimento 24/7 via WhatsApp, Teams, Slack e site.',
    fullDescription:
      'Desenvolvimento de chatbots inteligentes treinados com a base de conhecimento da empresa, capazes de atender colaboradores e clientes via WhatsApp, Teams, Slack ou site. O bot lida com dúvidas frequentes, abertura de chamados, consulta de status de processos e escalada inteligente para atendimento humano quando necessário — com todo o contexto da conversa transferido. Utiliza RAG (Retrieval-Augmented Generation) para respostas precisas baseadas nos documentos internos da empresa.',
    benefits: [
      'Atendimento 24/7 sem custo adicional de operadores',
      'Integrado à base de conhecimento, sistemas internos e ERPs',
      'Escalada inteligente com contexto completo para o atendente humano',
      'Disponível em WhatsApp Business, Teams, Slack, Telegram e Web',
      'Painel de analytics com volume, satisfação e tópicos mais frequentes',
    ],
    tags: ['Claude AI', 'WhatsApp API', 'Teams', 'Slack', 'RAG', 'Python'],
    targetSegments: ['Todos os segmentos'],
    roiEstimate: 'Redução de 60–80% no volume de atendimentos manuais repetitivos',
    isFeatured: true,
    isActive: true,
    sortOrder: 6,
  },
  {
    id: 'sol-07',
    slug: 'controle-demandas',
    number: 7,
    categorySlug: 'automacao',
    icon: 'ClipboardList',
    title: 'Controle e Monitoramento de Demandas da Equipe',
    shortDescription:
      'Sistema que capta, classifica, distribui e monitora demandas de múltiplos canais com alertas de SLA e dashboard de produtividade.',
    fullDescription:
      'Sistema automatizado de gestão operacional que capta demandas via diferentes canais (e-mail, formulário, mensagem, WhatsApp), classifica por tipo e urgência, distribui entre membros da equipe por capacidade e especialidade, e monitora SLAs em tempo real. Gera alertas automáticos de atraso antes do vencimento, relatórios semanais de produtividade por colaborador e painel de acompanhamento gerencial. Integração com Jira, Trello, Asana, Monday e sistemas internos.',
    benefits: [
      'Captura automática de demandas de e-mail, formulário, WhatsApp e Slack',
      'Distribuição inteligente por capacidade, especialidade e SLA definido',
      'Alertas proativos de atraso com antecedência configurável',
      'Dashboard gerencial com produtividade por colaborador e por área',
      'Integração com Jira, Trello, Asana, Monday e ERPs de gestão',
    ],
    tags: ['Python', 'Claude AI', 'Jira', 'Trello', 'Webhooks', 'Asana'],
    targetSegments: ['Operações & Logística', 'RH & Departamento Pessoal', 'Financeiro & Contábil'],
    roiEstimate: 'SLA de atendimento melhorado em até 70% no primeiro trimestre',
    isFeatured: false,
    isActive: true,
    sortOrder: 7,
  },
  {
    id: 'sol-08',
    slug: 'integracao-sistemas-legados',
    number: 8,
    categorySlug: 'automacao',
    icon: 'GitMerge',
    title: 'Integração de Sistemas Legados com APIs Modernas',
    shortDescription:
      'Conexão inteligente entre sistemas antigos sem API e plataformas modernas, sem necessidade de substituir o sistema principal.',
    fullDescription:
      'Conexão inteligente entre sistemas antigos (sem API nativa) e plataformas modernas, utilizando RPA e camadas de integração customizadas para que dados fluam entre ERPs legados, planilhas, sistemas de gestão e ferramentas SaaS sem necessidade de substituição do sistema principal. Inclui mapeamento completo de processos, documentação técnica, testes de carga e monitoramento com reconexão automática em caso de falhas.',
    benefits: [
      'Evita a substituição cara e arriscada de sistemas legados consolidados',
      'Sincronização bidirecional de dados entre 2 a 15+ plataformas simultaneamente',
      'Mapeamento de processos e documentação técnica completa inclusos',
      'Monitoramento 24/7 com reconexão automática e alertas de falha',
      'Compatível com SAP, TOTVS, Oracle, Datasul e sistemas proprietários',
    ],
    tags: ['RPA', 'Python', 'REST API', 'ETL', 'Middleware', 'SAP', 'TOTVS'],
    targetSegments: ['Financeiro & Contábil', 'Operações & Logística', 'Construção Civil'],
    roiEstimate: 'Elimina de 2 a 8 horas diárias de importações/exportações manuais',
    isFeatured: false,
    isActive: true,
    sortOrder: 8,
  },
  {
    id: 'sol-09',
    slug: 'onboarding-colaboradores',
    number: 9,
    categorySlug: 'automacao',
    icon: 'UserPlus',
    title: 'Automação de Onboarding de Colaboradores',
    shortDescription:
      'Pipeline automatizado que cria acessos, envia documentações e acompanha checklist de integração sem intervenção do RH.',
    fullDescription:
      'Pipeline automatizado para integração de novos colaboradores: criação automática de acessos em sistemas internos, e-mail corporativo e ferramentas de trabalho; envio de documentações digitais para assinatura; agendamento de treinamentos obrigatórios; disparo de e-mails de boas-vindas personalizados por cargo e área; acompanhamento do checklist de onboarding com alertas de etapas pendentes. Reduz o onboarding de dias/semanas para horas com zero chance de esquecer etapas críticas.',
    benefits: [
      'Reduz o tempo de onboarding de semanas para horas de forma garantida',
      'Checklist automatizado: nenhuma etapa crítica é esquecida',
      'Personalizado por cargo, área, localidade e nível hierárquico',
      'Integração com Active Directory, Google Workspace, Slack e sistemas de RH',
      'Relatório de adesão e NPS de onboarding gerado automaticamente',
    ],
    tags: ['Python', 'Claude AI', 'Active Directory', 'Google Workspace', 'HRIS'],
    targetSegments: ['RH & Departamento Pessoal'],
    roiEstimate: 'Onboarding reduzido de 5 dias para menos de 4 horas',
    isFeatured: false,
    isActive: true,
    sortOrder: 9,
  },
  {
    id: 'sol-10',
    slug: 'conciliacao-financeira',
    number: 10,
    categorySlug: 'automacao',
    icon: 'DollarSign',
    title: 'Automação de Conciliação Financeira',
    shortDescription:
      'Cruzamento automático de extratos, notas fiscais e lançamentos contábeis com detecção de divergências e relatório de pendências.',
    fullDescription:
      'Robôs que cruzam automaticamente extratos bancários de múltiplos bancos, notas fiscais, pedidos de compra e lançamentos contábeis, identificando divergências, duplicidades e lançamentos não conciliados em segundos. Gera relatório detalhado de pendências com sugestões de ação e permite que o fechamento mensal seja feito em horas ao invés de dias. Integração com OFX, CNAB, APIs bancárias (Open Finance) e ERPs.',
    benefits: [
      'Conciliação simultânea de múltiplos bancos, contas e moedas',
      'Identificação de divergências, duplicidades e gaps em segundos',
      'Fechamento contábil acelerado de 3–5 dias para menos de 4 horas',
      'Integração com OFX, CNAB 240/400 e APIs Open Finance',
      'Compatível com SAP, TOTVS, Oracle, Conta Azul e planilhas legadas',
    ],
    tags: ['Python', 'OFX', 'CNAB', 'SQL', 'ERP', 'Open Finance', 'Pandas'],
    targetSegments: ['Financeiro & Contábil'],
    roiEstimate: 'Fechamento contábil reduzido de 5 dias para menos de 4 horas',
    isFeatured: false,
    isActive: true,
    sortOrder: 10,
  },

  // ── IA APLICADA (4) ────────────────────────────────────────────────────────
  {
    id: 'sol-11',
    slug: 'auditoria-automatizada',
    number: 11,
    categorySlug: 'ia-aplicada',
    icon: 'ShieldCheck',
    title: 'Auditoria Automatizada de Bases e Documentos',
    shortDescription:
      'Claude AI revisa documentos e bases preenchidos por humanos, detectando inconsistências, erros e não-conformidades em lote.',
    fullDescription:
      'Uso do Claude AI para revisar e auditar documentos e bases de dados preenchidos por humanos, identificando inconsistências, erros, campos obrigatórios em branco, informações divergentes entre documentos relacionados e potenciais fraudes ou não-conformidades regulatórias. O sistema gera relatório de auditoria com score de qualidade por documento, severidade das ocorrências (crítico/alerta/informativo) e sugestões de correção. Processa centenas de documentos por hora com rastreabilidade total.',
    benefits: [
      'Detecção de inconsistências em lote processando centenas de documentos/hora',
      'Score de qualidade por documento, por usuário e por área responsável',
      'Relatório detalhado com evidências, severidade e sugestões de correção',
      'Integração com processos de compliance, SOX, LGPD e normas setoriais',
      'Histórico de auditoria auditável e exportável para relatórios regulatórios',
    ],
    tags: ['Claude AI', 'Compliance', 'LGPD', 'Python', 'SQL', 'SOX'],
    targetSegments: ['Financeiro & Contábil', 'Jurídico & Compliance', 'Saúde & Hospitais'],
    roiEstimate: 'Identifica 3–5x mais inconsistências que revisão manual com 90% menos tempo',
    isFeatured: true,
    isActive: true,
    sortOrder: 11,
  },
  {
    id: 'sol-12',
    slug: 'analise-contratos',
    number: 12,
    categorySlug: 'ia-aplicada',
    icon: 'FileSearch',
    title: 'Monitoramento e Análise Inteligente de Contratos',
    shortDescription:
      'IA extrai cláusulas, datas críticas e obrigações de contratos, com alertas automáticos de vencimento e base pesquisável.',
    fullDescription:
      'Sistema que ingere contratos em PDF ou Word, extrai automaticamente cláusulas-chave, datas de vencimento, obrigações, penalidades, partes envolvidas e condições especiais. Alimenta uma base de dados de contratos pesquisável em linguagem natural ("quais contratos vencem em 60 dias com cláusula de reajuste automático?") e dispara alertas automáticos de renovação e vencimento para as áreas responsáveis. Reduz drasticamente o risco de perda de prazo e aplicação de multas contratuais.',
    benefits: [
      'Extração automática de cláusulas críticas, datas e obrigações contratuais',
      'Alertas de vencimento com antecedência configurável (30/60/90 dias)',
      'Base de contratos pesquisável em linguagem natural com Claude AI',
      'Comparação automática de contratos para detectar alterações indevidas',
      'Reduz risco de perda de prazo, multas e passivos contratuais ocultos',
    ],
    tags: ['Claude AI', 'OCR', 'Python', 'NLP', 'Alertas', 'LegalTech'],
    targetSegments: ['Jurídico & Compliance', 'Operações & Logística', 'Construção Civil'],
    roiEstimate: 'Elimina riscos de multas por perda de prazo contratual',
    isFeatured: true,
    isActive: true,
    sortOrder: 12,
  },
  {
    id: 'sol-13',
    slug: 'compliance-regulatorio',
    number: 13,
    categorySlug: 'ia-aplicada',
    icon: 'BadgeCheck',
    title: 'Automação de Compliance e Verificações Regulatórias',
    shortDescription:
      'Verificações automáticas periódicas de CNPJ, certidões, situação cadastral de fornecedores e listas restritivas com evidências para auditoria.',
    fullDescription:
      'Solução que automatiza verificações periódicas de conformidade regulatória: validação de certidões negativas, situação cadastral de CNPJ, dados de fornecedores e prestadores, monitoramento de listas restritivas (CEIS, CNEP, OFAC, PEP), verificação de certidões trabalhistas e fiscais. Gera relatório de evidências estruturado para auditorias internas e externas. Cobertura de requisitos LGPD, SOX, BACEN e normas setoriais específicas.',
    benefits: [
      'Verificações automáticas em fontes governamentais e listas internacionais',
      'Alertas proativos de não-conformidade de fornecedores e parceiros',
      'Geração de pacote de evidências estruturado para auditorias externas',
      'Cobertura: LGPD, SOX, BACEN, ANVISA, CVM e normas setoriais',
      'Histórico completo de verificações com timestamps e rastreabilidade',
    ],
    tags: ['Python', 'Web Scraping', 'APIs Gov', 'Claude AI', 'GRC', 'LGPD'],
    targetSegments: ['Financeiro & Contábil', 'Jurídico & Compliance', 'Saúde & Hospitais'],
    roiEstimate: 'Reduz em 80% o esforço manual de due diligence de fornecedores',
    isFeatured: false,
    isActive: true,
    sortOrder: 13,
  },
  {
    id: 'sol-14',
    slug: 'geracao-conteudo-corporativo',
    number: 14,
    categorySlug: 'ia-aplicada',
    icon: 'PenTool',
    title: 'Automação de Geração de Conteúdo Corporativo',
    shortDescription:
      'Pipelines de IA para atas de reunião, sumários executivos, comunicações internas e respostas padronizadas mantendo a voz da empresa.',
    fullDescription:
      'Pipelines de geração automática de conteúdo com IA para comunicações corporativas que precisam de consistência e escala: transcrição e geração automática de atas de reunião a partir de áudio/vídeo, sumários executivos de documentos longos, respostas padronizadas e personalizadas a e-mails de clientes, geração de conteúdo de comunicação interna e relatórios narrativos. Toda a geração respeita o tom de voz, glossário e diretrizes de comunicação da empresa.',
    benefits: [
      'Transcrição e geração automática de atas de reunião a partir de áudio/vídeo',
      'Sumários executivos de documentos de 50+ páginas em 2 minutos',
      'Respostas padronizadas e personalizadas em escala para e-mails de clientes',
      'Revisão automática de tom, gramática e conformidade com brand voice',
      'Redução de 70–80% no tempo de produção de documentos internos',
    ],
    tags: ['Claude AI', 'Whisper', 'Python', 'NLP', 'Templates', 'Promptflow'],
    targetSegments: ['RH & Departamento Pessoal', 'Jurídico & Compliance', 'Varejo & e-Commerce'],
    roiEstimate: 'Redução de 70–80% no tempo de produção de documentos e comunicados',
    isFeatured: false,
    isActive: true,
    sortOrder: 14,
  },
]

// ─── DERIVED HELPERS ──────────────────────────────────────────────────────────

/** All active solutions sorted by sortOrder */
export const activeSolutions = solutions
  .filter((s) => s.isActive)
  .sort((a, b) => a.sortOrder - b.sortOrder)

/** Featured solutions for homepage preview */
export const featuredSolutions = activeSolutions.filter((s) => s.isFeatured)

/** Solutions grouped by category */
export const solutionsByCategory = categories.reduce<Record<string, Solution[]>>(
  (acc, cat) => {
    acc[cat.slug] = activeSolutions.filter((s) => s.categorySlug === cat.slug)
    return acc
  },
  {}
)

/** Find a solution by slug */
export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug)
}

/** Find a solution by id */
export function getSolutionById(id: string): Solution | undefined {
  return solutions.find((s) => s.id === id)
}

/** Get all unique tech tags across all solutions */
export const allTechTags = Array.from(
  new Set(solutions.flatMap((s) => s.tags))
).sort()

/** Get all unique target segments */
export const allSegments = Array.from(
  new Set(solutions.flatMap((s) => s.targetSegments))
).sort()
