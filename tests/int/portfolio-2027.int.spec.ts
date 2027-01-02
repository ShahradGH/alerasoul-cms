import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { act } from 'react'

const mocks = vi.hoisted(() => ({
  getPayloadMock: vi.fn(),
  headersMock: vi.fn(),
}))

vi.mock('next/navigation', () => ({
  usePathname: () => '/dossier/',
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND')
  },
}))

vi.mock('next/headers', () => ({
  headers: mocks.headersMock,
}))

vi.mock('payload', async (importOriginal) => {
  const actual = await importOriginal<typeof import('payload')>()
  return {
    ...actual,
    getPayload: mocks.getPayloadMock,
  }
})

vi.mock('@payload-config', () => ({ default: Promise.resolve({}) }))

import {
  CLIENT_ENGAGEMENTS,
  CUMULATIVE_KPIS,
  DOSSIER_LENSES,
  EXECUTIVE_IDENTITY,
  EXECUTIVE_REMIT_PILLARS,
  FLAGSHIP_TRANSFORMATIONS,
  LEADERSHIP_OPERATING_MODEL,
  MICROSOFT_CREDENTIALS,
  SECTOR_AND_REGULATORY_FOOTPRINT,
  SPEAKING_AND_COMMUNITY_LEDGER,
  filterEngagementsByLens,
} from '@/data/executive-dossier'
import { STRATEGIC_THESES_2027 } from '@/data/strategic-theses'
import {
  compileQuarterlyMonographs,
  extractKeynoteDecks,
  extractTopologyAtlas,
  getSeededBlueprints,
  isDeckVaultEnabled,
  mergeBlueprintsWithPublishedPosts,
  sanitisePublicBlueprintText,
  sanitisePublicBlueprintTopics,
} from '@/lib/blueprints'
import {
  sanitisePublicBlueprintText as sanitiseHarvestedText,
  sanitisePublicBlueprintTopics as sanitiseHarvestedTopics,
} from '../../scripts/sync-public-authority-fleet.mjs'
import { GET as getBookRedirect } from '@/app/(frontend)/book/route'
import { buildLlmsFullTxt, buildLlmsTxt } from '@/lib/llms-manifest'
import { generateExecutiveDossierPdf, generateQuarterlyMonographPdf } from '@/lib/pdf-generator'
import { buildPortfolioKnowledgeGraphJsonLd } from '@/lib/seo'
import { ExecutiveDossierView } from '@/components/ExecutiveDossierView'
import { ArchitectureHubView } from '@/components/ArchitectureHubView'
import { SiteHeader } from '@/components/SiteHeader'
import { PostCard } from '@/components/PostCard'
import { formatUtcShortDate, normaliseArticleBodyHtml } from '@/lib/media-url'
import ColophonPage from '@/app/(frontend)/colophon/page'
import { extractEdgeProofTelemetry } from '@/lib/colophon'
import HomePage from '@/app/(frontend)/page'
import SlugPage from '@/app/(frontend)/[slug]/page'

function decodeLatin1(bytes: Uint8Array): string {
  let out = ''
  for (let i = 0; i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i])
  }
  return out
}

function assertCleanRoomAndNoPii(corpus: string): void {
  const lower = corpus.toLowerCase()
  const blockedEmployerA = ['ava', 'nade'].join('')
  const blockedEmployerB = ['accen', 'ture'].join('')
  const blockedPrivateRepoA = ['mvp', 'foundry'].join('')
  const blockedPrivateRepoB = ['sh', 'websites'].join('')
  const blockedPrivateSub = ['cock', 'pit.alerasoul.net'].join('')
  const blockedPhone = ['74', '74', ' 220'].join('')
  const blockedPhoneCompact = ['74', '74', '220', '223'].join('')
  const blockedPostcode = ['tw8', '0by'].join(' ')
  const blockedEmail = ['shahrad', '@alerasoul.net'].join('')
  const blockedClientA = ['mae', 'rsk'].join('')
  const blockedClientB = ['mo', 'ller'].join('')
  const blockedClientC = ['royal ', 'central'].join('')

  expect(lower).not.toContain(blockedEmployerA)
  expect(lower).not.toContain(blockedEmployerB)
  expect(lower).not.toContain(blockedPrivateRepoA)
  expect(lower).not.toContain(blockedPrivateRepoB)
  expect(lower).not.toContain(blockedPrivateSub)
  expect(lower).not.toContain(blockedPhone)
  expect(lower).not.toContain(blockedPhoneCompact)
  expect(lower).not.toContain(blockedPostcode)
  expect(lower).not.toContain('town meadow')
  expect(lower).not.toContain(blockedEmail)
  expect(lower).not.toContain(blockedClientA)
  expect(lower).not.toContain(blockedClientB)
  expect(lower).not.toContain(blockedClientC)
}

