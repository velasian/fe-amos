import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request Interceptor
api.interceptors.request.use(config => {
  // Jika mengirim file (FormData), hapus Content-Type default agar browser bisa otomatis 
  // mengatur multipart/form-data beserta string boundary-nya.
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }

  const authData = localStorage.getItem('amos-auth')
  if (authData) {
    try {
      const { token } = JSON.parse(authData)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    } catch (e) {
      // ignore parse error
    }
  }
  return config
})

let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

// Response Interceptor
api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config

    // Jika error 401 dan bukan dari endpoint login/refresh (mencegah infinite loop)
    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes('/auth/login') && !originalRequest.url.includes('/auth/refresh')) {
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject })
        }).then(token => {
          originalRequest.headers.Authorization = 'Bearer ' + token
          return api(originalRequest)
        }).catch(err => {
          return Promise.reject(err)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        // Panggil endpoint refresh (backend akan membaca refresh_token dari HTTP-Only cookie)
        // Pastikan withCredentials = true agar cookie dikirim
        const refreshResponse = await api.post('/auth/refresh', {}, { withCredentials: true })
        
        const newAccessToken = refreshResponse.data.access_token

        // Update di localStorage agar session auth tetap sinkron
        const authData = localStorage.getItem('amos-auth')
        if (authData) {
          try {
            const parsed = JSON.parse(authData)
            parsed.token = newAccessToken
            localStorage.setItem('amos-auth', JSON.stringify(parsed))
          } catch (e) { }
        }

        api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        processQueue(null, newAccessToken)
        return api(originalRequest)
        
      } catch (refreshError) {
        processQueue(refreshError, null)
        // Jika refresh token juga mati, bersihkan state & paksa ke login
        localStorage.removeItem('amos-auth')
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default api
