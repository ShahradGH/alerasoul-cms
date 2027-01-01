import React from 'react'
import type { Metadata } from 'next'
import { ContactForm } from '@/components/ContactForm'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'
import { buildSocialCardMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Contact & Book a Calendar Slot — Shahrad Alerasoul',
  description:
    'Book a live Microsoft 365 calendar slot or send a direct Cloudflare Turnstile-verified executive inquiry to Shahrad Alerasoul (London, UK & UAE/GCC).',
  alternates: {
    canonical: 'https://alerasoul.net/contact/',
  },
  ...buildSocialCardMetadata({
    title: 'Contact & Book a Calendar Slot — Shahrad Alerasoul',
    description:
      'Direct Microsoft 365 calendar scheduling and Cloudflare Turnstile-verified executive inquiry channel covering London, UK & UAE/GCC.',
    url: 'https://alerasoul.net/contact/',
  }),
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string }>
}) {
  const sp = await searchParams
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''

  return (
    <div className="sov-contact-split">
      <aside className="sov-contact-rail">
        <img
          src={EXECUTIVE_IDENTITY.portraitPath}
          alt={EXECUTIVE_IDENTITY.name}
          width={240}
          height={300}
          className="sov-contact-portrait"
        />
        <div className="sov-section-eyebrow" style={{ marginTop: '16px' }}>
          Direct Executive Channel
        </div>
        <h1 className="sov-contact-heading">{EXECUTIVE_IDENTITY.name}</h1>
        <div className="sov-dossier-role-line" style={{ fontSize: '0.94rem', marginTop: '4px' }}>
          {EXECUTIVE_IDENTITY.headline}
        </div>

        {/* Live Microsoft 365 Calendar Booking Card */}
        <div className="sov-booking-card" aria-label="Microsoft 365 Calendar Scheduling">
          <div className="sov-booking-badge">
            <span className="sov-status-dot" aria-hidden="true" />
            <span>Live Microsoft 365 Availability</span>
          </div>
          <h2>Prefer an immediate calendar slot?</h2>
          <p>
            Book a direct executive introduction, architecture advisory review, or conference briefing slot straight
            onto my Microsoft 365 calendar — real-time reachability and accountability with zero phone-number
            exposure or agency intermediaries.
          </p>
          <a
            href={EXECUTIVE_IDENTITY.bookingPath}
            target="_blank"
            rel="noopener noreferrer"
            className="sov-btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Book via Microsoft 365 Calendar &#8599;
          </a>
        </div>

        <p className="sov-contact-note">
          Prefer asynchronous written context first? Use the Cloudflare Turnstile-protected form alongside this card.
          Messages route directly and confidentially to me across London, the UK, and UAE/GCC.
        </p>
        <div className="sov-rail-remit" style={{ marginTop: '12px' }}>
          {EXECUTIVE_IDENTITY.locationRemit}
        </div>
        <div className="sov-rail-links" style={{ justifyContent: 'flex-start', marginTop: '14px' }}>
          <a href={EXECUTIVE_IDENTITY.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn &rarr;
          </a>
          <a href={EXECUTIVE_IDENTITY.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub (@ShahradGH) &rarr;
          </a>
        </div>
      </aside>

      <div>
        <ContactForm siteKey={siteKey} initialIntent={sp.intent} />
      </div>
    </div>
  )
}
