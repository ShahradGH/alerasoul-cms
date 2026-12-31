'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { STRATEGIC_THESES_2027 } from '@/data/strategic-theses'

export function StrategicThesesAccordion() {
  const [openSlug, setOpenSlug] = useState<string>(STRATEGIC_THESES_2027[0].slug)

  return (
    <div className="sov-thesis-accordion" role="region" aria-label="2027 Strategic Architecture Theses">
      {STRATEGIC_THESES_2027.map((thesis) => {
        const isOpen = openSlug === thesis.slug
        const leadArticle = thesis.relatedArticleSlugs[0]

        return (
          <div key={thesis.slug} className={`sov-thesis-row${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="sov-thesis-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenSlug(isOpen ? '' : thesis.slug)}
            >
              <span className="sov-thesis-numeral">{thesis.numeral}</span>
              <span className="sov-thesis-trigger-main">
                <span className="sov-thesis-row-title">{thesis.title}</span>
                <span className="sov-thesis-row-hook">{thesis.contrarianHook}</span>
              </span>
              <span className="sov-thesis-toggle-icon" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>

            {isOpen && (
              <div className="sov-thesis-panel">
                <p className="sov-thesis-panel-body">{thesis.executiveSummary}</p>
                <div className="sov-thesis-panel-foot">
                  <div className="sov-tag-list" style={{ marginBottom: 0 }}>
                    {thesis.proofMetrics.map((metric) => (
                      <span key={metric} className="sov-metric-pill">
                        {metric}
                      </span>
                    ))}
                  </div>
                  {leadArticle && (
                    <Link href={`/${leadArticle}/`} className="sov-inline-link">
                      Read Flagship Advisory &rarr;
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
