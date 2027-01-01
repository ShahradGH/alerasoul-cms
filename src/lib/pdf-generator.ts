/**
 * Zero-dependency, Cloudflare-Workers-safe PDF 1.4 vector generator for:
 *  - Executive Dossier Lens Briefs (/dossier/pdf/[lens])
 *  - Quarterly Executive Architecture Monographs (/monographs/[slug]/pdf)
 *
 * Uses built-in PDF Type1 fonts (Helvetica, Helvetica-Bold, Courier) with WinAnsiEncoding
 * so £, –, —, and • render crisply across all PDF viewers without native binaries.
 */

import {
  ACADEMIC_FOUNDATION,
  CORE_EXPERTISE_DOMAINS,
  DOSSIER_ERAS,
  DOSSIER_LENSES,
  EXECUTIVE_IDENTITY,
  MICROSOFT_CREDENTIALS,
  SPEAKING_AND_COMMUNITY_LEDGER,
  filterEngagementsByLens,
  prioritiseKpisForLens,
  resolveLensId,
  type DossierLensId,
} from '@/data/executive-dossier'
import { STRATEGIC_THESES_2027 } from '@/data/strategic-theses'
import type { QuarterlyMonograph } from '@/lib/blueprints'
import { assertZeroLeakContent } from '@/lib/zero-leak'

const PAGE_WIDTH = 595.28
const PAGE_HEIGHT = 841.89
const MARGIN_X = 44
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2
const TOP_Y = PAGE_HEIGHT - 48
const BOTTOM_Y = 52

