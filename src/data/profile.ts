export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail' | 'phone';
  external?: boolean;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  completion: string;
}

export const profile = {
  name: 'Marcos Daniel Maximenco Lacroix',
  shortName: 'Marcos Lacroix',
  role: 'Engenheiro de Software Sênior',
  positioning: 'Especialista Java & AI Engineering',
  location: 'Florianópolis, SC · Remoto',
  availability: 'Atuação remota · Arquitetura Backend, Performance & AI Engineering',
  email: 'marcoslacroix@gmail.com',
  phone: '(48) 99183-5294',
  phoneHref: 'https://wa.me/5548991835294',
  githubUrl: 'https://github.com/marcoslacroix',
  linkedinUrl: 'https://www.linkedin.com/in/marcos-daniel-maximenco-lacroix-139191103',

  heroSummary:
    'Especialista no ecossistema Java (21/25) e em sistemas distribuídos de alta complexidade. Foco em otimização extrema de performance backend, arquitetura orientada a eventos, observabilidade avançada e automação de fluxos de engenharia com IA Generativa (Spec Driven Development).',

  aboutParagraphs: [
    'Com mais de 5 anos construindo sistemas críticos e escaláveis, atuo na interseção entre engenharia de performance no ecossistema Java/Spring Boot e arquiteturas distribuídas resilientes sob alto estresse (Apache Kafka, RabbitMQ e AWS). Meu trabalho é guiado por diagnóstico empírico — combinando profiling contínuo (Pyroscope), rastreamento distribuído (OpenTelemetry/Tempo) e benchmarks de carga (Grafana k6) para eliminar gargalos reais de concorrência, banco de dados e mensageria.',
    'Sou também pioneiro na aplicação prática de IA Generativa à engenharia de software por meio de Spec Driven Development (SDD): estruturando hubs operacionais, contratos, guardrails de segurança em tempo real, subagentes especialistas e telemetria de sessões que elevam a previsibilidade técnica em múltiplos repositórios sem abrir mão de governança e conformidade estrita com a LGPD.',
  ],

  metrics: [
    {
      value: '10×',
      label: 'Ganho em processamento',
      detail: 'Redução de 8m10s para 49s em rotinas críticas Java/Spring',
    },
    {
      value: '3.762 msg/s',
      label: 'Vazão no Apache Kafka',
      detail: '+1.760% de throughput com 3,23 ms de latência mediana e 0% erro',
    },
    {
      value: '-71,3%',
      label: 'Latência p95 (Java 25)',
      detail: 'Tuning entre Virtual Threads, Platform Threads e unpinning na JVM',
    },
    {
      value: '60s → ms',
      label: 'Queries e Dashboards',
      detail: 'Otimização de índices e consultas críticas em três produtos core',
    },
  ] satisfies ImpactMetric[],

  skills: [
    {
      title: 'Linguagens & Back-end',
      items: [
        'Java 21 / 25',
        'Spring Boot 3 / 4',
        'Python',
        'TypeScript',
        'Microsserviços',
        'REST APIs',
        'Hibernate / JPA',
      ],
    },
    {
      title: 'Arquitetura & Mensageria',
      items: [
        'Event-Driven Architecture',
        'Apache Kafka (KRaft)',
        'RabbitMQ',
        'Amazon SQS & DLQ',
        'Camunda 8 (Zeebe)',
        'Circuit Breaker & Retry',
        'Estruturas Lock-Free / CAS',
      ],
    },
    {
      title: 'Cloud, DevOps & Observabilidade',
      items: [
        'AWS (EC2, S3, RDS)',
        'OpenTelemetry',
        'Grafana (Loki, Tempo, Pyroscope)',
        'Prometheus & Micrometer',
        'Grafana k6',
        'Docker & Jenkins',
        'GitHub Actions (Shift-Left)',
      ],
    },
    {
      title: 'Dados, Segurança & AI Engineering',
      items: [
        'Spec Driven Development (SDD)',
        'Engenharia de Agentes & Prompt',
        'MySQL, Oracle & Redis',
        'Tuning de Queries & Índices',
        'TDD',
        'Privacy by Design (LGPD / PII)',
        'Semgrep & Gitleaks',
      ],
    },
  ] satisfies SkillCategory[],

  education: [
    {
      degree: 'Graduação em Análise e Desenvolvimento de Sistemas',
      institution: 'UniSENAI Campus Florianópolis',
      completion: 'Concluído em 06/2025',
    },
  ] satisfies EducationItem[],

  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/marcoslacroix',
      handle: 'github.com/marcoslacroix',
      icon: 'github',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/marcos-daniel-maximenco-lacroix-139191103',
      handle: 'in/marcos-daniel-maximenco-lacroix',
      icon: 'linkedin',
      external: true,
    },
    {
      label: 'E-mail',
      href: 'mailto:marcoslacroix@gmail.com',
      handle: 'marcoslacroix@gmail.com',
      icon: 'mail',
      external: false,
    },
    {
      label: 'WhatsApp / Telefone',
      href: 'https://wa.me/5548991835294',
      handle: '+55 (48) 99183-5294',
      icon: 'phone',
      external: true,
    },
  ] satisfies SocialLink[],
};
