import { useMemo, useState } from 'react'
import { authApi, TOKEN_KEY } from './api'
import { AuthContext } from './auth-context'

function readClaims(token) {
  try {
    const encoded = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(encoded))
    if (!payload.exp || payload.exp * 1000 <= Date.now()) return null
    return payload
  } catch {
    return null
  }
}

function readSession() {
  const token = localStorage.getItem(TOKEN_KEY)
  if (!token) return null
  const claims = readClaims(token)
  if (!claims) {
    localStorage.removeItem(TOKEN_KEY)
    return null
  }
  return { token, ...claims }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession)

  async function login(credentials) {
    const { data } = await authApi.login(credentials)
    const claims = readClaims(data.token)
    if (!claims) throw new Error('The server returned an invalid session token.')
    localStorage.setItem(TOKEN_KEY, data.token)
    setUser({ token: data.token, ...claims })
    return claims
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

