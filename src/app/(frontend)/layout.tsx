import React from 'react'
import type { Metadata } from 'next'
import './styles.css'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ThemeAndEnhancements } from '@/components/ThemeAndEnhancements'

import { DEFAULT_OG_IMAGE_ALT, DEFAULT_OG_IMAGE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL((process.env.NEXT_PUBLIC_SITE_URL || 'https://alerasoul.net').replace(/\/$/, '')),
  title: {
    default: 'Shahrad Alerasoul — Principal Cloud, Platform & Enterprise AI Architecture Leader',
    template: '%s | Shahrad Alerasoul',
  },
  description:
    '20-year executive architecture portfolio & full-reference client dossier: £300M+ cloud & AI spend governed, £35M+ verified savings, 100+ organisations transformed across UK, EMEA & GCC.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Shahrad Alerasoul',
    locale: 'en_GB',
    url: 'https://alerasoul.net/',
    title: 'Shahrad Alerasoul — Principal Cloud, Platform & Enterprise AI Architecture Leader',
    description:
      '20-year executive architecture portfolio & full-reference client dossier: £300M+ cloud & AI spend governed, £35M+ verified savings, 100+ organisations transformed across UK, EMEA & GCC.',
    images: [
      {
        url: DEFAULT_OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shahrad Alerasoul — Principal Cloud, Platform & Enterprise AI Architecture Leader',
    description:
      '20-year executive architecture portfolio & full-reference client dossier: £300M+ cloud & AI spend governed, £35M+ verified savings, 100+ organisations transformed across UK, EMEA & GCC.',
    images: [DEFAULT_OG_IMAGE_URL],
  },
  alternates: {
    types: {
      'application/rss+xml': 'https://alerasoul.net/feed/',
    },
  },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('sov_theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <SiteHeader />
        <main className="sov-container">{children}</main>
        <SiteFooter />
        <ThemeAndEnhancements />
      </body>
    </html>
  )
}
