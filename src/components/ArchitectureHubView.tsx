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
      viewBox="0 0 640 280"
      role="img"
      aria-label={`Dark Azure architectural topology stencil for ${title}`}
      className="sov-topology-svg"
    >
      <rect width="640" height="280" fill="#070e20" />
      <circle cx="560" cy="40" r="110" fill="rgba(0,168,232,0.10)" />
      <rect x="24" y="20" width="592" height="240" fill="#0c152b" stroke="#1e293b" strokeWidth="1.2" rx="8" />
      <text x="44" y="50" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        CLEAN-ROOM TOPOLOGY // {domainLabel.toUpperCase()}
      </text>

      <rect x="44" y="76" width="160" height="84" fill="#070e20" stroke="#00a8e8" strokeWidth="1.4" rx="6" />
      <text x="60" y="108" fill="#f8fafc" fontSize="12.5" fontFamily="Inter, sans-serif" fontWeight="700">
        Control Plane
      </text>
      <text x="60" y="130" fill="#94a3b8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        Entra ID · Policy Gate
      </text>

      <line x1="204" y1="118" x2="240" y2="118" stroke="#38bdf8" strokeWidth="1.8" />
      <rect x="240" y="76" width="160" height="84" fill="#070e20" stroke="#38bdf8" strokeWidth="1.4" rx="6" />
      <text x="256" y="108" fill="#f8fafc" fontSize="12.5" fontFamily="Inter, sans-serif" fontWeight="700">
        Deterministic Guard
      </text>
      <text x="256" y="130" fill="#94a3b8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        PS 7.4+ · Graph v2.x
      </text>

      <line x1="400" y1="118" x2="436" y2="118" stroke="#10b981" strokeWidth="1.8" />
      <rect x="436" y="76" width="160" height="84" fill="#070e20" stroke="#10b981" strokeWidth="1.4" rx="6" />
      <text x="452" y="108" fill="#f8fafc" fontSize="12.5" fontFamily="Inter, sans-serif" fontWeight="700">
        Verified Evidence
      </text>
      <text x="452" y="130" fill="#94a3b8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        Pester 6.x · KQL Audit
      </text>

      <text x="44" y="204" fill="#e2e8f0" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">
        {title.length > 64 ? `${title.slice(0, 61)}...` : title}
      </text>
      <text x="44" y="228" fill="#64748b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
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
  const showDecksTab = deckVaultEnabled && decks.length > 0
  const showTopologiesTab = initialTab === 'topologies'
  const safeInitialTab: ArchitectureTabId =
    initialTab === 'decks' && !showDecksTab ? 'blueprints' : initialTab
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
      <header className="sov-page-intro">
        <div className="sov-section-eyebrow">Verified Technical Authority &amp; Clean-Room Engineering</div>
        <h1>6-Pillar Blueprints &amp; Quarterly Monographs</h1>
        <p>
          Runnable reference repositories pairing PowerShell 7.4+ &amp; Microsoft Graph v2.x automation,
          Policy-as-Code guardrails, KQL telemetry, interactive dark-Azure topology zoom, and deterministic
          verification suites.
        </p>
      </header>

      {/* Single-line sleek status ticker */}
      <div className="sov-status-ticker" aria-label="Continuous Verification and PQC Ledger">
        <span className="sov-status-dot" aria-hidden="true" />
        <span>
          <strong>{verificationSummary.totalPublicRepos}</strong> Verified Public MIT Repos
        </span>
        <span className="sov-ticker-sep">&middot;</span>
        <span>
          <strong>{verificationSummary.passingTestSuitesPercent}%</strong> Passing Pester 6.x &amp; Vitest Gates
        </span>
        <span className="sov-ticker-sep">&middot;</span>
        <span>
          <strong>{verificationSummary.kqlBackedCount}</strong> KQL Packs
        </span>
        <span className="sov-ticker-sep">&middot;</span>
        <span>
          Hybrid PQC &amp; SBOM ({formatIsoDate(verificationSummary.lastSyncedUtc)})
        </span>
      </div>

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
        {showTopologiesTab && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'topologies'}
            className={`sov-pill sov-lens-btn${activeTab === 'topologies' ? ' active' : ''}`}
            onClick={() => setActiveTab('topologies')}
          >
            Dark Azure Topology Atlas ({topologies.length})
          </button>
        )}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'monographs'}
          className={`sov-pill sov-lens-btn${activeTab === 'monographs' ? ' active' : ''}`}
          onClick={() => setActiveTab('monographs')}
        >
          Quarterly Monographs ({monographs.length})
        </button>
        {showDecksTab && (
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
        <section className="sov-visual-bp-grid" aria-label="Verified Blueprint Catalogue">
          {filteredBlueprints.map((bp) => (
            <article key={bp.repoName} className="sov-visual-bp-card">
              <div className="sov-visual-bp-media">
                <button
                  type="button"
                  className="sov-visual-bp-zoom-btn"
                  onClick={() =>
                    setZoomedTopology({
                      id: `bp-${bp.repoName}`,
                      title: bp.title,
                      domain: bp.domain,
                      caption: bp.architecturalConviction,
                      imageUrl: bp.stencilImageUrl || null,
                      articlePath: bp.articlePath,
                      githubUrl: bp.githubUrl,
                      topics: bp.topics,
                    })
                  }
                  aria-label={`Inspect topology diagram for ${bp.title}`}
                >
                  {bp.stencilImageUrl ? (
                    <img src={bp.stencilImageUrl} alt={bp.title} className="sov-bp-visual-img" />
                  ) : (
                    <FallbackDarkTopologySvg
                      title={bp.title}
                      domainLabel={domainLabelMap.get(bp.domain) || bp.domain}
                    />
                  )}
                  <span className="sov-zoom-badge" aria-hidden="true">
                    Zoom Diagram &#x2922;
                  </span>
                </button>
              </div>
              <div className="sov-visual-bp-body">
                <div className="sov-card-meta">
                  <span className="sov-badge-green">{bp.attestation.verificationSuite}</span>
                  <span className="sov-metric-pill">{bp.attestation.license} Clean-Room</span>
                </div>
                <h3>{bp.title}</h3>
                <p>{bp.architecturalConviction}</p>
                <details className="sov-bp-details">
                  <summary>Problem context &amp; verification</summary>
                  <p style={{ marginTop: '8px' }}>{bp.problemStatement}</p>
                  <div className="sov-ledger-sub" style={{ marginTop: '6px' }}>
                    {bp.attestation.pqcCleanRoomPosture} &middot; Verified {formatIsoDate(bp.lastVerifiedAt)}
                  </div>
                </details>
                <div className="sov-visual-bp-links">
                  {bp.articlePath && (
                    <Link href={bp.articlePath} className="sov-inline-link">
                      Read Advisory &rarr;
                    </Link>
                  )}
                  <a
                    href={bp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sov-inline-link"
                  >
                    GitHub Code &rarr;
                  </a>
                </div>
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
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
                <div className="sov-visual-bp-links" style={{ marginTop: 'auto', paddingTop: '8px' }}>
                  {item.articlePath && (
                    <Link href={item.articlePath} className="sov-inline-link">
                      Advisory &rarr;
                    </Link>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sov-inline-link"
                    >
                      GitHub &rarr;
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
                  <div className="sov-section-eyebrow">Quarterly Executive Compendium &middot; {mono.periodRange}</div>
                  <h3>{mono.title}</h3>
                  <p style={{ margin: '6px 0 0 0', color: 'var(--sov-text-muted)' }}>{mono.subtitle}</p>
                </div>
                <div className="sov-card-actions" style={{ borderTop: 'none', paddingTop: 0 }}>
                  <a href={`/monographs/${mono.slug}/pdf?download=1`} className="sov-btn-primary">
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

      {activeTab === 'decks' && showDecksTab && (
        <section className="sov-visual-bp-grid" aria-label="16:9 Executive Briefing Decks Vault">
          {decks.map((deck) => (
            <article key={deck.id} className="sov-visual-bp-card">
              {deck.previewImageUrl && (
                <div className="sov-visual-bp-media">
                  <img src={deck.previewImageUrl} alt={deck.title} className="sov-bp-visual-img" />
                </div>
              )}
              <div className="sov-visual-bp-body">
                <div className="sov-card-meta">
                  <span className="sov-cat-badge">16:9 Executive Pack</span>
                  {deck.publishedAt && <span>{formatIsoDate(deck.publishedAt)}</span>}
                </div>
                <h3>{deck.title}</h3>
                <p>{deck.summary}</p>
                <div className="sov-visual-bp-links">
                  {deck.deckPdfUrl && (
                    <a
                      href={deck.deckPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sov-inline-link"
                    >
                      Deck PDF &darr;
                    </a>
                  )}
                  <Link href={deck.articlePath} className="sov-inline-link">
                    Advisory &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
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
              <button type="button" className="sov-pill" onClick={() => setZoomedTopology(null)}>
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
