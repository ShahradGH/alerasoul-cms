'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { EXECUTIVE_IDENTITY } from '@/data/executive-dossier'

export function ArticleStickyBar({ title }: { title: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <aside
      className={`sov-sticky-readbar${visible ? ' is-visible' : ''}`}
      aria-label="Author Executive Context"
      aria-hidden={!visible}
    >
      <div className="sov-sticky-readbar-inner">
        <div className="sov-sticky-readbar-left">
          <img
            src={EXECUTIVE_IDENTITY.avatarThumbPath}
            alt={EXECUTIVE_IDENTITY.name}
            width={30}
            height={30}
            className="sov-sticky-readbar-avatar"
          />
          <div className="sov-sticky-readbar-meta">
            <span className="sov-sticky-readbar-author">{EXECUTIVE_IDENTITY.name}</span>
            <span className="sov-sticky-readbar-title">{title}</span>
          </div>
        </div>
        <div className="sov-sticky-readbar-actions">
          <Link href="/dossier/" className="sov-inline-link">
            20-Year Dossier &rarr;
          </Link>
          <a
            href={EXECUTIVE_IDENTITY.bookingPath}
            target="_blank"
            rel="noopener noreferrer"
            className="sov-header-book-btn"
          >
            Book a Slot &#8599;
          </a>
        </div>
      </div>
    </aside>
  )
}
