import axios from 'axios'

/*
  Simple axios instance used across services.
  Configure VITE_API_BASE_URL in .env if your backend is remote,
  otherwise leave empty to use relative paths.
*/
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

// helpful: attach interceptor to refresh/remove token if 401, optionally log
api.interceptors.response.use(
  res => res,
  err => {
    // optional: handle global 401 here
    return Promise.reject(err)
  }
)

export default api