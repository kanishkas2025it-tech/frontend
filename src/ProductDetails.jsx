import { ArrowLeft, ArrowUpRight, BadgeCheck, PackageCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getApiError, productApi } from './api'
import ProductImage from './components/ProductImage'

export default function ProductDetails() {
  const { id } = useParams()
  const [result, setResult] = useState({ id: null, product: null, error: '' })

  useEffect(() => {
    let active = true
    productApi.get(id)
      .then(({ data }) => { if (active) setResult({ id, product: data, error: '' }) })
      .catch((requestError) => { if (active) setResult({ id, product: null, error: getApiError(requestError) }) })

    return () => { active = false }
  }, [id])

  const loading = result.id !== id
  const product = loading ? null : result.product
  const error = loading ? '' : result.error

  if (loading) {
    return <section className="detail-loading content-width"><div className="detail-skeleton" /><div className="detail-skeleton-copy"><span /><span /><span /></div></section>
  }

  if (error || !product) {
    return (
      <section className="request-state content-width" role="alert">
        <span className="eyebrow">A LITTLE DETOUR</span>
        <h1>{error || 'That piece could not be found.'}</h1>
        <Link className="button button-dark" to="/products"><ArrowLeft size={16} /> Back to the collection</Link>
      </section>
    )
  }

  return (
    <section className="product-detail content-width">
      <Link className="back-link" to="/products"><ArrowLeft size={16} /> Back to collection</Link>
      <div className="detail-layout">
        <div className="detail-image-wrap">
          <ProductImage src={product.image} alt={product.title} />
          <span className="detail-image-caption">THE FORME COLLECTION</span>
        </div>
        <div className="detail-copy">
          <span className="eyebrow">A THOUGHTFUL FIND</span>
          <h1>{product.title}</h1>
          <div className="detail-price">₹{Number(product.price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <div className="detail-divider" />
          <p className="detail-description">A considered piece for everyday living. Chosen for its purpose, made to find its place in your home.</p>
          <div className="detail-assurances">
            <span><BadgeCheck size={18} /> Thoughtfully selected</span>
            <span><PackageCheck size={18} /> Made for everyday use</span>
          </div>
          <Link className="button button-dark detail-cta" to="/products">Continue exploring <ArrowUpRight size={17} /></Link>
          <p className="detail-footnote">This catalog API does not currently support checkout or order placement.</p>
        </div>
      </div>
    </section>
  )
}
