import { ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getApiError, productApi } from './api'
import ProductCard from './components/ProductCard'

export default function Products() {
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    productApi.list()
      .then(({ data }) => { if (active) setProducts(Array.isArray(data) ? data : []) })
      .catch((requestError) => { if (active) setError(getApiError(requestError)) })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [])

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products
    return products.filter((product) => product.title?.toLowerCase().includes(term))
  }, [products, query])

  return (
    <section className="collection-page content-width">
      <div className="collection-intro">
        <span className="eyebrow">THE FORME COLLECTION</span>
        <h1>Objects to <em>keep.</em></h1>
        <p>Useful, beautiful things for the everyday. Each one chosen with care.</p>
      </div>
      <div className="collection-toolbar">
        <span className="result-count">{loading ? 'Finding good things…' : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'piece' : 'pieces'}`}</span>
        <label className="search-field">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search products by name</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" />
        </label>
        <span className="sort-label"><SlidersHorizontal size={16} /> Curated for you</span>
      </div>
      {loading ? (
        <div className="loading-grid" aria-label="Loading products">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => <div className="skeleton-card" key={item}><div /><span /></div>)}
        </div>
      ) : error ? (
        <div className="request-state" role="alert">
          <h2>We couldn’t load the collection.</h2><p>{error}</p>
          <Link className="button button-dark" to="/login">Return to sign in <ArrowUpRight size={16} /></Link>
        </div>
      ) : filteredProducts.length ? (
        <div className="product-grid collection-grid">
          {filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h2>{query ? 'Nothing by that name, yet.' : 'The shelves are taking shape.'}</h2>
          <p>{query ? 'Try another search to find what you’re looking for.' : 'There are no products in the collection yet.'}</p>
          {query && <button className="text-link" type="button" onClick={() => setQuery('')}>Clear your search <ArrowUpRight size={16} /></button>}
        </div>
      )}
    </section>
  )
}