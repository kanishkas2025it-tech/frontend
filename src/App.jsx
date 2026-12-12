import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './AuthContext'
import { useAuth } from './auth-context'
import Footer from './components/Footer'
import Header from './Header'
import Dashboard from './Dashboard'
import Home from './Home'
import Login from './Login'
import ProductDetails from './ProductDetails'
import Products from './Products'
import Signup from './Signup'

function ProtectedRoute({ roles, children }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return children
}

function DashboardRedirect() {
  const { user } = useAuth()
  if (user?.role === 'admin') return <Navigate to="/admin" replace />
  if (user?.role === 'seller') return <Navigate to="/seller" replace />
  return <Navigate to="/products" replace />
}

function AppRoutes() {
  return (
    <AuthProvider>
      <div className="app-shell">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
            <Route path="/products/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Signup />} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardRedirect /></ProtectedRoute>} />
            <Route path="/seller" element={<ProtectedRoute roles={['seller']}><Dashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><Dashboard /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}

function NotFound() {
  return (
    <section className="message-page">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>This page isn’t on the shelf.</h1>
      <a className="button button-dark" href="/">Back to home</a>
    </section>
  )
}

export default function App() {
  return <AppRoutes />
}
