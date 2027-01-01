import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import Link from 'next/link'
import type { Metadata } from 'next'
import React from 'react'
import { PostCard, type PostCardDoc } from '@/components/PostCard'
import { filterNonEmptyCategories, type CategoryDocLike } from '@/lib/categories'
import { buildSocialCardMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Architecture & Executive Advisory Journal',
  description:
    'Searchable deep-dive essays, failure-mode analyses, KQL telemetry runbooks, and enterprise AI governance advisories authored by Shahrad Alerasoul.',
  alternates: {
    canonical: 'https://alerasoul.net/journal/',
  },
  ...buildSocialCardMetadata({
    title: 'Architecture & Executive Advisory Journal — Shahrad Alerasoul',
    description:
      'Searchable deep-dive essays, failure-mode analyses, KQL telemetry runbooks, and enterprise AI governance advisories authored by Shahrad Alerasoul.',
    url: 'https://alerasoul.net/journal/',
  }),
}

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; s?: string; proof?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, Number.parseInt(sp.page || '1', 10) || 1)
  const searchQuery = String(sp.s || '').trim().slice(0, 120)
  const proofFilter = sp.proof === 'repo' || sp.proof === 'essay' ? sp.proof : 'all'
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

  const visibleCategories = await filterNonEmptyCategories(
    payload,
    catsRes.docs as unknown as CategoryDocLike[],
  )
  const posts = postsRes.docs as unknown as PostCardDoc[]
  const buildJournalHref = (opts: { page?: number; proof?: string; s?: string }) => {
    const params = new URLSearchParams()
    if (opts.page && opts.page > 1) params.set('page', String(opts.page))
    if (opts.s) params.set('s', opts.s)
    if (opts.proof && opts.proof !== 'all') params.set('proof', opts.proof)
    const qs = params.toString()
    return qs ? `/journal/?${qs}` : '/journal/'
  }
  const pageHref = (targetPage: number) =>
    buildJournalHref({ page: targetPage, s: searchQuery, proof: proofFilter })

  return (
    <div className="sov-journal-shell">
      <header className="sov-page-intro">
        <div className="sov-section-eyebrow">Falsifiable Engineering &amp; Field Advisories</div>
        <h1>Architecture &amp; Executive Journal</h1>
        <p>
          Deep-dive architectural trade-offs, deterministic verification harnesses, and enterprise cloud essays
          authored without vendor fluff.
        </p>
      </header>

      <form method="GET" action="/journal/" className="sov-search-bar" role="search" aria-label="Search Advisories">
        <input
          type="search"
          name="s"
          defaultValue={searchQuery}
          placeholder="Search advisories (e.g. Azure, Entra, KQL, FinOps, Control Plane)..."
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
        <Link href="/journal/" className={`sov-pill${searchQuery || proofFilter !== 'all' ? '' : ' active'}`}>
          All Advisories{searchQuery || proofFilter !== 'all' ? '' : ` (${postsRes.totalDocs})`}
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
          href={buildJournalHref({ s: searchQuery, proof: 'all' })}
          className={`sov-pill${proofFilter === 'all' ? ' active' : ''}`}
        >
          All Formats
        </Link>
        <Link
          href={buildJournalHref({ s: searchQuery, proof: 'repo' })}
          className={`sov-pill${proofFilter === 'repo' ? ' active' : ''}`}
        >
          Runnable Repo Attached
        </Link>
        <Link
          href={buildJournalHref({ s: searchQuery, proof: 'essay' })}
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
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '40px' }}>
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
    </div>
  )
}
