import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import Link from 'next/link'
import React from 'react'
import { PostCard, type PostCardDoc } from '@/components/PostCard'
import { StrategicThesesAccordion } from '@/components/StrategicThesesAccordion'
import {
  CUMULATIVE_KPIS,
  EXECUTIVE_IDENTITY,
  EXECUTIVE_REMIT_PILLARS,
  FLAGSHIP_TRANSFORMATIONS,
  SECTOR_AND_REGULATORY_FOOTPRINT,
} from '@/data/executive-dossier'
import {
  getVerificationLedgerSummary,
  mergeBlueprintsWithPublishedPosts,
  type PublishedPostLike,
} from '@/lib/blueprints'
import { filterNonEmptyCategories, type CategoryDocLike } from '@/lib/categories'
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
        PS 7.4 · Graph v2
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
  searchParams: Promise<{ page?: string; s?: string; proof?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, Number.parseInt(sp.page || '1', 10) || 1)
  const searchQuery = String(sp.s || '').trim().slice(0, 120)
  const proofFilter = sp.proof === 'repo' || sp.proof === 'essay' ? sp.proof : 'all'
  const isFilteredArchive = Boolean(searchQuery || page > 1 || proofFilter !== 'all')
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://alerasoul.net').replace(/\/$/, '')
  const payload = await getPayload({ config: configPromise })

  const clauses: Where[] = [{ status: { equals: 'published' } }]
  if (searchQuery) {
    clauses.push({
      or: [
        { title: { contains: searchQuery } },
        { excerpt: { contains: searchQuery } },
        { slug: { contains: searchQuery } },
      ],
    })
  }
  if (proofFilter === 'repo') {
    clauses.push({ githubRepoUrl: { exists: true } })
    clauses.push({ githubRepoUrl: { not_equals: '' } })
  } else if (proofFilter === 'essay') {
    clauses.push({
      or: [
        { githubRepoUrl: { exists: false } },
        { githubRepoUrl: { equals: '' } },
        { githubRepoUrl: { equals: null } },
      ],
    })
  }
  const where: Where = clauses.length === 1 ? clauses[0] : { and: clauses }

  const [postsRes, catsRes] = await Promise.all([
    payload.find({
      collection: 'posts',
      where,
      sort: '-publishedAt',
      limit: isFilteredArchive ? 12 : 30,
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

  // Preserve direct ?s= search, ?proof=, and ?page= pagination URLs seamlessly
  if (isFilteredArchive) {
    const visibleCategories = await filterNonEmptyCategories(
      payload,
      catsRes.docs as unknown as CategoryDocLike[],
    )
    const buildArchiveHref = (opts: { page?: number; s?: string; proof?: string }) => {
      const params = new URLSearchParams()
      if (opts.page && opts.page > 1) params.set('page', String(opts.page))
      if (opts.s) params.set('s', opts.s)
      if (opts.proof && opts.proof !== 'all') params.set('proof', opts.proof)
      const qs = params.toString()
      return qs ? `/?${qs}` : '/journal/'
    }
    const pageHref = (targetPage: number) =>
      buildArchiveHref({ page: targetPage, s: searchQuery, proof: proofFilter })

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
          {proofFilter !== 'all' && <input type="hidden" name="proof" value={proofFilter} />}
          <button type="submit" className="sov-search-btn">
            Search
          </button>
          {(searchQuery || proofFilter !== 'all') && (
            <Link href="/journal/" className="sov-pill">
              Clear
            </Link>
          )}
        </form>

        <div className="sov-filter-bar" aria-label="Category Filters">
          <Link href="/journal/" className="sov-pill">
            All Advisories
          </Link>
          {visibleCategories.map(({ cat, count }) => (
            <Link key={String(cat.id)} href={`/category/${cat.slug}/`} className="sov-pill">
              {cat.name}
              {count !== null ? ` (${count})` : ''}
            </Link>
          ))}
        </div>

        <div className="sov-filter-bar" aria-label="Evidence Format Filters" style={{ marginTop: '-10px' }}>
          <Link
            href={buildArchiveHref({ s: searchQuery, proof: 'all' })}
            className={`sov-pill${proofFilter === 'all' ? ' active' : ''}`}
          >
            All Formats
          </Link>
          <Link
            href={buildArchiveHref({ s: searchQuery, proof: 'repo' })}
            className={`sov-pill${proofFilter === 'repo' ? ' active' : ''}`}
          >
            Runnable Repo Attached
          </Link>
          <Link
            href={buildArchiveHref({ s: searchQuery, proof: 'essay' })}
            className={`sov-pill${proofFilter === 'essay' ? ' active' : ''}`}
          >
            Advisory Essays
          </Link>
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

  // Curate a balanced 4-pillar showcase (1 latest flagship post from each of the 4 categories)
  const postHasCategorySlug = (p: PostCardDoc, targetSlug: string) =>
    Array.isArray(p.categories) &&
    p.categories.some((c) => typeof c === 'object' && c !== null && c.slug === targetSlug)
  const pillarOrder = ['enterprise-architecture', 'ai-governance', 'psychology', 'personal'] as const
  const pickedPosts: PostCardDoc[] = []
  const pickedIds = new Set<string>()
  for (const pillarSlug of pillarOrder) {
    const match = posts.find((p) => !pickedIds.has(String(p.id)) && postHasCategorySlug(p, pillarSlug))
    if (match) {
      pickedPosts.push(match)
      pickedIds.add(String(match.id))
    }
  }
  const targetCount = Math.min(4, posts.length)
  for (const p of posts) {
    if (pickedPosts.length >= targetCount) break
    if (!pickedIds.has(String(p.id))) {
      pickedPosts.push(p)
      pickedIds.add(String(p.id))
    }
  }
  const latestPosts = pickedPosts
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
            <a
              href={EXECUTIVE_IDENTITY.bookingPath}
              target="_blank"
              rel="noopener noreferrer"
              className="sov-btn-secondary sov-btn-lg"
            >
              Book a Calendar Slot &#8599;
            </a>
            <Link href="/architecture/" className="sov-inline-link sov-inline-link-lg">
              Inspect 6-Pillar Blueprints &rarr;
            </Link>
          </div>
          <div className="sov-hero-pdf-strip">
            <Link href="/dossier/pdf/all?download=1" prefetch={false} className="sov-inline-link">
              Download Boardroom Executive Dossier (PDF) &darr;
            </Link>
            <span aria-hidden="true">&middot;</span>
            <span>6 role-tailored lenses for CTO, CIO, CISO &amp; AI mandates</span>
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

      {/* BEAT 3: Tangible Enterprise Client Proof + Live Conference Stage Presence */}
      <section className="sov-beat-section" aria-label="Selected Enterprise Transformations and Conference Presence">
        <div className="sov-beat-header">
          <div>
            <div className="sov-section-eyebrow">Verified Client Delivery Record (2006–2027)</div>
            <h2>Selected Enterprise Transformations</h2>
          </div>
          <Link href="/dossier/" className="sov-inline-link">
            Inspect all 26 client programmes &rarr;
          </Link>
        </div>

        <div className="sov-flagship-grid">
          {FLAGSHIP_TRANSFORMATIONS.map((item) => (
            <article key={item.id} className="sov-flagship-card">
              <div className="sov-flagship-top">
                <span className="sov-engagement-sector">{item.clientLabel}</span>
                <span className="sov-flagship-metric">{item.headlineMetric}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="sov-flagship-foot">
                <div className="sov-tag-list" style={{ marginBottom: 0 }}>
                  {item.proofPills.map((pill) => (
                    <span key={pill} className="sov-metric-pill">
                      {pill}
                    </span>
                  ))}
                </div>
                <Link href={item.dossierLensHref} className="sov-inline-link">
                  {item.ctaLabel} &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="sov-conference-banner" style={{ marginTop: '32px' }}>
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
      </section>

      {/* BEAT 4: Dark Contrast Band — 2027 Executive Remit & 10-Sector / Regulatory Footprint */}
      <section className="sov-spotlight-band" aria-label="2027 Executive Remit and Regulated Sector Footprint">
        <div className="sov-beat-header">
          <div>
            <div className="sov-section-eyebrow">2027 Executive Availability &amp; Assurance Reach</div>
            <h2>Executive Remit &amp; Regulated Sector Footprint</h2>
          </div>
          <a
            href={EXECUTIVE_IDENTITY.bookingPath}
            target="_blank"
            rel="noopener noreferrer"
            className="sov-btn-primary"
          >
            Book a Calendar Slot &#8599;
          </a>
        </div>

        <div className="sov-remit-grid">
          {EXECUTIVE_REMIT_PILLARS.map((pillar) => (
            <article key={pillar.id} className="sov-remit-card">
              <div className="sov-section-eyebrow">{pillar.eyebrow}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.summary}</p>
              <div className="sov-tag-list" style={{ marginBottom: 0, marginTop: 'auto' }}>
                {pillar.focusTags.map((tag) => (
                  <span key={tag} className="sov-metric-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="sov-footprint-matrix">
          <div className="sov-footprint-group">
            <div className="sov-footprint-label">10 Industries Transformed</div>
            <div className="sov-tag-list" style={{ marginBottom: 0 }}>
              {SECTOR_AND_REGULATORY_FOOTPRINT.sectors.map((sector) => (
                <span key={sector} className="sov-footprint-pill">
                  {sector}
                </span>
              ))}
            </div>
          </div>
          <div className="sov-footprint-group">
            <div className="sov-footprint-label">Sovereign &amp; Regulatory Assurance</div>
            <div className="sov-tag-list" style={{ marginBottom: 0 }}>
              {SECTOR_AND_REGULATORY_FOOTPRINT.frameworks.map((fw) => (
                <span key={fw} className="sov-badge-green">
                  {fw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BEAT 5: Featured 6-Pillar Reference Blueprints (Player-Coach Code Proof) */}
      <section className="sov-beat-section" aria-label="Featured 6-Pillar Reference Blueprints">
        <div className="sov-beat-header">
          <div>
            <div className="sov-section-eyebrow">
              {verification.totalPublicRepos} Verified Public MIT Authorities &middot;{' '}
              {verification.passingTestSuitesPercent}% Green CI Suites
            </div>
            <h2>Featured 6-Pillar Reference Blueprints</h2>
          </div>
          <Link href="/architecture/" className="sov-inline-link">
            Explore full catalogue &amp; monographs &rarr;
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

      {/* BEAT 6: 2027 Strategic Architecture Theses */}
      <section id="theses" className="sov-beat-section" aria-label="2027 Strategic Architecture Theses">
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

      {/* BEAT 7: Four-Pillar Journal Showcase (2x2) + Dual-Channel Personal Handshake */}
      <section id="journal" className="sov-beat-section" aria-label="Latest Architecture and Executive Journal Essays">
        <div className="sov-beat-header">
          <div>
            <div className="sov-section-eyebrow">Four-Pillar Editorial &amp; Technical Stream</div>
            <h2>From the Architecture &amp; Executive Journal</h2>
          </div>
          <Link href="/journal/" className="sov-inline-link">
            Browse &amp; search all {postsRes.totalDocs} advisories &rarr;
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <p style={{ color: 'var(--sov-text-muted)' }}>No published advisories available yet.</p>
        ) : (
          <div className="sov-post-grid sov-post-grid-4">
            {latestPosts.map((post) => (
              <PostCard key={String(post.id)} post={post} />
            ))}
          </div>
        )}
      </section>

      <section className="sov-handshake-strip" aria-label="Direct Executive Contact and Calendar Booking">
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
            Book a live Microsoft 365 calendar slot for direct accountability or send a confidential Turnstile-verified
            message — London, UK &amp; UAE/GCC, zero agency intermediaries.
          </p>
        </div>
        <div className="sov-handshake-actions">
          <a
            href={EXECUTIVE_IDENTITY.bookingPath}
            target="_blank"
            rel="noopener noreferrer"
            className="sov-btn-primary sov-btn-lg"
          >
            Book a Calendar Slot &#8599;
          </a>
          <Link href="/contact/?intent=executive-mandate" className="sov-btn-secondary sov-btn-lg">
            Send Verified Message &rarr;
          </Link>
        </div>
      </section>
    </div>
  )
}
