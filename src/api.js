import axios from 'axios'

export const TOKEN_KEY = 'forme_auth_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://backend-sece-ecom-vybp.onrender.com',
  headers: { 'Content-Type': 'application/json' },
  timeout: 20000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const authApi = {
  register: (body) => api.post('/api/register', body),
  login: (body) => api.post('/api/login', body),
}

export const productApi = {
  list: () => api.get('/products', { params: { maxlimit: 100 } }),
  get: (id) => api.get('/product', { params: { pid: id } }),
  create: (body) => api.post('/products', body),
  update: (id, body) => api.patch(`/product/${id}`, body),
  remove: (id) => api.delete(`/product/${id}`),
}

export function getApiError(error) {
  const validationErrors = error.response?.data?.errors
  if (Array.isArray(validationErrors) && validationErrors.length > 0) {
    const messages = validationErrors.map((item) => item.message || String(item)).filter(Boolean)
    const summary = error.response?.data?.msg
    return summary ? `${summary}: ${messages.join('; ')}` : messages.join('; ')
  }

  if (error.response?.data?.msg) return error.response.data.msg
  if (error.code === 'ECONNABORTED') return 'The request took too long. Please try again.'
  if (!error.response) return 'Unable to reach the store. Check your connection and try again.'
  return 'Something went wrong. Please try again.'
}