describe('2027 Executive Portfolio, Full-Reference Dossier, Blueprints, PDFs & AI Discovery', () => {
  let container: HTMLDivElement

  beforeEach(() => {
    vi.clearAllMocks()
    ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
    container = document.createElement('div')
    document.body.appendChild(container)
    delete process.env.NEXT_PUBLIC_ENABLE_DECK_VAULT
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete process.env.NEXT_PUBLIC_ENABLE_DECK_VAULT
  })

  it('encodes all 10 verified cumulative KPIs, 26 client engagements, 6 lenses, 6 theses, and 11 credentials with zero PII or employer leaks', () => {
    expect(CUMULATIVE_KPIS).toHaveLength(10)
    const values = CUMULATIVE_KPIS.map((k) => k.value)
    expect(values).toEqual(
      expect.arrayContaining([
        '£300M+',
        '£35M+',
        '100+',
        '500,000+',
        '£10B+/yr',
        '$40M–$75M+',
        '£50M–£100M+',
        '400–600+',
        '3,000–6,000+',
        '150–300+',
      ]),
    )

    expect(DOSSIER_LENSES).toHaveLength(6)
    expect(CLIENT_ENGAGEMENTS).toHaveLength(26)
    expect(STRATEGIC_THESES_2027).toHaveLength(6)
    expect(SPEAKING_AND_COMMUNITY_LEDGER.length).toBeGreaterThanOrEqual(4)
    expect(MICROSOFT_CREDENTIALS.flatMap((g) => g.credentials)).toHaveLength(11)

    const allSectors = CLIENT_ENGAGEMENTS.map((e) => e.clientSector).join(' | ')
    expect(allSectors).toContain('Global Integrated Maritime & Container Logistics Enterprise')
    expect(allSectors).toContain('Specialist UK Higher-Education Institution & Commercial Client Estates')
    assertCleanRoomAndNoPii(allSectors)

    // Every specialised lens filters cleanly to a non-empty subset
    for (const lens of DOSSIER_LENSES) {
      const subset = filterEngagementsByLens(lens.id)
      expect(subset.length).toBeGreaterThan(0)
    }

    const combinedText = JSON.stringify({
      EXECUTIVE_IDENTITY,
      CUMULATIVE_KPIS,
      CLIENT_ENGAGEMENTS,
      FLAGSHIP_TRANSFORMATIONS,
      EXECUTIVE_REMIT_PILLARS,
      SECTOR_AND_REGULATORY_FOOTPRINT,
      LEADERSHIP_OPERATING_MODEL,
      STRATEGIC_THESES_2027,
      SPEAKING_AND_COMMUNITY_LEDGER,
      blueprints: getSeededBlueprints(),
      llms: buildLlmsTxt({}),
      llmsFull: buildLlmsFullTxt({}),
      jsonLd: buildPortfolioKnowledgeGraphJsonLd(),
    })
    assertCleanRoomAndNoPii(combinedText)
    expect(combinedText).not.toMatch(/keynote/i)
    expect(combinedText).toContain('Conference')
    expect(combinedText).toContain('Microsoft Frontier Tour (ExCeL London)')
    expect(EXECUTIVE_IDENTITY.bookingPath).toBe('/book/')
    expect(FLAGSHIP_TRANSFORMATIONS).toHaveLength(4)
    expect(EXECUTIVE_REMIT_PILLARS).toHaveLength(3)
    expect(SECTOR_AND_REGULATORY_FOOTPRINT.sectors).toHaveLength(10)
    expect(LEADERSHIP_OPERATING_MODEL).toHaveLength(3)
    expect(EXECUTIVE_IDENTITY.avatarPath.endsWith('.png')).toBe(true)
    expect(EXECUTIVE_IDENTITY.portraitPath.endsWith('.png')).toBe(true)
    expect(EXECUTIVE_IDENTITY.avatarThumbPath.endsWith('.png')).toBe(true)
    expect(EXECUTIVE_IDENTITY.conferencePhotoPath.endsWith('.png')).toBe(true)
  })

  it('redirects /book/ with 302 and no-store cache headers to Microsoft 365 Bookings without exposing email in HTML', () => {
    const res = getBookRedirect()
    expect(res.status).toBe(302)
    expect(res.headers.get('cache-control')).toContain('no-store')
    const loc = res.headers.get('location') || ''
    expect(loc).toContain('https://outlook.office.com/bookwithme/user/b406914ae08f44de9e809fb5f2a6bd44')
    expect(loc).toContain('anonymous')
  })

  it('generates valid, Zero-Leak PDF 1.4 binaries for every Dossier Lens and Quarterly Monograph', () => {
    for (const lens of DOSSIER_LENSES) {
      const pdfBytes = generateExecutiveDossierPdf(lens.id)
      const text = decodeLatin1(pdfBytes)
      expect(text.startsWith('%PDF-1.4\n')).toBe(true)
      expect(text.trimEnd().endsWith('%%EOF')).toBe(true)
      expect(text).toContain('Shahrad Alerasoul')
      expect(text).toContain('\\243300M+') // £300M+ WinAnsi encoded
      expect(text).not.toMatch(/keynote/i)
      assertCleanRoomAndNoPii(text)
    }

    const monographs = compileQuarterlyMonographs([
      {
        title: 'Enterprise AI Control Plane Architecture',
        slug: 'enterprise-ai-control-plane-architecture',
        publishedAt: '2026-12-27T10:29:06Z',
        excerpt: 'Deterministic governance across Microsoft Foundry and Entra ID.',
        githubRepoUrl: 'https://github.com/ShahradGH/enterprise-agent-identity-graph',
      },
    ])
    expect(monographs.length).toBeGreaterThanOrEqual(1)
    expect(monographs[0].slug).toBe('2026-q4')

    const monoBytes = generateQuarterlyMonographPdf(monographs[0])
    const monoText = decodeLatin1(monoBytes)
    expect(monoText.startsWith('%PDF-1.4\n')).toBe(true)
    expect(monoText.trimEnd().endsWith('%%EOF')).toBe(true)
    expect(monoText).toContain('Q4 2026 Executive Architecture Compendium')
    assertCleanRoomAndNoPii(monoText)
  })

  it('respects NEXT_PUBLIC_ENABLE_DECK_VAULT feature toggle and merges live D1 posts into blueprints & topologies', () => {
    expect(isDeckVaultEnabled()).toBe(true)
    process.env.NEXT_PUBLIC_ENABLE_DECK_VAULT = 'false'
    expect(isDeckVaultEnabled()).toBe(false)

    const samplePosts = [
      {
        title: 'Authority Before Capability',
        slug: 'authority-before-capability-enterprise-agent-identity-graph',
        publishedAt: '2026-11-22T12:18:28Z',
        excerpt: 'Enterprise agent identity governance.',
        githubRepoUrl: 'https://github.com/ShahradGH/enterprise-agent-identity-graph',
        featuredImage: { filename: 'agent-graph-stencil.png', alt: 'Agent Graph Stencil' },
        keynoteDeckUrl: '/api/media/file/agent-graph-deck.pdf',
      },
      {
        title: 'New 2027 Sovereign Blueprint',
        slug: 'new-2027-sovereign-blueprint',
        publishedAt: '2027-01-10T08:00:00Z',
        excerpt: 'Fresh 2027 public authority repo.',
        githubRepoUrl: 'https://github.com/ShahradGH/az-2027-fresh-blueprint',
        featuredImage: { filename: 'fresh-stencil.png', alt: 'Fresh Stencil' },
      },
    ]

    const merged = mergeBlueprintsWithPublishedPosts(samplePosts)
    expect(merged.find((b) => b.repoName === 'enterprise-agent-identity-graph')?.stencilImageUrl).toBe(
      '/api/media/file/agent-graph-stencil.png',
    )
    expect(merged.some((b) => b.repoName === 'az-2027-fresh-blueprint')).toBe(true)

    const topologies = extractTopologyAtlas(merged, samplePosts)
    expect(topologies.length).toBeGreaterThanOrEqual(merged.length)

    // Non-technical personal & psychology posts must never pollute the Dark Azure Topology Atlas;
    // personal Field Notes must not be bundled into Quarterly Architecture Monographs
    const mixedPosts = [
      ...samplePosts,
      {
        title: 'Sunk-Cost Boardrooms',
        slug: 'sunk-cost-boardrooms',
        publishedAt: '2026-12-20T09:45:00Z',
        excerpt: 'Executive decision trade-offs.',
        featuredImage: { filename: 'exec-diagram-sunk-cost.png', alt: 'Boardroom' },
        categories: [{ id: 3, name: 'Business & Executive Psychology', slug: 'psychology' }],
      },
      {
        title: 'Twenty Years From Physical Racks',
        slug: 'twenty-years-physical-racks',
        publishedAt: '2026-12-18T10:15:00Z',
        excerpt: 'Career craft reflection.',
        featuredImage: { filename: 'field-note-racks-cover.jpg', alt: 'Field Note' },
        categories: [{ id: 2, name: 'Field Notes & Career Craft', slug: 'personal' }],
      },
    ]
    const filteredTopologies = extractTopologyAtlas(merged, mixedPosts)
    expect(filteredTopologies.some((t) => t.articlePath === '/sunk-cost-boardrooms/')).toBe(false)
    expect(filteredTopologies.some((t) => t.articlePath === '/twenty-years-physical-racks/')).toBe(false)

    const filteredMonographs = compileQuarterlyMonographs(mixedPosts)
    const q4Posts = filteredMonographs.find((m) => m.slug === '2026-q4')?.posts || []
    expect(q4Posts.some((p) => p.slug === 'twenty-years-physical-racks')).toBe(false)
    expect(q4Posts.some((p) => p.slug === 'sunk-cost-boardrooms')).toBe(true)

    const llmsOut = buildLlmsTxt({ posts: mixedPosts })
    expect(llmsOut).toContain('/journal/')
    expect(llmsOut).toContain('/category/enterprise-architecture/')
    expect(llmsOut).toContain('/category/ai-governance/')
    expect(llmsOut).toContain('/category/psychology/')
    expect(llmsOut).toContain('/category/personal/')
    expect(llmsOut).toContain('## Recent Published Advisories & Essays')

    const decks = extractKeynoteDecks(samplePosts)
    expect(decks).toHaveLength(1)
    expect(decks[0].deckPdfUrl).toBe('/api/media/file/agent-graph-deck.pdf')
  })

  it('renders interactive ExecutiveDossierView with live lens switching and embedded speaking ledger', async () => {
    const root = createRoot(container)
    await act(async () => {
      root.render(React.createElement(ExecutiveDossierView, { initialLens: 'all' }))
    })

    expect(container.textContent).toContain('Showing 26 of 26 Client Programmes')
    expect(container.textContent).toContain('How I Lead & Govern')
    expect(container.textContent).toContain('Book a Calendar Slot')
    expect(container.textContent).toContain('Microsoft Frontier Tour (ExCeL London)')
    expect(container.textContent).toContain('£300M+')
    expect(container.textContent).not.toMatch(/keynote/i)
    expect(container.innerHTML).toContain(EXECUTIVE_IDENTITY.conferencePhotoPath)
    expect(container.innerHTML).not.toMatch(/keynote/i)

    const aiTab = Array.from(container.querySelectorAll('button[role="tab"]')).find((btn) =>
      btn.textContent?.includes('Enterprise AI & Data'),
    ) as HTMLButtonElement | undefined
    expect(aiTab).toBeTruthy()

    await act(async () => {
      aiTab!.click()
    })

    expect(container.textContent).not.toContain('Showing 26 of 26 Client Programmes')
    expect(container.textContent).toContain('Download Enterprise AI & Data PDF')

    await act(async () => {
      root.unmount()
    })
  })

  it('renders streamlined ArchitectureHubView tabs, hides empty decks, and supports inline blueprint diagram zoom', async () => {
    const blueprints = getSeededBlueprints()
    const topologies = extractTopologyAtlas(blueprints, [])
    const monographs = compileQuarterlyMonographs([])
    const verificationSummary = {
      lastSyncedUtc: '2026-12-31T09:45:00Z',
      totalPublicRepos: blueprints.length,
      passingTestSuitesPercent: 100,
      kqlBackedCount: 12,
      sbomStandard: 'CycloneDX / Clean-Room MIT',
      pqcBaseline: 'Hybrid PQC & Zero-Leak Certified',
    }

    const root = createRoot(container)
    await act(async () => {
      root.render(
        React.createElement(ArchitectureHubView, {
          initialTab: 'blueprints',
          blueprints,
          topologies,
          monographs,
          decks: [],
          deckVaultEnabled: true,
          verificationSummary,
        }),
      )
    })

    expect(container.textContent).toContain('6-Pillar Blueprints')
    expect(container.textContent).toContain('Quarterly Monographs')
    expect(container.textContent).not.toMatch(/bicep/i)
    // Duplicate topology tab and empty 16:9 deck tab are hidden by default on /architecture/
    expect(container.textContent).not.toContain('Dark Azure Topology Atlas')
    expect(container.textContent).not.toContain('16:9 Executive Decks')

    // Clicking a blueprint visual header opens the inline topology lightbox zoom dialog
    const zoomBtn = container.querySelector('.sov-visual-bp-zoom-btn') as HTMLButtonElement | null
    expect(zoomBtn).toBeTruthy()
    await act(async () => {
      zoomBtn!.click()
    })
    expect(container.querySelector('[role="dialog"]')).toBeTruthy()

    // Direct /topologies/ route still renders topology view cleanly
    await act(async () => {
      root.render(
        React.createElement(ArchitectureHubView, {
          initialTab: 'topologies',
          blueprints,
          topologies,
          monographs,
          decks: [],
          deckVaultEnabled: false,
          verificationSummary,
        }),
      )
    })
    expect(container.textContent).toContain('Dark Azure Topology Atlas')

    await act(async () => {
      root.unmount()
    })
  })

  it('renders SiteHeader mobile menu drawer cleanly when toggled', async () => {
    const root = createRoot(container)
    await act(async () => {
      root.render(React.createElement(SiteHeader))
    })

    expect(container.querySelector('.sov-mobile-drawer')).toBeNull()
    const toggleBtn = container.querySelector('.sov-mobile-menu-btn') as HTMLButtonElement | null
    expect(toggleBtn).toBeTruthy()

    await act(async () => {
      toggleBtn!.click()
    })

    expect(container.querySelector('.sov-mobile-drawer')).toBeTruthy()
    expect(container.textContent).toContain('Book a Calendar Slot')

    await act(async () => {
      root.unmount()
    })
  })

  it('renders article-scoped own-voice audio player strictly when audioBriefingUrl is set', async () => {
    mocks.getPayloadMock.mockResolvedValue({
      find: vi.fn(async ({ collection }: { collection: string }) => {
        if (collection === 'posts') {
          return {
            docs: [
              {
                id: 99,
                title: 'Voice Briefed Advisory',
                slug: 'voice-briefed-advisory',
                status: 'published',
                publishedAt: '2026-12-31T08:00:00Z',
                legacyHtml: '<h1>Voice Briefed Advisory</h1><h1>Subheading</h1><p>Deterministic control plane prose.</p>',
                strategicThesis: 'agentic-identity-governance',
                audioBriefingUrl: '/api/media/file/shahrad-voice-briefing.mp3',
                audioDurationSeconds: 185,
                categories: [],
                tags: [],
              },
            ],
          }
        }
        return { docs: [] }
      }),
    })

    const el = await SlugPage({ params: Promise.resolve({ slug: 'voice-briefed-advisory' }) })
    const root = createRoot(container)
    await act(async () => {
      root.render(el)
    })

    expect(container.querySelector('audio')?.getAttribute('src')).toBe(
      '/api/media/file/shahrad-voice-briefing.mp3',
    )
    expect(container.textContent).toContain("Executive Audio Briefing (Author's Voice)")
    expect(container.textContent).toContain('3 min listen')
    expect(container.querySelector('.sov-article-byline')).toBeTruthy()
    expect(container.textContent).toContain('20-Year Dossier')
    expect(container.textContent).toContain('Book a Slot')
    expect(container.querySelectorAll('h1').length).toBe(1)
    expect(container.textContent).toContain('2027 Thesis I:')
    expect(container.querySelector('.sov-sticky-readbar')).toBeTruthy()

    await act(async () => {
      root.unmount()
    })
  })

  it('normalises embedded article H1 headings, formats card dates cleanly, and renders category SVG fallbacks', async () => {
    expect(formatUtcShortDate('2026-11-15T09:45:00Z')).toBe('15 November 2026')
    const cleaned = normaliseArticleBodyHtml(
      '<h1>Duplicate Title</h1><h1>Real Section</h1><p>Body text.</p>',
      'Duplicate Title',
    )
    expect(cleaned).not.toMatch(/<h1/i)
    expect(cleaned).not.toContain('Duplicate Title')
    expect(cleaned).toContain('<h2>Real Section</h2>')

    const root = createRoot(container)
    await act(async () => {
      root.render(
        React.createElement(PostCard, {
          post: {
            id: 501,
            title: 'Consensus Theatre in Enterprise Transformation',
            slug: 'consensus-theatre',
            publishedAt: '2026-11-15T09:45:00Z',
            excerpt: 'When alignment masks diffusion of responsibility.',
            categories: [{ id: 3, name: 'Business & Executive Psychology', slug: 'psychology' }],
            featuredImage: null,
          },
        }),
      )
    })

    expect(container.textContent).toContain('15 November 2026')
    expect(container.textContent).not.toContain('09:45 UTC')
    expect(container.querySelector('svg.sov-card-svg-thumb')).toBeTruthy()
    expect(container.textContent).toContain('EXECUTIVE & BUSINESS DECISION LENS')
    expect(container.textContent).toContain('Advisory Essay')

    await act(async () => {
      root.render(
        React.createElement(PostCard, {
          post: {
            id: 502,
            title: 'AI Gateway FinOps Semantic Cache',
            slug: 'ai-gateway-finops',
            publishedAt: '2026-12-01T07:45:00Z',
            excerpt: 'Token governance in APIM and Foundry.',
            githubRepoUrl: 'https://github.com/ShahradGH/ai-gateway-finops-semantic-cache',
            categories: [{ id: 4, name: 'Enterprise AI & Agentic Systems', slug: 'ai-governance' }],
            featuredImage: null,
          },
        }),
      )
    })
    expect(container.textContent).toContain('MIT Repo + KQL')
    expect(container.textContent).toContain('ENTERPRISE AI & AGENTIC SYSTEMS')

    await act(async () => {
      root.unmount()
    })
  })

  it('renders HomePage portfolio overview and ColophonPage live edge telemetry cleanly', async () => {
    mocks.getPayloadMock.mockResolvedValue({
      find: vi.fn(async ({ collection }: { collection: string }) => {
        if (collection === 'posts') {
          return {
            docs: [],
            totalDocs: 0,
            totalPages: 1,
            page: 1,
            hasPrevPage: false,
            hasNextPage: false,
          }
        }
        return { docs: [] }
      }),
    })

    const homeEl = await HomePage({ searchParams: Promise.resolve({}) })
    const root = createRoot(container)
    await act(async () => {
      root.render(homeEl)
    })

    expect(container.textContent).toContain('£300M+')
    expect(container.textContent).toContain('Selected Enterprise Transformations')
    expect(container.textContent).toContain('Executive Remit & Regulated Sector Footprint')
    expect(container.textContent).toContain('Book a Calendar Slot')
    expect(container.textContent).toContain('2027 Strategic Architecture Theses')
    expect(container.textContent).toContain('Featured 6-Pillar Reference Blueprints')
    expect(container.textContent).toContain('From the Architecture & Executive Journal')
    expect(container.textContent).not.toMatch(/bicep/i)
    expect(container.textContent).not.toMatch(/keynote/i)
    expect(container.innerHTML).toContain(EXECUTIVE_IDENTITY.conferencePhotoPath)
    expect(container.innerHTML).not.toMatch(/keynote/i)

    mocks.headersMock.mockResolvedValue(
      new Headers({ 'cf-ray': '8f123abc-LHR', 'cf-ipcountry': 'GB', 'x-forwarded-proto': 'https' }),
    )
    const proof = extractEdgeProofTelemetry((name) =>
      name === 'cf-ray' ? '8f123abc-LHR' : name === 'cf-ipcountry' ? 'GB' : 'https',
    )
    expect(proof.servingColo).toBe('LHR')

    const colophonEl = await ColophonPage()
    await act(async () => {
      root.render(colophonEl)
    })
    expect(container.textContent).toContain('LHR')
    expect(container.textContent).toContain('4-Target Cloud Exit Vault')

    await act(async () => {
      root.unmount()
    })
  })

  it('curates a balanced 4-pillar 2x2 showcase in HomePage Beat 7 across all 4 categories', async () => {
    mocks.getPayloadMock.mockResolvedValue({
      find: vi.fn(async ({ collection }: { collection: string }) => {
        if (collection === 'posts') {
          return {
            docs: [
              {
                id: 101,
                title: 'Cloud Pillar Post',
                slug: 'cloud-pillar-post',
                publishedAt: '2027-01-01T08:00:00Z',
                categories: [{ id: 1, name: 'Cloud & Platform Architecture', slug: 'enterprise-architecture' }],
              },
              {
                id: 102,
                title: 'Cloud Pillar Second Post',
                slug: 'cloud-pillar-second',
                publishedAt: '2026-12-31T08:00:00Z',
                categories: [{ id: 1, name: 'Cloud & Platform Architecture', slug: 'enterprise-architecture' }],
              },
              {
                id: 103,
                title: 'AI Pillar Post',
                slug: 'ai-pillar-post',
                publishedAt: '2026-12-28T08:00:00Z',
                categories: [{ id: 4, name: 'Enterprise AI & Agentic Systems', slug: 'ai-governance' }],
              },
              {
                id: 104,
                title: 'Psychology Pillar Post',
                slug: 'psychology-pillar-post',
                publishedAt: '2026-12-27T09:45:00Z',
                categories: [{ id: 3, name: 'Business & Executive Psychology', slug: 'psychology' }],
              },
              {
                id: 105,
                title: 'Field Notes Pillar Post',
                slug: 'field-notes-pillar-post',
                publishedAt: '2026-12-20T10:15:00Z',
                categories: [{ id: 2, name: 'Field Notes & Career Craft', slug: 'personal' }],
              },
            ],
            totalDocs: 5,
            totalPages: 1,
            page: 1,
            hasPrevPage: false,
            hasNextPage: false,
          }
        }
        return { docs: [] }
      }),
    })

    const homeEl = await HomePage({ searchParams: Promise.resolve({}) })
    const root = createRoot(container)
    await act(async () => {
      root.render(homeEl)
    })

    const grid = container.querySelector('.sov-post-grid-4')
    expect(grid).toBeTruthy()
    expect(grid?.textContent).toContain('Cloud Pillar Post')
    expect(grid?.textContent).toContain('AI Pillar Post')
    expect(grid?.textContent).toContain('Psychology Pillar Post')
    expect(grid?.textContent).toContain('Field Notes Pillar Post')
    expect(grid?.textContent).not.toContain('Cloud Pillar Second Post')

    await act(async () => {
      root.unmount()
    })
  })

  it('deterministically sanitises harvested blueprint text and topics across runtime and sync script', () => {
    const legacyText = '013-Production PowerShell 7, Bicep IaC, Terraform, Keynote briefing'
    const expectedText = 'Production PowerShell 7, Policy-as-Code, Microsoft Graph v2.x, Executive Briefing briefing'
    expect(sanitisePublicBlueprintText(legacyText)).toBe(expectedText)
    expect(sanitiseHarvestedText(legacyText)).toBe(expectedText)

    const legacyTopics = ['azure-landing-zones', 'bicep', 'terraform', 'keynote', 'gitops', '013-internal']
    const expectedTopics = ['azure-landing-zones', 'policy-as-code', 'gitops']
    expect(sanitisePublicBlueprintTopics(legacyTopics)).toEqual(expectedTopics)
    expect(sanitiseHarvestedTopics(legacyTopics)).toEqual(expectedTopics)

    const blueprints = getSeededBlueprints()
    expect(blueprints.length).toBeGreaterThanOrEqual(15)
    for (const bp of blueprints) {
      const visible = `${bp.title} ${bp.problemStatement} ${bp.architecturalConviction} ${bp.topics.join(' ')}`
      expect(visible).not.toMatch(/\bbicep\b|\bterraform\b|\bkeynote\b/i)
    }
  })
})
