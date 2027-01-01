import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { extractEdgeProofTelemetry } from '@/lib/colophon'
import { buildSocialCardMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'System Architecture & Live Edge Telemetry Colophon',
  description:
    'Factual engineering colophon proving how alerasoul.net operates on a Zero-VPS Cloudflare Workers, D1, R2, Zero-Trust, Hybrid PQC, and 4-Target Cloud Exit Vault architecture.',
  alternates: {
    canonical: 'https://alerasoul.net/colophon/',
  },
  ...buildSocialCardMetadata({
    title: 'System Architecture & Live Edge Telemetry Colophon — Shahrad Alerasoul',
    description:
      'Factual engineering colophon proving how alerasoul.net operates on a Zero-VPS Cloudflare Workers, D1, R2, Zero-Trust, Hybrid PQC, and 4-Target Cloud Exit Vault architecture.',
    url: 'https://alerasoul.net/colophon/',
  }),
}

export default async function ColophonPage() {
  let h: Headers | null = null
  try {
    h = await headers()
  } catch {
    h = null
  }

  const proof = extractEdgeProofTelemetry((name) => h?.get(name) ?? null)

  const rows = [
    ['Live Serving Edge PoP', proof.servingColo],
    ['Placement & Compute Tier', `Cloudflare Workers Serverless (${proof.placementRegion})`],
    ['Public Preview Exposure', proof.workersDevExposed],
    ['Edge Caching Architecture', proof.edgeCachePolicy],
    ['Relational State Layer', proof.databaseLayer],
    ['Object & Media Storage', proof.objectStorageLayer],
    ['Zero-Trust & Anti-Abuse', proof.zeroTrustBoundary],
    ['Cryptographic & PQC Baseline', proof.cryptographicPosture],
    ['Vendor Lock-In Exit Strategy', proof.exitPortability],
    ['Transport Protocol', `${proof.protocol} (Region Signal: ${proof.visitorCountry})`],
  ]

  return (
    <div className="sov-article-shell" style={{ maxWidth: '920px' }}>
      <header className="sov-article-header">
        <div className="sov-cat-badge" style={{ display: 'inline-block', marginBottom: '12px' }}>
          Architecture Practised Here
        </div>
        <h1 className="sov-article-title">System Architecture &amp; Live Edge Telemetry</h1>
        <p style={{ color: 'var(--sov-text-muted)', lineHeight: 1.7 }}>
          This platform operates as a live reference implementation of the exact engineering standards advocated across
          my enterprise advisories: zero customer-managed origin VMs, strict Zero-Trust isolation, deterministic
          CI/CD verification, Hybrid Post-Quantum readiness, and verifiable multi-cloud exit portability.
        </p>
      </header>

      <div className="sov-table-card" style={{ marginBottom: '28px' }}>
        <table className="sov-ledger-table">
          <thead>
            <tr>
              <th>Architectural Control</th>
              <th>Verified Production Posture</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([control, value]) => (
              <tr key={control}>
                <td>
                  <strong>{control}</strong>
                </td>
                <td>
                  <code style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.84rem' }}>{value}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sov-cta-row">
        <a
          href="https://github.com/ShahradGH/alerasoul-cms"
          target="_blank"
          rel="noopener noreferrer"
          className="sov-btn-primary"
        >
          Inspect Public Source Repository &rarr;
        </a>
        <Link href="/architecture/" className="sov-btn-secondary">
          Explore 6-Pillar Blueprints &rarr;
        </Link>
        <Link href="/dossier/" className="sov-btn-ghost">
          Return to Executive Dossier
        </Link>
      </div>
    </div>
  )
}
