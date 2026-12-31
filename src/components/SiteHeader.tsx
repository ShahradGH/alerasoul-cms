import Link from 'next/link'
import React from 'react'

export function SiteHeader() {
  return (
    <header className="sov-header">
      <div className="sov-header-inner">
        <Link href="/" className="sov-brand">
          Shahrad Alerasoul
        </Link>
        <nav className="sov-nav" aria-label="Primary Navigation">
          <Link href="/">Overview</Link>
          <Link href="/dossier/">Executive Dossier</Link>
          <Link href="/architecture/">Blueprints &amp; Topologies</Link>
          <Link href="/#journal">Journal</Link>
          <Link href="/contact/">Contact</Link>
          <Link href="/feed/" prefetch={false}>RSS</Link>
        </nav>
      </div>
    </header>
  )
}
