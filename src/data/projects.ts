export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ArchitectureStage {
  stage: string;
  title: string;
  protocol: string;
  summary: string;
}

export interface ArchitectureDecision {
  title: string;
  rationale: string;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  architectureFlow?: ArchitectureStage[];
  architectureDecisions?: ArchitectureDecision[];
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  technologies: string[];
  repoUrl?: string;
  visibilityLabel?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'observability-hub',
    name: 'observability-hub',
    category: 'Observabilidade · Performance · DevSecOps LGPD',
    tagline:
      'Plataforma de referência em Observabilidade Full-Stack, Profiling Contínuo, Stress Testing e Privacy by Design em Spring Boot 4 & Java 25.',
    description:
      'Ecossistema completo de observabilidade e engenharia de performance integrando a stack LGTM (Loki, Grafana, Tempo, Prometheus/Micrometer), profiling contínuo de CPU e alocação TLAB com Pyroscope, mensageria observável com Apache Kafka (KRaft) e estudos empíricos de concorrência sob carga extrema com Grafana k6.',
    architectureHighlights: [
      'Tuning de Mensageria & Concorrência: Conduzi benchmarks de estresse com Grafana k6, Spring Boot 4, Kafka, OpenTelemetry e Pyroscope no Java 21/25, ajustando buffers do Producer (linger.ms e max.block.ms) para alcançar vazão de 3.762 msg/s (+1.760%), latência mediana de 3,23 ms (-99,8%) e 0% de erro.',
      'Estudo comparativo em Java 25 (Virtual Threads vs. Platform Threads) sob estresse com Spring Boot e Kafka, reduzindo a latência p95 em até -71,3% e mitigando contenção de VUs.',
      'Mitigação de custo de exceções na JVM (writableStackTrace = false) e otimização de estruturas concorrentes lock-free (ConcurrentLinkedDeque vs. CopyOnWriteArrayList).',
      'Privacy by Design & LGPD: Utilitário de alta performance (PiiMasker) e toString() defensivo em Java Records para ofuscação determinística antes da ingestão no Loki/Tempo e Kafka.',
      'Segurança Shift-Left automatizada em dupla camada (pre-commit local e GitHub Actions) com Gitleaks e regras AST customizadas no Semgrep para detecção de CPF/CNPJ.',
    ],
    metrics: [
      { label: 'Vazão Kafka (+1.760% · 0% erro)', value: '3.762 msg/s' },
      { label: 'Latência Mediana (-99,8%)', value: '3,23 ms' },
      { label: 'Latência p95 (Java 25)', value: '-71,3%' },
    ],
    technologies: [
      'Java 25',
      'Spring Boot 4',
      'OpenTelemetry',
      'Grafana LGTM',
      'Pyroscope',
      'Apache Kafka (KRaft)',
      'Grafana k6',
      'Semgrep & Gitleaks',
      'Docker Compose',
    ],
    repoUrl: 'https://github.com/marcoslacroix/observability-hub',
  },
  {
    slug: 'agy-ops-hub',
    name: 'agy-ops-hub',
    category: 'AI Engineering · Spec Driven Development · Governança',
    tagline:
      'Hub Operacional de Engenharia white-label para orquestração assistida por IA, governança multi-repositório e observabilidade de sessões.',
    description:
      'Central de coordenação e governança de engenharia projetada para o ecossistema Google Antigravity. Reúne regras arquiteturais invioláveis, skills de ciclo completo de desenvolvimento, subagentes especialistas por domínio, interceptadores de segurança em tempo real e catálogo vivo de contratos REST e eventos assíncronos.',
    architectureHighlights: [
      'Fluxo completo de Spec Driven Development (SDD) modularizado em skills: spec-card (DoR e plano técnico), implement-card (multi-repo/worktree), review-pr (auditoria em fonte viva) e open-pr.',
      'Guardrails de runtime via hook PreToolUse (guardrails.ps1) com suíte própria de testes, bloqueando push forçado, branches protegidas, deleções destrutivas em cloud e acesso direto a bancos produtivos.',
      'Catálogo de 12 subagentes especialistas (Arquitetura, Backend, Query Optimization, Mensageria, Observabilidade, QA, DevOps/SRE) acionados sob demanda conforme o domínio técnico.',
      'Observabilidade nativa de sessões de IA via hook Stop (record-trace.ps1) e agregador analítico (usage-report.ps1) para auditoria de tokens, custos, ferramentas e anomalias.',
    ],
    metrics: [
      { label: 'Subagentes de Domínio', value: '12 perfis' },
      { label: 'Skills Operacionais', value: '7 fluxos SDD' },
      { label: 'Proteção Runtime', value: 'PreToolUse Hooks' },
    ],
    technologies: [
      'Spec Driven Development',
      'Google Antigravity',
      'AI Agents & MCP',
      'PowerShell Core',
      'Guardrail Hooks',
      'Contract Governance (REST/Kafka)',
      'Session Telemetry (JSONL)',
    ],
    repoUrl: 'https://github.com/marcoslacroix/agy-ops-hub',
  },
  {
    slug: 'semantic-outreach-engine',
    name: 'semantic-outreach-engine',
    category: 'AI Engineering · Curadoria Semântica · Outreach Human-in-the-Loop',
    tagline:
      'Engine serverless de curadoria semântica com IA Generativa (Structured Outputs) e automação de outreach Human-in-the-Loop via protocolo IMAP.',
    description:
      'Arquitetura cloud-native executada em runners efêmeros do GitHub Actions, projetada para qualquer fluxo de monitoramento contínuo de fontes não estruturadas, triagem tipada via LLM e preparação de rascunhos auditáveis. No caso de uso atual em produção, monitora oportunidades técnicas no GitHub — combinando sanitização determinística pré-LLM para economia de tokens, inferência estruturada com Google Gemini Flash, controle de idempotência e cooldown temporal versionado via GitOps e gravação atômica de envelopes MIME multipart diretamente na caixa de rascunhos para revisão humana antes de qualquer envio.',
    visibilityLabel: 'Repositório Privado · Produção Serverless',
    metrics: [
      { label: 'Execução Diária (Zero Infra)', value: 'GitHub Actions' },
      { label: 'Otimização de Tokens LLM', value: 'Cooldown 7d + Regex' },
      { label: 'Governança de Envio', value: '100% Human-in-the-Loop' },
    ],
    architectureFlow: [
      {
        stage: '01',
        title: 'Ingestão & Sanitização',
        protocol: 'GitHub REST API v3',
        summary:
          'Coleta incremental em fontes não estruturadas filtrada por created_at, remoção de ruído (Pull Requests e comentários HTML de templates), desofuscação léxica e extração de contatos com fallback no perfil do autor.',
      },
      {
        stage: '02',
        title: 'Idempotência & Cooldown',
        protocol: 'Stateful GitOps (JSON)',
        summary:
          'Short-circuit determinístico pré-LLM com histórico de registros processados e janela de cooldown de 7 dias por destinatário, evitando inferências e abordagens redundantes em lotes recorrentes.',
      },
      {
        stage: '03',
        title: 'Triagem Semântica IA',
        protocol: 'Gemini Flash · JSON Schema',
        summary:
          'Avaliação tipada (response_schema estrito, temperature=0.3) com cadeia de fallback multi-modelo, calculando score de aderência semântica e gerando rascunhos contextualizados às regras de cada fonte.',
      },
      {
        stage: '04',
        title: 'Composição MIME & Draft',
        protocol: 'IMAP4_SSL · RFC 5322 / 6154',
        summary:
          'Descoberta dinâmica da mailbox \\Drafts e APPEND atômico de envelope multipart/mixed (text/plain + text/html + anexo PDF) para revisão humana e auditoria antes do disparo.',
      },
    ],
    architectureDecisions: [
      {
        title: 'IMAP4_SSL + App Password vs. Gmail REST OAuth2',
        rationale:
          'Credenciais OAuth2 em modo Testing expiram o refresh_token a cada 7 dias em pipelines headless. O protocolo IMAP sobre TLS com descoberta da flag \\Drafts (RFC 6154) garante operação contínua zero-maintenance sem servidor externo de renovação.',
      },
      {
        title: 'Coleta Temporal Aberta vs. Filtro Estrito ?labels=',
        rationale:
          'Filtros de labels em APIs operam como AND booleano estrito e descartam registros parcialmente categorizados. A ingestão por janela temporal somada ao pré-filtro regex local maximiza recall mantendo custo zero de LLM em itens sem contato válido.',
      },
      {
        title: 'Persistência Declarativa GitOps ([skip ci]) vs. Banco Externo',
        rationale:
          'Versionar o estado (histórico processado, mapa de cooldown e trilha CSV) via auto-commit com [skip ci] em runners efêmeros elimina infraestrutura de banco de dados, oferece auditoria nativa em Git e observabilidade via $GITHUB_STEP_SUMMARY.',
      },
      {
        title: 'Confirmação Transacional Pós-APPEND (At-Least-Once)',
        rationale:
          'O identificador do registro e o timestamp de cooldown só são persistidos após confirmação OK do comando IMAP APPEND pelo servidor de e-mail, prevenindo perda silenciosa de rascunhos em falhas transitórias de rede.',
      },
    ],
    architectureHighlights: [
      'Observabilidade nativa no CI/CD com publicação automática de relatórios Markdown ($GITHUB_STEP_SUMMARY) consolidando volume ingerido, score de aderência semântica, descartes e economia por cooldown.',
      'Modo de simulação não-destrutivo (--dry-run e --crawl-only) via CLI e workflow_dispatch parametrizado, isolando testes de extração e prompt sem mutação de estado nem gravação IMAP.',
      'Construção de mensagens RFC 5322 multipart/mixed aninhando multipart/alternative (evitando quebras rígidas de 78 colunas em clientes móveis) junto a anexos binários application/pdf.',
    ],
    technologies: [
      'Python 3.12',
      'Google Gemini API (Structured Outputs)',
      'GitHub REST API v3',
      'GitHub Actions (Cron & Workflow Dispatch)',
      'IMAP4_SSL (RFC 5322 / RFC 6154)',
      'MIME Multipart Composition',
      'Stateful GitOps ([skip ci])',
      'Human-in-the-Loop AI',
    ],
  },
];
