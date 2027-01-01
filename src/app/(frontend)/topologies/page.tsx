import React from 'react'
import type { Metadata } from 'next'
import { ArchitectureHubView } from '@/components/ArchitectureHubView'
import { loadArchitectureHubData } from '@/lib/architecture-hub'
import { buildSocialCardMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Dark Azure Reference Topology Atlas',
  description:
    'Searchable dark-mode (#0a1128) Azure architectural stencils and enterprise control-plane diagrams authored by Shahrad Alerasoul.',
  alternates: {
    canonical: 'https://alerasoul.net/topologies/',
  },
  ...buildSocialCardMetadata({
    title: 'Dark Azure Reference Topology Atlas — Shahrad Alerasoul',
    description:
      'Searchable dark-mode (#0a1128) Azure architectural stencils and enterprise control-plane diagrams authored by Shahrad Alerasoul.',
    url: 'https://alerasoul.net/topologies/',
  }),
}

export default async function TopologiesPage() {
  const data = await loadArchitectureHubData()
  return <ArchitectureHubView initialTab="topologies" {...data} />
}
