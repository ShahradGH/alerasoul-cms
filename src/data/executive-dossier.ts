/**
 * Canonical 20-Year Executive Dossier Data (2006–2027) for alerasoul.net.
 * Strictly clean-room: zero consultancy employer names, zero personal phone/address/email PII,
 * and British English terminology throughout.
 */

export type DossierLensId =
  | 'all'
  | 'platform'
  | 'transformation'
  | 'ai-governance'
  | 'security-finops'
  | 'community'

export interface DossierLens {
  id: DossierLensId
  label: string
  shortLabel: string
  audience: string
  summary: string
}

export interface CumulativeKpi {
  id: string
  value: string
  label: string
  detail: string
  isPrimaryStrip: boolean
  lenses: DossierLensId[]
}

export interface EngagementOutcome {
  lead: string
  detail: string
}

export interface ClientEngagement {
  id: string
  order: number
  eraId: 'era-5' | 'era-4' | 'era-3' | 'era-2-1'
  eraTitle: string
  period: string
  programmeTitle: string
  clientSector: string
  roleAuthority: string
  scope: string
  outcomes: EngagementOutcome[]
  keyMetrics: string[]
  lenses: DossierLensId[]
}

export interface ExpertiseDomain {
  id: string
  title: string
  items: string[]
  lenses: DossierLensId[]
}

export interface CredentialGroup {
  category: string
  credentials: string[]
}

export interface CommunityImpactItem {
  id: string
  type: 'Conference' | 'Masterclass' | 'Open Source' | 'Practitioner Reach' | 'Mentorship'
  title: string
  venueOrSurface: string
  period: string
  metric: string
  summary: string
  linkUrl: string
  linkLabel: string
}

export interface FlagshipTransformation {
  id: string
  clientLabel: string
  headlineMetric: string
  title: string
  summary: string
  proofPills: string[]
  dossierLensHref: string
  ctaLabel: string
}

export interface ExecutiveRemitPillar {
  id: string
  eyebrow: string
  title: string
  summary: string
  focusTags: string[]
}

export interface OperatingModelPillar {
  id: string
  numeral: string
  title: string
  summary: string
}

export const EXECUTIVE_IDENTITY = {
  name: 'Shahrad Alerasoul',
  headline: 'Principal Cloud, Platform & Enterprise AI Architecture Leader',
  subheadline:
    '20-Year Track Record Governing Multi-Hundred-Million-Pound Cloud Estates, Enterprise AI Control Planes, Zero-Trust Security & Global Platform Transformations',
  executiveSummary:
    'Principal Cloud, Platform, and Enterprise AI Architecture Leader with 20 years of hands-on design authority and C-suite advisory across 100+ client and enterprise organisations. Combines boardroom strategy, Architecture Review Board chairing, and multi-million-pound commercial deal shaping with deterministic cloud engineering across CAF/WAF Azure Landing Zones, $40M–$75M+ enterprise AI and modern data estates, Zero-Trust security, mission-critical SAP/AVD workloads, and FinOps.',
  locationRemit: 'London, United Kingdom · UK, EMEA & GCC Executive Remit',
  linkedinUrl: 'https://www.linkedin.com/in/shahradalerasoul/',
  githubUrl: 'https://github.com/ShahradGH',
  bookingPath: '/book/',
  contactPath: '/contact/',
  dossierPath: '/dossier/',
  architecturePath: '/architecture/',
  journalPath: '/journal/',
  avatarPath: '/images/shahrad-executive-portrait-v4.png',
  portraitPath: '/images/shahrad-executive-portrait-v4.png',
  avatarThumbPath: '/images/shahrad-avatar-sm-v4.png',
  conferencePhotoPath: '/images/shahrad-conference-stage-v4.png',
} as const

export const FLAGSHIP_TRANSFORMATIONS: FlagshipTransformation[] = [
  {
    id: 'flagship-maersk-ai-foundry',
    clientLabel: 'A.P. Moller - Maersk · Global Integrated Logistics',
    headlineMetric: '$20M+ AI Estate',
    title: 'Global Enterprise AI Foundry & Agentic Control Plane',
    summary:
      'Led a global team of 12 senior Azure architects holding ARB design authority across 14 business units—shipping private Microsoft Foundry landing zones, APIM model gateways, enterprise RAG standards, and budget-capped self-service AI.',
    proofPills: ['14 Business Units', '12 Global Architects Led', 'ARB Chair'],
    dossierLensHref: '/dossier/?lens=ai-governance',
    ctaLabel: 'Inspect AI & Data Lens',
  },
  {
    id: 'flagship-maersk-sap-avd-finops',
    clientLabel: 'A.P. Moller - Maersk · Core Cloud & Workspaces',
    headlineMetric: '18 → 6 Months',
    title: '500+ Server SAP Acceleration, 30,000-Seat AVD & £3.5M+ Savings',
    summary:
      'Compressed a global 500+ server greenfield SAP transformation by 3x without business disruption, architected a 30,000-seat 99.99% SLA disconnected AVD estate (£1.4M/yr saved), and cut cloud waste by 22% (£2.1M) across 120+ subscriptions.',
    proofPills: ['500+ SAP Servers', '30,000 Disconnected Seats', '£3.5M+ Saved'],
    dossierLensHref: '/dossier/?lens=platform',
    ctaLabel: 'Inspect Platform Scale Lens',
  },
  {
    id: 'flagship-sap-hana-zero-trust',
    clientLabel: 'Global Multi-National Enterprise · Mission-Critical Core',
    headlineMetric: '£12M/Day Protected',
    title: 'Multi-Region SAP HANA Resilience & 85% Zero-Trust Cut',
    summary:
      'Engineered multi-region CAF Landing Zones protecting £4.38B/yr in daily transactions at 99.99% availability and <15-minute RTO—eliminating public IP exposure and cutting external attack surface by 85% via Private Link and micro-segmentation.',
    proofPills: ['99.99% SLA · <15m RTO', '85% Attack-Surface Cut', 'Zero Public IPs'],
    dossierLensHref: '/dossier/?lens=security-finops',
    ctaLabel: 'Inspect Security & FinOps Lens',
  },
  {
    id: 'flagship-uk-regulated-turnarounds',
    clientLabel: 'UK Security-Cleared Policing, NHS, Legal, Banking & Aviation',
    headlineMetric: '98% Legacy Exit',
    title: 'High-Assurance Sovereign Landing Zones & Stalled PaaS Turnarounds',
    summary:
      'Delivered UK security-cleared and clinical CAF Landing Zones, turned around failing regulated financial-services PaaS programmes into automated BAU products, and executed 98% legacy datacentre exits with CISO-backed Policy-as-Code.',
    proofPills: ['Security-Cleared & NHS', 'FinServ Turnaround', '100+ Organisations'],
    dossierLensHref: '/dossier/?lens=transformation',
    ctaLabel: 'Inspect Regulated Lens',
  },
]

