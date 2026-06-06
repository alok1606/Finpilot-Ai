import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({ baseURL: API_URL })

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post('/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/login', data),
}

export const transactionsApi = {
  upload: (file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post('/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } })
  },
  getAll: () => api.get('/transactions'),
  delete: (id: number) => api.delete(`/transactions/${id}`),
}

export const analyticsApi = {
  get: () => api.get('/analytics'),
}

export const forecastApi = {
  get: () => api.get('/forecast'),
}

export const anomaliesApi = {
  get: () => api.get('/anomalies'),
}

export const recommendationsApi = {
  get: () => api.get('/recommendations'),
}

export const aiApi = {
  chat: (message: string) => api.post('/ai/chat', { message }),
}

export default api
