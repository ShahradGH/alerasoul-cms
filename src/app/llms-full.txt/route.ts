import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { buildLlmsFullTxt } from '@/lib/llms-manifest'
import type { PublishedPostLike } from '@/lib/blueprints'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://alerasoul.net').replace(/\/$/, '')
  let posts: PublishedPostLike[] = []
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 200,
      depth: 0,
    })
    posts = res.docs as unknown as PublishedPostLike[]
  } catch {
    posts = []
  }

  const body = buildLlmsFullTxt({ posts, siteUrl })
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=900, stale-while-revalidate=3600',
    },
  })
}
