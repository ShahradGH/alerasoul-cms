'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'

const NAV_ITEMS = [
  { href: '/', label: 'Portfolio', match: (p: string) => p === '/' },
  {
    href: '/dossier/',
    label: '20-Year Dossier',
    match: (p: string) => p.startsWith('/dossier') || p.startsWith('/about'),
  },
  {
    href: '/architecture/',
    label: 'Blueprints',
    match: (p: string) =>
      p.startsWith('/architecture') ||
      p.startsWith('/topologies') ||
      p.startsWith('/monographs') ||
      p.startsWith('/decks'),
  },
  {
    href: '/journal/',
    label: 'Journal',
    match: (p: string) =>
      p.startsWith('/journal') || p.startsWith('/category') || p.startsWith('/tag'),
  },
] as const

export function SiteHeader() {
  const pathname = usePathname() || '/'
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
    }
    return 'dark'
  })

  const toggleTheme = () => {
    const current =
      typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light'
        : theme
    const next = current === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('sov_theme', next)
    } catch {
      // ignore storage failure
    }
    document.documentElement.setAttribute('data-theme', next)
  }

  return (
    <header className="sov-header-wrap">
      <div className="sov-header-glass">
        <Link href="/" className="sov-brand-identity" aria-label="Shahrad Alerasoul — Portfolio Home">
          <img
            src={EXECUTIVE_IDENTITY.avatarThumbPath}
            alt={EXECUTIVE_IDENTITY.name}
            width={36}
            height={36}
            className="sov-brand-avatar"
          />
          <span className="sov-brand-text">
            <span className="sov-brand-name">{EXECUTIVE_IDENTITY.name}</span>
            <span className="sov-brand-remit">UK &middot; EMEA &middot; GCC</span>
          </span>
        </Link>

        <nav className="sov-nav-pills" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sov-nav-pill${active ? ' active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="sov-header-actions">
          <button
            type="button"
            className="sov-header-theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle colour theme"
            title="Switch dark or light theme"
            suppressHydrationWarning
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <Link href="/contact/" className="sov-header-cta">
            Get in Touch
          </Link>
        </div>
      </div>
    </header>
  )
}
