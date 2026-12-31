import React from 'react'
import type { Metadata } from 'next'
import { ContactForm } from '@/components/ContactForm'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'

export const metadata: Metadata = {
  title: 'Contact Shahrad Alerasoul',
  description: 'Verified executive inquiry channel protected by Cloudflare Turnstile.',
  alternates: {
    canonical: 'https://alerasoul.net/contact/',
  },
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string }>
}) {
  const sp = await searchParams
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''

  return (
    <div className="sov-article-shell">
      <header className="sov-article-header">
        <div className="sov-cat-badge" style={{ display: 'inline-block', marginBottom: '12px' }}>
          Verified Executive Channel · {EXECUTIVE_IDENTITY.locationRemit}
        </div>
        <h1 className="sov-article-title">Contact Shahrad Alerasoul</h1>
        <p style={{ color: 'var(--sov-text-muted)', lineHeight: 1.7 }}>
          Reach out directly regarding executive leadership mandates (UK, EMEA &amp; UAE/GCC), enterprise Azure and
          agentic AI architecture advisory, keynote speaking, or requesting a role-tailored executive CV. Protected
          edge-side by Cloudflare Turnstile.
        </p>
      </header>
      <ContactForm siteKey={siteKey} initialIntent={sp.intent} />
    </div>
  )
}
