import { ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './auth-context'
import { getApiError } from './api'

export default function Login() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : user.role === 'seller' ? '/seller' : '/products'} replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const claims = await login(values)
      navigate(claims.role === 'admin' ? '/admin' : claims.role === 'seller' ? '/seller' : '/products', { replace: true })
    } catch (requestError) {
      setError(requestError.response ? getApiError(requestError) : requestError.message || getApiError(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-aside auth-aside-login">
        <div className="auth-aside-content">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Good things<br />are waiting.</h1>
          <p>Pick up where you left off and discover the pieces that make your everyday feel a little more yours.</p>
        </div>
        <span className="auth-aside-foot">A considered collection for living well.</span>
      </div>
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">YOUR FORME ACCOUNT</span>
          <h2>Sign in</h2>
          <p className="auth-subtitle">Welcome back. Let’s get you in.</p>
          {location.state?.registered && <div className="form-success" role="status">Your account is ready. Sign in to continue.</div>}
          {error && <div className="form-error" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              placeholder="you@example.com"
            />
            <div className="password-label">
              <label htmlFor="login-password">Password</label>
            </div>
            <div className="password-input-wrap">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={values.password}
                onChange={(event) => setValues({ ...values, password: event.target.value })}
                placeholder="Your password"
              />
              <button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <button className="button button-dark auth-submit" type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'} {loading ? <LockKeyhole size={16} /> : <ArrowRight size={17} />}
            </button>
          </form>
          <p className="auth-switch">New to Forme? <Link to="/register">Create an account <ArrowRight size={14} /></Link></p>
        </div>
      </div>
    </section>
  )
}
