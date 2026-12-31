import { resolveLensId } from '@/data/executive-dossier'
import { generateExecutiveDossierPdf } from '@/lib/pdf-generator'

export const dynamic = 'force-dynamic'

export async function GET(
  request: Request,
  context: { params: Promise<{ lens: string }> },
): Promise<Response> {
  const { lens } = await context.params
  const lensId = resolveLensId(lens)
  const url = new URL(request.url)
  const asAttachment = url.searchParams.get('download') === '1'
  const pdfBytes = generateExecutiveDossierPdf(lensId)

  const filename = `Shahrad-Alerasoul-Executive-Dossier-${lensId}.pdf`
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
