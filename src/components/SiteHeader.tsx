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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
      <div className={`sov-header-glass${mobileMenuOpen ? ' is-menu-open' : ''}`}>
        <Link
          href="/"
          className="sov-brand-identity"
          aria-label="Shahrad Alerasoul — Portfolio Home"
          onClick={() => setMobileMenuOpen(false)}
        >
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

        <nav className="sov-nav-pills sov-desktop-only" aria-label="Primary Navigation">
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

        <div className="sov-header-actions sov-desktop-only">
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
          <a
            href={EXECUTIVE_IDENTITY.bookingPath}
            target="_blank"
            rel="noopener noreferrer"
            className="sov-header-book-btn"
          >
            Book a Slot
          </a>
          <Link href="/contact/" className="sov-header-cta">
            Get in Touch
          </Link>
        </div>

        {/* Compact Single-Row Mobile Controls (< 920px) */}
        <div className="sov-header-mobile-controls">
          <a
            href={EXECUTIVE_IDENTITY.bookingPath}
            target="_blank"
            rel="noopener noreferrer"
            className="sov-header-cta sov-mobile-book-pill"
          >
            Book
          </a>
          <button
            type="button"
            className="sov-mobile-menu-btn"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="sov-mobile-drawer" role="region" aria-label="Mobile Navigation Menu">
            <nav className="sov-mobile-nav-list" aria-label="Mobile Primary Navigation">
              {NAV_ITEMS.map((item) => {
                const active = item.match(pathname)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`sov-mobile-nav-link${active ? ' active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
            <div className="sov-mobile-drawer-actions">
              <a
                href={EXECUTIVE_IDENTITY.bookingPath}
                target="_blank"
                rel="noopener noreferrer"
                className="sov-btn-primary"
                style={{ justifyContent: 'center' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Book a Calendar Slot &#8599;
              </a>
              <Link
                href="/contact/"
                className="sov-btn-secondary"
                style={{ justifyContent: 'center' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Get in Touch &rarr;
              </Link>
              <button
                type="button"
                className="sov-header-theme-btn"
                onClick={toggleTheme}
                aria-label="Toggle colour theme"
                suppressHydrationWarning
              >
                Theme: {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
