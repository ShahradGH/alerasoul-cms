import configPromise from '@payload-config'
import { getPayload } from 'payload'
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
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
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

  const postsRes = await payload.find({
    collection: 'posts',
    where: {
      and: [
        { status: { equals: 'published' } },
        { categories: { equals: category.id } },
      ],
    },
    sort: '-publishedAt',
    limit: 50,
    depth: 1,
  })

  const posts = postsRes.docs as unknown as PostCardDoc[]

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
