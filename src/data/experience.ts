export interface ExperienceHighlight {
  title: string;
  description: string;
  metric?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  context?: string;
  technologies: string[];
  highlights: ExperienceHighlight[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'tdsoft-senior',
    company: 'TDSoft',
    role: 'Desenvolvedor de Software Sênior',
    period: 'Set 2025 – Presente',
    current: true,
    context: 'Liderança técnica transversal, engenharia de performance e inovação com IA',
    technologies: [
      'Java 21',
      'Spring Boot',
      'Redis',
      'JVM & Heap Dump',
      'Docker & Prometheus',
      'AWS S3 & SQS',
      'OpenTelemetry',
      'Grafana Pyroscope',
      'Spec Driven Development',
    ],
    highlights: [
      {
        title: 'Otimização de Performance de Backend',
        metric: 'Ganho de 10× (8m10s → 49s)',
        description:
          'Conduzi a refatoração e otimização de rotinas de cálculo de alto volume (processamento de 4.629 registros), reduzindo o loop principal de 8 minutos e 10 segundos para 49 segundos e o tempo ponta a ponta para 66 segundos.',
      },
      {
        title: 'Consultas Assíncronas com Polling & Redis (Resiliência a Timeouts)',
        metric: '0 timeouts 504 · Multi-réplica',
        description:
          'Diagnostiquei falhas recorrentes de HTTP 504 em integrações de longa duração (~130s), isolando o corte por timeout de infraestrutura (ALB/Kong aos ~60s) sem precisar refatorar procedures legadas nem elevar limites globais do gateway. Projetei uma arquitetura assíncrona com polling (202 Accepted) e estado compartilhado em Redis com TTL para múltiplas réplicas, desacoplando threads HTTP e conexões de banco (HikariCP) durante a espera. Implementei executores isolados com controle de concorrência/backpressure (503), deduplicação atômica de requisições simultâneas (setIfAbsent), validação estrita de titularidade sem expor tokens, shutdown gracioso e métricas no Prometheus.',
      },
      {
        title: 'Diagnóstico de Heap Dump & Estabilidade em Produção',
        metric: '~820 MB de pressão eliminados',
        description:
          'Diagnostiquei quedas silenciosas de contêiner em produção configurando captura automática de heap dump na JVM, evitando aumento cego de infraestrutura. Identifiquei dois ofensores combinados: um HashMap ocupando 620 MB em consultas sem limite de UUIDs e buffers HTTP superdimensionados (server.max-http-header-size=5000KB consumindo ~200 MB em apenas 26 requisições simultâneas). Como trade-off seguro contra regressões, protegi a API na borda limitando UUIDs por requisição e redimensionei o limite de cabeçalhos, eliminando os reinícios.',
      },
      {
        title: 'Investigação de OOM Latente (JVM em Contêineres & Old Gen)',
        metric: '0 OOM · Old Gen estabilizada',
        description:
          'Conduzi a análise de causa raiz e o post-mortem de falhas OutOfMemoryError expostas após alta de ~40% no tráfego. Identifiquei dois defeitos latentes combinados: ENTRYPOINT Docker ignorando $JAVA_OPTS (restringindo o heap a 1/4 do limite do contêiner, ~250 MiB) e job agendado carregando e-mails HTML pendentes sem paginação (~180 MB retidos na Old Gen pós-GC). Corrigi o dimensionamento da JVM respeitando o orçamento de non-heap e refatorei o processamento para lotes paginados cobertos por testes unitários, comprovando a normalização via Prometheus (jvm_memory_max_bytes e jvm_gc_live_data_size_bytes).',
      },
      {
        title: 'Liderança Técnica & Queries Críticas',
        metric: '60s → milissegundos',
        description:
          'Atuação transversal em três produtos core (mediasim, invian e proposal). Refatorei queries críticas de dashboard no Grafana, reduzindo o tempo de resposta de 60s para milissegundos com índices estratégicos e consultas sequenciais otimizadas.',
      },
      {
        title: 'Mitigação de Carrier Thread Pinning',
        description:
          'Isolei gargalos de thread pinning provocados por blocos synchronized combinados com agentes de APM/Pyroscope no Java 21, direcionando estrategicamente cargas críticas entre Platform Threads e Virtual Threads.',
      },
      {
        title: 'Arquitetura Orientada a Eventos & Cloud',
        description:
          'Implementei pipelines assíncronos resilientes com AWS S3 e Amazon SQS, incluindo retry exponencial, Dead Letter Queues (DLQ) e propagação segura de contexto (QueueSecurityContextService).',
      },
      {
        title: 'Inovação com IA (Spec Driven Development)',
        description:
          'Concebi e desenvolvi o Hub Operacional integrado a agentes de código e Jira para automação estruturada de tarefas de engenharia e gestão isolada de git worktrees.',
      },
    ],
  },
  {
    id: 'foton-brb',
    company: 'Fóton Informática S.A',
    role: 'Analista Desenvolvedor',
    period: 'Set 2024 – Set 2025',
    context: 'Sistemas bancários e processamento financeiro de alta criticidade (Banco BRB)',
    technologies: [
      'Java',
      'Spring Boot',
      'Apache Kafka',
      'Camunda 8 (Zeebe)',
      'REST BFFs',
      'JasperReports',
      'Oracle',
    ],
    highlights: [
      {
        title: 'Sistemas Financeiros de Alta Complexidade',
        description:
          'Desenvolvi rotinas críticas de processamento de lotes financeiros (Conta Salário, TED e Pix) em Java para o Banco BRB, assegurando consistência transacional e confiabilidade operacional.',
      },
      {
        title: 'Arquitetura Distribuída & Orquestração Camunda 8',
        description:
          'Concepção de fluxos de aprovação de pagamentos orientados a eventos via Apache Kafka e orquestração de transações com Camunda 8 (Zeebe), migrando etapas legadas para BFFs em REST com ganho direto de escalabilidade.',
      },
      {
        title: 'Padronização Arquitetural de Comprovantes',
        description:
          'Desenvolvi solução unificada de emissão e download de comprovantes financeiros aplicando Strategy Pattern integrado ao JasperReports, reduzindo acoplamento e facilitando novos produtos bancários.',
      },
    ],
  },
  {
    id: 'tdsoft-fullstack',
    company: 'TDSoft',
    role: 'Desenvolvedor Full-stack',
    period: 'Nov 2020 – Set 2024',
    context: 'Sistemas de missão crítica, segurança de autenticação e automação de infraestrutura cloud',
    technologies: ['Java', 'Spring Boot', 'TypeScript', 'Redis (2FA/OTP)', 'AWS (EC2, S3, RDS)', 'Jenkins', 'MySQL'],
    highlights: [
      {
        title: 'Desenvolvimento de Missão Crítica & Segurança',
        description:
          'Construí módulos de importação de dados de alta confiabilidade para eleições políticas, fluxos de autenticação segura com 2FA/OTP via Redis e pipelines automatizados de deploy com Jenkins na AWS (EC2, S3 e RDS).',
      },
    ],
  },
];
