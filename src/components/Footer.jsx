import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand footer-logo" to="/" aria-label="Forme home">
            <span className="brand-mark">f.</span> forme
          </Link>
          <p>Thoughtful things, made to stay.<br />A considered collection for everyday living.</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-heading">Explore</span>
            <Link to="/products">Shop all</Link>
            <Link to="/">Our story</Link>
          </div>
          <div>
            <span className="footer-heading">Account</span>
            <Link to="/login">Sign in</Link>
            <Link to="/register">Create account</Link>
          </div>
        </div>
        <Link className="footer-note" to="/products">
          Find your next favorite <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Forme Goods</span>
        <span>Made for the everyday.</span>
      </div>
    </footer>
  )
}
