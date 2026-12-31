import React from 'react'
import type { Metadata } from 'next'
import {
  ArchitectureHubView,
  type ArchitectureTabId,
} from '@/components/ArchitectureHubView'
import { loadArchitectureHubData } from '@/lib/architecture-hub'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: '6-Pillar Blueprints, Topology Atlas & Quarterly Monographs',
  description:
    'Verified public Azure & Agentic AI reference repositories, continuous Pester/Vitest & Hybrid PQC attestation ledger, dark Azure topology atlas, and downloadable quarterly monographs.',
  alternates: {
    canonical: 'https://alerasoul.net/architecture/',
  },
}

export default async function ArchitecturePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>
}) {
  const sp = await searchParams
  const rawTab = String(sp.tab || '').toLowerCase()
  const initialTab: ArchitectureTabId =
    rawTab === 'topologies' || rawTab === 'monographs' || rawTab === 'decks'
      ? rawTab
      : 'blueprints'

  const data = await loadArchitectureHubData()

  return <ArchitectureHubView initialTab={initialTab} {...data} />
}
