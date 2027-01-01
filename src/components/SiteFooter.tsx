import Link from 'next/link'
import React from 'react'

export function SiteFooter() {
  return (
    <footer className="sov-footer">
      <div className="sov-footer-inner">
        <div>
          &copy; {new Date().getUTCFullYear()} Shahrad Alerasoul &mdash; Principal Cloud, Platform &amp; Enterprise AI
          Architecture Leader
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Link href="/colophon/">System Architecture &amp; Live Edge Telemetry</Link>
          <Link href="/privacy/">Privacy Policy</Link>
          <a href="/book/" target="_blank" rel="noopener noreferrer">
            Book a Slot
          </a>
          <Link href="/contact/">Contact</Link>
          <Link href="/feed/" prefetch={false}>RSS Feed</Link>
          <a href="https://github.com/ShahradGH" target="_blank" rel="noopener noreferrer">
            GitHub (@ShahradGH)
          </a>
          <a href="https://www.linkedin.com/in/shahradalerasoul/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
