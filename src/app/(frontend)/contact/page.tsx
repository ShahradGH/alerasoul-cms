import React from 'react'
import type { Metadata } from 'next'
import { ContactForm } from '@/components/ContactForm'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'

export const metadata: Metadata = {
  title: 'Contact Shahrad Alerasoul',
  description: 'Verified direct executive inquiry channel protected by Cloudflare Turnstile.',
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
    <div className="sov-contact-split">
      <aside className="sov-contact-rail">
        <img
          src={EXECUTIVE_IDENTITY.portraitWebpPath}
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
        <p className="sov-contact-note">
          Messages route directly and confidentially to me behind Cloudflare Turnstile — zero third-party
          recruitment agencies or intermediaries. Ideal for executive leadership mandates (London, UK &amp;
          UAE/GCC), enterprise AI/cloud advisory, conference speaking invitations, or requesting a role-tailored CV.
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