export const EXECUTIVE_REMIT_PILLARS: ExecutiveRemitPillar[] = [
  {
    id: 'remit-executive-leadership',
    eyebrow: 'UK & UAE / GCC Mandates',
    title: 'Executive & Principal Architecture Leadership',
    summary:
      'Chief Architect, VP/Director of Cloud & AI Architecture, Head of Platform Engineering, or Principal Design Authority roles governing multi-hundred-million-pound estates.',
    focusTags: ['London / UK', 'Dubai & Abu Dhabi / GCC', 'Boardroom to Code'],
  },
  {
    id: 'remit-advisory-turnaround',
    eyebrow: 'C-Suite & Programme Recovery',
    title: 'Cloud, AI Control Plane & FinOps Advisory',
    summary:
      'Independent CTO/CIO/CISO design assurance, stalled cloud or AI pilot turnarounds, ARB modernisation into Policy-as-Code, and MACC/FinOps margin recovery.',
    focusTags: ['Microsoft Foundry', 'ARB Modernisation', 'FinOps & MACC'],
  },
  {
    id: 'remit-conferences-briefings',
    eyebrow: 'Industry Authority',
    title: 'Enterprise Conferences, Masterclasses & Briefings',
    summary:
      'Practitioner-grounded conference sessions, architectural masterclasses, and executive workshops across London, EMEA, and the GCC backed by runnable MIT code.',
    focusTags: ['450+ Audience Reach', 'Live Reference Code', 'Zero Vendor Fluff'],
  },
]

export const SECTOR_AND_REGULATORY_FOOTPRINT = {
  sectors: [
    'Global Maritime & Supply Chain',
    'Banking & Financial Services',
    'Regulated Insurance',
    'UK Policing & Public Safety',
    'NHS & Clinical Healthcare',
    'Global Aviation & Travel',
    'Automotive Manufacturing (OEM)',
    'Retail & Nationwide Hospitality',
    'UK Legal Partnerships',
    'Commercial Property & Higher Education',
  ],
  frameworks: [
    'UK / EU / GCC Cloud Sovereignty',
    'FCA / PRA Financial Resilience',
    'UK Security-Cleared & NCSC CAF',
    'NHS Clinical Safety & HSCN',
    'ISO 27001 · NIST AI RMF · ISO 42001',
    'Hybrid Post-Quantum Readiness (ML-KEM / ML-DSA)',
  ],
} as const

export const LEADERSHIP_OPERATING_MODEL: OperatingModelPillar[] = [
  {
    id: 'op-player-coach',
    numeral: '01',
    title: 'Player-Coach Design Authority',
    summary:
      'Pairs C-suite commercial deal shaping (£50M–£100M+ RFPs and SoWs) and boardroom trade-off governance with runnable Bicep, Terraform, PowerShell 7.4+, Microsoft Graph v2.x, and KQL telemetry.',
  },
  {
    id: 'op-paved-roads',
    numeral: '02',
    title: 'Paved Roads Over 40-Slide ARBs',
    summary:
      'Replaces slow architectural review bottlenecks with Platform-as-a-Product golden paths and automated GitHub/Azure DevOps Policy-as-Code gates—reducing manual governance to audited exceptions.',
  },
  {
    id: 'op-talent-multiplier',
    numeral: '03',
    title: '100% Architect Talent Multiplier',
    summary:
      'Direct leadership of up to 15+ senior architects, matrixed technical direction across 150–300+ engineers via ARB, and structured coaching with 100% of mentored engineers progressing into Architect roles.',
  },
]

export const DOSSIER_LENSES: DossierLens[] = [
  {
    id: 'all',
    label: 'Complete 20-Year Dossier',
    shortLabel: 'Complete 20-Year View',
    audience: 'Boards, Executive Search & Multi-Disciplinary Leaders',
    summary:
      'Complete chronological record of 26 enterprise and client transformation programmes (2006–2027), 10 verified cumulative metrics, speaking ledger, and Microsoft credentials.',
  },
  {
    id: 'platform',
    label: 'Cloud Platform & Mission-Critical Scale',
    shortLabel: 'Cloud Platform & Scale',
    audience: 'CTO / VP Cloud Infrastructure / Platform Engineering',
    summary:
      'Global CAF/WAF Landing Zones, Virtual WAN & hybrid networking, Platform-as-a-Product, 500+ server SAP HANA acceleration, 30,000-seat disconnected AVD, and 99.99% BCDR.',
  },
  {
    id: 'transformation',
    label: 'Enterprise Transformation & Regulated Estates',
    shortLabel: 'Transformation & Regulated',
    audience: 'CIO / Chief Architect / Sovereign & Regulated Mandates',
    summary:
      'Architecture Review Board governance across 14 business units, UK security-cleared policing/NHS/legal and financial-services estates, M&A tenant splits, and 98% legacy datacentre exits.',
  },
  {
    id: 'ai-governance',
    label: 'Enterprise AI, Agentic Control Planes & Data',
    shortLabel: 'Enterprise AI & Data',
    audience: 'Chief AI Officer / VP AI Platforms / Head of Data & AI',
    summary:
      '$40M–$75M+ governed enterprise AI and lakehouse estates across 25+ business units and clients: Microsoft Foundry, Azure OpenAI, APIM AI gateways, RAG, and non-human agentic identity.',
  },
  {
    id: 'security-finops',
    label: 'Zero Trust Security, PQC & Cloud Economics',
    shortLabel: 'Zero Trust & FinOps',
    audience: 'CISO / CFO / Commercial & Cloud Economics Leaders',
    summary:
      'SC-100 Zero-Trust micro-segmentation (85% attack-surface cut), hybrid Post-Quantum Cryptography readiness, £35M+ verified FinOps & TCO savings, and £50M–£100M+ shaped deals.',
  },
  {
    id: 'community',
    label: 'Conferences, Open-Source Fleet & Mentorship',
    shortLabel: 'Conferences & Open Source',
    audience: 'Conference Organisers, Microsoft MVP & Technical Peers',
    summary:
      'Enterprise conference sessions (Microsoft Frontier Tour, ExCeL London), technical masterclasses, verified 6-Pillar MIT reference repositories, quarterly monographs, and 100% engineer-to-architect progression.',
  },
]

export const CUMULATIVE_KPIS: CumulativeKpi[] = [
  {
    id: 'spend-governed',
    value: '£300M+',
    label: 'Cloud, AI & IT Spend Governed',
    detail: 'Cumulative multi-year cloud, AI, MACC & infrastructure budgets under design authority',
    isPrimaryStrip: true,
    lenses: ['all', 'platform', 'transformation', 'security-finops'],
  },
  {
    id: 'verified-savings',
    value: '£35M+',
    label: 'Verified TCO & FinOps Savings',
    detail: 'Realised across FinOps waste cuts, multi-year AVD run-rates, licensing & datacentre exits',
    isPrimaryStrip: true,
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'organisations-transformed',
    value: '100+',
    label: 'Organisations Transformed',
    detail: 'Global enterprises, regulated institutions & commercial client estates transformed (2006–2027)',
    isPrimaryStrip: true,
    lenses: ['all', 'transformation', 'community'],
  },
  {
    id: 'workforce-enabled',
    value: '500,000+',
    label: 'Global Workforce Enabled',
    detail: 'Enterprise users served across cloud identity, AVD, Microsoft 365 & zero-trust workspaces',
    isPrimaryStrip: true,
    lenses: ['all', 'platform', 'transformation'],
  },
  {
    id: 'protected-operations',
    value: '£10B+/yr',
    label: 'Protected Business Operations',
    detail: 'Annual enterprise revenue & global supply-chain volume underpinned at up to 99.99% SLA & <15m RTO',
    isPrimaryStrip: true,
    lenses: ['all', 'platform', 'transformation', 'security-finops'],
  },
  {
    id: 'ai-data-estates',
    value: '$40M–$75M+',
    label: 'Enterprise AI & Data Estates',
    detail: '100+ governed GenAI, Foundry, RAG, agentic & lakehouse workloads across 25+ business units & clients',
    isPrimaryStrip: true,
    lenses: ['all', 'ai-governance', 'transformation'],
  },
  {
    id: 'commercial-deals',
    value: '£50M–£100M+',
    label: 'Commercial Deals & RFPs Shaped',
    detail: 'Pre-sales cloud transformations, Statements of Work & executive architectures shaped and assured',
    isPrimaryStrip: false,
    lenses: ['all', 'transformation', 'security-finops'],
  },
  {
    id: 'subscriptions-governed',
    value: '400–600+',
    label: 'Cloud Subscriptions & Tenants',
    detail: 'Enterprise Azure subscriptions, CAF Landing Zones & federated cloud tenants governed',
    isPrimaryStrip: false,
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'workloads-migrated',
    value: '3,000–6,000+',
    label: 'Workloads Migrated & 10–20+ DCs Exited',
    detail: 'Production servers, databases & legacy estates modernised with zero-downtime cutovers',
    isPrimaryStrip: false,
    lenses: ['all', 'platform', 'transformation'],
  },
  {
    id: 'leadership-arb-reach',
    value: '150–300+',
    label: 'Matrixed Engineers Steered via ARB',
    detail: 'Direct teams up to 15+ leads · 25–40+ engineers mentored into Junior, Technical & Senior Architect roles',
    isPrimaryStrip: false,
    lenses: ['all', 'transformation', 'ai-governance', 'community'],
  },
]

