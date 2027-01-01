import React from 'react'
import type { Metadata } from 'next'
import { ArchitectureHubView } from '@/components/ArchitectureHubView'
import { loadArchitectureHubData } from '@/lib/architecture-hub'
import { buildSocialCardMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Quarterly Executive Architecture Monographs',
  description:
    'Auto-compiled quarterly executive research monographs covering Enterprise AI control planes, Zero Trust, FinOps, and multi-region Azure resilience.',
  alternates: {
    canonical: 'https://alerasoul.net/monographs/',
  },
  ...buildSocialCardMetadata({
    title: 'Quarterly Executive Architecture Monographs — Shahrad Alerasoul',
    description:
      'Auto-compiled quarterly executive research monographs covering Enterprise AI control planes, Zero Trust, FinOps, and multi-region Azure resilience.',
    url: 'https://alerasoul.net/monographs/',
  }),
}

export default async function MonographsPage() {
  const data = await loadArchitectureHubData()
  return <ArchitectureHubView initialTab="monographs" {...data} />
}
