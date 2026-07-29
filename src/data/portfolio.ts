export interface SiteProfile {
  name: string;
  headline: string;
  introduction: string;
  roles: string;
  location: string;
}

export interface ProjectCaseStudy {
  id: string;
  label: string;
  name: string;
  status: string;
  summary: string;
  problem: string;
  system: string;
  evidence: string[];
  contribution: string;
  visualId: 'finbutler' | 'peqa' | 'cobb';
  imageAlt: string;
  publicUrl?: string;
}

export interface SupportingSystem {
  id: string;
  label: string;
  name: string;
  status: string;
  description: string;
  contribution: string;
  evidence?: string[];
  flow?: string[];
  attribution?: string;
  upstreamReferenceUrl?: string;
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface ArchiveProject {
  id: string;
  name: string;
  summary: string;
  technologies: string[];
  sourceLabel: string;
  sourceUrl?: string;
}

export interface ContactDetails {
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  linkedin: string;
  github: string;
}

export interface PortfolioData {
  profile: SiteProfile;
  flagships: ProjectCaseStudy[];
  supportingSystems: SupportingSystem[];
  experiences: ExperienceEntry[];
  archive: ArchiveProject[];
  contact: ContactDetails;
}

const required = (value: string, label: string) => {
  if (!value.trim()) throw new Error(`${label} is required`);
};

const validateHttps = (value: string, label: string) => {
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new Error(`${label} must use HTTPS`);
};

export function validatePortfolioData(data: PortfolioData): true {
  required(data.profile.name, 'profile name');
  required(data.profile.headline, 'profile headline');
  required(data.profile.introduction, 'profile introduction');
  required(data.profile.roles, 'profile roles');
  required(data.profile.location, 'profile location');

  const ids = new Set<string>();
  const projects = [...data.flagships, ...data.supportingSystems, ...data.archive];

  for (const project of projects) {
    required(project.id, 'project id');
    required(project.name, `${project.id} name`);
    if (ids.has(project.id)) throw new Error(`duplicate project id: ${project.id}`);
    ids.add(project.id);
  }

  for (const project of data.flagships) {
    required(project.label, `${project.id} label`);
    required(project.status, `${project.id} status`);
    required(project.summary, `${project.id} summary`);
    required(project.problem, `${project.id} problem`);
    required(project.system, `${project.id} system`);
    required(project.contribution, `${project.id} contribution`);
    required(project.imageAlt, `${project.id} image alt`);
    if (project.evidence.length === 0) {
      throw new Error(`${project.id} evidence must not be empty`);
    }
    if (project.publicUrl) validateHttps(project.publicUrl, `${project.id} publicUrl`);
  }

  for (const system of data.supportingSystems) {
    required(system.label, `${system.id} label`);
    required(system.status, `${system.id} status`);
    required(system.description, `${system.id} description`);
    required(system.contribution, `${system.id} contribution`);
    if (!system.evidence?.length && !system.flow?.length) {
      throw new Error(`${system.id} requires evidence or flow`);
    }
    if (system.upstreamReferenceUrl) {
      validateHttps(system.upstreamReferenceUrl, `${system.id} upstreamReferenceUrl`);
      required(system.attribution ?? '', `${system.id} attribution`);
    }
  }

  for (const project of data.archive) {
    required(project.summary, `${project.id} summary`);
    required(project.sourceLabel, `${project.id} source label`);
    if (project.technologies.length === 0) {
      throw new Error(`${project.id} technologies must not be empty`);
    }
    if (project.sourceUrl) validateHttps(project.sourceUrl, `${project.id} sourceUrl`);
  }

  required(data.contact.email, 'contact email');
  required(data.contact.phoneDisplay, 'contact phone display');
  if (!data.contact.phoneHref.startsWith('tel:+')) {
    throw new Error('contact phoneHref must use tel:+');
  }
  validateHttps(data.contact.linkedin, 'contact linkedin');
  validateHttps(data.contact.github, 'contact github');

  return true;
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Erick Agrazal',
    headline: 'I lead engineering teams and build agent-native products.',
    introduction:
      'Based in Panama, I turn complex product and delivery problems into systems that teams can operate, trust, and improve.',
    roles: 'Director of Engineering · Product builder · Professor',
    location: 'Panama · UTC−5',
  },
  flagships: [
    {
      id: 'finbutler',
      label: 'Personal product',
      name: 'FinButler',
      status: 'Active beta',
      publicUrl: 'https://finbutler.ai',
      summary:
        'A finance workspace where people, accountants, and AI agents work from the same numbers, permissions, and audit trail.',
      problem:
        'Financial work is fragmented across dashboards, files, assistants, and handoffs.',
      system:
        'Shared workspaces, scoped roles, finance workflows, embedded agents, and a hosted MCP server.',
      evidence: [
        'Active beta product',
        'Web, mobile, backend, OCR, and infrastructure surfaces',
        'Hosted streamable HTTP MCP integration',
        'Permission and audit controls shared by people and agents',
      ],
      contribution: 'Product direction · Architecture · Engineering · Operations',
      visualId: 'finbutler',
      imageAlt:
        'FinButler bowtie identity and agent-native finance workspace positioning.',
    },
    {
      id: 'peqa',
      label: 'Independent project',
      name: 'PEQA.dev',
      status: 'Live',
      publicUrl: 'https://peqa.dev',
      summary:
        'A boutique engineering studio for founders and teams that need working products, automation, and infrastructure.',
      problem:
        'Teams often need implementation and operational clarity rather than strategy-only deliverables.',
      system:
        'A focused studio identity spanning AI systems, fintech, automation, infrastructure, and product engineering.',
      evidence: [
        'Live public site',
        'Custom identity and responsive landing experience',
        'Clear capability and contact surface',
      ],
      contribution: 'Positioning · Identity · Frontend engineering',
      visualId: 'peqa',
      imageAlt: 'PEQA.dev wordmark on its dark studio identity.',
    },
    {
      id: 'cobb',
      label: 'Personal product',
      name: 'Cobb Log Analyzer',
      status: 'Private working product',
      summary:
        'A full-stack workspace for uploading Cobb AccessPort CSV datalogs, correlating channels, flagging knock, and estimating wheel horsepower.',
      problem:
        'Raw vehicle datalogs make it difficult to compare channels, identify risky events, and understand a clean pull without specialized analysis.',
      system:
        'Authenticated vehicle and log management, CSV ingestion, correlated charts, knock flags, airflow-based estimates, virtual dyno curves, and deployment-ready services.',
      evidence: [
        'TanStack Start frontend and FastAPI backend',
        'PostgreSQL persistence and Clerk authentication',
        'OpenAPI-generated TypeScript client',
        'Docker Compose and Dokploy deployment surface',
        'Backend, frontend, service-level authentication, and browser test coverage',
      ],
      contribution: 'Product design · Full-stack engineering · Data analysis · Deployment',
      visualId: 'cobb',
      imageAlt:
        'Cobb Log Analyzer charts comparing boost and mass airflow with estimated power and virtual dyno curves.',
    },
  ],
  supportingSystems: [
    {
      id: 'peqa-os',
      label: 'Agent delivery system',
      name: 'PEQA OS',
      status: 'Private active system',
      description:
        'An agentic delivery system that turns Linear work into isolated implementation runs, collects proof of work, and lands accepted changes through CI-gated automation.',
      evidence: [
        'Linear work intake',
        'Isolated autonomous coding runs',
        'CI, review, complexity, and walkthrough evidence',
        'CI-gated merge handling with explicit no-check safeguards',
      ],
      contribution: 'Adaptation · Delivery architecture · Release safety · Operations',
      attribution: 'Production adaptation of the OpenAI Symphony specification.',
      upstreamReferenceUrl: 'https://github.com/openai/symphony',
    },
    {
      id: 'agentic-reviewer-tunnel',
      label: 'Agent infrastructure',
      name: 'Agentic Reviewer + Tunnel Service',
      status: 'Private working services',
      description:
        'A GitHub review service and self-hosted tunnel that connect pull-request events to multi-dimensional AI analysis and return actionable reviews through stable HTTPS endpoints.',
      flow: [
        'GitHub sends a pull-request webhook.',
        'Agentic Reviewer queues and analyzes the diff for security, quality, performance, maintainability, and architecture.',
        'The service posts line comments and a formal review summary.',
        'Tunnel Service exposes trusted local or private services through authenticated WebSocket tunnels, stable subdomains, wildcard HTTPS, and automatic reconnects.',
      ],
      contribution: 'Service architecture · GitHub integration · Networking · Deployment',
    },
  ],
  experiences: [
    {
      period: '2020–Present',
      role: 'Director of Engineering',
      organization: 'Intechideas International',
      summary:
        'Leading teams, delivery systems, secure infrastructure, and practical AI-native engineering.',
    },
    {
      period: '2016–Present',
      role: 'Associate Professor',
      organization: 'Universidad Tecnológica de Panamá',
      summary:
        'Teaching software development through practical systems, experimentation, and real constraints.',
    },
    {
      period: '2013–2020',
      role: 'Developer → Lead → Founder',
      organization: 'Selected product and engineering roles',
      summary:
        'Backend platforms, product engineering, decentralized applications, and technical leadership.',
    },
  ],
  archive: [
    {
      id: 'sap-reporter',
      name: 'SAP Reporter',
      summary:
        'Organized SAP repository data into operational reports, visual analysis, and online payment workflows.',
      technologies: ['Django', 'PostgreSQL', 'JavaScript', 'Payments'],
      sourceLabel: 'Closed source',
    },
    {
      id: 'medical-provider',
      name: 'Medical Provider',
      summary:
        'Managed insurance claim information used to review and reimburse medical providers.',
      technologies: ['Django', 'PostgreSQL', 'JavaScript'],
      sourceLabel: 'Closed source',
    },
    {
      id: 'control-eds',
      name: 'Control EDS',
      summary: 'Centralized service-station contact and operational information.',
      technologies: ['Django', 'REST', 'PostgreSQL', 'JavaScript'],
      sourceLabel: 'View source',
      sourceUrl: 'https://github.com/ErickAgrazal/control-de-estaciones',
    },
    {
      id: 'portfolio',
      name: 'Personal Portfolio',
      summary:
        'The evolving personal site used to present engineering work, leadership, and teaching.',
      technologies: ['Astro', 'TypeScript', 'CSS'],
      sourceLabel: 'View source',
      sourceUrl: 'https://github.com/ErickAgrazal/portfolio',
    },
    {
      id: 'askme',
      name: 'AskMe',
      summary:
        'Let presentation audiences submit and vote on questions so speakers can address the most useful ones first.',
      technologies: ['Meteor', 'MongoDB', 'JavaScript'],
      sourceLabel: 'View source',
      sourceUrl: 'https://github.com/ErickAgrazal/askme',
    },
  ],
  contact: {
    email: 'erick@agrazal.com',
    phoneDisplay: '+507 6788 8134',
    phoneHref: 'tel:+50767888134',
    linkedin: 'https://www.linkedin.com/in/erickagrazal/',
    github: 'https://github.com/ErickAgrazal/',
  },
};

validatePortfolioData(portfolioData);
