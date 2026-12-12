import { ArrowRight, Eye, EyeOff, ShoppingBag, Store } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi, getApiError } from './api'

const initialValues = { username: '', email: '', password: '', role: 'buyer' }

function validate(values) {
  const errors = {}
  if (!/^[a-zA-Z0-9_]{3,30}$/.test(values.username.trim())) {
    errors.username = 'Use 3–30 letters, numbers, or underscores.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (values.password.length < 8 || values.password.length > 72 ||
    !/[a-z]/.test(values.password) || !/[A-Z]/.test(values.password) || !/[0-9]/.test(values.password)) {
    errors.password = 'Use 8–72 characters with a lowercase letter, uppercase letter, and number.'
  }
  return errors
}

export default function Signup() {
  const [values, setValues] = useState(initialValues)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [requestError, setRequestError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    const formErrors = validate(values)
    setErrors(formErrors)
    setRequestError('')
    if (Object.keys(formErrors).length) return

    setLoading(true)
    try {
      await authApi.register({
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password,
        role: values.role,
      })
      navigate('/login', { replace: true, state: { registered: true } })
    } catch (error) {
      setRequestError(getApiError(error))
    } finally {
      setLoading(false)
    }
  }

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  return (
    <section className="auth-page register-page">
      <div className="auth-aside auth-aside-register">
        <div className="auth-aside-content">
          <span className="eyebrow">A GOOD PLACE TO BEGIN</span>
          <h1>Make a little<br /><em>more room.</em></h1>
          <p>Find thoughtful things for your home, or bring your own best work to a community that cares about the details.</p>
          <div className="register-benefits">
            <span><ShoppingBag size={17} /> Discover considered finds</span>
            <span><Store size={17} /> Share your work as a seller</span>
          </div>
        </div>
        <span className="auth-aside-foot">Join us in making everyday matter.</span>
      </div>
      <div className="auth-panel">
        <div className="auth-form-wrap register-form-wrap">
          <span className="eyebrow">JOIN THE FORME COMMUNITY</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">A few details and you’re in.</p>
          {requestError && <div className="form-error" role="alert">{requestError}</div>}
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="register-username">Username</label>
            <input id="register-username" type="text" autoComplete="username" required maxLength={30} value={values.username} onChange={(event) => update('username', event.target.value)} placeholder="Choose a username" aria-invalid={Boolean(errors.username)} />
            {errors.username && <span className="field-error">{errors.username}</span>}
            <label htmlFor="register-email">Email address</label>
            <input id="register-email" type="email" autoComplete="email" required value={values.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
            {errors.email && <span className="field-error">{errors.email}</span>}
            <label htmlFor="register-password">Password</label>
            <div className="password-input-wrap">
              <input id="register-password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" required value={values.password} onChange={(event) => update('password', event.target.value)} placeholder="Create a strong password" aria-invalid={Boolean(errors.password)} />
              <button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {errors.password && <span className="field-error">{errors.password}</span>}
            <fieldset className="role-picker">
              <legend>I’m here as a</legend>
              <label className={`role-option ${values.role === 'buyer' ? 'selected' : ''}`}>
                <input type="radio" name="role" value="buyer" checked={values.role === 'buyer'} onChange={() => update('role', 'buyer')} />
                <ShoppingBag size={18} /><span><strong>Buyer</strong><small>Discover and shop</small></span>
              </label>
              <label className={`role-option ${values.role === 'seller' ? 'selected' : ''}`}>
                <input type="radio" name="role" value="seller" checked={values.role === 'seller'} onChange={() => update('role', 'seller')} />
                <Store size={18} /><span><strong>Seller</strong><small>Share your collection</small></span>
              </label>
            </fieldset>
            <button className="button button-dark auth-submit" type="submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Create account'} <ArrowRight size={17} />
            </button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in <ArrowRight size={14} /></Link></p>
          <p className="form-footnote">Admin access is managed by the store and can’t be self-registered.</p>
        </div>
      </div>
    </section>
  )
}