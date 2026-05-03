import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer-nav">
      <div className="container footer-nav-content">
        <div>&copy; 2023 AdVantage Media.</div>
        <div className="social-links">
          <Link href="/services">Services</Link>
          <Link href="/story">About</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Contact</Link>
          <span style={{ opacity: 0.3 }}>|</span>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
        </div>
      </div>
    </footer>
  )
}
