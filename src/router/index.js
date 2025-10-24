import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import PasswordResetRequestView from '../views/PasswordResetRequestView.vue'
import PasswordResetConfirmView from '../views/PasswordResetConfirmView.vue'
import Dashboard from '../views/Dashboard.vue'
import useAuth from '../composables/useAuth'

// Define routes
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/register', name: 'Register', component: RegisterView },
  { path: '/password-reset', name: 'PasswordResetRequest', component: PasswordResetRequestView },
  { path: '/password-reset/confirm', name: 'PasswordResetConfirm', component: PasswordResetConfirmView },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Initialize auth composable
const auth = useAuth()
auth.initAuth()

// Global navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(r => r.meta?.requiresAuth)
  const token = auth.state.token || localStorage.getItem('sc_app_token')

  if (requiresAuth && !token) {
    // Redirect to login and preserve intended destination
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
