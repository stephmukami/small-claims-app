<template>
  <div class="reset-page">
    <div class="card">
      <h1 class="title">Password reset</h1>
      <p class="subtitle">Enter your email and we'll send reset instructions.</p>

      <form @submit.prevent="onSubmit" class="form">
        <div class="form-group">
          <label class="label">Email</label>
          <input v-model="email" type="email" required class="input" />
        </div>

        <div v-if="message" class="message">{{ message }}</div>
        <div v-if="error" class="error">{{ error }}</div>

        <div class="actions">
          <button type="submit" :disabled="loading" class="submit-btn">Send reset link</button>
          <router-link to="/login" class="link">Back to login</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import authService from '../../services/auth' // no auth token required for this call

export default {
  setup() {
    const email = ref('')
    const loading = ref(false)
    const message = ref('')
    const error = ref(null)

    // Typical backend endpoint: POST /api/auth/password-reset/ { email }
    async function onSubmit() {
      loading.value = true
      message.value = ''
      error.value = null
      try {
        await authService.passwordResetRequest({ email: email.value })
        message.value = 'If that email exists, a reset link has been sent.'
      } catch (err) {
        error.value = err?.response?.data?.detail || err.message || 'Request failed'
      } finally {
        loading.value = false
      }
    }

    return { email, loading, onSubmit, message, error }
  }
}
</script>

<style scoped>
/* Password reset request styles (Tailwind via @apply) */

.reset-page {
  @apply min-h-screen flex items-center justify-center bg-gray-50;
}

.card {
  @apply w-full max-w-md bg-white p-8 rounded shadow;
}

.title {
  @apply text-xl font-semibold mb-2;
}

.subtitle {
  @apply text-sm text-gray-600 mb-4;
}

.form {
  @apply space-y-4;
}

.label {
  @apply block text-sm font-medium mb-1;
}

.input {
  @apply w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400;
}

.message {
  @apply text-sm text-green-600;
}

.error {
  @apply text-sm text-red-600;
}

.actions {
  @apply flex items-center justify-between;
}

.submit-btn {
  @apply bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-60;
}

.link {
  @apply text-sm text-indigo-600 hover:underline;
}
</style>