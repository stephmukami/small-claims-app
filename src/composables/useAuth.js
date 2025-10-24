import { reactive, readonly } from 'vue'
import authService from '../services/auth'
import api from '../services/api'

/*
  Simple composable for authentication state.
  - Persists token in localStorage (key: sc_app_token)
  - Sets Authorization header on the axios instance when token is present
  - Exposes login/register/logout and initAuth to bootstrap on app start
*/

const STORAGE_KEY = 'sc_app_token'

const state = reactive({
  user: null,
  token: localStorage.getItem(STORAGE_KEY) || null,
  loading: false,
  error: null,
})

function setToken(token) {
  state.token = token
  if (token) {
    localStorage.setItem(STORAGE_KEY, token)
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    // best-effort decode user from JWT payload; harmless if fails
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      state.user = payload.user || payload
    } catch (e) {
      state.user = null
    }
  } else {
    localStorage.removeItem(STORAGE_KEY)
    delete api.defaults.headers.common['Authorization']
    state.user = null
  }
}

async function login(credentials = {}) {
  state.loading = true
  state.error = null
  try {
    const res = await authService.login(credentials)
    // handle common response shapes: { access } or { token } or raw token
    const token = res.data?.access || res.data?.token || res.data
    if (!token) throw new Error('No token returned from auth endpoint')
    setToken(token)
    state.loading = false
    return res
  } catch (err) {
    state.error = err?.response?.data?.detail || err?.response?.data || err.message || 'Login failed'
    state.loading = false
    throw err
  }
}

async function register(payload = {}) {
  state.loading = true
  state.error = null
  try {
    const res = await authService.register(payload)
    // some backends return a token on register
    const token = res.data?.access || res.data?.token
    if (token) setToken(token)
    state.loading = false
    return res
  } catch (err) {
    state.error = err?.response?.data || err.message || 'Registration failed'
    state.loading = false
    throw err
  }
}

async function logout() {
  state.loading = true
  try {
    // optional backend call, ignore failures
    try { await authService.logout() } catch (_) {}
  } finally {
    setToken(null)
    state.loading = false
    state.error = null
  }
}

function initAuth() {
  const token = localStorage.getItem(STORAGE_KEY)
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      state.user = payload.user || payload
    } catch (e) {
      state.user = null
    }
    state.token = token
  }
}

// public API
export default function useAuth() {
  return {
    state: readonly(state),
    login,
    register,
    logout,
    initAuth,
    setToken,
  }
}