export const DOSSIER_ERAS = [
  {
    id: 'era-5' as const,
    title: 'Era V: Active Enterprise AI, Agentic Governance & Zero-Trust Practice',
    period: 'Late 2026 – Present',
    subtitle: 'Executive Cloud & Regulated AI Reference Architectures across UK Enterprise Programmes',
  },
  {
    id: 'era-4' as const,
    title: 'Era IV: Global Integrated Maritime & Container Logistics — A.P. Moller - Maersk',
    period: '2022 – 2026',
    subtitle: 'Five Flagship Global Programmes Governing 14 Business Units, 120+ Subscriptions & a $20M+ AI Estate',
  },
  {
    id: 'era-3' as const,
    title: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2022',
    subtitle: 'Eleven Sector-Spanning Transformations across Banking, Insurance, Aviation, Automotive, Policing, NHS & Retail',
  },
  {
    id: 'era-2-1' as const,
    title: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2006 – 2019',
    subtitle: 'Nine Foundational Consulting, Hosted Platform, Legal/Consultancy Virtual Desktop & Higher Education Engagements',
  },
]

export const CLIENT_ENGAGEMENTS: ClientEngagement[] = [
  // ERA V (Late 2026 – Present)
  {
    id: 'uk-regulated-enterprise-ai-practice',
    order: 1,
    eraId: 'era-5',
    eraTitle: 'Era V: Active Enterprise AI, Agentic Governance & Zero-Trust Practice',
    period: 'Late 2026 – Present',
    programmeTitle: 'Enterprise AI Landing Zones, Agentic Governance & Zero-Trust Cloud Portfolio',
    clientSector: 'UK Regulated Enterprise CTO / CIO Programmes (Multi-Client Portfolio)',
    roleAuthority: 'Managerial Architecture Authority & Principal Cloud/AI Advisor',
    scope:
      'Partnering directly with enterprise CTO and CIO leadership across risk-sensitive UK programmes to establish governed CAF/WAF Azure Landing Zones, Zero-Trust workload identity baselines, and production AI control planes.',
    outcomes: [
      {
        lead: 'Modular CAF/WAF Landing Zone Acceleration',
        detail:
          'Standardise hub-and-spoke hybrid connectivity, multi-region BCDR blueprints, and reusable Bicep/Terraform IaC accelerators so regulated programmes move from discovery into governed production rapidly.',
      },
      {
        lead: 'Governed Enterprise AI & Agentic Control Planes',
        detail:
          'Translate Microsoft Foundry, Azure OpenAI, Copilot Studio, private RAG, and APIM AI Gateway patterns into secure-by-design reference architectures for compliance-bound workloads.',
      },
      {
        lead: 'Zero-Trust Identity & Day-One FinOps Telemetry',
        detail:
          'Embed Microsoft Entra ID workload identity controls, Policy-as-Code drift gates, and cloud unit-economics telemetry from day one to protect committed cloud budgets.',
      },
    ],
    keyMetrics: ['CAF/WAF Accelerators', 'Microsoft Foundry & APIM', 'Entra Workload Identity', 'Day-One FinOps'],
    lenses: ['all', 'platform', 'transformation', 'ai-governance', 'security-finops'],
  },

  // ERA IV (2022 – 2026 | A.P. Moller - Maersk)
  {
    id: 'maersk-enterprise-ai-foundry-control-plane',
    order: 2,
    eraId: 'era-4',
    eraTitle: 'Era IV: Global Integrated Maritime & Container Logistics — A.P. Moller - Maersk',
    period: '2025 – 2026',
    programmeTitle: '$20M+ Global Enterprise AI Foundry & Agentic Control Plane (14 Business Units)',
    clientSector: 'A.P. Moller - Maersk (Global Integrated Maritime & Container Logistics)',
    roleAuthority: 'Team Lead & Principal Azure Architect · ARB Design Authority',
    scope:
      'Led a global team of 12 senior Azure architects holding design authority and Architecture Review Board chairing across 14 global business units and 120+ subscriptions.',
    outcomes: [
      {
        lead: 'Private AI Foundry & APIM Model Gateway Architecture',
        detail:
          'Architected private Azure AI Foundry and Azure OpenAI landing zones, centrally governed APIM model gateways, enterprise RAG standards, and Responsible AI/data-sovereignty guardrails across 14 business units.',
      },
      {
        lead: 'Safe Self-Service AI Delivery at Enterprise Scale',
        detail:
          'Replaced ad-hoc AI experimentation with repeatable platform products and strict token/budget governance—unlocking production GenAI and agentic adoption within committed financial ceilings.',
      },
      {
        lead: 'Architecture Review Board & Community Scaling',
        detail:
          'Chaired cross-domain design trade-off reviews spanning AI, AKS, core cloud, and SAP while mentoring engineers into architecture roles and scaling internal AI communities of practice.',
      },
    ],
    keyMetrics: ['$20M+ AI Platform Estate', '12 Global Architects Led', '14 Global Business Units', 'ARB Chair'],
    lenses: ['all', 'ai-governance', 'transformation', 'community'],
  },
  {
    id: 'maersk-sap-greenfield-acceleration',
    order: 3,
    eraId: 'era-4',
    eraTitle: 'Era IV: Global Integrated Maritime & Container Logistics — A.P. Moller - Maersk',
    period: '2025 – 2026',
    programmeTitle: '500+ Server Global SAP Greenfield Landing Zone Acceleration (18 → 6 Months)',
    clientSector: 'A.P. Moller - Maersk (Global Integrated Maritime & Container Logistics)',
    roleAuthority: 'Team Lead & Principal Azure Architect',
    scope:
      'Held senior technical design authority over mission-critical global SAP-on-Azure greenfield infrastructure spanning core shipping, logistics, and corporate operations.',
    outcomes: [
      {
        lead: '3x Transformation Schedule Compression',
        detail:
          'Simplified over-engineered target CAF/WAF greenfield SAP Landing Zone patterns, automated pre-flight readiness gates, and resolved cross-domain network and identity blockers.',
      },
      {
        lead: 'Zero-Disruption Global Cutover',
        detail:
          'Compressed an 18-month global 500+ server SAP transformation into six months while maintaining uninterrupted global supply-chain continuity.',
      },
    ],
    keyMetrics: ['500+ SAP Servers', '18 → 6 Months Delivery', 'Zero Business Disruption', 'CAF/WAF Greenfield'],
    lenses: ['all', 'platform', 'transformation'],
  },
  {
    id: 'maersk-finops-macc-platform-product',
    order: 4,
    eraId: 'era-4',
    eraTitle: 'Era IV: Global Integrated Maritime & Container Logistics — A.P. Moller - Maersk',
    period: '2025 – 2026',
    programmeTitle: '120+ Subscription Global FinOps, MACC Realisation & Platform-as-a-Product',
    clientSector: 'A.P. Moller - Maersk (Global Integrated Maritime & Container Logistics)',
    roleAuthority: 'Team Lead & Principal Azure Architect',
    scope:
      'Partnered directly with Microsoft engineering and enterprise finance leaders to govern cloud unit economics and Policy-as-Code compliance across 120+ global Azure subscriptions.',
    outcomes: [
      {
        lead: '£2.1M Verified Annual FinOps & MACC Savings',
        detail:
          'Co-developed Azure consumption plans with Microsoft engineering and deployed automated spend telemetry and proactive anomaly alerting—cutting annual cloud waste by 22%.',
      },
      {
        lead: 'Platform-as-a-Product & Policy-as-Code',
        detail:
          'Reframed security, identity, networking, and operational controls into reusable internal platform products and GitHub Policy-as-Code workflows—reducing manual governance to audited exceptions.',
      },
    ],
    keyMetrics: ['£2.1M FinOps Saved (-22%)', '120+ Azure Subscriptions', 'Policy-as-Code', 'MACC Optimisation'],
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'maersk-disconnected-avd-image-factory',
    order: 5,
    eraId: 'era-4',
    eraTitle: 'Era IV: Global Integrated Maritime & Container Logistics — A.P. Moller - Maersk',
    period: '2022 – 2024',
    programmeTitle: '30,000-Seat Disconnected Global AVD Estate & Automated Image Factory',
    clientSector: 'A.P. Moller - Maersk (Global Integrated Maritime & Container Logistics)',
    roleAuthority: 'Senior Azure Platform Architect',
    scope:
      'Owned end-to-end architecture and automation engineering for a 30,000-seat enterprise digital workspace and image lifecycle pipeline across distributed global sites.',
    outcomes: [
      {
        lead: '30,000-User Disconnected AVD (£1.4M/yr Saved)',
        detail:
          'Architected a high-security disconnected Azure Virtual Desktop platform integrating Entra ID, Intune, and bespoke health telemetry—achieving 99.99% availability, 15-minute provisioning, and a 35% run-cost cut (£1.4M/year).',
      },
      {
        lead: 'Automated Azure Image Factory (14h → 45m)',
        detail:
          'Engineered an automated image build, validation, and lifecycle pipeline via Azure native services, GitHub Actions, and PowerShell—cutting monthly maintenance from 14 hours to 45 minutes and saving 300+ engineering hours quarterly.',
      },
    ],
    keyMetrics: ['30,000 Disconnected Seats', '99.99% SLA', '£1.4M/yr Run-Cost Cut', '14h → 45m Patching'],
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'maersk-vwan-dns-terraform-to-bicep',
    order: 6,
    eraId: 'era-4',
    eraTitle: 'Era IV: Global Integrated Maritime & Container Logistics — A.P. Moller - Maersk',
    period: '2022 – 2024',
    programmeTitle: 'Global Hybrid DNS/Virtual WAN Evaluation & Terraform-to-Bicep Modernisation',
    clientSector: 'A.P. Moller - Maersk (Global Integrated Maritime & Container Logistics)',
    roleAuthority: 'Senior Azure Platform Architect',
    scope:
      'Modernised declarative Infrastructure-as-Code, global hybrid DNS proxy architecture, and Architecture-as-Code auditability across multi-region Azure estates.',
    outcomes: [
      {
        lead: 'Enterprise Terraform-to-Bicep Estate Extraction',
        detail:
          'Authored PowerShell estate-extraction tooling to migrate fragmented Terraform estates into a version-controlled, modular Bicep platform repository—eliminating configuration drift.',
      },
      {
        lead: 'Ephemeral Hybrid DNS Benchmarking & Architecture-as-Code',
        detail:
          'Directed empirical DNS proxy benchmarking comparing Azure Firewall against Virtual WAN using ephemeral build-and-destroy validation, and instituted GitHub Markdown, Hugo, and PlantUML Diagram-as-Code for ADR/HLD governance.',
      },
    ],
    keyMetrics: ['Virtual WAN & Hybrid DNS', 'Terraform → Bicep Tooling', 'Diagram-as-Code ADRs', 'Zero Drift'],
    lenses: ['all', 'platform', 'transformation'],
  },

  // ERA III (2019 – 2022)
  {
    id: 'global-sap-hana-zero-trust-resilience',
    order: 7,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2021 – 2022',
    programmeTitle: '£12M/Day Multi-Region SAP HANA Resilience & 85% Zero-Trust Attack-Surface Cut',
    clientSector: 'Global Multi-National Enterprise (High-Volume Transactional Operations)',
    roleAuthority: 'Principal Customer-Facing Azure Solutions Architect',
    scope:
      'Designed multi-region CAF Azure Landing Zones, SAP HANA high-availability/disaster-recovery topologies, and micro-segmented Zero-Trust network perimeters.',
    outcomes: [
      {
        lead: '£12M/Day (£4.38B/yr) Protected Transaction Volume',
        detail:
          'Delivered multi-region SAP HANA HA/DR foundations achieving 99.99% availability and a sub-15-minute Recovery Time Objective protecting £12M in daily business transactions.',
      },
      {
        lead: '85% External Attack-Surface Elimination',
        detail:
          'Engineered Terraform and Azure DevOps Landing Zones enforcing Private Link, Azure Firewall/NSG micro-segmentation, PKI, and privileged access guardrails—removing public IP exposure completely.',
      },
    ],
    keyMetrics: ['£12M/Day Protected', '99.99% SLA | <15m RTO', '85% Attack-Surface Cut', 'Zero Public IPs'],
    lenses: ['all', 'platform', 'security-finops', 'transformation'],
  },
  {
    id: 'global-travel-ciso-policy-legacy-exit',
    order: 8,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2021 – 2022',
    programmeTitle: 'CISO Governance Policy Overhaul, Tenant Separation & 98% Legacy Datacentre Exit',
    clientSector: 'Global Travel & Aviation Enterprise',
    roleAuthority: 'Principal Cloud & Security Architect',
    scope:
      'Advised the CISO and enterprise technology board on post-separation cloud governance, policy refreshment, identity/network redesign, and full legacy datacentre retirement.',
    outcomes: [
      {
        lead: '98% Legacy Infrastructure Exit',
        detail:
          'Directed cloud discovery, tenant separation, and phased wave modernisation—retiring 98% of legacy on-premises infrastructure without operational disruption.',
      },
      {
        lead: 'CISO-Backed Azure Policy & Compliance Refreshment',
        detail:
          'Re-baselined enterprise Azure Policy guardrails, management-group inheritance, and continuous compliance telemetry aligned directly to CISO risk appetite.',
      },
    ],
    keyMetrics: ['98% Legacy Footprint Exit', 'CISO Policy Overhaul', 'Tenant Separation', 'Zero Disruption'],
    lenses: ['all', 'transformation', 'security-finops'],
  },
  {
    id: 'global-automotive-oem-roadmap-data-pki',
    order: 9,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2021 – 2022',
    programmeTitle: 'Enterprise Cloud Modernisation Roadmap, Zero-Trust Lakehouse & Intune PKI',
    clientSector: 'Global Automotive Manufacturer (OEM)',
    roleAuthority: 'Principal Solutions Architect',
    scope:
      'Partnered with C-suite stakeholders to shape multi-year cloud adoption strategy, modern analytics platforms, and Zero-Trust endpoint certificate infrastructure.',
    outcomes: [
      {
        lead: 'Zero-Trust Databricks & Synapse Modern Data Platform',
        detail:
          'Architected private, network-isolated Databricks and Azure Synapse analytics foundations securing design-forum approval for multi-team engineering delivery.',
      },
      {
        lead: 'Executive Modernisation Roadmap & Intune PKI',
        detail:
          'Evaluated enterprise Intune PKI options and established staged architecture governance guiding global manufacturing and corporate cloud migration waves.',
      },
    ],
    keyMetrics: ['Global Automotive OEM', 'Databricks & Synapse', 'Intune PKI', 'C-Suite Roadmap'],
    lenses: ['all', 'ai-governance', 'transformation', 'security-finops'],
  },
  {
    id: 'uk-security-cleared-policing-nhs-legal-lz',
    order: 10,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2022',
    programmeTitle: 'High-Assurance CAF Landing Zones for Security-Cleared Policing, Legal & NHS Estates',
    clientSector: 'UK Public Safety, Policing, Legal & NHS Healthcare Organisations',
    roleAuthority: 'Lead Cloud Security & Landing Zone Architect',
    scope:
      'Designed high-assurance, sovereign UK Azure Landing Zones across security-cleared policing, clinical NHS, and legal regulatory boundaries.',
    outcomes: [
      {
        lead: 'Security-Cleared & Clinical Network Isolation',
        detail:
          'Enforced strict UK data residency, hub-and-spoke packet inspection, Private Link isolation, and NCSC/regulatory policy guardrails protecting sensitive citizen, legal, and clinical records.',
      },
      {
        lead: 'Repeatable Governed Subscription Vending',
        detail:
          'Standardised automated Landing Zone provisioning with auditable compliance baselines so cleared engineering teams deployed safely without manual firewall exceptions.',
      },
    ],
    keyMetrics: ['Security-Cleared Estates', 'Policing, Legal & NHS', 'UK Sovereign Controls', 'CAF Landing Zones'],
    lenses: ['all', 'transformation', 'security-finops', 'platform'],
  },
  {
    id: 'supermarket-travel-logistics-data-landing-zones',
    order: 11,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2022',
    programmeTitle: 'Multi-Million-Dollar Data & Analytics Azure Landing Zones (Supermarket, Travel & Logistics)',
    clientSector: 'Major UK Supermarket Retailer, Travel & Logistics Analytics Enterprises',
    roleAuthority: 'Lead Enterprise Data & Cloud Platform Architect',
    scope:
      'Architected multiple multi-million-dollar enterprise Azure Landing Zones Purpose-built for high-throughput commercial data and analytics organisations.',
    outcomes: [
      {
        lead: 'Scalable Multi-Sector Data Management Zones',
        detail:
          'Established segregated data-management and data-landing zones enabling retail, travel, and logistics analytics teams to ingest and govern enterprise datasets securely.',
      },
      {
        lead: 'Private Data Perimeter & Cost Controls',
        detail:
          'Standardised Private Endpoint data exfiltration protection, RBAC/Purview lineage readiness, and predictable compute scaling across multi-business-unit analytics workloads.',
      },
    ],
    keyMetrics: ['Multi-Million-Dollar LZs', 'Supermarket & Logistics', 'Data Landing Zones', 'Private Enclaves'],
    lenses: ['all', 'ai-governance', 'platform', 'transformation'],
  },
  {
    id: 'logistics-zero-trust-disconnected-fin-platform',
    order: 12,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2022',
    programmeTitle: 'Zero-Trust Disconnected Financial Settlement Platform Architecture',
    clientSector: 'Global Logistics & Freight Enterprise',
    roleAuthority: 'Lead Security & Cloud Infrastructure Architect',
    scope:
      'Designed an isolated, zero-trust disconnected cloud enclave protecting high-value logistics financial settlement operations from corporate network blast radius.',
    outcomes: [
      {
        lead: 'Zero-Trust Air-Gapped Financial Isolation',
        detail:
          'Removed transitive corporate routing and implemented explicit identity-verified access paths, micro-segmented subnets, and strict egress inspection for settlement services.',
      },
      {
        lead: 'Audit-Ready Regulatory Defence',
        detail:
          'Delivered deterministic policy enforcement and central SIEM telemetry satisfying stringent financial audit and separation-of-duties controls.',
      },
    ],
    keyMetrics: ['Disconnected Zero Trust', 'Financial Settlement Enclave', 'Lateral Blast-Radius Cut'],
    lenses: ['all', 'security-finops', 'transformation'],
  },
  {
    id: 'finserv-paas-programme-turnaround',
    order: 13,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2021',
    programmeTitle: 'Failing Regulated Financial-Services PaaS Programme Turnaround & Productisation',
    clientSector: 'Confidential UK / International Regulated Financial-Services Institution',
    roleAuthority: 'Principal Turnaround Technical Architect',
    scope:
      'Assumed emergency architectural ownership of a failing PaaS-only Azure transformation stalled on reliability, release governance, and operational handoff.',
    outcomes: [
      {
        lead: 'Full Platform Re-Architecture & BAU Handover',
        detail:
          'Re-engineered the stalled estate into a supportable internal platform product backed by structured Azure DevOps repositories, nested YAML pipelines, and automated smoke tests.',
      },
      {
        lead: 'Deterministic Regulated Release Controls',
        detail:
          'Eliminated brittle manual deployments and established repeatable quality gates enabling confident transition to permanent BAU operations.',
      },
    ],
    keyMetrics: ['FinServ Turnaround', 'PaaS-Only Platform', 'Nested DevOps Pipelines', 'Automated Smoke Gates'],
    lenses: ['all', 'transformation', 'platform', 'security-finops'],
  },
  {
    id: 'insurance-paas-financial-data-platform',
    order: 14,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2022',
    programmeTitle: 'Greenfield PaaS-Only Financial Data & Regulatory Reporting Platform',
    clientSector: 'UK Regulated Insurance Enterprise',
    roleAuthority: 'Lead Azure Solutions Architect',
    scope:
      'Architected a zero-IaaS, cloud-native financial data platform on Microsoft Azure supporting regulated insurance analytics and statutory reporting.',
    outcomes: [
      {
        lead: 'Zero-VM Managed PaaS Data Foundation',
        detail:
          'Eliminated OS patching overhead by designing a pure PaaS data ingestion, transformation, and serving topology with Key Vault encryption and private networking.',
      },
      {
        lead: 'Compliance-by-Construction Policy Gates',
        detail:
          'Embedded Azure Policy and automated CI/CD promotion gates ensuring every environment met strict insurance audit and retention controls.',
      },
    ],
    keyMetrics: ['Insurance Sector', '100% PaaS Financial Data', 'Zero-IaaS Overhead', 'Audit Compliant'],
    lenses: ['all', 'ai-governance', 'transformation', 'security-finops'],
  },
  {
    id: 'property-paas-lz-and-avd-platform',
    order: 15,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2022',
    programmeTitle: 'PaaS-Only Enterprise Landing Zone & Azure Virtual Desktop Workspace Programmes',
    clientSector: 'UK Commercial Property & Real-Estate Enterprises',
    roleAuthority: 'Lead Cloud & Virtualisation Architect',
    scope:
      'Delivered dual transformation mandates for UK property-sector clients covering a modern PaaS-only Azure Landing Zone and a dedicated Azure Virtual Desktop operational platform.',
    outcomes: [
      {
        lead: 'PaaS-First Cloud Foundation',
        detail:
          'Delivered a clean, policy-governed PaaS-only Azure Landing Zone enabling rapid commercial application modernisation without legacy VM sprawl.',
      },
      {
        lead: 'Resilient Enterprise AVD Remote Workspace',
        detail:
          'Architected a secure Azure Virtual Desktop environment providing distributed property and operations staff with fast, governed access to line-of-business applications.',
      },
    ],
    keyMetrics: ['Property Sector', 'PaaS Landing Zone', 'Enterprise AVD', 'Rapid Modernisation'],
    lenses: ['all', 'platform', 'transformation'],
  },
  {
    id: 'national-sports-body-devops-analytics',
    order: 16,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2021',
    programmeTitle: 'Enterprise DevOps Business-Metrics & Delivery Telemetry Platform',
    clientSector: 'Major National / International Sports Governing Body',
    roleAuthority: 'Lead Technical Architect',
    scope:
      'Architected an executive engineering-metrics and business-telemetry platform surfacing delivery health, throughput, and Azure DevOps quality signals.',
    outcomes: [
      {
        lead: 'Automated Executive Delivery Visibility',
        detail:
          'Consolidated fragmented engineering tooling into a unified Azure DevOps metrics platform giving technology leadership objective visibility over programme velocity and reliability.',
      },
    ],
    keyMetrics: ['Major Sports Body', 'DevOps Telemetry', 'Executive Analytics'],
    lenses: ['all', 'platform', 'ai-governance'],
  },
  {
    id: 'microsoft-csa-escalations-architect-mentorship',
    order: 17,
    eraId: 'era-3',
    eraTitle: 'Era III: Multi-Million-Pound Enterprise Landing Zones, Regulated Turnarounds & C-Suite Advisory',
    period: '2019 – 2022',
    programmeTitle: 'Microsoft CSA Cross-Account Escalation Authority & 100% Architect Mentorship Programme',
    clientSector: 'UK & International Multi-Sector Enterprise Accounts (Banking, Retail, Media & Commercial)',
    roleAuthority: 'Cross-Account Escalation Architect & Practice Mentor',
    scope:
      'Partnered with Microsoft Cloud Solution Architects as cross-account escalation authority for Azure Policy, networking, SAP HANA BCDR, and DevOps release governance.',
    outcomes: [
      {
        lead: 'Multi-Account Blocker Resolution & SAP BCDR Blueprints',
        detail:
          'Unblocked stalled enterprise cloud adoption milestones alongside Microsoft CSAs and codified repeatable SAP HANA multi-region BCDR reference patterns.',
      },
      {
        lead: '100% Engineer-to-Architect Progression',
        detail:
          'Established structured shadowing, hands-on Azure architecture labs, and recursive coaching—with 100% of mentored participants advancing into Junior Technical Architect or Technical Architect roles.',
      },
    ],
    keyMetrics: ['Microsoft CSA Partner', '100% Mentee Progression', 'Multi-Account Escalations'],
    lenses: ['all', 'transformation', 'community', 'platform'],
  },

  // ERA II & I (2006 – 2019)
  {
    id: 'uk-hospitality-cloud-modernisation',
    order: 18,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2014 – 2019',
    programmeTitle: 'Nationwide Hospitality Group Greenfield Azure & Microsoft 365 Modernisation',
    clientSector: 'Major UK Nationwide Hospitality & Leisure Group',
    roleAuthority: 'Lead Pre-Sales & Delivery Cloud Architect',
    scope:
      'Designed and delivered a greenfield Microsoft Azure and Microsoft 365 operating environment connecting corporate head office and nationwide venue-support teams.',
    outcomes: [
      {
        lead: 'Nationwide Cloud-Native Operating Platform',
        detail:
          'Transitioned head-office operations and multi-site hospitality support functions onto resilient Azure and Microsoft 365 services with unified identity and security baselines.',
      },
    ],
    keyMetrics: ['Nationwide UK Hospitality', 'Greenfield Azure + M365', 'Pre-Sales to Delivery'],
    lenses: ['all', 'platform', 'transformation', 'security-finops'],
  },
  {
    id: 'multi-chain-retail-zero-downtime-migrations',
    order: 19,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2014 – 2019',
    programmeTitle: 'Zero-Downtime Hybrid Migrations, Parallel Venue Refits & Pre-Sales HLD/LLD Accelerators',
    clientSector: 'Multi-Chain UK Retail, Food & Beverage & Commercial Enterprises',
    roleAuthority: 'Lead Solutions Consultant & Pre-Sales Architect',
    scope:
      'Combined commercial technical pre-sales with lead delivery across nationwide hybrid-to-Azure migrations and parallel physical venue technology refits.',
    outcomes: [
      {
        lead: 'Zero-Downtime Multi-Chain Cutovers',
        detail:
          'Executed nationwide zero-downtime transitions from legacy hybrid estates onto Windows Server and Azure while orchestrating parallel multi-chain venue refits.',
      },
      {
        lead: 'Reusable HLD/LLD Pre-Sales Conversion Library',
        detail:
          'Created standardised High-Level and Low-Level Design templates that materially accelerated pre-sales bid turnaround and commercial win rates across UK and European accounts.',
      },
    ],
    keyMetrics: ['Zero-Downtime Cutovers', 'Multi-Chain Refits', 'Pre-Sales Accelerators'],
    lenses: ['all', 'platform', 'security-finops', 'transformation'],
  },
  {
    id: 'premier-consultancy-500-seat-avd-cloud',
    order: 20,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2006 – 2019',
    programmeTitle: '500-Seat Virtual Desktop & End-to-End Cloud Modernisation for Market-Leading Consultancy',
    clientSector: 'Enduring Top-Tier Management & Advisory Consultancy (500+ Staff)',
    roleAuthority: 'Lead Cloud & Virtual Desktop Architect',
    scope:
      'Directed a multi-phase cloud modernisation journey for a premier consultancy firm that remains an industry leader 20 years on—retiring legacy domains into full Cloud PaaS and deploying a 500-seat AVD workspace.',
    outcomes: [
      {
        lead: '500-Seat Azure Virtual Desktop Deployment',
        detail:
          'Engineered a high-performance 500-user Azure Virtual Desktop platform enabling secure, location-independent consultant productivity without legacy VPN bottlenecks.',
      },
      {
        lead: 'Legacy Domain to Cloud PaaS & Office 365',
        detail:
          'Decommissioned on-premises Active Directory dependencies and transitioned messaging, collaboration, and core services onto cloud-native Office 365 and Azure PaaS.',
      },
    ],
    keyMetrics: ['500-Seat AVD Estate', 'Legacy AD → Cloud PaaS', '20-Year Industry Leader'],
    lenses: ['all', 'platform', 'transformation'],
  },
  {
    id: 'uk-legal-sector-rds-avd-cloud-practice',
    order: 21,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2006 – 2019',
    programmeTitle: 'UK Legal Sector RDS, Azure Virtual Desktop & Office 365 Modernisation Portfolio',
    clientSector: 'Multiple UK Law Firms & Legal Partnerships (Up to 200–300 Staff per Firm)',
    roleAuthority: 'Lead Infrastructure & Virtual Desktop Consultant',
    scope:
      'Architected secure remote-desktop and cloud collaboration estates across numerous compliance-sensitive UK legal firms ranging up to 300 fee-earners and staff.',
    outcomes: [
      {
        lead: 'High-Security Legal RDS & AVD Workspaces',
        detail:
          'Delivered resilient Remote Desktop Services (RDS) and Azure Virtual Desktop environments tailored for case-management suites, strict client-confidentiality walls, and hybrid legal practice.',
      },
      {
        lead: 'Compliant Legacy-to-Office 365 Transitions',
        detail:
          'Migrated ageing legal domain and Exchange estates into governed Microsoft 365 and Azure PaaS architectures with zero loss of billable hours.',
      },
    ],
    keyMetrics: ['UK Legal Sector', '200–300 Seat Firms', 'RDS & AVD Workspaces', 'Zero Billable Downtime'],
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'enterprise-o365-azure-paas-onboarding-waves',
    order: 22,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2011 – 2019',
    programmeTitle: 'Enterprise Office 365 & Complete Legacy-to-Cloud PaaS Onboarding Waves',
    clientSector: 'UK & European Commercial Organisations (100s to 1,000s of Users)',
    roleAuthority: 'Lead Cloud Migration & Modernisation Consultant',
    scope:
      'Led dozens of end-to-end cloud onboarding engagements transitioning organisations of hundreds and thousands of users off legacy on-premises domain architectures.',
    outcomes: [
      {
        lead: 'Full Legacy Domain to Cloud PaaS Transformation',
        detail:
          'Retired brittle on-premises Active Directory, file-server, and Exchange footprints into clean cloud-native Microsoft 365, Azure AD/Entra, and Azure PaaS operating models.',
      },
    ],
    keyMetrics: ['100s–1,000s Seat Waves', 'Legacy AD Retirement', 'Office 365 & Azure PaaS'],
    lenses: ['all', 'platform', 'transformation'],
  },
  {
    id: 'transatlantic-600k-hybrid-dr-programme',
    order: 23,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2011 – 2014',
    programmeTitle: '£600k Transatlantic UK–US Hybrid Co-Location & Disaster Recovery Programme',
    clientSector: 'Transatlantic Corporate Group (Distributed UK & US Offices)',
    roleAuthority: 'Lead Infrastructure & Disaster Recovery Consultant',
    scope:
      'Led a £600,000 greenfield resilience and co-location disaster-recovery programme spanning interconnected UK and US commercial offices.',
    outcomes: [
      {
        lead: 'Cross-Atlantic Business Continuity Architecture',
        detail:
          'Engineered resilient co-location replication, failover runbooks, and multi-site WAN recovery across London and US locations—eliminating single-site outage risk.',
      },
    ],
    keyMetrics: ['£600k DR Programme', 'UK & US Co-Location', 'Greenfield BCDR'],
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'in-house-colo-hosted-microsoft-cloud-suite',
    order: 24,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2011 – 2014',
    programmeTitle: 'Multi-Tenant Co-Location Hosted Microsoft Cloud Suite (Exchange, Skype/Teams & SharePoint)',
    clientSector: 'UK Mid-Market & SME Managed-Cloud Client Portfolio',
    roleAuthority: 'Platform Architect & Lead Infrastructure Consultant',
    scope:
      'Designed, built, and launched a revenue-generating multi-tenant Microsoft hosted cloud platform operated inside UK co-location datacentres for commercial SME clients.',
    outcomes: [
      {
        lead: 'In-House Multi-Tenant Federated Cloud Offering',
        detail:
          'Engineered multi-tenant Windows Server, Hosted Exchange, Hosted Skype/Teams, and Hosted SharePoint services with strict tenant isolation—turning infrastructure engineering into recurring commercial platform revenue.',
      },
    ],
    keyMetrics: ['Multi-Tenant Co-Lo Cloud', 'Hosted Exchange/SharePoint/Teams', 'Revenue-Generating Platform'],
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'voip-nagios-and-windows-server-generations',
    order: 25,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2006 – 2019',
    programmeTitle: 'Multi-Generation Windows Server Waves (2012/2016/2019), Commercial VoIP & SLA Telemetry',
    clientSector: 'Distributed UK Commercial, Financial, Property & Legal Estates (200–800 Seat Firms)',
    roleAuthority: 'Lead Systems & Platform Consultant',
    scope:
      'Delivered continuous on-premises, hybrid, and cloud server modernisation waves alongside commercial VoIP productisation and proactive SLA observability.',
    outcomes: [
      {
        lead: 'Multi-Generation Server & Virtualisation Modernisation',
        detail:
          'Executed physical-to-virtual (VMware/Hyper-V) consolidations and Windows Server 2012, 2016, and 2019 onboarding/migration projects across on-premises and cloud estates.',
      },
      {
        lead: 'Commercial 3CX VoIP & Proactive Nagios SLA Defence',
        detail:
          'Productised 3CX VoIP into a partner-delivered offering across 200–800 user estates and deployed centralised Nagios monitoring across servers and endpoints to catch degradation before SLA breaches.',
      },
    ],
    keyMetrics: ['Windows Server 2012/16/19', '200–800 Seat VoIP', 'Proactive Nagios SLAs', 'VMware / Hyper-V'],
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'royal-central-school-speech-drama-early-career',
    order: 26,
    eraId: 'era-2-1',
    eraTitle: 'Era II & I: Cloud Pioneers, Co-Location Hosted Suites, Virtual Desktops & Transatlantic DR',
    period: '2006 – 2011',
    programmeTitle: 'Higher Education Campus Infrastructure & Foundational Commercial Systems Engineering',
    clientSector: 'Royal Central School of Speech and Drama & UK Commercial Client Estates',
    roleAuthority: 'IT Support & Junior Infrastructure Systems Engineer',
    scope:
      'Built deep operational grounding across specialist UK higher-education campus infrastructure and commercial client support alongside an industrial-placement Computer Science degree.',
    outcomes: [
      {
        lead: 'Campus Identity, Server & Specialist Academic Operations',
        detail:
          'Supported and modernised campus identity, endpoint, and specialist academic IT infrastructure at Royal Central School of Speech and Drama alongside commercial server and networking rollouts.',
      },
    ],
    keyMetrics: ['Higher Education Campus', 'Hands-On Operations Roots', 'BSc Computer Science'],
    lenses: ['all', 'platform', 'community'],
  },
]

