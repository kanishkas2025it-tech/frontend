import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from './auth-context'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Forme home">
          <span className="brand-mark">f.</span> forme
        </Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/products" onClick={closeMenu}>Shop all</NavLink>
          <a href="/#our-approach" onClick={closeMenu}>Our approach</a>
          {user?.role === 'seller' && (
            <NavLink to="/seller" onClick={closeMenu}>Seller studio</NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
          )}
          <div className="nav-actions">
            {user ? (
              <>
                <Link className="nav-account" to="/dashboard" onClick={closeMenu}>My account</Link>
                <button className="nav-signup" type="button" onClick={() => { logout(); closeMenu() }}>
                  Sign out <ArrowUpRight size={15} />
                </button>
              </>
            ) : (
              <>
                <NavLink className="nav-account" to="/login" onClick={closeMenu}>Sign in</NavLink>
                <Link className="nav-signup" to="/register" onClick={closeMenu}>
                  Create account <ArrowUpRight size={15} />
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
