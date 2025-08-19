<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth' // <-- import Pinia store

const router = useRouter()
const authStore = useAuthStore() // <-- create an instance of the store

// form state
const email = ref('')
const password = ref('')
const rememberMe = ref(false) // Remember me checkbox

const handleLogin = async () => {
  try {
    console.log(rememberMe.value)
    // Call Pinia store's login action
    await authStore.login({
      email: email.value,
      password: password.value,
      remember_me: rememberMe.value,
    })
    // router.push is handled inside the store
  } catch (error) {
    console.error('Login failed:', error.response?.data || error.message)
    alert('Login failed. Please check your credentials.')
  }
}
</script>

<template>
  <div class="flex justify-center items-center h-screen bg-gray-100">
    <div class="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
      <h2 class="text-2xl font-bold text-center mb-6">Login</h2>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- Email -->
        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="Enter your email"
            class="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <!-- Password -->
        <div>
          <label class="block text-sm font-medium text-gray-700">Password</label>
          <input
            v-model="password"
            type="password"
            placeholder="Enter your password"
            class="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <!-- Remember Me -->
        <div class="flex items-center">
          <input v-model="rememberMe" type="checkbox" id="rememberMe" class="mr-2" />
          <label for="rememberMe" class="text-sm text-gray-700">Remember Me</label>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </form>

      <p class="text-sm text-center mt-4">
        Don't have an account?
        <router-link to="/register" class="text-blue-600 hover:underline">Register</router-link>
      </p>
    </div>
  </div>
</template>
