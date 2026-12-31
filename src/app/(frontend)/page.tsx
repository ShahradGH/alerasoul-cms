import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import Link from 'next/link'
import React from 'react'
import { PostCard, type PostCardDoc } from '@/components/PostCard'
import { StrategicThesesAccordion } from '@/components/StrategicThesesAccordion'
import { CUMULATIVE_KPIS, EXECUTIVE_IDENTITY } from '@/data/executive-dossier'
import {
  getVerificationLedgerSummary,
  mergeBlueprintsWithPublishedPosts,
  type PublishedPostLike,
} from '@/lib/blueprints'
import { buildPortfolioKnowledgeGraphJsonLd } from '@/lib/seo'

export const dynamic = 'force-dynamic'

function CompactBlueprintVisual({ title, domain }: { title: string; domain: string }) {
  return (
    <svg
      viewBox="0 0 480 200"
      role="img"
      aria-label={`Dark Azure architectural topology for ${title}`}
      className="sov-bp-visual-svg"
    >
      <rect width="480" height="200" fill="#070e20" />
      <circle cx="420" cy="36" r="90" fill="rgba(0,168,232,0.12)" />
      <rect x="24" y="54" width="118" height="72" rx="8" fill="#0f172a" stroke="#00a8e8" strokeWidth="1.2" />
      <text x="38" y="84" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
        Identity Gate
      </text>
      <text x="38" y="104" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Entra · Policy
      </text>

      <line x1="142" y1="90" x2="181" y2="90" stroke="#38bdf8" strokeWidth="1.6" />
      <rect x="181" y="54" width="118" height="72" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
      <text x="195" y="84" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
        Control Plane
      </text>
      <text x="195" y="104" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Graph · Bicep
      </text>

      <line x1="299" y1="90" x2="338" y2="90" stroke="#10b981" strokeWidth="1.6" />
      <rect x="338" y="54" width="118" height="72" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
      <text x="352" y="84" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
        Verified Proof
      </text>
      <text x="352" y="104" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Pester · KQL
      </text>

      <text x="24" y="34" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        6-PILLAR CLEAN-ROOM // {domain.toUpperCase()}
      </text>
      <text x="24" y="168" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        MIT · Hybrid PQC Ready · Deterministic CI
      </text>
    </svg>
  )
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; s?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, Number.parseInt(sp.page || '1', 10) || 1)
  const searchQuery = String(sp.s || '').trim().slice(0, 120)
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://alerasoul.net').replace(/\/$/, '')
  const payload = await getPayload({ config: configPromise })

  const where: Where = searchQuery
    ? {
        and: [
          { status: { equals: 'published' } },
          {
            or: [
              { title: { contains: searchQuery } },
              { excerpt: { contains: searchQuery } },
              { slug: { contains: searchQuery } },
            ],
          },
        ],
      }
    : { status: { equals: 'published' } }

  const [postsRes, catsRes] = await Promise.all([
    payload.find({
      collection: 'posts',
      where,
      sort: '-publishedAt',
      limit: 12,
      page,
      depth: 1,
    }),
    payload.find({
      collection: 'categories',
      limit: 20,
      sort: 'name',
    }),
  ])

  const posts = postsRes.docs as unknown as PostCardDoc[]
  const knowledgeGraphJsonLd = buildPortfolioKnowledgeGraphJsonLd(siteUrl)

  // Preserve direct ?s= search and ?page= pagination URLs seamlessly
  if (searchQuery || page > 1) {
    const pageHref = (targetPage: number) =>
      searchQuery
        ? `/?page=${targetPage}&s=${encodeURIComponent(searchQuery)}`
        : `/?page=${targetPage}`

    return (
      <>
        <header className="sov-page-intro">
          <div className="sov-section-eyebrow">Architecture &amp; Executive Advisory Journal</div>
          <h1>Search &amp; Archive</h1>
        </header>

        <form method="GET" action="/" className="sov-search-bar" role="search" aria-label="Search Advisories">
          <input
            type="search"
            name="s"
            defaultValue={searchQuery}
            placeholder="Search advisories (e.g. Azure, Entra, KQL, Control Plane)..."
            aria-label="Search advisories"
            maxLength={120}
          />
          <button type="submit" className="sov-search-btn">
            Search
          </button>
          {searchQuery && (
            <Link href="/journal/" className="sov-pill">
              Clear
            </Link>
          )}
        </form>

        <div className="sov-filter-bar" aria-label="Category Filters">
          <Link href="/journal/" className="sov-pill">
            All Advisories
          </Link>
          {catsRes.docs.map((cat) => (
            <Link key={String(cat.id)} href={`/category/${cat.slug}/`} className="sov-pill">
              {cat.name}
            </Link>
          ))}
        </div>

        {searchQuery && (
          <p style={{ color: 'var(--sov-text-muted)', marginBottom: '20px' }}>
            Found <strong>{postsRes.totalDocs}</strong> matching{' '}
            {postsRes.totalDocs === 1 ? 'advisory' : 'advisories'} for <code>{searchQuery}</code>.
          </p>
        )}

        {posts.length === 0 ? (
          <p style={{ color: 'var(--sov-text-muted)' }}>
            No published advisories matched &ldquo;{searchQuery}&rdquo;.
          </p>
        ) : (
          <section className="sov-post-grid">
            {posts.map((post) => (
              <PostCard key={String(post.id)} post={post} />
            ))}
          </section>
        )}

        {postsRes.totalPages > 1 && (
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '36px' }}>
            {postsRes.hasPrevPage && (
              <Link href={pageHref(page - 1)} className="sov-pill">
                &larr; Newer
              </Link>
            )}
            <span className="sov-pill active">
              Page {postsRes.page} of {postsRes.totalPages}
            </span>
            {postsRes.hasNextPage && (
              <Link href={pageHref(page + 1)} className="sov-pill">
                Older &rarr;
              </Link>
            )}
          </div>
        )}
      </>
    )
  }

  const headlineKpis = CUMULATIVE_KPIS.slice(0, 4)
  const blueprints = mergeBlueprintsWithPublishedPosts(postsRes.docs as unknown as PublishedPostLike[])
  const featuredBlueprints = blueprints.slice(0, 3)
  const latestPosts = posts.slice(0, 3)
  const verification = getVerificationLedgerSummary(blueprints)

  return (
    <div className="sov-portfolio-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(knowledgeGraphJsonLd) }}
      />

      {/* BEAT 1: Asymmetric Split Portrait Hero */}
      <section className="sov-split-hero" aria-label="Executive Introduction">
        <div className="sov-split-hero-copy">
          <div className="sov-hero-eyebrow">{EXECUTIVE_IDENTITY.locationRemit}</div>
          <h1 className="sov-display-h1">
            Architecting the cloud, AI &amp; security foundations behind <span>£300M+</span> enterprise estates.
          </h1>
          <p className="sov-hero-lead">
            I&apos;m <strong>Shahrad Alerasoul</strong> — a Principal Cloud, Platform &amp; Enterprise AI
            Architecture Leader with 20 years of hands-on design authority across 100+ organisations in the UK,
            EMEA, and GCC.
          </p>
          <div className="sov-hero-actions">
            <Link href="/dossier/" className="sov-btn-primary sov-btn-lg">
              Explore 20-Year Executive Dossier &rarr;
            </Link>
            <Link href="/architecture/" className="sov-inline-link sov-inline-link-lg">
              Inspect 6-Pillar Blueprints &rarr;
            </Link>
          </div>
        </div>

        <div className="sov-split-hero-portrait">
          <div className="sov-portrait-frame">
            <img
              src={EXECUTIVE_IDENTITY.portraitPath}
              alt={`${EXECUTIVE_IDENTITY.name} — ${EXECUTIVE_IDENTITY.headline}`}
              width={400}
              height={500}
              className="sov-hero-portrait-img"
            />
            <div className="sov-portrait-chip">
              <span className="sov-status-dot" aria-hidden="true" />
              <span>Conference Speaker &middot; 20 Years Cloud &amp; AI Authority</span>
            </div>
          </div>
        </div>
      </section>

      {/* BEAT 2: Borderless Typographic Impact Ribbon */}
      <section className="sov-impact-ribbon-wrap" aria-label="20-Year Cumulative Executive Impact">
        <div className="sov-impact-ribbon">
          {headlineKpis.map((kpi) => (
            <div key={kpi.id} className="sov-ribbon-stat">
              <div className="sov-ribbon-value">{kpi.value}</div>
              <div className="sov-ribbon-label">{kpi.label}</div>
            </div>
          ))}
        </div>
        <div className="sov-ribbon-foot">
          <span>
            Including <strong>£10B+/yr</strong> protected enterprise operations and{' '}
            <strong>$40M–$75M+</strong> governed AI &amp; data estates.
          </span>
          <Link href="/dossier/" className="sov-inline-link">
            View all 10 metrics &amp; 26 client programmes &rarr;
          </Link>
        </div>
      </section>

      {/* BEAT 3: Interactive Editorial Thesis Accordion */}
      <section className="sov-beat-section" aria-label="2027 Strategic Architecture Theses">
        <div className="sov-beat-header">
          <div>
            <div className="sov-section-eyebrow">Living Campaigns &amp; Boardroom Convictions</div>
            <h2>2027 Strategic Architecture Theses</h2>
          </div>
          <Link href="/monographs/" className="sov-inline-link">
            Download Quarterly Monographs &rarr;
          </Link>
        </div>
        <StrategicThesesAccordion />
      </section>

      {/* BEAT 4: Conference Stage Spotlight + 3 Visual-First Flagship Blueprints */}
      <section className="sov-beat-section" aria-label="Conference Presence and Reference Blueprints">
        <div className="sov-conference-banner">
          <div className="sov-conference-media">
            <img
              src={EXECUTIVE_IDENTITY.conferencePhotoPath}
              alt="Shahrad Alerasoul speaking at an enterprise architecture conference in London"
              width={560}
              height={350}
              className="sov-conference-img"
            />
          </div>
          <div className="sov-conference-copy">
            <div className="sov-section-eyebrow">Microsoft Frontier Tour &middot; ExCeL London</div>
            <h3>Why 80% of Enterprise AI Pilots Stalled</h3>
            <p>
              Enterprise conference session to <strong>450+ enterprise leaders</strong> on moving from isolated chat
              pilots to identity-governed, deterministic multi-agent control planes across Microsoft Foundry and Graph.
            </p>
            <div className="sov-conference-links">
              <Link href="/authority-before-capability-enterprise-agent-identity-graph/" className="sov-btn-secondary">
                Read Companion Advisory &rarr;
              </Link>
              <Link href="/dossier/#speaking-community" className="sov-inline-link">
                Full Speaking &amp; Impact Ledger &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="sov-beat-header" style={{ marginTop: '56px' }}>
          <div>
            <div className="sov-section-eyebrow">
              {verification.totalPublicRepos} Verified Public MIT Authorities &middot;{' '}
              {verification.passingTestSuitesPercent}% Green CI Suites
            </div>
            <h2>Featured 6-Pillar Reference Blueprints</h2>
          </div>
          <Link href="/architecture/" className="sov-inline-link">
            Explore full catalogue &amp; topology atlas &rarr;
          </Link>
        </div>

        <div className="sov-visual-bp-grid">
          {featuredBlueprints.map((bp) => (
            <article key={bp.repoName} className="sov-visual-bp-card">
              <div className="sov-visual-bp-media">
                {bp.stencilImageUrl ? (
                  <img src={bp.stencilImageUrl} alt={bp.title} className="sov-bp-visual-img" />
                ) : (
                  <CompactBlueprintVisual title={bp.title} domain={bp.domain} />
                )}
              </div>
              <div className="sov-visual-bp-body">
                <div className="sov-card-meta">
                  <span className="sov-badge-green">{bp.attestation.verificationSuite}</span>
                  <span>{bp.language}</span>
                </div>
                <h3>{bp.title}</h3>
                <p>{bp.architecturalConviction}</p>
                <div className="sov-visual-bp-links">
                  {bp.articlePath && (
                    <Link href={bp.articlePath} className="sov-inline-link">
                      Advisory &rarr;
                    </Link>
                  )}
                  <a
                    href={bp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sov-inline-link"
                  >
                    GitHub &rarr;
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BEAT 5: Latest 3 Journal Essays + Personal Closing Handshake */}
      <section id="journal" className="sov-beat-section" aria-label="Latest Architecture Journal Essays">
        <div className="sov-beat-header">
          <div>
            <div className="sov-section-eyebrow">Selected Recent Writing</div>
            <h2>From the Architecture Journal</h2>
          </div>
          <Link href="/journal/" className="sov-inline-link">
            Browse &amp; search all {postsRes.totalDocs} advisories &rarr;
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <p style={{ color: 'var(--sov-text-muted)' }}>No published advisories available yet.</p>
        ) : (
          <div className="sov-post-grid">
            {latestPosts.map((post) => (
              <PostCard key={String(post.id)} post={post} />
            ))}
          </div>
        )}
      </section>

      <section className="sov-handshake-strip" aria-label="Direct Executive Contact">
        <img
          src={EXECUTIVE_IDENTITY.avatarThumbPath}
          alt={EXECUTIVE_IDENTITY.name}
          width={64}
          height={64}
          className="sov-handshake-avatar"
        />
        <div className="sov-handshake-copy">
          <h3>Evaluating a senior Cloud, Platform, or Enterprise AI mandate?</h3>
          <p>
            Direct, confidential executive channel covering London, the UK, and UAE/GCC — zero recruitment agencies
            or intermediaries.
          </p>
        </div>
        <Link href="/contact/?intent=executive-mandate" className="sov-btn-primary sov-btn-lg">
          Start a Conversation &rarr;
        </Link>
      </section>
    </div>
  )
}
