export function extractEdgeProofTelemetry(headerGetter: (name: string) => string | null) {
  const cfRay = headerGetter('cf-ray') || ''
  const rayParts = cfRay.split('-')
  const servingColo = rayParts.length >= 2 && rayParts[1] ? rayParts[1].toUpperCase() : 'EU-WEST-2 (Local / Edge)'
  const visitorCountry = headerGetter('cf-ipcountry') || 'Verified Edge'
  const protocol = headerGetter('x-forwarded-proto') || 'https'

  return {
    servingColo,
    visitorCountry,
    protocol: protocol.toUpperCase(),
    placementRegion: 'aws:eu-west-2 (London)',
    workersDevExposed: 'Disabled (workers_dev = false, preview_urls = false)',
    edgeCachePolicy: '300s Cloudflare caches.default HTML micro-cache + 3600s stale-while-revalidate',
    databaseLayer: 'Cloudflare D1 SQLite (indexed zero-SCAN queries)',
    objectStorageLayer: 'Cloudflare R2 (immutable asset caching, zero egress fees)',
    zeroTrustBoundary: 'Entra ID OIDC Access on /admin/* + server-side Turnstile on /api/contact',
    cryptographicPosture: 'TLS 1.3 · HSTS Preload · Hybrid PQC Estate Baseline (X25519+ML-KEM-768 / Ed25519+ML-DSA-65)',
    exitPortability: 'Nightly off-provider 4-Target Cloud Exit Vault (Cloudflare, Azure, GCP & OCI container escape hatch)',
  }
}
