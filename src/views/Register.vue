<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/axios'

const router = useRouter()

// form state
const name = ref('')
const email = ref('')
const password = ref('')
const role = ref('user')

// register action
const handleRegister = async () => {
  const payload = {
    name: name.value,
    email: email.value,
    password: password.value,
    role: role.value,
  }

  console.log('Register Payload:', payload)

  try {
    // Use your axios instance
    const response = await api.post('/register', payload)

    router.push('/login')
  } catch (error) {
    console.error('Registration failed:', error.response?.data || error.message)
    alert('Registration failed. Please check your input and try again.')
  }

  // TODO: Replace with API call to backend
  // await axios.post('/register', payload)

  alert('Registered successfully!')
  router.push('/login')
}
</script>

<template>
  <div class="flex justify-center items-center h-screen bg-gray-100">
    <div class="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
      <h2 class="text-2xl font-bold text-center mb-6">Register</h2>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <!-- Name -->
        <div>
          <label class="block text-sm font-medium text-gray-700">Name</label>
          <input
            v-model="name"
            type="text"
            placeholder="Enter your name"
            class="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
            required
          />
        </div>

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

        <!-- Role -->
        <div>
          <label class="block text-sm font-medium text-gray-700">Role</label>
          <select
            v-model="role"
            class="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
        >
          Register
        </button>
      </form>

      <p class="text-sm text-center mt-4">
        Already have an account?
        <router-link to="/login" class="text-blue-600 hover:underline">Login</router-link>
      </p>
    </div>
  </div>
</template>
