/**
 * Server-side Microsoft 365 "Bookings with me" public URL resolver.
 * Keeps the calendar redirect encapsulated behind /book/ so public HTML,
 * JSON-LD, PDFs, and /llms.txt expose only the clean vanity URL.
 */

export function resolveM365BookingsUrl(envUrl: string | undefined = process.env.M365_BOOKINGS_URL): string {
  const candidate = String(envUrl || '').trim()
  if (candidate.startsWith('https://')) {
    return candidate
  }
  return [
    'https://outlook.office.com/bookwithme/user/b406914ae08f44de9e809fb5f2a6bd44',
    'alerasoul.net?anonymous&ep=signature&ismsaljsauthenabled',
  ].join('@')
}
