import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { compileQuarterlyMonographs, type PublishedPostLike } from '@/lib/blueprints'
import { generateQuarterlyMonographPdf } from '@/lib/pdf-generator'

export const dynamic = 'force-dynamic'

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
): Promise<Response> {
  const { slug } = await context.params
  const normalizedSlug = String(slug || '').trim().toLowerCase()

  let posts: PublishedPostLike[] = []
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 500,
      depth: 0,
    })
    posts = res.docs as unknown as PublishedPostLike[]
  } catch {
    posts = []
  }

  const monographs = compileQuarterlyMonographs(posts)
  const target = monographs.find((m) => m.slug === normalizedSlug)
  if (!target) {
    return new Response('Monograph not found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  const url = new URL(request.url)
  const asAttachment = url.searchParams.get('download') === '1'
  const pdfBytes = generateQuarterlyMonographPdf(target)
  const filename = `Shahrad-Alerasoul-Architecture-Monograph-${target.slug}.pdf`

  return new Response(pdfBytes as unknown as BodyInit, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${asAttachment ? 'attachment' : 'inline'}; filename="${filename}"`,
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
