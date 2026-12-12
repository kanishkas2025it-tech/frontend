import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductImage from './ProductImage'

export default function ProductCard({ product }) {
  return (
    <Link className="product-card" to={`/products/${product._id}`}>
      <div className="product-card-image">
        <ProductImage src={product.image} alt={product.title} />
        <span className="product-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>
      <div className="product-card-info">
        <h3>{product.title}</h3>
        <span className="product-price">₹{Number(product.price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      </div>
    </Link>
  )
}
