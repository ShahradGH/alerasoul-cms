#!/usr/bin/env node
/**
 * Generates deterministic 2027 brand assets for alerasoul.net:
 *  - public/images/shahrad-og-card-2027.png (1200x630 OpenGraph social preview card)
 *  - public/icon.svg (crisp dark-Azure SA brand mark)
 *  - public/apple-touch-icon.png (180x180 PNG)
 *  - public/favicon.ico (valid 32x32 PNG-in-ICO container)
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const imagesDir = path.join(publicDir, 'images')

const require = createRequire(import.meta.url)
const sharp = require('sharp')

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a1128"/>
      <stop offset="100%" stop-color="#0f1d3d"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#00a8e8"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#bg)" stroke="url(#accent)" stroke-width="2.5"/>
  <text x="32" y="42" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="27" font-weight="800" letter-spacing="-1" fill="#f8fafc">S<tspan fill="#38bdf8">A</tspan></text>
</svg>
`

function buildPngIco(pngBuffer, size = 32) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // Reserved
  header.writeUInt16LE(1, 2) // ICO type
  header.writeUInt16LE(1, 4) // 1 image

  const entry = Buffer.alloc(16)
  entry.writeUInt8(size === 256 ? 0 : size, 0) // Width
  entry.writeUInt8(size === 256 ? 0 : size, 1) // Height
  entry.writeUInt8(0, 2) // Color palette
  entry.writeUInt8(0, 3) // Reserved
  entry.writeUInt16LE(1, 4) // Color planes
  entry.writeUInt16LE(32, 6) // Bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8) // Image data size
  entry.writeUInt32LE(22, 12) // Offset (6 + 16)

  return Buffer.concat([header, entry, pngBuffer])
}

async function main() {
  fs.mkdirSync(imagesDir, { recursive: true })

  // 1. Write public/icon.svg
  fs.writeFileSync(path.join(publicDir, 'icon.svg'), ICON_SVG, 'utf8')

  // 2. Render public/apple-touch-icon.png (180x180) and public/favicon.ico (32x32)
  const iconSvgBuf = Buffer.from(ICON_SVG)
  await sharp(iconSvgBuf).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'))
  const faviconPng = await sharp(iconSvgBuf).resize(32, 32).png().toBuffer()
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), buildPngIco(faviconPng, 32))

  // 3. Build 1200x630 OpenGraph Social Card with portrait composited on the right
  const portraitSrc = path.join(imagesDir, 'shahrad-executive-portrait-v4.png')
  if (!fs.existsSync(portraitSrc)) {
    throw new Error(`Missing source portrait: ${portraitSrc}`)
  }

  const portraitW = 356
  const portraitH = 446
  const roundedMask = Buffer.from(
    `<svg width="${portraitW}" height="${portraitH}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${portraitW}" height="${portraitH}" rx="22" ry="22" fill="#ffffff"/>
    </svg>`,
  )

  const portraitCutout = await sharp(portraitSrc)
    .resize(portraitW, portraitH, { fit: 'cover', position: 'top' })
    .composite([{ input: roundedMask, blend: 'dest-in' }])
    .png()
    .toBuffer()

  const canvasSvg = Buffer.from(`<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ogBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#060c1d"/>
        <stop offset="55%" stop-color="#0a1128"/>
        <stop offset="100%" stop-color="#0f1d3d"/>
      </linearGradient>
      <radialGradient id="cyanGlow" cx="80%" cy="22%" r="48%">
        <stop offset="0%" stop-color="rgba(0,168,232,0.26)"/>
        <stop offset="100%" stop-color="rgba(0,168,232,0)"/>
      </radialGradient>
      <linearGradient id="topBar" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#00a8e8"/>
        <stop offset="60%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#10b981"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="630" fill="url(#ogBg)"/>
    <rect width="1200" height="630" fill="url(#cyanGlow)"/>
    <rect x="0" y="0" width="1200" height="6" fill="url(#topBar)"/>

    <!-- Subtle architectural grid lines -->
    <g stroke="rgba(148,163,184,0.08)" stroke-width="1">
      <line x1="68" y1="0" x2="68" y2="630"/>
      <line x1="0" y1="538" x2="1200" y2="538"/>
    </g>

    <!-- Portrait outer frame border (placed at x=776, y=82) -->
    <rect x="772" y="78" width="364" height="454" rx="25" fill="#0f172a" stroke="#00a8e8" stroke-opacity="0.55" stroke-width="2"/>

    <!-- Eyebrow Pill -->
    <rect x="68" y="84" width="430" height="34" rx="17" fill="rgba(0,168,232,0.14)" stroke="rgba(56,189,248,0.4)" stroke-width="1"/>
    <circle cx="88" cy="101" r="4.5" fill="#10b981"/>
    <text x="104" y="106" font-family="JetBrains Mono, Consolas, monospace" font-size="13.5" font-weight="700" fill="#38bdf8" letter-spacing="1.2">UK · EMEA · GCC EXECUTIVE PORTFOLIO</text>

    <!-- Name & Headline -->
    <text x="68" y="198" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="60" font-weight="800" fill="#f8fafc" letter-spacing="-1.5">Shahrad Alerasoul</text>
    <text x="68" y="250" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="27" font-weight="700" fill="#38bdf8">Principal Cloud, Platform &amp; Enterprise AI Leader</text>

    <text x="68" y="302" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="20" font-weight="400" fill="#cbd5e1">20-Year Full-Reference Executive Dossier &amp; 6-Pillar Blueprints</text>
    <text x="68" y="332" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="20" font-weight="400" fill="#94a3b8">Azure Landing Zones · Enterprise AI Control Planes · Zero Trust · FinOps</text>

    <!-- 4-Stat Ribbon inside OG Card -->
    <g transform="translate(68, 384)">
      <rect x="0" y="0" width="154" height="96" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(56,189,248,0.28)" stroke-width="1.2"/>
      <text x="16" y="42" font-family="JetBrains Mono, Consolas, monospace" font-size="26" font-weight="800" fill="#f8fafc">£300M+</text>
      <text x="16" y="68" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="600" fill="#94a3b8">Spend Governed</text>

      <rect x="168" y="0" width="154" height="96" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(56,189,248,0.28)" stroke-width="1.2"/>
      <text x="184" y="42" font-family="JetBrains Mono, Consolas, monospace" font-size="26" font-weight="800" fill="#38bdf8">£35M+</text>
      <text x="184" y="68" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="600" fill="#94a3b8">Verified Savings</text>

      <rect x="336" y="0" width="154" height="96" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(56,189,248,0.28)" stroke-width="1.2"/>
      <text x="352" y="42" font-family="JetBrains Mono, Consolas, monospace" font-size="26" font-weight="800" fill="#f8fafc">100+</text>
      <text x="352" y="68" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="600" fill="#94a3b8">Organisations</text>

      <rect x="504" y="0" width="164" height="96" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(16,185,129,0.35)" stroke-width="1.2"/>
      <text x="520" y="42" font-family="JetBrains Mono, Consolas, monospace" font-size="26" font-weight="800" fill="#34d399">20 Years</text>
      <text x="520" y="68" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="600" fill="#94a3b8">Client Dossier</text>
    </g>

    <!-- Bottom Authority Bar -->
    <text x="68" y="586" font-family="JetBrains Mono, Consolas, monospace" font-size="19" font-weight="700" fill="#f8fafc">alerasoul.net</text>
    <text x="242" y="586" font-family="JetBrains Mono, Consolas, monospace" font-size="15.5" font-weight="500" fill="#94a3b8">/dossier/  ·  /architecture/  ·  /book/</text>
    <text x="1136" y="586" text-anchor="end" font-family="JetBrains Mono, Consolas, monospace" font-size="15" font-weight="600" fill="#38bdf8">github.com/ShahradGH</text>
  </svg>`)

  await sharp(canvasSvg)
    .composite([{ input: portraitCutout, left: 776, top: 82 }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(imagesDir, 'shahrad-og-card-2027.png'))

  const stats = [
    'public/images/shahrad-og-card-2027.png',
    'public/icon.svg',
    'public/apple-touch-icon.png',
    'public/favicon.ico',
  ].map((rel) => ({
    file: rel,
    bytes: fs.statSync(path.join(rootDir, rel)).size,
  }))
  console.log(JSON.stringify({ ok: true, assets: stats }, null, 2))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