function sanitizeWinAnsiPdfLiteral(input: string): string {
  let out = ''
  for (const ch of String(input || '')) {
    const code = ch.charCodeAt(0)
    if (ch === '\\') {
      out += '\\\\'
    } else if (ch === '(') {
      out += '\\('
    } else if (ch === ')') {
      out += '\\)'
    } else if (ch === '£') {
      out += '\\243'
    } else if (ch === '–') {
      out += '\\226'
    } else if (ch === '—') {
      out += '\\227'
    } else if (ch === '•' || ch === '·') {
      out += '\\225'
    } else if (ch === '→') {
      out += '->'
    } else if (ch === '←') {
      out += '<-'
    } else if (ch === '‘' || ch === '’') {
      out += "'"
    } else if (ch === '“' || ch === '”') {
      out += '"'
    } else if (ch === '©') {
      out += '\\251'
    } else if (code >= 32 && code <= 126) {
      out += ch
    } else if (code === 10 || code === 13 || code === 9) {
      out += ' '
    } else {
      out += ' '
    }
  }
  return out
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const words = clean.split(' ')
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    if (!current) {
      current = word
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`
    } else {
      lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

class VectorPdfBuilder {
  private pages: string[][] = []
  private currentOps: string[] = []
  private y = TOP_Y
  private readonly footerLabel: string

  constructor(footerLabel: string) {
    this.footerLabel = footerLabel
    this.startPage()
  }

  private startPage(): void {
    this.currentOps = []
    this.pages.push(this.currentOps)
    this.y = TOP_Y
  }

  ensureSpace(requiredHeight: number): void {
    if (this.y - requiredHeight < BOTTOM_Y) {
      this.startPage()
    }
  }

  drawBanner(title: string, subtitle: string, metaLine: string): void {
    const bannerHeight = 92
    const rectY = PAGE_HEIGHT - bannerHeight
    this.currentOps.push(`0.039 0.067 0.157 rg 0 ${rectY.toFixed(2)} ${PAGE_WIDTH.toFixed(2)} ${bannerHeight.toFixed(2)} re f`)
    this.currentOps.push(`0 0.659 0.910 rg 0 ${(rectY - 3).toFixed(2)} ${PAGE_WIDTH.toFixed(2)} 3 re f`)

    this.textLine(title, MARGIN_X, PAGE_HEIGHT - 34, 17, 'F2', '1 1 1')
    this.textLine(subtitle, MARGIN_X, PAGE_HEIGHT - 54, 9.5, 'F1', '0.796 0.835 0.882')
    this.textLine(metaLine, MARGIN_X, PAGE_HEIGHT - 72, 8.2, 'F3', '0.220 0.741 0.973')

    this.y = rectY - 20
  }

  drawSectionHeading(heading: string): void {
    this.ensureSpace(28)
    this.y -= 6
    this.textLine(heading.toUpperCase(), MARGIN_X, this.y, 10.5, 'F2', '0.039 0.067 0.157')
    this.y -= 5
    this.currentOps.push(
      `0 0.659 0.910 RG 1.1 w ${MARGIN_X} ${this.y.toFixed(2)} m ${(PAGE_WIDTH - MARGIN_X).toFixed(2)} ${this.y.toFixed(2)} l S`,
    )
    this.y -= 13
  }

  drawEraBanner(eraTitle: string, eraPeriod: string): void {
    const boxH = 22
    this.ensureSpace(boxH + 42)
    this.y -= 4
    const bottom = this.y - boxH
    this.currentOps.push(
      `0.059 0.090 0.165 rg ${MARGIN_X.toFixed(2)} ${bottom.toFixed(2)} ${CONTENT_WIDTH.toFixed(2)} ${boxH.toFixed(2)} re f`,
    )
    this.currentOps.push(
      `0 0.659 0.910 rg ${MARGIN_X.toFixed(2)} ${bottom.toFixed(2)} 3.5 ${boxH.toFixed(2)} re f`,
    )
    const label = `${eraTitle}  (${eraPeriod})`
    const clipped = label.length > 96 ? `${label.slice(0, 93)}...` : label
    this.textLine(clipped, MARGIN_X + 10, bottom + 7.5, 8.6, 'F2', '0.973 0.980 0.988')
    this.y = bottom - 12
  }

  drawParagraph(text: string, fontSize = 9.2, font: 'F1' | 'F2' | 'F3' = 'F1', color = '0.118 0.161 0.231', indent = 0): void {
    const usableWidth = CONTENT_WIDTH - indent
    const approxCharWidth = fontSize * 0.51
    const maxChars = Math.max(30, Math.floor(usableWidth / approxCharWidth))
    const lines = wrapText(text, maxChars)
    const lineHeight = fontSize * 1.42

    for (const line of lines) {
      this.ensureSpace(lineHeight + 2)
      this.textLine(line, MARGIN_X + indent, this.y, fontSize, font, color)
      this.y -= lineHeight
    }
    this.y -= 4
  }

  drawBullet(lead: string, detail: string): void {
    const combined = `${lead}: ${detail}`
    const maxChars = 94
    const lines = wrapText(combined, maxChars)
    const lineHeight = 12.6
    this.ensureSpace(lineHeight * Math.min(2, lines.length) + 4)

    lines.forEach((line, idx) => {
      this.ensureSpace(lineHeight + 2)
      if (idx === 0) {
        this.textLine('•', MARGIN_X + 6, this.y, 9.2, 'F2', '0 0.518 0.706')
      }
      this.textLine(line, MARGIN_X + 16, this.y, 8.9, 'F1', '0.118 0.161 0.231')
      this.y -= lineHeight
    })
    this.y -= 2.5
  }

  drawKpiGrid(kpis: Array<{ value: string; label: string; detail: string }>): void {
    const cols = 2
    const gap = 10
    const colW = (CONTENT_WIDTH - gap) / cols
    const boxH = 44

    for (let i = 0; i < kpis.length; i += cols) {
      this.ensureSpace(boxH + 8)
      const row = kpis.slice(i, i + cols)
      const top = this.y
      row.forEach((item, colIdx) => {
        const x = MARGIN_X + colIdx * (colW + gap)
        const bottom = top - boxH
        this.currentOps.push(
          `0.945 0.961 0.976 rg ${x.toFixed(2)} ${bottom.toFixed(2)} ${colW.toFixed(2)} ${boxH.toFixed(2)} re f`,
        )
        this.currentOps.push(
          `0.820 0.855 0.902 RG 0.6 w ${x.toFixed(2)} ${bottom.toFixed(2)} ${colW.toFixed(2)} ${boxH.toFixed(2)} re S`,
        )
        this.currentOps.push(
          `0 0.659 0.910 rg ${x.toFixed(2)} ${bottom.toFixed(2)} 3 ${boxH.toFixed(2)} re f`,
        )
        this.textLine(item.value, x + 10, top - 15, 11.5, 'F2', '0.039 0.067 0.157')
        this.textLine(item.label, x + 10, top - 27, 8.4, 'F2', '0 0.518 0.706')
        const subLines = wrapText(item.detail, 46)
        if (subLines[0]) {
          this.textLine(subLines[0], x + 10, top - 38, 7.3, 'F1', '0.392 0.455 0.545')
        }
      })
      this.y -= boxH + 7
    }
    this.y -= 4
  }

  private textLine(
    text: string,
    x: number,
    y: number,
    fontSize: number,
    font: 'F1' | 'F2' | 'F3',
    rgb: string,
  ): void {
    const escaped = sanitizeWinAnsiPdfLiteral(text)
    this.currentOps.push(
      `BT ${rgb} rg /${font} ${fontSize.toFixed(1)} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${escaped}) Tj ET`,
    )
  }

  build(): Uint8Array {
    const totalPages = this.pages.length
    const objects: string[] = []

    // Object 1: Catalog, Object 2: Pages, Objects 3..5: Fonts
    objects.push('<< /Type /Catalog /Pages 2 0 R >>')
    const pageObjNumbers: number[] = []
    const contentStartObj = 6

    for (let i = 0; i < totalPages; i++) {
      pageObjNumbers.push(contentStartObj + i * 2)
    }

    objects.push(
      `<< /Type /Pages /Count ${totalPages} /Kids [${pageObjNumbers.map((n) => `${n} 0 R`).join(' ')}] >>`,
    )
    objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
    objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
    objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>')

    for (let i = 0; i < totalPages; i++) {
      const pageNum = i + 1
      const ops = [...this.pages[i]]
      // Footer divider & page number
      ops.push(
        `0.85 0.88 0.92 RG 0.5 w ${MARGIN_X} 38 m ${(PAGE_WIDTH - MARGIN_X).toFixed(2)} 38 l S`,
      )
      const footerEsc = sanitizeWinAnsiPdfLiteral(
        `${this.footerLabel}   |   Page ${pageNum} of ${totalPages}`,
      )
      ops.push(`BT 0.392 0.455 0.545 rg /F1 7.8 Tf ${MARGIN_X} 24 Td (${footerEsc}) Tj ET`)

      const streamBody = ops.join('\n')
      const pageObjId = contentStartObj + i * 2
      const contentObjId = pageObjId + 1

      objects.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH.toFixed(2)} ${PAGE_HEIGHT.toFixed(2)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentObjId} 0 R >>`,
      )
      objects.push(`<< /Length ${streamBody.length} >>\nstream\n${streamBody}\nendstream`)
    }

    let pdf = '%PDF-1.4\n'
    const offsets: number[] = [0]

    for (let idx = 0; idx < objects.length; idx++) {
      offsets.push(pdf.length)
      pdf += `${idx + 1} 0 obj\n${objects[idx]}\nendobj\n`
    }

    const xrefOffset = pdf.length
    pdf += `xref\n0 ${objects.length + 1}\n`
    pdf += '0000000000 65535 f \n'
    for (let idx = 1; idx < offsets.length; idx++) {
      pdf += `${String(offsets[idx]).padStart(10, '0')} 00000 n \n`
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`

    const bytes = new Uint8Array(pdf.length)
    for (let i = 0; i < pdf.length; i++) {
      bytes[i] = pdf.charCodeAt(i) & 0xff
    }
    return bytes
  }
}

export function generateExecutiveDossierPdf(rawLensId: string | DossierLensId = 'all'): Uint8Array {
  const lensId = resolveLensId(rawLensId)
  const lensMeta = DOSSIER_LENSES.find((l) => l.id === lensId) || DOSSIER_LENSES[0]
  const kpis = prioritiseKpisForLens(lensId).slice(0, 8)
  const engagements = filterEngagementsByLens(lensId)

  // Clean-room Zero-Leak assertion prior to PDF compilation
  const auditPayload = [
    EXECUTIVE_IDENTITY.name,
    EXECUTIVE_IDENTITY.headline,
    EXECUTIVE_IDENTITY.locationRemit,
    lensMeta.label,
    ...kpis.map((k) => `${k.value} ${k.label} ${k.detail}`),
    ...engagements.map((e) => `${e.programmeTitle} ${e.clientSector} ${e.scope}`),
  ].join('\n')
  assertZeroLeakContent({ dossierPdfBody: auditPayload })

  const doc = new VectorPdfBuilder(
    `Shahrad Alerasoul · Executive Dossier (${lensMeta.shortLabel}) · https://alerasoul.net/dossier/`,
  )

  doc.drawBanner(
    `${EXECUTIVE_IDENTITY.name} — ${lensMeta.label}`,
    EXECUTIVE_IDENTITY.headline,
    `${EXECUTIVE_IDENTITY.locationRemit}  |  alerasoul.net/book  |  github.com/ShahradGH  |  linkedin.com/in/shahradalerasoul`,
  )

  doc.drawSectionHeading('Executive Profile & Remit')
  doc.drawParagraph(EXECUTIVE_IDENTITY.executiveSummary, 9.2)
  doc.drawParagraph(`Active Executive Lens: ${lensMeta.audience} — ${lensMeta.summary}`, 8.6, 'F2', '0 0.518 0.706')

  doc.drawSectionHeading('Verified 20-Year Cumulative Impact (2006–2027)')
  doc.drawKpiGrid(kpis)

  doc.drawSectionHeading('Core Architectural Expertise')
  for (const domain of CORE_EXPERTISE_DOMAINS) {
    doc.drawBullet(domain.title, domain.items.join(' · '))
  }

  doc.drawSectionHeading(`Chronological Client & Enterprise Programmes (${engagements.length} Shown)`)
  for (const era of DOSSIER_ERAS) {
    const eraItems = engagements.filter((item) => item.eraId === era.id)
    if (eraItems.length === 0) continue
    doc.drawEraBanner(era.title, era.period)
    for (const item of eraItems) {
      doc.ensureSpace(64)
      doc.drawParagraph(
        `${item.programmeTitle}  (${item.period})`,
        9.6,
        'F2',
        '0.039 0.067 0.157',
      )
      doc.drawParagraph(
        `${item.clientSector}  |  ${item.roleAuthority}`,
        8.4,
        'F2',
        '0 0.518 0.706',
      )
      doc.drawParagraph(item.scope, 8.6, 'F1', '0.278 0.333 0.412')
      for (const outcome of item.outcomes) {
        doc.drawBullet(outcome.lead, outcome.detail)
      }
      doc.drawParagraph(`Key Outcomes: ${item.keyMetrics.join(' · ')}`, 8.1, 'F3', '0.392 0.455 0.545')
    }
  }

  doc.drawSectionHeading('Speaking, Open Source & Community Impact')
  for (const entry of SPEAKING_AND_COMMUNITY_LEDGER) {
    doc.drawBullet(`${entry.type} (${entry.period}) — ${entry.title}`, `${entry.venueOrSurface} · ${entry.metric}`)
  }

  doc.drawSectionHeading('Microsoft Credentials & Academic Foundation')
  for (const group of MICROSOFT_CREDENTIALS) {
    doc.drawBullet(group.category, group.credentials.join(' · '))
  }
  doc.drawBullet(
    'Academic Foundation',
    `${ACADEMIC_FOUNDATION.degree} — ${ACADEMIC_FOUNDATION.institution} (${ACADEMIC_FOUNDATION.period})`,
  )
  doc.drawParagraph(
    'Direct Executive Channel: Book a live Microsoft 365 calendar slot via https://alerasoul.net/book/ or send a verified message via https://alerasoul.net/contact/ (Cloudflare Turnstile protected).',
    8.3,
    'F1',
    '0.392 0.455 0.545',
  )

  return doc.build()
}

