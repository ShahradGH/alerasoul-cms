import configPromise from '@payload-config'
import { getPayload } from 'payload'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import React from 'react'
import {
  formatUtcEditorialDate,
  normaliseArticleBodyHtml,
  resolveMediaPublicUrl,
  type MediaLike,
} from '@/lib/media-url'
import { renderLexicalToHtml } from '@/lib/lexical-render'
import { slugifyTag } from '@/lib/tags'
import { computeReadingMetrics } from '@/lib/zero-leak'
import { ShareAndAuthor } from '@/components/ShareAndAuthor'
import { ArticleStickyBar } from '@/components/ArticleStickyBar'
import { PostCard, type PostCardDoc } from '@/components/PostCard'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'
import { STRATEGIC_THESES_2027 } from '@/data/strategic-theses'
import { isDeckVaultEnabled } from '@/lib/blueprints'
import { DEFAULT_OG_IMAGE_ALT, DEFAULT_OG_IMAGE_URL } from '@/lib/seo'
import type { Category } from '@/payload-types'

export const dynamic = 'force-dynamic'

function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://alerasoul.net').replace(/\/$/, '')
}

function toAbsoluteUrl(pathOrUrl: string | null | undefined, siteUrl: string): string | undefined {
  if (!pathOrUrl) return undefined
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  return `${siteUrl}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const siteUrl = getSiteUrl()

  const postRes = await payload.find({
    collection: 'posts',
    where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
    limit: 1,
    depth: 1,
  })
  const post = postRes.docs[0]
  if (post) {
    const title = post.seo?.metaTitle || post.title
    const description = post.seo?.metaDescription || post.excerpt || undefined
    const canonicalUrl = `${siteUrl}/${post.slug}/`
    const featuredUrl = resolveMediaPublicUrl(post.featuredImage as MediaLike | null)
    const featuredAbsUrl = toAbsoluteUrl(featuredUrl, siteUrl)
    const ogImageUrl = featuredAbsUrl || DEFAULT_OG_IMAGE_URL

    return {
      title,
      description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: 'article',
        publishedTime: post.publishedAt || post.createdAt || undefined,
        modifiedTime: post.updatedAt || undefined,
        authors: ['Shahrad Alerasoul'],
        images: [
          featuredAbsUrl
            ? { url: featuredAbsUrl, alt: title }
            : { url: ogImageUrl, width: 1200, height: 630, alt: DEFAULT_OG_IMAGE_ALT },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [ogImageUrl],
      },
    }
  }

  const pageRes = await payload.find({
    collection: 'pages',
    where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
    limit: 1,
  })
  const pg = pageRes.docs[0]
  if (pg) {
    const title = pg.seo?.metaTitle || pg.title
    const description = pg.seo?.metaDescription || undefined
    const canonicalUrl = `${siteUrl}/${pg.slug}/`
    return {
      title,
      description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: 'website',
        images: [{ url: DEFAULT_OG_IMAGE_URL, width: 1200, height: 630, alt: DEFAULT_OG_IMAGE_ALT }],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [DEFAULT_OG_IMAGE_URL],
      },
    }
  }

  return { title: 'Not Found' }
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const siteUrl = getSiteUrl()

  // 1. Check Published Posts (/%postname%/)
  const postRes = await payload.find({
    collection: 'posts',
    where: {
      and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
    },
    limit: 1,
    depth: 1,
  })
  const post = postRes.docs[0]

  if (post) {
    const rawHtmlBody = post.legacyHtml || renderLexicalToHtml(post.content)
    const htmlBody = normaliseArticleBodyHtml(rawHtmlBody, post.title)
    const { wordCount, readingTimeMinutes } = computeReadingMetrics(htmlBody)
    const finalReadingMins = post.readingTimeMinutes || readingTimeMinutes
    const formattedDate = formatUtcEditorialDate(post.publishedAt || post.createdAt)
    const featuredUrl = resolveMediaPublicUrl(post.featuredImage as MediaLike | null)
    const categories = Array.isArray(post.categories)
      ? post.categories.filter((c): c is Category => typeof c === 'object' && c !== null)
      : []
    const tags = Array.isArray(post.tags)
      ? post.tags.filter((t): t is { tag: string; id?: string | null } => Boolean(t?.tag && slugifyTag(t.tag)))
      : []
    const matchedThesis = post.strategicThesis
      ? STRATEGIC_THESES_2027.find((t) => t.slug === post.strategicThesis)
      : undefined

    let relatedPosts: PostCardDoc[] = []
    try {
      const relatedRes = await payload.find({
        collection: 'posts',
        where: {
          and: [
            { status: { equals: 'published' } },
            { slug: { not_equals: post.slug } },
          ],
        },
        sort: '-publishedAt',
        limit: 16,
        depth: 1,
      })
      const primaryCatSlugs = new Set(categories.map((c) => String(c.slug || '').toLowerCase()).filter(Boolean))
      const postTagSlugs = new Set(tags.map((t) => slugifyTag(t.tag)).filter(Boolean))

      const candidates = (relatedRes.docs as unknown as PostCardDoc[]).filter(
        (doc) => doc && doc.slug && doc.slug !== post.slug,
      )

      const scored = candidates.map((doc) => {
        const docCatSlugs = Array.isArray(doc.categories)
          ? doc.categories
              .filter((c): c is { id: number | string; slug?: string | null } => typeof c === 'object' && c !== null)
              .map((c) => String(c.slug || '').toLowerCase())
          : []
        const docTagSlugs = Array.isArray(doc.tags)
          ? doc.tags.map((t) => slugifyTag(t.tag)).filter(Boolean)
          : []
        const sameCategory = docCatSlugs.some((s) => primaryCatSlugs.has(s))
        let score = sameCategory ? 4 : 0
        for (const t of docTagSlugs) {
          if (postTagSlugs.has(t)) score += 1
        }
        return { doc, sameCategory, score }
      })

      const sameDomain = scored
        .filter((s) => s.sameCategory)
        .sort((a, b) => b.score - a.score)
        .map((s) => s.doc)
      const crossDomain = scored
        .filter((s) => !s.sameCategory)
        .map((s) => s.doc)

      if (sameDomain.length >= 2 && crossDomain.length >= 1) {
        relatedPosts = [sameDomain[0], sameDomain[1], crossDomain[0]]
      } else {
        relatedPosts = scored
          .sort((a, b) => b.score - a.score)
          .map((s) => s.doc)
          .slice(0, 3)
      }
    } catch {
      relatedPosts = []
    }

    const canonicalUrl = `${siteUrl}/${post.slug}/`
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: post.title,
      url: canonicalUrl,
      datePublished: post.publishedAt || post.createdAt,
      dateModified: post.updatedAt || post.publishedAt || post.createdAt,
      author: {
        '@type': 'Person',
        name: 'Shahrad Alerasoul',
        jobTitle: 'Principal Cloud, Platform & Enterprise AI Architecture Leader',
        url: `${siteUrl}/dossier/`,
        sameAs: ['https://www.linkedin.com/in/shahradalerasoul/', 'https://github.com/ShahradGH'],
      },
      publisher: {
        '@type': 'Organization',
        name: 'Shahrad Alerasoul',
        url: siteUrl,
      },
      description: post.excerpt || '',
      image: featuredUrl
        ? featuredUrl.startsWith('http')
          ? featuredUrl
          : `${siteUrl}${featuredUrl}`
        : DEFAULT_OG_IMAGE_URL,
    }

    const bodyAlreadyShowsRepo = Boolean(
      post.githubRepoUrl && htmlBody.includes(post.githubRepoUrl),
    )

    return (
      <>
        <article className="sov-article-shell ast-single-post">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <header className="sov-article-header">
            <div className="sov-card-meta">
              {categories.map((cat) => (
                <Link key={String(cat.id)} href={`/category/${cat.slug}/`} className="sov-cat-badge">
                  {cat.name}
                </Link>
              ))}
              {formattedDate && <span>Published {formattedDate}</span>}
            </div>
            <h1 className="sov-article-title">{post.title}</h1>

            {/* Above-the-fold Executive Byline Bar for LinkedIn & Search Arrivals */}
            <div className="sov-article-byline" aria-label="Author Executive Profile">
              <div className="sov-byline-identity">
                <img
                  src={EXECUTIVE_IDENTITY.avatarThumbPath}
                  alt={EXECUTIVE_IDENTITY.name}
                  width={44}
                  height={44}
                  className="sov-byline-avatar"
                />
                <div>
                  <div className="sov-byline-name">{EXECUTIVE_IDENTITY.name}</div>
                  <div className="sov-byline-role">
                    Principal Cloud, Platform &amp; Enterprise AI Leader (&pound;300M+ Estates Governed)
                  </div>
                </div>
              </div>
              <div className="sov-byline-actions">
                <Link href="/dossier/" className="sov-inline-link">
                  20-Year Dossier &rarr;
                </Link>
                <a
                  href={EXECUTIVE_IDENTITY.bookingPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sov-pill sov-byline-book"
                >
                  Book a Slot &#8599;
                </a>
              </div>
            </div>

            <div className="sov-reading-badge">
              <span>Sovereign Advisory</span>
              <span>&bull;</span>
              <span>
                {finalReadingMins} min read ({wordCount.toLocaleString('en-GB')} words)
              </span>
            </div>
            {matchedThesis && (
              <div className="sov-thesis-badge-wrap">
                <Link href="/#theses" className="sov-thesis-badge">
                  2027 {matchedThesis.numeral}: {matchedThesis.title} &rarr;
                </Link>
              </div>
            )}
            {tags.length > 0 && (
              <div className="sov-tag-list" aria-label="Article Tags">
                {tags.map((item, idx) => (
                  <Link
                    key={item.id || `${slugifyTag(item.tag)}-${idx}`}
                    href={`/tag/${slugifyTag(item.tag)}/`}
                    className="sov-tag-pill"
                  >
                    #{item.tag}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {post.audioBriefingUrl && (
            <div className="sov-audio-briefing-bar" aria-label="Executive Audio Briefing">
              <div className="sov-audio-briefing-top">
                <strong>Executive Audio Briefing (Author&apos;s Voice)</strong>
                {post.audioDurationSeconds ? (
                  <span className="sov-metric-pill">
                    {Math.max(1, Math.round(post.audioDurationSeconds / 60))} min listen
                  </span>
                ) : null}
              </div>
              <audio controls preload="none" src={post.audioBriefingUrl} style={{ width: '100%' }} />
            </div>
          )}

          {featuredUrl && !htmlBody.includes(featuredUrl) && (
            <figure style={{ margin: '0 0 28px 0' }}>
              <img
                src={featuredUrl}
                alt={
                  typeof post.featuredImage === 'object' && post.featuredImage?.alt
                    ? post.featuredImage.alt
                    : post.title
                }
                style={{ width: '100%', borderRadius: '12px', boxShadow: 'var(--sov-shadow)' }}
              />
            </figure>
          )}

          {post.githubRepoUrl && !bodyAlreadyShowsRepo && (
            <div
              style={{
                background: 'linear-gradient(135deg,#0a1128 0%,#0f172a 100%)',
                color: '#f8fafc',
                padding: '18px 22px',
                borderRadius: '10px',
                borderLeft: '4px solid #00a8e8',
                margin: '0 0 28px 0',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <span style={{ fontSize: '0.94rem', color: '#e2e8f0' }}>
                <strong>Verified Code &amp; Deterministic Test Suite:</strong>
              </span>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {isDeckVaultEnabled() && post.keynoteDeckUrl && (
                  <a
                    href={post.keynoteDeckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sov-btn-secondary"
                  >
                    16:9 Executive Briefing Deck (PDF) &darr;
                  </a>
                )}
                <a
                  href={post.githubRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sov-github-btn"
                >
                  View GitHub Repository &rarr;
                </a>
              </div>
            </div>
          )}

          <div className="entry-content" dangerouslySetInnerHTML={{ __html: htmlBody }} />

          <ShareAndAuthor canonicalUrl={canonicalUrl} />
        </article>

        <ArticleStickyBar title={post.title} />

        {relatedPosts.length > 0 && (
          <section className="sov-related-shelf" aria-label="Continue Exploring Related Advisories">
            <div className="sov-beat-header">
              <div>
                <div className="sov-section-eyebrow">Continue Exploring the Portfolio</div>
                <h2>Related Advisories &amp; Verified Blueprints</h2>
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <Link href="/architecture/" className="sov-inline-link">
                  6-Pillar Blueprints &rarr;
                </Link>
                <Link href="/journal/" className="sov-inline-link">
                  All Advisories &rarr;
                </Link>
              </div>
            </div>
            <div className="sov-post-grid">
              {relatedPosts.map((rel) => (
                <PostCard key={String(rel.id)} post={rel} />
              ))}
            </div>
          </section>
        )}
      </>
    )
  }

  // 2. Fallback: Published Pages (/about/, /architecture/, /privacy/)
  const pageRes = await payload.find({
    collection: 'pages',
    where: {
      and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
    },
    limit: 1,
  })
  const pg = pageRes.docs[0]
  if (pg) {
    const htmlBody = normaliseArticleBodyHtml(pg.legacyHtml || renderLexicalToHtml(pg.content), pg.title)
    return (
      <article className="sov-article-shell">
        <header className="sov-article-header">
          <h1 className="sov-article-title">{pg.title}</h1>
        </header>
        <div className="entry-content" dangerouslySetInnerHTML={{ __html: htmlBody }} />
      </article>
    )
  }

  notFound()
}
