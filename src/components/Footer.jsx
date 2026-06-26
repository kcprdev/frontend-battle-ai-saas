export default function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="footer-brand">
        <span className="brand-mark" aria-hidden="true"></span>
        <div>
          <strong>Armory</strong>
          <p>AI operations for modern enterprises.</p>
        </div>
      </div>
      <div className="footer-links">
        <div>
          <p>Quick links</p>
          <a href="#pricing">Pricing</a>
          <a href="#projects">Projects</a>
          <a href="#articles">Articles</a>
        </div>
        <div>
          <p>Company</p>
          <a href="#">About us</a>
          <a href="#">Contact</a>
          <a href="#">Book a call</a>
        </div>
      </div>
      <p className="footer-copy">©2026 Armory AI. All rights reserved.</p>
    </footer>
  )
}
