'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'

export function ShareAndAuthor({ canonicalUrl }: { canonicalUrl: string }) {
  const [copied, setCopied] = useState(false)
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`

  return (
    <>
      <div className="sov-share-bar">
        <span className="sov-share-label">Executive Action:</span>
        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sov-share-btn-linkedin"
        >
          Share on LinkedIn
        </a>
        <button
          type="button"
          className="sov-share-btn-copy"
          onClick={() => {
            navigator.clipboard?.writeText(canonicalUrl).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            })
          }}
        >
          {copied ? '✓ Link Copied' : 'Copy Link'}
        </button>
      </div>

      <div className="sov-author-card">
        <img
          className="sov-author-avatar"
          src={EXECUTIVE_IDENTITY.avatarPath}
          alt={EXECUTIVE_IDENTITY.name}
        />
        <div style={{ flex: 1, minWidth: '220px' }}>
          <div className="sov-author-name">{EXECUTIVE_IDENTITY.name}</div>
          <div className="sov-author-role">{EXECUTIVE_IDENTITY.headline}</div>
          <p className="sov-author-bio">
            20-year track record governing £300M+ in cloud, AI, and infrastructure spend across 100+ client and
            enterprise organisations in the UK, EMEA, and GCC—combining C-suite architecture authority with
            verifiable engineering blueprints.
          </p>
          <div className="sov-author-links">
            <Link href="/dossier/">Full 20-Year Executive Dossier &rarr;</Link>
            <a href={EXECUTIVE_IDENTITY.bookingPath} target="_blank" rel="noopener noreferrer">
              Book a Calendar Slot &#8599;
            </a>
            <Link href="/architecture/">6-Pillar Blueprints &rarr;</Link>
            <a href={EXECUTIVE_IDENTITY.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn Profile &rarr;
            </a>
            <a href={EXECUTIVE_IDENTITY.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub (@ShahradGH) &rarr;
            </a>
          </div>
        </div>
      </div>

      <div className="sov-newsletter-cta">
        <div className="sov-newsletter-title">Sovereign Architecture &amp; Multi-Agent Intelligence Feed</div>
        <p className="sov-newsletter-text">
          Stay grounded with deterministic code runbooks, KQL diagnostic queries, and enterprise architecture
          decisions without corporate fluff. Subscribe via your preferred RSS reader or explore the quarterly
          architecture monographs.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link
            href="/feed/"
            prefetch={false}
            style={{
              background: '#00a8e8',
              color: '#0a1128',
              fontWeight: 700,
              padding: '8px 18px',
              borderRadius: '6px',
              fontSize: '0.9rem',
            }}
          >
            Subscribe via RSS &rarr;
          </Link>
          <Link
            href="/monographs/"
            style={{
              border: '1px solid #38bdf8',
              color: '#38bdf8',
              fontWeight: 600,
              padding: '8px 18px',
              borderRadius: '6px',
              fontSize: '0.9rem',
            }}
          >
            Quarterly Monographs &rarr;
          </Link>
          <a
            href={EXECUTIVE_IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: '1px solid var(--sov-border)',
              color: 'var(--sov-text)',
              fontWeight: 600,
              padding: '8px 18px',
              borderRadius: '6px',
              fontSize: '0.9rem',
            }}
          >
            Connect on LinkedIn &rarr;
          </a>
        </div>
      </div>
    </>
  )
}
