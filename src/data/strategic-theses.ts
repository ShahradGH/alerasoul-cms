/**
 * Six Flagship 2027 Strategic Theses ("Living Campaigns").
 * Uses Roman numerals strictly (zero Silo sequence prefixes).
 */

export type StrategicThesisSlug =
  | 'agentic-identity-governance'
  | 'infinite-refinement-platform'
  | 'sovereign-ai-enclaves'
  | 'post-quantum-readiness'
  | 'autonomous-cloud-economics'
  | 'zero-lock-in-exit-vaults'

export interface StrategicThesis {
  slug: StrategicThesisSlug
  numeral: string
  title: string
  contrarianHook: string
  executiveSummary: string
  proofMetrics: string[]
  relatedArticleSlugs: string[]
  relatedBlueprintRepos: string[]
}

export const STRATEGIC_THESES_2027: StrategicThesis[] = [
  {
    slug: 'agentic-identity-governance',
    numeral: 'Thesis I',
    title: 'Authority Before Capability: Non-Human & Agentic AI Identity Governance',
    contrarianHook:
      'Deploying an unconstrained god-mode agent into production turns every prompt injection into an insider breach.',
    executiveSummary:
      'Enterprise AI fails when capability outpaces deterministic identity boundaries. Every autonomous agent requires least-privilege Entra ID workload identity, explicit refusal boundaries, separation of duties, and verifiable Microsoft Graph v2.x authority graphs before touching production state.',
    proofMetrics: ['$40M–$75M+ AI & Data Estates', 'Zero Static Secrets', 'Deterministic Refusal Gates'],
    relatedArticleSlugs: [
      'authority-before-capability-enterprise-agent-identity-graph',
      'deterministic-refusal-boundaries-enterprise-ai-agents',
      'autonomous-zero-trust-secretless-enforcer',
    ],
    relatedBlueprintRepos: [
      'enterprise-agent-identity-graph',
      'az-autonomous-secretless-enforcer',
      'az-autonomous-employee-onboarding-agent',
    ],
  },
  {
    slug: 'infinite-refinement-platform',
    numeral: 'Thesis II',
    title: 'Infinite Refinement vs The "CapEx Final-Figure" Lie',
    contrarianHook:
      'Cloud and enterprise architecture have no terminal Statement of Work—static transformation theatre decays on day one.',
    executiveSummary:
      'Treating platform engineering as a one-off CapEx milestone guarantees immediate governance drift. High-velocity organisations replace 40-slide Architecture Review Boards with living Platform-as-a-Product paved roads, continuous Policy-as-Code conformance, and iterative architectural checkpoints.',
    proofMetrics: ['18 → 6m SAP Acceleration', '400–600+ Subscriptions Governed', 'Automated ARB Conformance'],
    relatedArticleSlugs: [
      'replacing-40-slide-arb-with-continuous-policy-as-code-gates',
      'autonomous-arb-conformance-coworker',
      'platform-engineering-developer-velocity-beyond-vanity-dora',
    ],
    relatedBlueprintRepos: [
      'az-autonomous-arb-conformance-agent',
      'az-avd-fslogix-multiregion-dr',
    ],
  },
  {
    slug: 'sovereign-ai-enclaves',
    numeral: 'Thesis III',
    title: 'Sovereign AI Enclaves & Regulated Data Residency (UK, EU & GCC)',
    contrarianHook:
      'Regulated boards will not trade jurisdictional sovereignty or clinical/financial safety for convenience AI wrappers.',
    executiveSummary:
      'Sovereign AI demands hardware-rooted confidential boundaries, private APIM model gateways, zero public egress, and hard refusal guardrails calibrated for UK security-cleared, NHS clinical, FCA financial, and GCC sovereign regulatory frameworks.',
    proofMetrics: ['UK, EU & GCC Sovereign Remit', '85% Attack-Surface Cut', 'Clinical & FinServ Safety'],
    relatedArticleSlugs: [
      'azure-sovereign-ai-assurance-lz',
      'enterprise-ai-control-plane-architecture',
      'autonomous-clinical-bed-allocation-agent',
    ],
    relatedBlueprintRepos: [
      'az-autonomous-clinical-bed-allocation-agent',
      'az-autonomous-airline-occ-cowork-iq',
    ],
  },
  {
    slug: 'post-quantum-readiness',
    numeral: 'Thesis IV',
    title: 'Post-Quantum Cryptographic Readiness & Secretless Zero Trust',
    contrarianHook:
      'Harvest-Now-Decrypt-Later adversaries are already collecting long-retention ciphertext while estates still rely on static keys.',
    executiveSummary:
      'Modern security architecture must pair immediate secretless workload identity federation (eradicating long-lived client secrets) with Hybrid Post-Quantum Cryptography baselines (X25519 + ML-KEM-768 KEMs, Ed25519 + ML-DSA-65 dual-verify signatures, and automated Cryptographic Bills of Materials).',
    proofMetrics: ['SC-100 Security Authority', 'ML-KEM / ML-DSA Readiness', 'Zero Public IP Exposure'],
    relatedArticleSlugs: [
      'zero-trust-workload-identity-federation-multi-cloud-cicd',
      'autonomous-zero-trust-secretless-enforcer',
    ],
    relatedBlueprintRepos: ['az-autonomous-secretless-enforcer'],
  },
  {
    slug: 'autonomous-cloud-economics',
    numeral: 'Thesis V',
    title: 'Autonomous Cloud Economics & Self-Healing FinOps Circuit Breakers',
    contrarianHook:
      'Post-mortem monthly billing dashboards cannot stop an unconstrained LLM agent loop from burning a quarterly budget overnight.',
    executiveSummary:
      'FinOps must move from retrospective chargeback spreadsheets into real-time runtime engineering: APIM token quota circuit breakers, automated vector-index lifecycle tombstoning, orphaned cloud asset harvesters, and day-one unit-cost telemetry tied directly to business margins.',
    proofMetrics: ['£35M+ Verified Savings', '-22% Annual Cloud Waste', 'Real-Time Quota Breakers'],
    relatedArticleSlugs: [
      'autonomous-finops-quota-circuit-breaker',
      'hidden-economics-of-agentic-loops-cloud-margins',
      'finops-orphaned-cloud-asset-harvester',
      'autonomous-vector-index-lifecycle-governor',
    ],
    relatedBlueprintRepos: [
      'az-autonomous-finops-circuit-breaker',
      'az-autonomous-storage-lifecycle-governor',
    ],
  },
  {
    slug: 'zero-lock-in-exit-vaults',
    numeral: 'Thesis VI',
    title: 'Zero-Lock-In Cloud Architecture & Deterministic Multi-Cloud Exit Vaults',
    contrarianHook:
      'Serverless velocity is only truly sovereign when your entire data and runtime plane can exit to another cloud overnight.',
    executiveSummary:
      'Adopt high-leverage serverless PaaS and edge runtimes aggressively for speed and £0-idle economics, while neutralizing vendor lock-in via fail-closed DR co-workers, portable container escape hatches, and nightly off-provider exit vaults verified across independent cloud targets.',
    proofMetrics: ['£10B+/yr Ops Protected', '99.99% SLA | <15m RTO', '4-Target Exit Portability'],
    relatedArticleSlugs: [
      'autonomous-dr-failover-coworker',
      'boardroom-slide-vs-production-reality-multi-region-stateful-data',
      'event-driven-failure-domains-dlq-idempotency',
    ],
    relatedBlueprintRepos: ['az-autonomous-dr-coworker', 'alerasoul-cms'],
  },
]
