import { resolveM365BookingsUrl } from '@/lib/booking'

export const dynamic = 'force-dynamic'

export function GET(): Response {
  const destination = resolveM365BookingsUrl()
  return new Response(null, {
    status: 302,
    headers: {
      Location: destination,
      'Cache-Control': 'no-store, max-age=0',
    },
  })
}
