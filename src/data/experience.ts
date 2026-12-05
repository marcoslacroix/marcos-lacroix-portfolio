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
      'Java 21/25',
      'Spring Boot',
      'JVM & Heap Dump',
      'Apache Kafka',
      'AWS S3 & SQS',
      'OpenTelemetry',
      'Grafana Pyroscope',
      'Grafana k6',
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
        title: 'Diagnóstico de Heap Dump & Estabilidade em Produção',
        metric: '~620 MB retidos eliminados',
        description:
          'Investiguei e resolvi reinicializações recorrentes em produção em uma API por meio de análise de heap dump, identificando um HashMap retendo ~620 MB em consultas com alto volume de UUIDs e excesso de memória em cabeçalhos HTTP (server.max-http-header-size de 5 MB sob concorrência). Reduzi o limite de cabeçalhos e apliquei limite na quantidade de UUIDs por requisição, eliminando os picos de memória.',
      },
      {
        title: 'Liderança Técnica & Queries Críticas',
        metric: '60s → milissegundos',
        description:
          'Atuação transversal em três produtos core (mediasim, invian e proposal). Refatorei queries críticas de dashboard no Grafana, reduzindo o tempo de resposta de 60s para milissegundos com índices estratégicos e consultas sequenciais otimizadas.',
      },
      {
        title: 'Tuning de Mensageria & Concorrência',
        metric: '3.762 msg/s (+1.760%) · 0% erro',
        description:
          'Conduzi benchmarks de estresse com Grafana k6, Spring Boot 4, Kafka, OpenTelemetry e Pyroscope no Java 21/25, ajustando buffers do Producer (linger.ms e max.block.ms) para alcançar latência mediana de 3,23 ms (-99,8%).',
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