export function generateQuarterlyMonographPdf(monograph: QuarterlyMonograph): Uint8Array {
  const auditPayload = [
    monograph.title,
    monograph.subtitle,
    ...monograph.posts.map((p) => `${p.title} ${p.excerpt} ${p.githubRepoUrl || ''}`),
  ].join('\n')
  assertZeroLeakContent({ monographPdfBody: auditPayload })

  const doc = new VectorPdfBuilder(
    `Shahrad Alerasoul · ${monograph.quarterLabel} Executive Architecture Monograph · https://alerasoul.net/monographs/`,
  )

  doc.drawBanner(
    monograph.title,
    monograph.subtitle,
    `Authored by Shahrad Alerasoul  |  ${monograph.periodRange}  |  ${monograph.articleCount} Advisories · ${monograph.repoCount} Verified Repos`,
  )

  doc.drawSectionHeading('2027 Flagship Architectural Convictions')
  for (const thesis of STRATEGIC_THESES_2027) {
    doc.drawBullet(`${thesis.numeral}: ${thesis.title}`, thesis.contrarianHook)
  }

  doc.drawSectionHeading(`Published Advisories & Technical References (${monograph.quarterLabel})`)
  monograph.posts.forEach((post, idx) => {
    doc.ensureSpace(52)
    doc.drawParagraph(`${idx + 1}. ${post.title}`, 9.6, 'F2', '0.039 0.067 0.157')
    doc.drawParagraph(post.excerpt, 8.7, 'F1', '0.118 0.161 0.231', 8)
    const refLine = post.githubRepoUrl
      ? `Advisory: https://alerasoul.net/${post.slug}/   |   Code: ${post.githubRepoUrl}`
      : `Advisory: https://alerasoul.net/${post.slug}/`
    doc.drawParagraph(refLine, 7.9, 'F3', '0 0.518 0.706', 8)
  })

  return doc.build()
}
