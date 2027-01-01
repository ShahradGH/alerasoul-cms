/**
 * Pure SEO builders for `/sitemap.xml`, `/robots.txt`, and Portfolio Knowledge Graph JSON-LD
 * so routes and unit tests share deterministic canonical formatting without DB runtime coupling.
 */

import type { Metadata, MetadataRoute } from 'next'
import {
  ACADEMIC_FOUNDATION,
  CUMULATIVE_KPIS,
  EXECUTIVE_IDENTITY,
} from '@/data/executive-dossier'
import { getSeededBlueprints } from '@/lib/blueprints'
import { slugifyTag } from './tags'

export const DEFAULT_OG_IMAGE_URL = 'https://alerasoul.net/images/shahrad-og-card-2027.png'
export const DEFAULT_OG_IMAGE_ALT =
  'Shahrad Alerasoul — Principal Cloud, Platform & Enterprise AI Architecture Leader'

export function buildSocialCardMetadata({
  title,
  description,
  url,
  type = 'website',
}: {
  title: string
  description: string
  url: string
  type?: 'website' | 'profile'
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: 'Shahrad Alerasoul',
      locale: 'en_GB',
      images: [
        {
          url: DEFAULT_OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: DEFAULT_OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE_URL],
    },
  }
}

export interface SitemapPostLike {
  slug?: string | null
  updatedAt?: string | null
  publishedAt?: string | null
}

export interface SitemapPageLike {
  slug?: string | null
  updatedAt?: string | null
}

export interface SitemapCategoryLike {
  slug?: string | null
  updatedAt?: string | null
}

function parseSafeDate(raw: string | null | undefined): Date | undefined {
  if (!raw) return undefined
  const ms = Date.parse(raw)
  return Number.isNaN(ms) ? undefined : new Date(ms)
}

export function buildSitemapEntries({
  posts = [],
  pages = [],
  categories = [],
  tags = [],
  siteUrl = 'https://alerasoul.net',
}: {
  posts?: SitemapPostLike[]
  pages?: SitemapPageLike[]
  categories?: SitemapCategoryLike[]
  tags?: string[]
  siteUrl?: string
}): MetadataRoute.Sitemap {
  const cleanSiteUrl = siteUrl.replace(/\/$/, '')
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${cleanSiteUrl}/`,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${cleanSiteUrl}/dossier`,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${cleanSiteUrl}/architecture`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${cleanSiteUrl}/topologies`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${cleanSiteUrl}/monographs`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${cleanSiteUrl}/journal`,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${cleanSiteUrl}/colophon`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${cleanSiteUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${cleanSiteUrl}/llms.txt`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ]

  const seenUrls = new Set<string>(entries.map((e) => e.url))

  for (const pg of pages) {
    if (!pg?.slug) continue
    const url = `${cleanSiteUrl}/${pg.slug}`
    if (seenUrls.has(url)) continue
    seenUrls.add(url)
    entries.push({
      url,
      lastModified: parseSafeDate(pg.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  }

  for (const cat of categories) {
    if (!cat?.slug) continue
    const url = `${cleanSiteUrl}/category/${cat.slug}`
    if (seenUrls.has(url)) continue
    seenUrls.add(url)
    entries.push({
      url,
      lastModified: parseSafeDate(cat.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    })
  }

  for (const post of posts) {
    if (!post?.slug) continue
    const url = `${cleanSiteUrl}/${post.slug}`
    if (seenUrls.has(url)) continue
    seenUrls.add(url)
    entries.push({
      url,
      lastModified: parseSafeDate(post.updatedAt || post.publishedAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  }

  for (const rawTag of tags) {
    const tagSlug = slugifyTag(rawTag)
    if (!tagSlug) continue
    const url = `${cleanSiteUrl}/tag/${tagSlug}`
    if (seenUrls.has(url)) continue
    seenUrls.add(url)
    entries.push({
      url,
      changeFrequency: 'weekly',
      priority: 0.5,
    })
  }

  return entries
}

export function buildRobotsMetadata(siteUrl = 'https://alerasoul.net'): MetadataRoute.Robots {
  const cleanSiteUrl = siteUrl.replace(/\/$/, '')
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/', '/api/'],
      },
    ],
    sitemap: `${cleanSiteUrl}/sitemap.xml`,
  }
}

export function buildPortfolioKnowledgeGraphJsonLd(siteUrl = 'https://alerasoul.net') {
  const cleanSiteUrl = siteUrl.replace(/\/$/, '')
  const blueprints = getSeededBlueprints()
  const personId = `${cleanSiteUrl}/#person`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${cleanSiteUrl}/dossier/#profilepage`,
        url: `${cleanSiteUrl}/dossier/`,
        name: `${EXECUTIVE_IDENTITY.name} — 20-Year Executive Cloud & AI Architecture Dossier`,
        description: EXECUTIVE_IDENTITY.executiveSummary,
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: EXECUTIVE_IDENTITY.name,
        jobTitle: EXECUTIVE_IDENTITY.headline,
        description: `${EXECUTIVE_IDENTITY.subheadline}. Verified cumulative scale: ${CUMULATIVE_KPIS.slice(0, 6)
          .map((k) => `${k.value} ${k.label}`)
          .join('; ')}.`,
        url: `${cleanSiteUrl}/dossier/`,
        image: `${cleanSiteUrl}${EXECUTIVE_IDENTITY.avatarPath}`,
        sameAs: [EXECUTIVE_IDENTITY.linkedinUrl, EXECUTIVE_IDENTITY.githubUrl],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: ACADEMIC_FOUNDATION.institution,
        },
        knowsAbout: [
          'Microsoft Azure Landing Zones (CAF & WAF)',
          'Enterprise AI Foundry & Azure OpenAI Governance',
          'Non-Human & Agentic AI Workload Identity (Microsoft Entra ID)',
          'Zero Trust Security Architecture (SC-100)',
          'Post-Quantum Cryptography Readiness (ML-KEM & ML-DSA)',
          'Cloud FinOps, MACC Optimisation & Unit Economics',
          'Mission-Critical SAP HANA on Azure & Multi-Region BCDR',
          'Enterprise Azure Virtual Desktop (AVD)',
          'Sovereign Cloud & Regulated Data Residency (UK, EU & GCC)',
          'Serverless Cloudflare Workers, D1 & Multi-Cloud Exit Vaults',
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${cleanSiteUrl}/architecture/#blueprints`,
        name: 'Verified 6-Pillar Clean-Room Reference Architecture Blueprints',
        numberOfItems: blueprints.length,
        itemListElement: blueprints.map((bp, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: bp.title,
            description: bp.architecturalConviction,
            codeRepository: bp.githubUrl,
            programmingLanguage: bp.language,
            license: 'https://opensource.org/licenses/MIT',
            author: { '@id': personId },
          },
        })),
      },
    ],
  }
}
