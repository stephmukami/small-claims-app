<template>
  <div class="login-page">
    <div class="card">
      <h1 class="title">Sign in to Judiciary</h1>
      <form @submit.prevent="onSubmit" class="form">
        <div class="form-group">
          <label class="label">Email</label>
          <input v-model="form.email" type="email" required class="input" />
        </div>

        <div class="form-group">
          <label class="label">Password</label>
          <input v-model="form.password" type="password" required class="input" />
        </div>

        <div v-if="auth.state.error" class="error">
          {{ auth.state.error }}
        </div>

        <div class="actions">
          <button type="submit" :disabled="auth.state.loading" class="submit-btn">
            <span v-if="!auth.state.loading">Sign in</span>
            <span v-else>Signing in…</span>
          </button>
          <router-link to="/register" class="link">Register</router-link>
        </div>

        <div class="mt-4 small-link">
          <router-link to="/password-reset" class="link">Forgot password?</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import useAuth from '../../composables/useAuth'

export default {
  setup() {
    const form = reactive({ email: '', password: '' })
    const auth = useAuth()
    const router = useRouter()
    const route = useRoute()

    async function onSubmit() {
      try {
        await auth.login({ email: form.email, password: form.password })
        const redirect = route.query.redirect || { name: 'Dashboard' }
        router.replace(redirect).catch(() => {})
      } catch (err) {
        // handled in auth.state.error
      }
    }

    return { form, onSubmit, auth }
  },
}
</script>

<style scoped>
.login-page {
  @apply min-h-screen flex items-center justify-center bg-gray-50;
}

.card {
  @apply w-full max-w-md bg-white p-8 rounded shadow;
}

.title {
  @apply text-2xl font-semibold mb-4;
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

.error {
  @apply text-sm text-red-600;
}

.actions {
  @apply flex items-center justify-between;
}

.submit-btn {
  @apply bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60;
}

.link {
  @apply text-sm text-indigo-600 hover:underline;
}

.small-link {
  @apply mt-4 text-sm;
}
</style>
