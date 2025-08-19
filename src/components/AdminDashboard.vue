<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-4">Admin Dashboard</h1>

    <div v-for="user in users" :key="user.id" class="mb-6 border p-4 rounded shadow">
      <h2 class="font-semibold">{{ user.name }} ({{ user.email }})</h2>
      <p>Total Tasks: {{ user.tasks.length }}</p>
      <p>Completed: {{ completedTasks(user) }}</p>
      <p>Pending: {{ pendingTasks(user) }}</p>

      <ul class="mt-2 space-y-2">
        <li
          v-for="task in user.tasks"
          :key="task.id"
          class="flex justify-between p-2 border rounded"
          :class="priorityColor(task.priority)"
        >
          <div>
            Admin Dashboard <strong>{{ task.title }}</strong> - {{ task.description }}
            <span class="ml-2 text-xs px-2 py-1 rounded" :class="statusColor(task.status)">
              {{ task.status }}
            </span>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useTaskStore } from '../stores/task'

const store = useTaskStore()

onMounted(async () => {
  await store.fetchAllUsers()
})

const completedTasks = (user) => user.tasks.filter((t) => t.status === 'completed').length
const pendingTasks = (user) => user.tasks.filter((t) => t.status === 'pending').length

const priorityColor = (priority) => {
  switch (priority) {
    case 'low':
      return 'bg-green-100'
    case 'medium':
      return 'bg-yellow-100'
    case 'high':
      return 'bg-red-100'
    default:
      return ''
  }
}
const statusColor = (status) =>
  status === 'completed' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'

const users = computed(() => store.users)
</script>
