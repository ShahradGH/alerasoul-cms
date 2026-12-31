'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import {
  BLUEPRINT_DOMAINS,
  type BlueprintDomainId,
  type BlueprintItem,
  type KeynoteDeckItem,
  type QuarterlyMonograph,
  type TopologyItem,
} from '@/lib/blueprints'

export type ArchitectureTabId = 'blueprints' | 'topologies' | 'monographs' | 'decks'

interface VerificationSummary {
  lastSyncedUtc: string
  totalPublicRepos: number
  passingTestSuitesPercent: number
  kqlBackedCount: number
  sbomStandard: string
  pqcBaseline: string
}

function formatIsoDate(raw: string | null | undefined): string {
  if (!raw) return 'Verified 2026'
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return 'Verified 2026'
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function FallbackDarkTopologySvg({ title, domainLabel }: { title: string; domainLabel: string }) {
  return (
    <svg
      viewBox="0 0 640 320"
      role="img"
      aria-label={`Dark Azure architectural topology stencil for ${title}`}
      className="sov-topology-svg"
    >
      <rect width="640" height="320" fill="#0a1128" rx="8" />
      <rect x="20" y="20" width="600" height="280" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" rx="6" />
      <text x="40" y="54" fill="#38bdf8" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        CLEAN-ROOM REFERENCE TOPOLOGY // {domainLabel.toUpperCase()}
      </text>
      <rect x="44" y="88" width="160" height="92" fill="#0a1128" stroke="#00a8e8" strokeWidth="1.5" rx="6" />
      <text x="60" y="122" fill="#f8fafc" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="700">
        Control Plane
      </text>
      <text x="60" y="144" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
        Entra ID · Policy Gate
      </text>

      <line x1="204" y1="134" x2="240" y2="134" stroke="#38bdf8" strokeWidth="2" />
      <rect x="240" y="88" width="160" height="92" fill="#0a1128" stroke="#38bdf8" strokeWidth="1.5" rx="6" />
      <text x="256" y="122" fill="#f8fafc" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="700">
        Deterministic Guard
      </text>
      <text x="256" y="144" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
        Graph v2.x · Bicep IaC
      </text>

      <line x1="400" y1="134" x2="436" y2="134" stroke="#38bdf8" strokeWidth="2" />
      <rect x="436" y="88" width="160" height="92" fill="#0a1128" stroke="#10b981" strokeWidth="1.5" rx="6" />
      <text x="452" y="122" fill="#f8fafc" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="700">
        Verified Evidence
      </text>
      <text x="452" y="144" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
        Pester 6.x · KQL Audit
      </text>

      <text x="44" y="232" fill="#e2e8f0" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">
        {title.length > 62 ? `${title.slice(0, 59)}...` : title}
      </text>
      <text x="44" y="256" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono, monospace">
        MIT Clean-Room · Hybrid PQC Ready · Zero Static Secrets
      </text>
    </svg>
  )
}

export function ArchitectureHubView({
  initialTab = 'blueprints',
  blueprints,
  topologies,
  monographs,
  decks,
  deckVaultEnabled,
  verificationSummary,
}: {
  initialTab?: ArchitectureTabId
  blueprints: BlueprintItem[]
  topologies: TopologyItem[]
  monographs: QuarterlyMonograph[]
  decks: KeynoteDeckItem[]
  deckVaultEnabled: boolean
  verificationSummary: VerificationSummary
}) {
  const safeInitialTab: ArchitectureTabId =
    initialTab === 'decks' && !deckVaultEnabled ? 'blueprints' : initialTab
  const [activeTab, setActiveTab] = useState<ArchitectureTabId>(safeInitialTab)
  const [activeDomain, setActiveDomain] = useState<BlueprintDomainId>('all')
  const [zoomedTopology, setZoomedTopology] = useState<TopologyItem | null>(null)

  const filteredBlueprints =
    activeDomain === 'all' ? blueprints : blueprints.filter((b) => b.domain === activeDomain)
  const filteredTopologies =
    activeDomain === 'all' ? topologies : topologies.filter((t) => t.domain === activeDomain)

  const domainLabelMap = new Map(BLUEPRINT_DOMAINS.map((d) => [d.id, d.label]))

  return (
    <div className="sov-arch-shell">
      <section className="sov-hero">
        <div className="sov-hero-eyebrow">Verified Technical Authority &amp; Clean-Room Engineering</div>
        <h1>6-Pillar Blueprints, Topology Atlas &amp; Executive Monographs</h1>
        <p>
          Every public repository follows a deterministic 6-Pillar standard: runnable production code, automated
          verification suites, synthetic fixtures, KQL observability, dark Azure topologies, and operational runbooks.
        </p>
      </section>

      <section className="sov-attestation-strip" aria-label="Continuous Verification and PQC Ledger">
        <div className="sov-attest-item">
          <div className="sov-attest-value">{verificationSummary.totalPublicRepos} Verified Repos</div>
          <div className="sov-attest-label">Public MIT Reference Authorities (@ShahradGH)</div>
        </div>
        <div className="sov-attest-item">
          <div className="sov-attest-value">{verificationSummary.passingTestSuitesPercent}% Green Suites</div>
          <div className="sov-attest-label">Deterministic Pester 6.x &amp; Vitest CI Gates</div>
        </div>
        <div className="sov-attest-item">
          <div className="sov-attest-value">{verificationSummary.kqlBackedCount} KQL Packs</div>
          <div className="sov-attest-label">Azure Monitor &amp; Sentinel Detection Telemetry</div>
        </div>
        <div className="sov-attest-item">
          <div className="sov-attest-value">Hybrid PQC &amp; SBOM</div>
          <div className="sov-attest-label">
            {verificationSummary.sbomStandard} · Synced {formatIsoDate(verificationSummary.lastSyncedUtc)}
          </div>
        </div>
      </section>

      <div className="sov-hub-tabs" role="tablist" aria-label="Technical Authority Views">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'blueprints'}
          className={`sov-pill sov-lens-btn${activeTab === 'blueprints' ? ' active' : ''}`}
          onClick={() => setActiveTab('blueprints')}
        >
          6-Pillar Blueprints ({blueprints.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'topologies'}
          className={`sov-pill sov-lens-btn${activeTab === 'topologies' ? ' active' : ''}`}
          onClick={() => setActiveTab('topologies')}
        >
          Dark Azure Topology Atlas ({topologies.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'monographs'}
          className={`sov-pill sov-lens-btn${activeTab === 'monographs' ? ' active' : ''}`}
          onClick={() => setActiveTab('monographs')}
        >
          Quarterly Monographs ({monographs.length})
        </button>
        {deckVaultEnabled && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'decks'}
            className={`sov-pill sov-lens-btn${activeTab === 'decks' ? ' active' : ''}`}
            onClick={() => setActiveTab('decks')}
          >
            16:9 Executive Decks ({decks.length})
          </button>
        )}
      </div>

      {(activeTab === 'blueprints' || activeTab === 'topologies') && (
        <div className="sov-filter-bar" aria-label="Domain Filters">
          {BLUEPRINT_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              className={`sov-pill sov-lens-btn${activeDomain === domain.id ? ' active' : ''}`}
              onClick={() => setActiveDomain(domain.id)}
            >
              {domain.label}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'blueprints' && (
        <section className="sov-blueprint-grid" aria-label="Verified Blueprint Catalogue">
          {filteredBlueprints.map((bp) => (
            <article key={bp.repoName} className="sov-blueprint-card">
              <div className="sov-card-meta">
                <span className="sov-cat-badge">{domainLabelMap.get(bp.domain) || bp.domain}</span>
                <span>{bp.language}</span>
                <span>Verified {formatIsoDate(bp.lastVerifiedAt)}</span>
              </div>
              <h3>{bp.title}</h3>
              <p className="sov-bp-problem">
                <strong>Enterprise Problem:</strong> {bp.problemStatement}
              </p>
              <p className="sov-bp-conviction">
                <strong>Architectural Conviction:</strong> {bp.architecturalConviction}
              </p>

              <div className="sov-attest-badges">
                <span className="sov-badge-green">{bp.attestation.verificationSuite}</span>
                {bp.attestation.kqlTelemetry && <span className="sov-metric-pill">KQL Telemetry</span>}
                {bp.attestation.bicepOrEdgeIac && <span className="sov-metric-pill">Declarative IaC</span>}
                <span className="sov-metric-pill">{bp.attestation.license} Clean-Room</span>
                <span className="sov-metric-pill">{bp.attestation.pqcCleanRoomPosture}</span>
              </div>

              <div className="sov-card-actions">
                {bp.articlePath && (
                  <Link href={bp.articlePath} className="sov-btn-secondary">
                    Read Deep-Dive Advisory &rarr;
                  </Link>
                )}
                <a
                  href={bp.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sov-btn-primary"
                >
                  Inspect GitHub Repo &rarr;
                </a>
              </div>
            </article>
          ))}
        </section>
      )}

      {activeTab === 'topologies' && (
        <section className="sov-topology-grid" aria-label="Dark Azure Reference Topology Atlas">
          {filteredTopologies.map((item) => (
            <article key={item.id} className="sov-topology-card">
              <button
                type="button"
                className="sov-topology-preview-btn"
                onClick={() => setZoomedTopology(item)}
                aria-label={`Inspect topology diagram for ${item.title}`}
              >
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.title} className="sov-topology-img" />
                ) : (
                  <FallbackDarkTopologySvg
                    title={item.title}
                    domainLabel={domainLabelMap.get(item.domain) || item.domain}
                  />
                )}
              </button>
              <div className="sov-topology-body">
                <div className="sov-card-meta">
                  <span className="sov-cat-badge">{domainLabelMap.get(item.domain) || item.domain}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
                <div className="sov-card-actions">
                  {item.articlePath && (
                    <Link href={item.articlePath} className="sov-btn-secondary">
                      Open Advisory &rarr;
                    </Link>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sov-btn-ghost"
                    >
                      GitHub Code &rarr;
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {activeTab === 'monographs' && (
        <section className="sov-monograph-list" aria-label="Quarterly Executive Architecture Monographs">
          {monographs.map((mono) => (
            <article key={mono.slug} className="sov-monograph-card">
              <div className="sov-engagement-top">
                <div>
                  <div className="sov-section-eyebrow">Quarterly Executive Compendium · {mono.periodRange}</div>
                  <h3>{mono.title}</h3>
                  <p style={{ margin: '6px 0 0 0', color: 'var(--sov-text-muted)' }}>{mono.subtitle}</p>
                </div>
                <div className="sov-card-actions">
                  <a
                    href={`/monographs/${mono.slug}/pdf?download=1`}
                    className="sov-btn-primary"
                  >
                    Download Monograph PDF &darr;
                  </a>
                  <a
                    href={`/monographs/${mono.slug}/pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sov-btn-secondary"
                  >
                    Preview PDF
                  </a>
                </div>
              </div>

              <div className="sov-tag-list" style={{ marginTop: '14px' }}>
                <span className="sov-badge-green">{mono.articleCount} Published Advisories</span>
                <span className="sov-metric-pill">{mono.repoCount} Linked GitHub Repositories</span>
                <span className="sov-metric-pill">Auto-Compiled Vector PDF</span>
              </div>

              <ol className="sov-monograph-toc">
                {mono.posts.slice(0, 12).map((post) => (
                  <li key={post.slug}>
                    <Link href={`/${post.slug}/`}>{post.title}</Link>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </section>
      )}

      {activeTab === 'decks' && deckVaultEnabled && (
        <section className="sov-blueprint-grid" aria-label="16:9 Executive Keynote Decks Vault">
          {decks.length === 0 ? (
            <div className="sov-panel-card">
              No companion 16:9 briefing decks have been attached yet. Decks upload automatically whenever published
              advisories include companion slides.
            </div>
          ) : (
            decks.map((deck) => (
              <article key={deck.id} className="sov-blueprint-card">
                {deck.previewImageUrl && (
                  <img
                    src={deck.previewImageUrl}
                    alt={deck.title}
                    className="sov-topology-img"
                    style={{ marginBottom: '12px', borderRadius: '8px' }}
                  />
                )}
                <div className="sov-card-meta">
                  <span className="sov-cat-badge">16:9 Executive Pack</span>
                  {deck.publishedAt && <span>{formatIsoDate(deck.publishedAt)}</span>}
                </div>
                <h3>{deck.title}</h3>
                <p className="sov-bp-conviction">{deck.summary}</p>
                <div className="sov-card-actions">
                  {deck.deckPdfUrl && (
                    <a
                      href={deck.deckPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sov-btn-primary"
                    >
                      Download 16:9 Deck PDF &darr;
                    </a>
                  )}
                  <Link href={deck.articlePath} className="sov-btn-secondary">
                    Read Full Advisory &rarr;
                  </Link>
                  {deck.githubUrl && (
                    <a
                      href={deck.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sov-btn-ghost"
                    >
                      GitHub &rarr;
                    </a>
                  )}
                </div>
              </article>
            ))
          )}
        </section>
      )}

      {zoomedTopology && (
        <div
          className="sov-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedTopology.title}
          onClick={() => setZoomedTopology(null)}
        >
          <div className="sov-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="sov-modal-header">
              <strong>{zoomedTopology.title}</strong>
              <button
                type="button"
                className="sov-pill"
                onClick={() => setZoomedTopology(null)}
              >
                Close
              </button>
            </div>
            {zoomedTopology.imageUrl ? (
              <img
                src={zoomedTopology.imageUrl}
                alt={zoomedTopology.title}
                style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '8px' }}
              />
            ) : (
              <FallbackDarkTopologySvg
                title={zoomedTopology.title}
                domainLabel={domainLabelMap.get(zoomedTopology.domain) || zoomedTopology.domain}
              />
            )}
            <p style={{ marginTop: '12px', color: 'var(--sov-text-muted)' }}>{zoomedTopology.caption}</p>
          </div>
        </div>
      )}
    </div>
  )
}
