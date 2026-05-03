'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path ? 'active' : ''
  }

  return (
    <header>
      <div className="container nav-content">
        <Link href="/" className="logo" style={{ cursor: 'pointer' }}>
          <div className="logo-icon"></div>
          AdVantage
        </Link>
        <nav className="nav-links" id="main-nav">
          <Link href="/services" className={isActive('/services')} data-page="page-services">
            Services
          </Link>
          <Link href="/story" className={isActive('/story')} data-page="page-story">
            Our Story
          </Link>
          <Link href="/resources" className={isActive('/resources')} data-page="page-resources">
            Resources
          </Link>
          <Link href="/contact" className={isActive('/contact')} data-page="page-contact">
            Contact
          </Link>
        </nav>
        <Link href="/contact" className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
          Get a Free Audit
        </Link>
      </div>
    </header>
  )
}
