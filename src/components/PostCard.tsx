import Link from 'next/link'
import React from 'react'
import { formatUtcShortDate, resolveMediaPublicUrl, type MediaLike } from '@/lib/media-url'
import { slugifyTag } from '@/lib/tags'

export interface PostCardDoc {
  id: number | string
  title: string
  slug: string
  publishedAt?: string | null
  createdAt?: string | null
  excerpt?: string | null
  readingTimeMinutes?: number | null
  githubRepoUrl?: string | null
  featuredImage?: MediaLike | number | null
  categories?: Array<{ id: number | string; name?: string | null; slug?: string | null } | number> | null
  tags?: Array<{ id?: string | null; tag: string }> | null
}

function CategoryEditorialSvg({ categorySlug, title }: { categorySlug: string; title: string }) {
  if (categorySlug === 'psychology') {
    return (
      <svg
        viewBox="0 0 480 210"
        role="img"
        aria-label={`Executive decision visual for ${title}`}
        className="sov-card-thumb sov-card-svg-thumb"
      >
        <rect width="480" height="210" fill="#070e20" />
        <circle cx="388" cy="40" r="95" fill="rgba(245,158,11,0.10)" />
        <circle cx="195" cy="112" r="56" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="1.4" />
        <circle cx="285" cy="112" r="56" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1.4" />
        <text x="155" y="116" fill="#e2e8f0" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700">
          Judgement
        </text>
        <text x="272" y="116" fill="#fde68a" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700">
          Incentives
        </text>
        <text x="24" y="34" fill="#f59e0b" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          EXECUTIVE &amp; BUSINESS DECISION LENS
        </text>
        <text x="24" y="190" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Boardroom Trade-Offs · Organisational Behaviour · Leadership
        </text>
      </svg>
    )
  }

  if (categorySlug === 'personal') {
    return (
      <svg
        viewBox="0 0 480 210"
        role="img"
        aria-label={`Field notes and career craft visual for ${title}`}
        className="sov-card-thumb sov-card-svg-thumb"
      >
        <rect width="480" height="210" fill="#070e20" />
        <circle cx="240" cy="108" r="64" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="1.2" />
        <circle cx="240" cy="108" r="42" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="240" y="114" textAnchor="middle" fill="#f8fafc" fontSize="18" fontFamily="Inter, sans-serif" fontWeight="800">
          SA
        </text>
        <text x="24" y="34" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          FIELD NOTES &amp; CAREER CRAFT
        </text>
        <text x="24" y="190" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          20-Year Practitioner Perspective · UK · EMEA · GCC
        </text>
      </svg>
    )
  }

  if (categorySlug === 'ai-governance') {
    return (
      <svg
        viewBox="0 0 480 210"
        role="img"
        aria-label={`Enterprise AI and agentic systems visual for ${title}`}
        className="sov-card-thumb sov-card-svg-thumb"
      >
        <rect width="480" height="210" fill="#070e20" />
        <circle cx="420" cy="36" r="88" fill="rgba(16,185,129,0.12)" />
        <rect x="28" y="64" width="114" height="68" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="42" y="94" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
          Foundry
        </text>
        <text x="42" y="114" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Model · Tools
        </text>

        <line x1="142" y1="98" x2="182" y2="98" stroke="#10b981" strokeWidth="1.5" />
        <rect x="182" y="64" width="116" height="68" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
        <text x="196" y="94" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
          AI Gateway
        </text>
        <text x="196" y="114" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Guardrails · RAG
        </text>

        <line x1="298" y1="98" x2="338" y2="98" stroke="#f59e0b" strokeWidth="1.5" />
        <rect x="338" y="64" width="114" height="68" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="352" y="94" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
          Refusal Gate
        </text>
        <text x="352" y="114" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Audit · Cap
        </text>

        <text x="28" y="34" fill="#34d399" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          ENTERPRISE AI &amp; AGENTIC SYSTEMS
        </text>
        <text x="28" y="190" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Foundry · Multi-Agent Guardrails · RAG
        </text>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 480 210"
      role="img"
      aria-label={`Cloud and platform architecture visual for ${title}`}
      className="sov-card-thumb sov-card-svg-thumb"
    >
      <rect width="480" height="210" fill="#070e20" />
      <circle cx="420" cy="36" r="88" fill="rgba(0,168,232,0.12)" />
      <rect x="28" y="64" width="114" height="68" rx="8" fill="#0f172a" stroke="#00a8e8" strokeWidth="1.2" />
      <text x="42" y="94" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
        Identity
      </text>
      <text x="42" y="114" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Zero Trust
      </text>

      <line x1="142" y1="98" x2="182" y2="98" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="182" y="64" width="116" height="68" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
      <text x="196" y="94" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
        Control Plane
      </text>
      <text x="196" y="114" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Policy · DNS
      </text>

      <line x1="298" y1="98" x2="338" y2="98" stroke="#10b981" strokeWidth="1.5" />
      <rect x="338" y="64" width="114" height="68" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
      <text x="352" y="94" fill="#f8fafc" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">
        Telemetry
      </text>
      <text x="352" y="114" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        KQL · Proof
      </text>

      <text x="28" y="34" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        CLOUD &amp; PLATFORM ARCHITECTURE
      </text>
      <text x="28" y="190" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Cloud Foundations · Identity · FinOps · Resiliency
      </text>
    </svg>
  )
}

export function PostCard({ post }: { post: PostCardDoc }) {
  const thumbUrl = resolveMediaPublicUrl(post.featuredImage)
  const cats = Array.isArray(post.categories)
    ? post.categories.filter(
        (c): c is { id: number | string; name?: string | null; slug?: string | null } =>
          typeof c === 'object' && c !== null,
      )
    : []
  const primaryCategorySlug = String(cats[0]?.slug || 'enterprise-architecture').toLowerCase()
  const tags = Array.isArray(post.tags)
    ? post.tags.filter((t): t is { id?: string | null; tag: string } => Boolean(t?.tag && slugifyTag(t.tag)))
    : []
  const formattedDate = formatUtcShortDate(post.publishedAt || post.createdAt)

  return (
    <article className="sov-card">
      <Link href={`/${post.slug}/`} aria-label={post.title}>
        {thumbUrl ? (
          <img
            src={thumbUrl}
            alt={typeof post.featuredImage === 'object' && post.featuredImage?.alt ? post.featuredImage.alt : post.title}
            className="sov-card-thumb"
            loading="lazy"
          />
        ) : (
          <CategoryEditorialSvg categorySlug={primaryCategorySlug} title={post.title} />
        )}
      </Link>
      <div className="sov-card-body">
        <div className="sov-card-meta">
          {cats.map((cat) => (
            <Link key={String(cat.id)} href={`/category/${cat.slug}/`} className="sov-cat-badge">
              {cat.name}
            </Link>
          ))}
          {post.githubRepoUrl ? (
            <span
              className="sov-cat-badge"
              style={{ borderColor: 'rgba(16,185,129,0.45)', color: '#34d399' }}
            >
              MIT Repo + KQL
            </span>
          ) : (
            <span className="sov-cat-badge" style={{ opacity: 0.82 }}>
              Advisory Essay
            </span>
          )}
          {formattedDate && <span>{formattedDate}</span>}
          {post.readingTimeMinutes ? <span>&bull; {post.readingTimeMinutes} min read</span> : null}
        </div>
        <h2 className="sov-card-title">
          <Link href={`/${post.slug}/`}>{post.title}</Link>
        </h2>
        {post.excerpt && <p className="sov-card-excerpt">{post.excerpt}</p>}
        {tags.length > 0 && (
          <div className="sov-tag-list" aria-label="Post Tags">
            {tags.slice(0, 4).map((item, idx) => (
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
        <div className="sov-card-actions">
          <Link href={`/${post.slug}/`} className="sov-read-more">
            Read Advisory &rarr;
          </Link>
          {post.githubRepoUrl && (
            <a
              href={post.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sov-github-btn"
            >
              View GitHub Repo &rarr;
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
