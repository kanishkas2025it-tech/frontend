
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Leaf, PackageCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from './auth-context'
import { getApiError, productApi } from './api'
import ProductCard from './components/ProductCard'

export default function Home() {
  const { user } = useAuth()
  const [catalog, setCatalog] = useState({ owner: null, products: [], error: '' })

  useEffect(() => {
    if (!user) return

    let active = true
    productApi.list()
      .then(({ data }) => { if (active) setCatalog({ owner: user.sub, products: Array.isArray(data) ? data.slice(0, 4) : [], error: '' }) })
      .catch((requestError) => { if (active) setCatalog({ owner: user.sub, products: [], error: getApiError(requestError) }) })

    return () => { active = false }
  }, [user])

  const loading = Boolean(user) && catalog.owner !== user.sub
  const products = catalog.owner === user?.sub ? catalog.products : []
  const error = catalog.owner === user?.sub ? catalog.error : ''

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A quieter kind of good</span>
          <h1>Make room for<br /><em>the well-made.</em></h1>
          <p>Everyday objects with a little more thought behind them. Meet a considered collection for living well, and living simply.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/products">Explore the collection <ArrowRight size={17} /></Link>
            {!user && <Link className="button button-text" to="/register">Join the community <ArrowUpRight size={16} /></Link>}
          </div>
          <div className="hero-note">
            <div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span></div>
            <span>Good things, chosen with care.</span>
          </div>
          <a className="scroll-cue" href="#featured"><ArrowDown size={16} /> Scroll to discover</a>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85"
            alt="Warm, thoughtfully styled living space"
          />
          <div className="hero-image-label"><span>THE EVERYDAY EDIT</span><span>VOL. 01 — OBJECTS FOR HOME</span></div>
          <div className="hero-stamp"><span>MADE TO</span><strong>last</strong><span>AND TO LOVE</span></div>
        </div>
        <div className="hero-index">01 <span>—</span> 04</div>
      </section>

      <section className="values-strip" id="our-approach">
        <div><Leaf size={19} /><span>Less, but better</span></div>
        <div><BadgeCheck size={19} /><span>Considered by design</span></div>
        <div><PackageCheck size={19} /><span>Made for everyday use</span></div>
      </section>

      <section className="featured-section content-width" id="featured">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A FEW GOOD THINGS</span>
            <h2>Find your new <em>favorite.</em></h2>
          </div>
          <Link className="text-link" to="/products">Shop the collection <ArrowUpRight size={16} /></Link>
        </div>
        {!user ? (
          <div className="catalog-prompt">
            <div>
              <span className="eyebrow">YOUR NEXT DISCOVERY</span>
              <h3>A collection worth<br />getting to know.</h3>
              <p>Sign in to browse the latest pieces from our independent makers.</p>
            </div>
            <Link className="button button-dark" to="/login">Sign in to explore <ArrowRight size={17} /></Link>
          </div>
        ) : loading ? (
          <div className="loading-grid" aria-label="Loading featured products">
            {[1, 2, 3, 4].map((item) => <div className="skeleton-card" key={item}><div /><span /></div>)}
          </div>
        ) : error ? (
          <div className="inline-error" role="alert">{error} <Link to="/login">Sign in again</Link></div>
        ) : products.length ? (
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        ) : (
          <div className="empty-state"><p>No pieces have been added just yet.</p><Link className="text-link" to="/products">Browse the collection <ArrowRight size={16} /></Link></div>
        )}
      </section>

      <section className="story-banner">
        <div className="story-image">
          <img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1200&q=85" alt="Soft sunlight across a simple home interior" loading="lazy" />
          <span className="story-image-caption">A HOME, A LITTLE MORE YOURS</span>
        </div>
        <div className="story-copy">
          <span className="eyebrow">THE FORME POINT OF VIEW</span>
          <h2>Good design isn’t<br />loud. <em>It just feels right.</em></h2>
          <p>We believe the things you live with should earn their place. We bring together useful, beautiful finds from makers who care about how things are made — and how they make you feel.</p>
          <Link className="text-link" to="/products">Get to know the collection <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="newsletter-strip content-width">
        <div><span className="eyebrow">A NOTE FROM FORME</span><h2>Make everyday <em>matter.</em></h2></div>
        <p>Thoughtful finds, new arrivals, and a little inspiration for your space.</p>
        <Link className="button button-dark" to={user ? '/products' : '/register'}>{user ? 'Explore the shop' : 'Join us'} <ArrowUpRight size={16} /></Link>
      </section>
    </>
  )
}