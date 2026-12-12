import { ArrowDownRight, ArrowUpRight, ImagePlus, Pencil, Plus, Search, ShieldCheck, Store, Trash2, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useAuth } from './auth-context'
import { getApiError, productApi } from './api'
import ProductImage from './components/ProductImage'

const emptyForm = { title: '', price: '', image: '' }

export default function Dashboard() {
  const { user } = useAuth()
  const isAdmin = user.role === 'admin'
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)
  const [query, setQuery] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    productApi.list()
      .then(({ data }) => {
        if (!active) return
        const allProducts = Array.isArray(data) ? data : []
        setProducts(isAdmin ? allProducts : allProducts.filter((product) => String(product.sellerId) === String(user.sub)))
        setError('')
      })
      .catch((requestError) => { if (active) setError(getApiError(requestError)) })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [isAdmin, refreshKey, user.sub])

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase()
    return term ? products.filter((product) => product.title?.toLowerCase().includes(term)) : products
  }, [products, query])

  function openCreate() {
    setEditing(null)
    setForm(emptyForm)
    setError('')
    setModalOpen(true)
  }

  function openEdit(product) {
    setEditing(product)
    setForm({ title: product.title, price: String(product.price), image: product.image })
    setError('')
    setModalOpen(true)
  }

  async function saveProduct(event) {
    event.preventDefault()
    setError('')
    setSaving(true)
    const body = { title: form.title.trim(), price: Number(form.price), image: form.image.trim() }
    try {
      if (editing) {
        await productApi.update(editing._id, body)
        setNotice('Your changes have been saved.')
      } else {
        await productApi.create(body)
        setNotice('Your product is now in the collection.')
      }
      setModalOpen(false)
      setLoading(true)
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setSaving(false)
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`Remove “${product.title}” from the collection?`)) return
    setDeletingId(product._id)
    setError('')
    setNotice('')
    try {
      await productApi.remove(product._id)
      setNotice('The product has been removed.')
      setLoading(true)
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setDeletingId('')
    }
  }

  return (
    <section className="dashboard-page content-width">
      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">{isAdmin ? 'STORE ADMINISTRATION' : 'YOUR SELLER STUDIO'}</span>
          <h1>{isAdmin ? 'The collection.' : 'Your collection.'}</h1>
          <p>{isAdmin ? 'Manage every piece currently listed in the store.' : 'Add and manage the pieces you’ve brought to Forme.'}</p>
        </div>
        <button className="button button-dark" type="button" onClick={openCreate}><Plus size={17} /> Add a product</button>
      </div>

      <div className="dashboard-summary">
        <div className="summary-icon">{isAdmin ? <ShieldCheck size={19} /> : <Store size={19} />}</div>
        <div><span className="summary-label">LISTED PRODUCTS</span><strong>{loading ? '—' : products.length.toString().padStart(2, '0')}</strong></div>
        <span className="summary-spacer" />
        <span className="summary-caption">{isAdmin ? 'Across the whole store' : 'Your pieces in the collection'}</span>
        <ArrowDownRight className="summary-arrow" size={19} />
      </div>

      {notice && <div className="form-success dashboard-notice" role="status">{notice}<button type="button" aria-label="Dismiss message" onClick={() => setNotice('')}><X size={15} /></button></div>}
      {error && !modalOpen && <div className="form-error dashboard-notice" role="alert">{error}</div>}

      <div className="dashboard-toolbar">
        <div><span className="eyebrow">PRODUCT MANAGEMENT</span><h2>Your listings <span>({products.length})</span></h2></div>
        <label className="search-field dashboard-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search your products</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a product" />
        </label>
      </div>

      {loading ? (
        <div className="loading-grid dashboard-grid" aria-label="Loading products">
          {[1, 2, 3].map((item) => <div className="skeleton-card" key={item}><div /><span /></div>)}
        </div>
      ) : visibleProducts.length ? (
        <div className="dashboard-products">
          {visibleProducts.map((product) => (
            <article className="manage-card" key={product._id}>
              <div className="manage-image"><ProductImage src={product.image} alt={product.title} /></div>
              <div className="manage-info">
                <span className="manage-status"><span /> LIVE IN COLLECTION</span>
                <h3>{product.title}</h3>
                <strong>₹{Number(product.price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                <span className="manage-id">ID · {product._id}</span>
              </div>
              <div className="manage-actions">
                <button type="button" className="icon-action" onClick={() => openEdit(product)} aria-label={`Edit ${product.title}`}><Pencil size={16} /> <span>Edit</span></button>
                <button type="button" className="icon-action danger-action" disabled={deletingId === product._id} onClick={() => deleteProduct(product)} aria-label={`Delete ${product.title}`}>
                  <Trash2 size={16} /> <span>{deletingId === product._id ? 'Removing…' : 'Remove'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="dashboard-empty">
          <span className="empty-icon"><ImagePlus size={22} /></span>
          <h3>{query ? 'No matching products.' : 'A good place to start.'}</h3>
          <p>{query ? 'Try another search.' : 'Add your first product and make it part of the collection.'}</p>
          {!query && <button className="text-link" type="button" onClick={openCreate}>Add your first product <ArrowUpRight size={16} /></button>}
        </div>
      )}

      {modalOpen && (
        <div className="modal-backdrop">
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
            <div className="modal-heading">
              <div><span className="eyebrow">{editing ? 'REFINE YOUR LISTING' : 'ADD TO THE COLLECTION'}</span><h2 id="product-modal-title">{editing ? 'Edit product' : 'New product'}</h2></div>
              <button type="button" className="icon-action modal-close" aria-label="Close dialog" onClick={() => { setModalOpen(false); setError('') }}><X size={19} /></button>
            </div>
            {error && <div className="form-error" role="alert">{error}</div>}
            <form className="product-form" onSubmit={saveProduct}>
              <label htmlFor="product-title">Product name</label>
              <input id="product-title" type="text" required maxLength={200} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Stoneware serving bowl" />
              <label htmlFor="product-price">Price (₹)</label>
              <input id="product-price" type="number" required min="0" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="0.00" />
              <label htmlFor="product-image">Image URL</label>
              <input id="product-image" type="text" required maxLength={2048} value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="https://example.com/image.jpg" />
              <p className="form-footnote">Product ownership is assigned by the store using your signed-in account.</p>
              <div className="modal-actions">
                <button type="button" className="button button-light" onClick={() => { setModalOpen(false); setError('') }}>Cancel</button>
                <button type="submit" className="button button-dark" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add product'} <ArrowUpRight size={16} /></button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  )
}
