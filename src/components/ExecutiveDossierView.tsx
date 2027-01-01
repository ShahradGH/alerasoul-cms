'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import {
  ACADEMIC_FOUNDATION,
  CLIENT_ENGAGEMENTS,
  CORE_EXPERTISE_DOMAINS,
  DOSSIER_ERAS,
  DOSSIER_LENSES,
  EXECUTIVE_IDENTITY,
  LEADERSHIP_OPERATING_MODEL,
  MICROSOFT_CREDENTIALS,
  SECTOR_AND_REGULATORY_FOOTPRINT,
  SPEAKING_AND_COMMUNITY_LEDGER,
  filterEngagementsByLens,
  prioritiseKpisForLens,
  resolveLensId,
  type DossierLensId,
} from '@/data/executive-dossier'

export function ExecutiveDossierView({ initialLens = 'all' }: { initialLens?: string }) {
  const [activeLens, setActiveLens] = useState<DossierLensId>(resolveLensId(initialLens))
  const [showAllKpis, setShowAllKpis] = useState(false)
  const [expandAll, setExpandAll] = useState(false)
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})

  const lensMeta = DOSSIER_LENSES.find((l) => l.id === activeLens) || DOSSIER_LENSES[0]
  const orderedKpis = prioritiseKpisForLens(activeLens)
  const visibleKpis = showAllKpis ? orderedKpis : orderedKpis.slice(0, 4)
  const filteredEngagements = filterEngagementsByLens(activeLens)
  const defaultOpenIds = new Set(filteredEngagements.slice(0, 4).map((e) => e.id))

  const pdfDownloadUrl = `/dossier/pdf/${activeLens}?download=1`
  const pdfPreviewUrl = `/dossier/pdf/${activeLens}`

  const handleSelectLens = (lensId: DossierLensId) => {
    setActiveLens(lensId)
    setExpandedIds({})
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const nextUrl = lensId === 'all' ? '/dossier/' : `/dossier/?lens=${encodeURIComponent(lensId)}`
      window.history.replaceState(null, '', nextUrl)
    }
  }

  const isEngagementOpen = (id: string) => {
    if (expandAll) return true
    if (id in expandedIds) return Boolean(expandedIds[id])
    return defaultOpenIds.has(id)
  }

  const toggleEngagement = (id: string) => {
    const currentlyOpen = isEngagementOpen(id)
    if (expandAll && currentlyOpen) {
      const nextMap: Record<string, boolean> = {}
      filteredEngagements.forEach((item) => {
        nextMap[item.id] = item.id !== id
      })
      setExpandAll(false)
      setExpandedIds(nextMap)
      return
    }
    setExpandedIds((prev) => ({ ...prev, [id]: !currentlyOpen }))
  }

  return (
    <div className="sov-dossier-layout">
      {/* STICKY LEFT EXECUTIVE PROFILE RAIL */}
      <aside className="sov-dossier-rail" aria-label="Executive Profile Summary">
        <div className="sov-rail-card">
          <img
            src={EXECUTIVE_IDENTITY.portraitPath}
            alt={EXECUTIVE_IDENTITY.name}
            width={240}
            height={300}
            className="sov-rail-portrait"
          />
          <h1 className="sov-rail-name">{EXECUTIVE_IDENTITY.name}</h1>
          <div className="sov-rail-role">{EXECUTIVE_IDENTITY.headline}</div>
          <div className="sov-rail-remit">{EXECUTIVE_IDENTITY.locationRemit}</div>

          <div className="sov-rail-actions">
            <a href={pdfDownloadUrl} className="sov-btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
              Download {lensMeta.shortLabel} PDF &darr;
            </a>
            <a
              href={EXECUTIVE_IDENTITY.bookingPath}
              target="_blank"
              rel="noopener noreferrer"
              className="sov-btn-secondary"
              style={{ justifyContent: 'center', width: '100%' }}
            >
              Book a Calendar Slot &#8599;
            </a>
            <Link
              href="/contact/?intent=executive-mandate"
              className="sov-btn-ghost"
              style={{ justifyContent: 'center', width: '100%' }}
            >
              Send Verified Message &rarr;
            </Link>
          </div>

          <div className="sov-rail-links">
            <a href={pdfPreviewUrl} target="_blank" rel="noopener noreferrer">
              Preview PDF
            </a>
            <a href={EXECUTIVE_IDENTITY.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={EXECUTIVE_IDENTITY.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN DOSSIER STREAM */}
      <div className="sov-dossier-main">
        <header className="sov-dossier-intro">
          <div className="sov-section-eyebrow">Full-Reference 20-Year Executive Dossier (2006–2027)</div>
          <h2>20 Years of Client Transformations — Without Consultancy Umbrellas</h2>
          <p>{EXECUTIVE_IDENTITY.executiveSummary}</p>
        </header>

        {/* Lens Filter Bar */}
        <section className="sov-dossier-section" aria-label="Executive Audience Lens Selector">
          <div className="sov-section-header" style={{ marginBottom: '12px' }}>
            <div className="sov-section-eyebrow">Tailor Dossier by Executive Lens</div>
            <span className="sov-count-badge">
              Showing {filteredEngagements.length} of {CLIENT_ENGAGEMENTS.length} Client Programmes
            </span>
          </div>

          <div className="sov-lens-bar" role="tablist" aria-label="Executive Dossier Lenses">
            {DOSSIER_LENSES.map((lens) => {
              const isSelected = lens.id === activeLens
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`sov-pill sov-lens-btn${isSelected ? ' active' : ''}`}
                  onClick={() => handleSelectLens(lens.id)}
                >
                  {lens.shortLabel}
                </button>
              )
            })}
          </div>

          <p className="sov-lens-summary-line">
            <strong>{lensMeta.label}</strong> ({lensMeta.audience}) &mdash; {lensMeta.summary}
          </p>
        </section>

        {/* Compact 4-Figure Impact Ribbon + Progressive Expand for All 10 */}
        <section className="sov-dossier-section" aria-label="Verified 20-Year Cumulative Impact">
          <div className="sov-dossier-ribbon">
            {visibleKpis.map((kpi) => (
              <div key={kpi.id} className="sov-dossier-stat">
                <div className="sov-ribbon-value">{kpi.value}</div>
                <div className="sov-ribbon-label">{kpi.label}</div>
                {showAllKpis && <div className="sov-kpi-detail">{kpi.detail}</div>}
              </div>
            ))}
          </div>
          <div style={{ marginTop: '14px' }}>
            <button
              type="button"
              className="sov-inline-btn"
              onClick={() => setShowAllKpis((v) => !v)}
            >
              {showAllKpis
                ? 'Show compact 4-metric ribbon ↑'
                : `View all ${orderedKpis.length} verified 20-year metrics (+${orderedKpis.length - 4}) ↓`}
            </button>
          </div>
        </section>

        {/* How I Lead & Govern + 10-Sector & Regulatory Assurance Footprint */}
        <section className="sov-dossier-section" aria-label="How I Lead and Govern">
          <div className="sov-section-eyebrow">Executive Operating Model</div>
          <h2 style={{ margin: '4px 0 16px 0' }}>How I Lead &amp; Govern</h2>
          <div className="sov-operating-grid">
            {LEADERSHIP_OPERATING_MODEL.map((pillar) => (
              <div key={pillar.id} className="sov-operating-card">
                <span className="sov-operating-num">{pillar.numeral}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.summary}</p>
              </div>
            ))}
          </div>

          <div className="sov-dossier-footprint" aria-label="Industries and Regulatory Assurance">
            <div>
              <div className="sov-footprint-label">10 Regulated &amp; Global Sectors</div>
              <div className="sov-tag-list" style={{ marginBottom: 0 }}>
                {SECTOR_AND_REGULATORY_FOOTPRINT.sectors.map((sector) => (
                  <span key={sector} className="sov-metric-pill">
                    {sector}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="sov-footprint-label">Sovereign &amp; Compliance Assurance</div>
              <div className="sov-tag-list" style={{ marginBottom: 0 }}>
                {SECTOR_AND_REGULATORY_FOOTPRINT.frameworks.map((fw) => (
                  <span key={fw} className="sov-badge-green">
                    {fw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Progressive 20-Year Client Timeline */}
        <section className="sov-dossier-section" aria-label="Chronological Client Transformation Programmes">
          <div className="sov-section-header">
            <div>
              <div className="sov-section-eyebrow">Chronological Client Outcome Record</div>
              <h2>Client &amp; Enterprise Programmes (2006–2027)</h2>
            </div>
            <button
              type="button"
              className="sov-pill sov-lens-btn"
              onClick={() => {
                setExpandAll((v) => !v)
                setExpandedIds({})
              }}
            >
              {expandAll ? 'Compact Timeline' : `Expand All (${filteredEngagements.length})`}
            </button>
          </div>

          {DOSSIER_ERAS.map((era) => {
            const eraEngagements = filteredEngagements.filter((item) => item.eraId === era.id)
            if (eraEngagements.length === 0) return null

            return (
              <div key={era.id} className="sov-timeline-era">
                <div className="sov-era-header">
                  <div>
                    <h3>{era.title}</h3>
                    <p>{era.subtitle}</p>
                  </div>
                  <span className="sov-era-period">{era.period}</span>
                </div>

                <div className="sov-timeline-spine">
                  {eraEngagements.map((eng) => {
                    const open = isEngagementOpen(eng.id)
                    return (
                      <article
                        key={eng.id}
                        className={`sov-timeline-item${open ? ' is-open' : ''}`}
                      >
                        <button
                          type="button"
                          className="sov-timeline-trigger"
                          aria-expanded={open}
                          onClick={() => toggleEngagement(eng.id)}
                        >
                          <span className="sov-timeline-period">{eng.period}</span>
                          <span className="sov-timeline-headline-col">
                            <span className="sov-engagement-sector">{eng.clientSector}</span>
                            <span className="sov-timeline-title">{eng.programmeTitle}</span>
                          </span>
                          <span className="sov-timeline-right">
                            {eng.keyMetrics[0] && (
                              <span className="sov-metric-pill">{eng.keyMetrics[0]}</span>
                            )}
                            <span className="sov-thesis-toggle-icon" aria-hidden="true">
                              {open ? '−' : '+'}
                            </span>
                          </span>
                        </button>

                        {open && (
                          <div className="sov-timeline-body">
                            <div className="sov-engagement-role">{eng.roleAuthority}</div>
                            <p className="sov-engagement-scope">{eng.scope}</p>
                            <ul className="sov-outcome-list">
                              {eng.outcomes.map((outcome) => (
                                <li key={outcome.lead}>
                                  <strong>{outcome.lead}:</strong> {outcome.detail}
                                </li>
                              ))}
                            </ul>
                            <div className="sov-tag-list" style={{ marginBottom: 0 }}>
                              {eng.keyMetrics.map((metric) => (
                                <span key={metric} className="sov-metric-pill">
                                  {metric}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </article>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </section>

        {/* Hairline Core Expertise Strip */}
        <section className="sov-dossier-section" aria-label="Core Architectural Expertise">
          <div className="sov-section-eyebrow" style={{ marginBottom: '12px' }}>
            Architectural Capability Surface
          </div>
          <div className="sov-expertise-hairline">
            {CORE_EXPERTISE_DOMAINS.map((domain) => (
              <div key={domain.id} className="sov-expertise-col">
                <h3>{domain.title}</h3>
                <ul className="sov-clean-list">
                  {domain.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Speaking Visual Feature + Community Impact Ledger (#6) */}
        <section
          id="speaking-community"
          className="sov-dossier-section"
          aria-label="Speaking, Open Source and Community Impact Ledger"
        >
          <div className="sov-section-eyebrow">Verified Community Authority</div>
          <h2 style={{ margin: '4px 0 18px 0' }}>Speaking, Open-Source &amp; Community Impact</h2>

          <div className="sov-conference-banner sov-conference-banner-compact">
            <div className="sov-conference-media">
              <img
                src={EXECUTIVE_IDENTITY.conferencePhotoPath}
                alt="Shahrad Alerasoul speaking at an enterprise architecture conference in London"
                width={440}
                height={275}
                className="sov-conference-img"
              />
            </div>
            <div className="sov-conference-copy">
              <div className="sov-cat-badge" style={{ display: 'inline-block', marginBottom: '8px' }}>
                Microsoft Frontier Tour (ExCeL London)
              </div>
              <h3>450+ Enterprise Leaders · Enterprise Conference Session</h3>
              <p>
                Dissecting the 4 structural shifts required to move enterprise AI from isolated pilots into
                governed frontier agent fleets.
              </p>
            </div>
          </div>

          <div className="sov-compact-ledger">
            {SPEAKING_AND_COMMUNITY_LEDGER.map((item) => {
              const isExternal = item.linkUrl.startsWith('http')
              return (
                <div key={item.id} className="sov-ledger-row">
                  <div className="sov-ledger-row-meta">
                    <span className="sov-cat-badge">{item.type}</span>
                    <span className="sov-ledger-sub">{item.period}</span>
                  </div>
                  <div className="sov-ledger-row-main">
                    <div className="sov-ledger-title">{item.title}</div>
                    <div className="sov-ledger-sub">
                      {item.venueOrSurface} &middot; <strong>{item.metric}</strong>
                    </div>
                  </div>
                  <div className="sov-ledger-row-link">
                    {isExternal ? (
                      <a href={item.linkUrl} target="_blank" rel="noopener noreferrer">
                        {item.linkLabel} &rarr;
                      </a>
                    ) : (
                      <Link href={item.linkUrl}>{item.linkLabel} &rarr;</Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Credentials & Academic Foundation */}
        <section className="sov-dossier-section" aria-label="Microsoft Credentials and Education">
          <div className="sov-section-eyebrow">Accredited Authority</div>
          <h2 style={{ margin: '4px 0 16px 0' }}>Microsoft Credentials &amp; Academic Foundation</h2>
          <div className="sov-cred-groups">
            {MICROSOFT_CREDENTIALS.map((group) => (
              <div key={group.category} className="sov-cred-row">
                <div className="sov-cred-cat">{group.category}</div>
                <div className="sov-tag-list" style={{ marginBottom: 0 }}>
                  {group.credentials.map((cred) => (
                    <span key={cred} className="sov-metric-pill">
                      {cred}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="sov-cred-row">
              <div className="sov-cred-cat">Education</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--sov-text)' }}>
                <strong>{ACADEMIC_FOUNDATION.degree}</strong> &mdash; {ACADEMIC_FOUNDATION.institution} (
                {ACADEMIC_FOUNDATION.period})
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
