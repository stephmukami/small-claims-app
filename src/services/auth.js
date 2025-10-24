import api from './api'

// NOTE:
// These endpoints are common patterns used by Django REST Framework (djoser / simplejwt) or custom Node APIs.
// Adjust the paths and response handling below to match your backend.
//
// Common shapes:
// - Login returns { access: '<jwt>' } or { token: '<jwt>' }
// - Register may return token or just 201 created
// - Password reset request: POST /api/auth/password-reset/ { email }
// - Password reset confirm: POST /api/auth/password-reset/confirm/ { uid, token, new_password }

export default {
  login(payload) {
    // payload: { email, password } or { username, password }
    return api.post('/api/auth/login/', payload)
  },
  register(payload) {
    // payload: { name, email, password } or similar depending on backend
    return api.post('/api/auth/register/', payload)
  },
  logout() {
    // optional endpoint — some backends don't require server-side logout for token auth
    return api.post('/api/auth/logout/')
  },
  passwordResetRequest(payload) {
    // payload: { email }
    return api.post('/api/auth/password-reset/', payload)
  },
  passwordResetConfirm(payload) {
    // payload: { uid, token, new_password } or { token, new_password } depending on backend
    return api.post('/api/auth/password-reset/confirm/', payload)
  }
}