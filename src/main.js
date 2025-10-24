import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './tailwind.css'
import useAuth from './composables/useAuth'
import store from './store'

const app = createApp(App)

// Initialize authentication (load saved token, set headers, etc.)
const auth = useAuth()
auth.initAuth()

app.use(router)
app.use(store) 
app.mount('#app')