export const CORE_EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'enterprise-ai-architecture',
    title: 'Enterprise & Agentic AI Architecture',
    items: [
      'CTO / CIO Executive Advisory',
      'Architecture Review Boards, ADRs & Living Campaigns (CAF / WAF / TOGAF)',
      'Microsoft Foundry, Azure OpenAI & Copilot Studio',
      'Enterprise RAG, Multi-Agent Control Planes & APIM AI Gateways',
      'Non-Human Workload Identity & Responsible AI (ISO 42001 / NIST AI RMF)',
    ],
    lenses: ['all', 'ai-governance', 'transformation'],
  },
  {
    id: 'cloud-security-networking',
    title: 'Cloud, Zero-Trust Security & Hybrid Networking',
    items: [
      'Enterprise Azure Landing Zones & Sovereign UK / EU / GCC Enclaves',
      'Virtual WAN, ExpressRoute, Azure Firewall, Private Link & Hybrid DNS',
      'Entra ID, Zero-Trust Segmentation, Defender for Cloud, Sentinel & PKI',
      'Hybrid Post-Quantum Cryptography Readiness (ML-KEM / ML-DSA)',
      'AKS / Containers, Mission-Critical SAP HANA & Disconnected AVD',
    ],
    lenses: ['all', 'platform', 'security-finops'],
  },
  {
    id: 'platform-finops-leadership',
    title: 'Platform Engineering, FinOps & Commercial Leadership',
    items: [
      'Bicep, Terraform, GitHub Actions, Azure DevOps & PowerShell 7.4+',
      'Platform-as-a-Product, Golden Paths & Policy-as-Code Governance',
      'Cloud Unit Economics, FinOps, MACC Utilisation & Build-vs-Buy Strategy',
      'Commercial Pre-Sales Deal Shaping (£50M–£100M+ RFPs & SoWs)',
      'Global Architect Team Leadership (15+ Direct · 150–300+ Matrixed · 100% Mentee Progression)',
    ],
    lenses: ['all', 'platform', 'security-finops', 'community'],
  },
]

