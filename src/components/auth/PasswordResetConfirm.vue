<template>
  <div class="reset-confirm-page">
    <div class="card">
      <h1 class="title">Set a new password</h1>

      <form @submit.prevent="onSubmit" class="form">
        <div class="form-group">
          <label class="label">New password</label>
          <input v-model="password" type="password" required class="input" />
        </div>

        <div v-if="message" class="message">{{ message }}</div>
        <div v-if="error" class="error">{{ error }}</div>

        <div class="actions">
          <button type="submit" :disabled="loading" class="submit-btn">Set password</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import authService from '../../services/auth'

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const password = ref('')
    const loading = ref(false)
    const message = ref('')
    const error = ref(null)

    // Expect uid/token as query params: /password-reset/confirm?uid=...&token=...
    const uid = route.query.uid
    const token = route.query.token

    async function onSubmit() {
      loading.value = true
      message.value = ''
      error.value = null
      try {
        await authService.passwordResetConfirm({ uid, token, new_password: password.value })
        message.value = 'Password has been reset. Redirecting to login...'
        setTimeout(() => router.replace({ name: 'Login' }), 1100)
      } catch (err) {
        error.value = err?.response?.data || err.message || 'Reset failed'
      } finally {
        loading.value = false
      }
    }

    return { password, onSubmit, loading, message, error }
  }
}
</script>

<style scoped>
/* Password reset confirm styles */

.reset-confirm-page {
  @apply min-h-screen flex items-center justify-center bg-gray-50;
}

.card {
  @apply w-full max-w-md bg-white p-8 rounded shadow;
}

.title {
  @apply text-xl font-semibold mb-4;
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
  @apply flex justify-between items-center;
}

.submit-btn {
  @apply bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-60;
}
</style>