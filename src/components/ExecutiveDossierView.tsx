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
  MICROSOFT_CREDENTIALS,
  SPEAKING_AND_COMMUNITY_LEDGER,
  filterEngagementsByLens,
  prioritiseKpisForLens,
  resolveLensId,
  type DossierLensId,
} from '@/data/executive-dossier'

export function ExecutiveDossierView({ initialLens = 'all' }: { initialLens?: string }) {
  const [activeLens, setActiveLens] = useState<DossierLensId>(resolveLensId(initialLens))

  const lensMeta = DOSSIER_LENSES.find((l) => l.id === activeLens) || DOSSIER_LENSES[0]
  const orderedKpis = prioritiseKpisForLens(activeLens)
  const filteredEngagements = filterEngagementsByLens(activeLens)
  const pdfDownloadUrl = `/dossier/pdf/${activeLens}?download=1`
  const pdfPreviewUrl = `/dossier/pdf/${activeLens}`

  const handleSelectLens = (lensId: DossierLensId) => {
    setActiveLens(lensId)
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const nextUrl = lensId === 'all' ? '/dossier/' : `/dossier/?lens=${encodeURIComponent(lensId)}`
      window.history.replaceState(null, '', nextUrl)
    }
  }

  return (
    <div className="sov-dossier-shell">
      <section className="sov-hero sov-dossier-hero">
        <div className="sov-dossier-hero-grid">
          <div>
            <div className="sov-hero-eyebrow">Full-Reference 20-Year Executive Dossier (2006–2027)</div>
            <h1>{EXECUTIVE_IDENTITY.name}</h1>
            <div className="sov-dossier-role-line">{EXECUTIVE_IDENTITY.headline}</div>
            <div className="sov-dossier-remit-line">{EXECUTIVE_IDENTITY.locationRemit}</div>
            <p style={{ marginTop: '14px' }}>{EXECUTIVE_IDENTITY.executiveSummary}</p>

            <div className="sov-cta-row">
              <a href={pdfDownloadUrl} className="sov-btn-primary">
                Download {lensMeta.shortLabel} PDF &darr;
              </a>
              <a href={pdfPreviewUrl} target="_blank" rel="noopener noreferrer" className="sov-btn-secondary">
                Preview Lens Brief
              </a>
              <Link href="/contact/?intent=executive-mandate" className="sov-btn-secondary">
                Request Tailored CV / Executive Intro &rarr;
              </Link>
              <a
                href={EXECUTIVE_IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sov-btn-ghost"
              >
                LinkedIn &rarr;
              </a>
              <a
                href={EXECUTIVE_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sov-btn-ghost"
              >
                GitHub (@ShahradGH) &rarr;
              </a>
            </div>
          </div>
          <div className="sov-dossier-avatar-col">
            <img
              src={EXECUTIVE_IDENTITY.avatarPath}
              alt={EXECUTIVE_IDENTITY.name}
              className="sov-dossier-avatar"
            />
          </div>
        </div>
      </section>

      <section className="sov-section-block" aria-label="Executive Audience Lens Selector">
        <div className="sov-section-header">
          <div>
            <div className="sov-section-eyebrow">Executive Persona Lens</div>
            <h2>Tailor This Dossier to Your Remit</h2>
          </div>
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

        <div className="sov-lens-callout">
          <div>
            <strong>{lensMeta.label}</strong> &mdash; <span className="sov-muted">{lensMeta.audience}</span>
            <p style={{ margin: '6px 0 0 0', color: 'var(--sov-text-muted)', fontSize: '0.92rem' }}>
              {lensMeta.summary}
            </p>
          </div>
          {activeLens !== 'all' && (
            <button
              type="button"
              className="sov-pill"
              onClick={() => handleSelectLens('all')}
            >
              Reset to Complete 20-Year View
            </button>
          )}
        </div>
      </section>

      <section className="sov-section-block" aria-label="Verified 20-Year Cumulative Impact Metrics">
        <div className="sov-section-header">
          <div>
            <div className="sov-section-eyebrow">Verified 20-Year Scale (2006–2027)</div>
            <h2>Cumulative Executive Impact Ledger</h2>
          </div>
        </div>
        <div className="sov-kpi-grid sov-kpi-grid-dossier">
          {orderedKpis.map((kpi) => {
            const isHighlighted = activeLens !== 'all' && kpi.lenses.includes(activeLens)
            return (
              <div
                key={kpi.id}
                className={`sov-kpi-card${isHighlighted ? ' sov-kpi-card-highlight' : ''}`}
              >
                <div className="sov-kpi-value">{kpi.value}</div>
                <div className="sov-kpi-label">{kpi.label}</div>
                <div className="sov-kpi-detail">{kpi.detail}</div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="sov-section-block" aria-label="Core Architectural Expertise">
        <div className="sov-section-header">
          <div>
            <div className="sov-section-eyebrow">Architectural Capability Surface</div>
            <h2>Core Executive &amp; Technical Expertise</h2>
          </div>
        </div>
        <div className="sov-expertise-grid">
          {CORE_EXPERTISE_DOMAINS.map((domain) => (
            <div key={domain.id} className="sov-panel-card">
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

      <section className="sov-section-block" aria-label="Chronological Client Transformation Programmes">
        <div className="sov-section-header">
          <div>
            <div className="sov-section-eyebrow">Client-Outcome Record (Zero Consultancy Umbrellas)</div>
            <h2>20-Year Chronological Client &amp; Enterprise Programmes</h2>
          </div>
        </div>

        {DOSSIER_ERAS.map((era) => {
          const eraEngagements = filteredEngagements.filter((item) => item.eraId === era.id)
          if (eraEngagements.length === 0) return null

          return (
            <div key={era.id} className="sov-era-block">
              <div className="sov-era-header">
                <div>
                  <h3>{era.title}</h3>
                  <p>{era.subtitle}</p>
                </div>
                <span className="sov-era-period">{era.period}</span>
              </div>

              <div className="sov-engagement-list">
                {eraEngagements.map((eng) => (
                  <article key={eng.id} className="sov-engagement-card">
                    <div className="sov-engagement-top">
                      <div>
                        <div className="sov-engagement-sector">{eng.clientSector}</div>
                        <h4 className="sov-engagement-title">{eng.programmeTitle}</h4>
                        <div className="sov-engagement-role">{eng.roleAuthority}</div>
                      </div>
                      <span className="sov-engagement-period">{eng.period}</span>
                    </div>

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
                  </article>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      <section
        id="speaking-community"
        className="sov-section-block"
        aria-label="Speaking, Open Source and Community Impact Ledger"
      >
        <div className="sov-section-header">
          <div>
            <div className="sov-section-eyebrow">Verified Community Authority</div>
            <h2>Speaking, Open-Source &amp; Community Impact Ledger</h2>
          </div>
        </div>

        <div className="sov-table-card">
          <table className="sov-ledger-table">
            <thead>
              <tr>
                <th>Surface</th>
                <th>Session / Contribution</th>
                <th>Reach &amp; Impact</th>
                <th>Evidence</th>
              </tr>
            </thead>
            <tbody>
              {SPEAKING_AND_COMMUNITY_LEDGER.map((item) => {
                const isExternal = item.linkUrl.startsWith('http')
                return (
                  <tr key={item.id}>
                    <td>
                      <span className="sov-cat-badge">{item.type}</span>
                      <div className="sov-ledger-sub">{item.period}</div>
                    </td>
                    <td>
                      <div className="sov-ledger-title">{item.title}</div>
                      <div className="sov-ledger-sub">{item.venueOrSurface}</div>
                      <p className="sov-ledger-desc">{item.summary}</p>
                    </td>
                    <td>
                      <strong>{item.metric}</strong>
                    </td>
                    <td>
                      {isExternal ? (
                        <a href={item.linkUrl} target="_blank" rel="noopener noreferrer">
                          {item.linkLabel} &rarr;
                        </a>
                      ) : (
                        <Link href={item.linkUrl}>{item.linkLabel} &rarr;</Link>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sov-section-block" aria-label="Microsoft Credentials and Education">
        <div className="sov-section-header">
          <div>
            <div className="sov-section-eyebrow">Accredited Authority</div>
            <h2>Microsoft Credentials &amp; Academic Foundation</h2>
          </div>
        </div>
        <div className="sov-credentials-grid">
          {MICROSOFT_CREDENTIALS.map((group) => (
            <div key={group.category} className="sov-panel-card">
              <h3>{group.category}</h3>
              <ul className="sov-clean-list">
                {group.credentials.map((cred) => (
                  <li key={cred}>{cred}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="sov-panel-card" style={{ marginTop: '16px' }}>
          <strong>Academic Foundation:</strong> {ACADEMIC_FOUNDATION.degree} &mdash;{' '}
          {ACADEMIC_FOUNDATION.institution} ({ACADEMIC_FOUNDATION.period})
        </div>
      </section>
    </div>
  )
}