export const MICROSOFT_CREDENTIALS: CredentialGroup[] = [
  {
    category: 'AI & Transformation',
    credentials: [
      'AI Business Professional (AB-730)',
      'AI Transformation Leader (AB-731)',
      'Agentic AI Business Solutions Architect (AB-100)',
    ],
  },
  {
    category: 'Architecture & Security',
    credentials: [
      'Azure Solutions Architect Expert (AZ-305)',
      'Cybersecurity Architect Expert (SC-100)',
      'Azure Security Engineer Associate (AZ-500)',
    ],
  },
  {
    category: 'Platform & Engineering',
    credentials: [
      'DevOps Engineer Expert (AZ-400)',
      'Azure Network Engineer Associate (AZ-700)',
      'Azure Administrator Associate (AZ-104)',
    ],
  },
  {
    category: 'Specialist Workloads',
    credentials: [
      'Azure for SAP Workloads Specialty (AZ-120)',
      'Azure Virtual Desktop Specialty (AZ-140)',
    ],
  },
]

export const ACADEMIC_FOUNDATION = {
  degree: 'BSc (Hons), Computer Science with Industrial Placement',
  institution: 'Brunel University London',
  period: '2007 – 2011',
} as const

export const SPEAKING_AND_COMMUNITY_LEDGER: CommunityImpactItem[] = [
  {
    id: 'frontier-tour-conference',
    type: 'Conference',
    title: 'Why 80% of Enterprise AI Pilots Stalled: The 4 Structural Shifts Required to Run Governed Frontier Agent Fleets',
    venueOrSurface: 'Microsoft Frontier Tour (ExCeL London)',
    period: '2026',
    metric: '450+ Enterprise Leaders · Conference Session',
    summary:
      'Enterprise conference session dissecting the transition from isolated enterprise chatbots to stateful, identity-governed multi-agent control planes across Microsoft Foundry and Graph.',
    linkUrl: '/authority-before-capability-enterprise-agent-identity-graph/',
    linkLabel: 'Read Companion Advisory',
  },
  {
    id: 'private-dns-split-brain-masterclass',
    type: 'Masterclass',
    title: 'The Silent Split-Brain: Resolving Private Endpoint DNS Deadlocks in Enterprise Landing Zones',
    venueOrSurface: 'Enterprise Cloud Architecture Community Masterclass',
    period: '2026',
    metric: '150+ Practitioners',
    summary:
      'Failure-mode-first technical deep-dive unpacking Private Link DNS resolution traps, hub-and-spoke forwarding loops, and deterministic Policy-as-Code validation.',
    linkUrl: '/architecture/',
    linkLabel: 'Explore Blueprints',
  },
  {
    id: 'open-source-6-pillar-fleet',
    type: 'Open Source',
    title: 'Verified 6-Pillar Clean-Room Azure & Agentic AI Reference Architecture Fleet',
    venueOrSurface: 'GitHub (@ShahradGH · MIT Licence)',
    period: '2026 – 2027',
    metric: '13+ Live Public Repos · 16-Test Pester Suites',
    summary:
      'Production-grade PowerShell 7.4+, Microsoft Graph v2.x, Bicep IaC, KQL hunting packs, and dark Azure architectural stencils validated by deterministic CI test matrices.',
    linkUrl: 'https://github.com/ShahradGH',
    linkLabel: 'Inspect GitHub Fleet',
  },
  {
    id: 'linkedin-practitioner-reach',
    type: 'Practitioner Reach',
    title: 'Falsifiable Cloud & Agentic Governance Technical Advisories & 16:9 Executive Decks',
    venueOrSurface: 'alerasoul.net & LinkedIn Technical Network',
    period: '2023 – 2027',
    metric: '10,000+ Enterprise Practitioners Reached',
    summary:
      'Zero-fluff technical advisories, KQL diagnostic telemetry, and architecture trade-off studies serving Principal Architects, CISOs, and Platform Engineering leaders across UK, EMEA, and GCC.',
    linkUrl: '/#journal',
    linkLabel: 'Browse Advisory Journal',
  },
  {
    id: 'architect-mentorship-multiplier',
    type: 'Mentorship',
    title: 'Structured Architect Progression Coaching & Communities of Practice',
    venueOrSurface: 'Global Enterprise & Consulting Practices',
    period: '2019 – 2026',
    metric: '25–40+ Engineers Mentored · 100% Progression Rate',
    summary:
      'Structured shadowing, hands-on Azure architecture labs, and recursive ADR coaching elevating senior engineers into Junior, Technical, and Senior Architect roles.',
    linkUrl: '/dossier/?lens=community',
    linkLabel: 'View Leadership Lens',
  },
]

export function isValidLensId(raw: string | null | undefined): raw is DossierLensId {
  return DOSSIER_LENSES.some((l) => l.id === raw)
}

export function resolveLensId(raw: string | null | undefined): DossierLensId {
  const candidate = String(raw || '').trim().toLowerCase()
  return isValidLensId(candidate) ? candidate : 'all'
}

export function filterEngagementsByLens(lensId: DossierLensId): ClientEngagement[] {
  if (lensId === 'all') return CLIENT_ENGAGEMENTS
  return CLIENT_ENGAGEMENTS.filter((item) => item.lenses.includes(lensId))
}

export function prioritiseKpisForLens(lensId: DossierLensId): CumulativeKpi[] {
  if (lensId === 'all') return CUMULATIVE_KPIS
  const matching = CUMULATIVE_KPIS.filter((k) => k.lenses.includes(lensId))
  const rest = CUMULATIVE_KPIS.filter((k) => !k.lenses.includes(lensId))
  return [...matching, ...rest]
}
