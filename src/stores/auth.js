import { defineStore } from 'pinia'
import api from '../api/axios' // configured axios instance
import axios from 'axios' // use plain axios for CSRF
import router from '../router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null, // do NOT store token in localStorage
  }),
  getters: {
    isLoggedIn: (state) => !!state.user,
    isAdmin: (state) => state.user?.role === 'admin',
  },
  actions: {
    async login(payload) {
      try {
        // 1️⃣ Get CSRF cookie first (must be outside /api)
        await axios.get('http://localhost:8000/sanctum/csrf-cookie', { withCredentials: true })

        // 2️⃣ Login request (Laravel sets session cookie)
        const response = await api.post('/login', payload)

        // 3️⃣ Save user
        this.user = response.data.user

        console.log(this.user)

        localStorage.setItem('token', response.data.data.access_token)

        router.push('/tasks')
      } catch (err) {
        console.error('Login failed', err.response?.data || err)
      }
    },

    async logout() {
      try {
        await api.post('/logout')
        this.user = null
        router.push('/login')
      } catch (err) {
        console.error('Logout failed', err.response?.data || err)
      }
    },

    async fetchUser() {
      try {
        const response = await api.get('/user')
        this.user = response.data
      } catch (err) {
        console.error('Fetch user failed', err.response?.data || err)
      }
    },
  },
})
