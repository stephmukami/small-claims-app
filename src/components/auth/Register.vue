<template>
  <div class="register-page">
    <div class="card">
      <h1 class="title">Create an account</h1>

      <form @submit.prevent="onSubmit" class="form">
        <div class="form-group">
          <label class="label">Full name</label>
          <input v-model="form.name" required class="input" />
        </div>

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
            <span v-if="!auth.state.loading">Register</span>
            <span v-else>Registering…</span>
          </button>
          <router-link to="/login" class="link">Sign in</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { reactive } from 'vue'
import useAuth from '../../composables/useAuth'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const form = reactive({ name: '', email: '', password: '' })
    const auth = useAuth()
    const router = useRouter()

    // On successful register, backend may auto-return a token (handled by composable).
    // If token present, composable sets it and user is treated as logged-in.
    async function onSubmit() {
      try {
        await auth.register({ name: form.name, email: form.email, password: form.password })
        if (auth.state.token) {
          router.replace({ name: 'Dashboard' }).catch(() => {})
        } else {
          router.replace({ name: 'Login' }).catch(() => {})
        }
      } catch (err) {
        // auth.state.error will reflect backend errors
      }
    }

    return { form, onSubmit, auth }
  }
}
</script>

<style scoped>
/* Small component-level Tailwind-based classes using @apply */

/* Page container */
.register-page {
  @apply min-h-screen flex items-center justify-center bg-gray-50;
}

/* Card */
.card {
  @apply w-full max-w-md bg-white p-8 rounded shadow;
}

/* Title */
.title {
  @apply text-2xl font-semibold mb-4;
}

/* Form spacing */
.form {
  @apply space-y-4;
}

/* Label and input utilities */
.form-group { }
.label {
  @apply block text-sm font-medium mb-1;
}
.input {
  @apply w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400;
}

/* Error message */
.error {
  @apply text-sm text-red-600;
}

/* Actions row */
.actions {
  @apply flex items-center justify-between;
}
.submit-btn {
  @apply bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-60;
}
.link {
  @apply text-sm text-indigo-600 hover:underline;
}
</style>