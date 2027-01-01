import React from 'react'
import type { Metadata } from 'next'
import { ExecutiveDossierView } from '@/components/ExecutiveDossierView'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'
import { buildPortfolioKnowledgeGraphJsonLd, buildSocialCardMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: '20-Year Executive Architecture Dossier',
  description:
    'Complete 20-year client transformation dossier (2006–2027) for Shahrad Alerasoul: £300M+ spend governed, £35M+ verified savings, 100+ organisations, 26 client programmes, speaking ledger, and Microsoft credentials.',
  alternates: {
    canonical: 'https://alerasoul.net/dossier/',
  },
  ...buildSocialCardMetadata({
    title: `${EXECUTIVE_IDENTITY.name} — 20-Year Executive Architecture Dossier`,
    description: EXECUTIVE_IDENTITY.executiveSummary,
    url: 'https://alerasoul.net/dossier/',
    type: 'profile',
  }),
}

export default async function DossierPage({
  searchParams,
}: {
  searchParams: Promise<{ lens?: string }>
}) {
  const sp = await searchParams
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://alerasoul.net').replace(/\/$/, '')
  const jsonLd = buildPortfolioKnowledgeGraphJsonLd(siteUrl)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ExecutiveDossierView initialLens={sp.lens} />
    </>
  )
}
