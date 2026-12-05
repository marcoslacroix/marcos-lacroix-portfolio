export interface ProjectMetric {
  label: string;
  value: string;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  technologies: string[];
  repoUrl: string;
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
];
