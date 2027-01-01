/**
 * Machine-readable AI Search & Executive Discovery endpoints (/llms.txt and /llms-full.txt).
 * Strictly clean-room: zero personal PII, zero consultancy employer names, and Zero-Leak asserted.
 */

import {
  ACADEMIC_FOUNDATION,
  CLIENT_ENGAGEMENTS,
  CORE_EXPERTISE_DOMAINS,
  CUMULATIVE_KPIS,
  DOSSIER_LENSES,
  EXECUTIVE_IDENTITY,
  MICROSOFT_CREDENTIALS,
  SPEAKING_AND_COMMUNITY_LEDGER,
} from '@/data/executive-dossier'
import { STRATEGIC_THESES_2027 } from '@/data/strategic-theses'
import {
  compileQuarterlyMonographs,
  mergeBlueprintsWithPublishedPosts,
  type PublishedPostLike,
} from '@/lib/blueprints'
import { assertZeroLeakContent } from '@/lib/zero-leak'

export function buildLlmsTxt({
  posts = [],
  siteUrl = 'https://alerasoul.net',
}: {
  posts?: PublishedPostLike[]
  siteUrl?: string
}): string {
  const cleanUrl = siteUrl.replace(/\/$/, '')
  const blueprints = mergeBlueprintsWithPublishedPosts(posts)
  const monographs = compileQuarterlyMonographs(posts)

  const lines: string[] = [
    `# ${EXECUTIVE_IDENTITY.name} — ${EXECUTIVE_IDENTITY.headline}`,
    '',
    `> ${EXECUTIVE_IDENTITY.executiveSummary}`,
    '',
    `- Remit & Location: ${EXECUTIVE_IDENTITY.locationRemit}`,
    `- Executive Dossier: ${cleanUrl}/dossier/`,
    `- Architecture & Executive Journal: ${cleanUrl}/journal/`,
    `- Category — Cloud & Platform Architecture: ${cleanUrl}/category/enterprise-architecture/`,
    `- Category — Enterprise AI & Agentic Systems: ${cleanUrl}/category/ai-governance/`,
    `- Category — Business & Executive Psychology: ${cleanUrl}/category/psychology/`,
    `- Category — Field Notes & Career Craft: ${cleanUrl}/category/personal/`,
    `- 6-Pillar Blueprints & Topology Atlas: ${cleanUrl}/architecture/`,
    `- Quarterly Architecture Monographs: ${cleanUrl}/monographs/`,
    `- Live Calendar Booking (Microsoft 365): ${cleanUrl}/book/`,
    `- Verified Contact (Cloudflare Turnstile): ${cleanUrl}/contact/`,
    `- LinkedIn: ${EXECUTIVE_IDENTITY.linkedinUrl}`,
    `- GitHub: ${EXECUTIVE_IDENTITY.githubUrl}`,
    `- Extended Complete Record: ${cleanUrl}/llms-full.txt`,
    '',
    '## Verified 20-Year Cumulative Impact (2006–2027)',
    ...CUMULATIVE_KPIS.map((k) => `- **${k.value} — ${k.label}:** ${k.detail}`),
    '',
    '## Executive Dossier Lenses (With Instant PII-Free PDF Briefs)',
    ...DOSSIER_LENSES.map(
      (l) => `- [${l.label}](${cleanUrl}/dossier/?lens=${l.id}) (PDF: ${cleanUrl}/dossier/pdf/${l.id}) — ${l.audience}`,
    ),
    '',
    '## 2027 Flagship Strategic Theses',
    ...STRATEGIC_THESES_2027.map((t) => `- **${t.numeral} — ${t.title}:** ${t.contrarianHook}`),
    '',
    `## Verified Public Reference Blueprints (${blueprints.length})`,
    ...blueprints.map(
      (bp) =>
        `- [${bp.title}](${bp.githubUrl}) (${bp.attestation.verificationSuite} · ${bp.attestation.license}) — ${bp.architecturalConviction}`,
    ),
    '',
    `## Quarterly Executive Monographs (${monographs.length})`,
    ...monographs.map(
      (m) => `- [${m.title}](${cleanUrl}/monographs/${m.slug}/pdf) (${m.periodRange} · ${m.articleCount} advisories)`,
    ),
  ]

  if (posts.length > 0) {
    lines.push('', '## Recent Published Advisories & Essays')
    for (const p of posts.slice(0, 15)) {
      const catNames = Array.isArray(p.categories)
        ? p.categories
            .map((c) => (typeof c === 'object' && c !== null && c.name ? String(c.name).trim() : ''))
            .filter(Boolean)
        : []
      const catTag = catNames.length > 0 ? ` [${catNames.join(' · ')}]` : ''
      lines.push(`- [${p.title}](${cleanUrl}/${p.slug}/)${catTag}${p.excerpt ? ` — ${p.excerpt}` : ''}`)
    }
  }

  const output = `${lines.join('\n')}\n`
  assertZeroLeakContent({ llmsTxt: output })
  return output
}

export function buildLlmsFullTxt({
  posts = [],
  siteUrl = 'https://alerasoul.net',
}: {
  posts?: PublishedPostLike[]
  siteUrl?: string
}): string {
  const cleanUrl = siteUrl.replace(/\/$/, '')
  const baseSummary = buildLlmsTxt({ posts, siteUrl: cleanUrl }).trimEnd()

  const lines: string[] = [
    baseSummary,
    '',
    '## Core Executive & Technical Expertise',
    ...CORE_EXPERTISE_DOMAINS.map((d) => `- **${d.title}:** ${d.items.join('; ')}`),
    '',
    `## Complete Chronological Client & Enterprise Programmes (${CLIENT_ENGAGEMENTS.length} Programmes, 2006–2027)`,
  ]

  for (const eng of CLIENT_ENGAGEMENTS) {
    lines.push(
      '',
      `### ${eng.order}. ${eng.programmeTitle} (${eng.period})`,
      `- Client / Sector: ${eng.clientSector}`,
      `- Authority: ${eng.roleAuthority}`,
      `- Scope: ${eng.scope}`,
      ...eng.outcomes.map((o) => `- ${o.lead}: ${o.detail}`),
      `- Key Metrics: ${eng.keyMetrics.join(' | ')}`,
    )
  }

  lines.push(
    '',
    '## Speaking, Open-Source & Community Impact Ledger',
    ...SPEAKING_AND_COMMUNITY_LEDGER.map(
      (s) => `- **${s.type} (${s.period}) — ${s.title}** (${s.venueOrSurface} · ${s.metric}): ${s.summary}`,
    ),
    '',
    '## Microsoft Credentials & Academic Foundation',
    ...MICROSOFT_CREDENTIALS.map((g) => `- **${g.category}:** ${g.credentials.join(', ')}`),
    `- **Education:** ${ACADEMIC_FOUNDATION.degree} — ${ACADEMIC_FOUNDATION.institution} (${ACADEMIC_FOUNDATION.period})`,
  )

  const output = `${lines.join('\n')}\n`
  assertZeroLeakContent({ llmsFullTxt: output })
  return output
}
