import React from 'react'
import type { Metadata } from 'next'
import { ArchitectureHubView } from '@/components/ArchitectureHubView'
import { loadArchitectureHubData } from '@/lib/architecture-hub'
import { buildSocialCardMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: '16:9 Executive Briefing Decks & Packs',
  description:
    'Board-ready 16:9 dark-mode architectural briefing packs and companion advisories authored by Shahrad Alerasoul.',
  alternates: {
    canonical: 'https://alerasoul.net/decks/',
  },
  ...buildSocialCardMetadata({
    title: '16:9 Executive Briefing Decks & Packs — Shahrad Alerasoul',
    description:
      'Board-ready 16:9 dark-mode architectural briefing packs and companion advisories authored by Shahrad Alerasoul.',
    url: 'https://alerasoul.net/decks/',
  }),
}

export default async function DecksPage() {
  const data = await loadArchitectureHubData()
  return <ArchitectureHubView initialTab={data.deckVaultEnabled ? 'decks' : 'blueprints'} {...data} />
}
