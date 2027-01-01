import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { PostCard, type PostCardDoc } from '@/components/PostCard'
import { buildSocialCardMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const catRes = await payload.find({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const category = catRes.docs[0]
  if (!category) {
    return { title: 'Category Not Found' }
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://alerasoul.net').replace(/\/$/, '')
  const canonicalUrl = `${siteUrl}/category/${category.slug}/`
  const title = `${category.name} — Architecture Journal`
  const description =
    category.description ||
    `Published enterprise architecture advisories and technical field notes in ${category.name} by Shahrad Alerasoul.`

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    ...buildSocialCardMetadata({ title, description, url: canonicalUrl }),
  }
}

export default async function CategoryArchivePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ proof?: string }>
}) {
  const { slug } = await params
  const sp = await searchParams
  const proofFilter = sp?.proof === 'repo' || sp?.proof === 'essay' ? sp.proof : 'all'
  const payload = await getPayload({ config: configPromise })

  const catRes = await payload.find({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const category = catRes.docs[0]
  if (!category) {
    notFound()
  }

  const clauses: Where[] = [
    { status: { equals: 'published' } },
    { categories: { equals: category.id } },
  ]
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

  const postsRes = await payload.find({
    collection: 'posts',
    where: { and: clauses },
    sort: '-publishedAt',
    limit: 50,
    depth: 1,
  })

  const posts = postsRes.docs as unknown as PostCardDoc[]
  const baseHref = `/category/${category.slug}/`

  return (
    <>
      <header className="sov-page-intro">
        <div className="sov-section-eyebrow">Category Archive</div>
        <h1>{category.name}</h1>
        {category.description && <p>{category.description}</p>}
      </header>

      <div className="sov-filter-bar">
        <Link href="/journal/" className="sov-pill">
          &larr; All Advisories
        </Link>
        <span className="sov-pill active">
          {category.name} ({posts.length})
        </span>
      </div>

      <div className="sov-filter-bar" aria-label="Evidence Format Filters" style={{ marginTop: '-10px' }}>
        <Link href={baseHref} className={`sov-pill${proofFilter === 'all' ? ' active' : ''}`}>
          All Formats
        </Link>
        <Link href={`${baseHref}?proof=repo`} className={`sov-pill${proofFilter === 'repo' ? ' active' : ''}`}>
          Runnable Repo Attached
        </Link>
        <Link href={`${baseHref}?proof=essay`} className={`sov-pill${proofFilter === 'essay' ? ' active' : ''}`}>
          Advisory Essays
        </Link>
      </div>

      {posts.length === 0 ? (
        <p style={{ color: 'var(--sov-text-muted)' }}>
          No published articles in {category.name} yet. Check back soon or subscribe via{' '}
          <Link href="/feed/" prefetch={false}>
            RSS
          </Link>
          .
        </p>
      ) : (
        <section className="sov-post-grid">
          {posts.map((post) => (
            <PostCard key={String(post.id)} post={post} />
          ))}
        </section>
      )}
    </>
  )
}
