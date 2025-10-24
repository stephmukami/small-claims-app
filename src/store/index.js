import { createStore } from 'vuex'

const store = createStore({
  state() {
    return {
      user: {
        role: 'user', // default role, change dynamically after login
        name: 'Guest'
      }
    }
  },
  mutations: {
    setUser(state, user) {
      state.user = user
    }
  },
  actions: {
    login({ commit }, user) {
      // simulate login (replace with real auth)
      commit('setUser', user)
    }
  }
})

export default store
