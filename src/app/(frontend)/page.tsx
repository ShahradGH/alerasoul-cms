import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import Link from 'next/link'
import React from 'react'
import { PostCard, type PostCardDoc } from '@/components/PostCard'
import { CUMULATIVE_KPIS, EXECUTIVE_IDENTITY } from '@/data/executive-dossier'
import { STRATEGIC_THESES_2027 } from '@/data/strategic-theses'
import {
  getVerificationLedgerSummary,
  mergeBlueprintsWithPublishedPosts,
  type PublishedPostLike,
} from '@/lib/blueprints'
import { buildPortfolioKnowledgeGraphJsonLd } from '@/lib/seo'

export const dynamic = 'force-dynamic'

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
  const showPortfolioOverview = !searchQuery && page === 1
  const primaryKpis = CUMULATIVE_KPIS.filter((k) => k.isPrimaryStrip)
  const blueprints = mergeBlueprintsWithPublishedPosts(postsRes.docs as unknown as PublishedPostLike[])
  const featuredBlueprints = blueprints.slice(0, 4)
  const verification = getVerificationLedgerSummary(blueprints)
  const knowledgeGraphJsonLd = buildPortfolioKnowledgeGraphJsonLd(siteUrl)

  const pageHref = (targetPage: number) =>
    searchQuery
      ? `/?page=${targetPage}&s=${encodeURIComponent(searchQuery)}`
      : `/?page=${targetPage}`

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(knowledgeGraphJsonLd) }}
      />

      <section className="sov-hero">
        <div className="sov-hero-eyebrow">
          Executive Architecture Portfolio &amp; Advisory Journal &middot; {EXECUTIVE_IDENTITY.locationRemit}
        </div>
        <h1>{EXECUTIVE_IDENTITY.headline}</h1>
        <p>{EXECUTIVE_IDENTITY.executiveSummary}</p>
        <div className="sov-cta-row">
          <Link href="/dossier/" className="sov-btn-primary">
            Explore 20-Year Executive Dossier &rarr;
          </Link>
          <Link href="/architecture/" className="sov-btn-secondary">
            6-Pillar Blueprints &amp; Topologies &rarr;
          </Link>
          <Link href="/contact/?intent=executive-mandate" className="sov-btn-secondary">
            Direct Executive Inquiry &rarr;
          </Link>
          <Link href="/monographs/" className="sov-btn-ghost">
            Quarterly Monographs
          </Link>
        </div>
      </section>

      {showPortfolioOverview && (
        <>
          <section className="sov-section-block" aria-label="20-Year Cumulative Executive Impact">
            <div className="sov-section-header">
              <div>
                <div className="sov-section-eyebrow">Verified 20-Year Career Scale (2006–2027)</div>
                <h2>Executive Impact Snapshot</h2>
              </div>
              <Link href="/dossier/" className="sov-pill">
                All 10 Metrics &amp; 26 Client Programmes &rarr;
              </Link>
            </div>
            <div className="sov-kpi-grid">
              {primaryKpis.map((kpi) => (
                <div key={kpi.id} className="sov-kpi-card">
                  <div className="sov-kpi-value">{kpi.value}</div>
                  <div className="sov-kpi-label">{kpi.label}</div>
                  <div className="sov-kpi-detail">{kpi.detail}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="sov-section-block" aria-label="2027 Flagship Strategic Theses">
            <div className="sov-section-header">
              <div>
                <div className="sov-section-eyebrow">Living Campaigns &amp; Boardroom Convictions</div>
                <h2>2027 Strategic Architecture Theses</h2>
              </div>
              <Link href="/architecture/" className="sov-pill">
                Inspect Supporting Blueprints &rarr;
              </Link>
            </div>
            <div className="sov-thesis-grid">
              {STRATEGIC_THESES_2027.map((thesis) => {
                const leadArticle = thesis.relatedArticleSlugs[0]
                return (
                  <article key={thesis.slug} className="sov-thesis-card">
                    <div className="sov-card-meta">
                      <span className="sov-cat-badge">{thesis.numeral}</span>
                    </div>
                    <h3>{thesis.title}</h3>
                    <p className="sov-thesis-hook">&ldquo;{thesis.contrarianHook}&rdquo;</p>
                    <p className="sov-thesis-summary">{thesis.executiveSummary}</p>
                    <div className="sov-tag-list" style={{ marginBottom: 0 }}>
                      {thesis.proofMetrics.map((m) => (
                        <span key={m} className="sov-metric-pill">
                          {m}
                        </span>
                      ))}
                    </div>
                    {leadArticle && (
                      <div style={{ marginTop: 'auto', paddingTop: '6px' }}>
                        <Link href={`/${leadArticle}/`} style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                          Read Flagship Advisory &rarr;
                        </Link>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>

          <section className="sov-section-block" aria-label="Featured Verified Reference Blueprints">
            <div className="sov-section-header">
              <div>
                <div className="sov-section-eyebrow">
                  {verification.totalPublicRepos} Verified Public Authorities &middot;{' '}
                  {verification.passingTestSuitesPercent}% Green CI Suites &middot; Hybrid PQC &amp; MIT Clean-Room
                </div>
                <h2>Featured 6-Pillar Reference Blueprints</h2>
              </div>
              <Link href="/architecture/" className="sov-pill">
                Full Blueprint Catalogue &amp; Topology Atlas &rarr;
              </Link>
            </div>
            <div className="sov-blueprint-grid">
              {featuredBlueprints.map((bp) => (
                <article key={bp.repoName} className="sov-blueprint-card">
                  <div className="sov-card-meta">
                    <span className="sov-badge-green">{bp.attestation.verificationSuite}</span>
                    <span>{bp.language}</span>
                  </div>
                  <h3>{bp.title}</h3>
                  <p className="sov-bp-conviction">{bp.architecturalConviction}</p>
                  <div className="sov-card-actions">
                    {bp.articlePath && (
                      <Link href={bp.articlePath} className="sov-btn-secondary">
                        Advisory &rarr;
                      </Link>
                    )}
                    <a
                      href={bp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sov-btn-primary"
                    >
                      GitHub Repo &rarr;
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      <section id="journal" className="sov-section-block" aria-label="Architecture and Executive Advisory Journal">
        <div className="sov-section-header">
          <div>
            <div className="sov-section-eyebrow">Falsifiable Engineering &amp; Field Advisories</div>
            <h2>Architecture &amp; Executive Journal</h2>
          </div>
        </div>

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
            <Link href="/" className="sov-pill">
              Clear
            </Link>
          )}
        </form>

        <div className="sov-filter-bar" aria-label="Category Filters">
          <Link href="/" className={`sov-pill${searchQuery ? '' : ' active'}`}>
            All Advisories{searchQuery ? '' : ` (${postsRes.totalDocs})`}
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
            {postsRes.totalDocs === 1 ? 'advisory' : 'advisories'} for{' '}
            <code>{searchQuery}</code>.
          </p>
        )}

        {posts.length === 0 ? (
          <p style={{ color: 'var(--sov-text-muted)' }}>
            {searchQuery
              ? `No published advisories matched "${searchQuery}".`
              : 'No published advisories available yet.'}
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
      </section>
    </>
  )
}
