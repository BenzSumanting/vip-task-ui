<template>
  <div class="p-4 max-w-3xl mx-auto">
    <h1 class="text-2xl mb-4">Task Manager</h1>

    <!-- Add Task -->
    <form @submit.prevent="submitTask" class="mb-4 flex gap-2">
      <input v-model="newTask.title" placeholder="Task Title" class="border p-2 flex-1" />
      <select v-model="newTask.priority" class="border p-2">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button class="bg-blue-500 text-white p-2 rounded">Add</button>
    </form>

    <!-- Filter -->
    <div class="flex gap-2 mb-4">
      <select v-model="filterStatus" class="border p-2">
        <option value="">All</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
      <select v-model="filterPriority" class="border p-2">
        <option value="">All</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input v-model="search" placeholder="Search..." class="border p-2 flex-1" />
    </div>

    <!-- Task List -->
    <ul>
      <li
        v-for="task in filteredTasks"
        :key="task.id"
        class="flex justify-between p-2 border mb-2 rounded"
        :class="{ 'bg-green-100': task.status === 'completed' }"
      >
        <div>
          <input type="checkbox" v-model="task.status" @change="toggleStatus(task)" />
          <span :class="{ 'line-through': task.status === 'completed' }">{{ task.title }}</span>
          <span class="text-sm ml-2 px-1 rounded" :class="priorityClass(task.priority)">{{
            task.priority
          }}</span>
        </div>
        <button @click="deleteTask(task.id)" class="text-red-500">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTaskStore } from '../stores/task'

const store = useTaskStore()
const newTask = ref({ title: '', priority: 'low', status: 'pending' })
const filterStatus = ref('')
const filterPriority = ref('')
const search = ref('')

onMounted(() => store.fetchTasks())

const submitTask = async () => {
  await store.addTask(newTask.value)
  newTask.value.title = ''
}

const toggleStatus = async (task) => {
  task.status = task.status === 'completed' ? 'pending' : 'completed'
  await store.updateTask(task)
}

const deleteTask = async (id) => {
  await store.deleteTask(id)
}

const filteredTasks = computed(() => {
  return store.tasks.filter((t) => {
    const matchesStatus = filterStatus.value ? t.status === filterStatus.value : true
    const matchesPriority = filterPriority.value ? t.priority === filterPriority.value : true
    const matchesSearch = t.title.toLowerCase().includes(search.value.toLowerCase())
    return matchesStatus && matchesPriority && matchesSearch
  })
})

const priorityClass = (priority) => {
  return {
    low: 'bg-blue-200 text-blue-800',
    medium: 'bg-yellow-200 text-yellow-800',
    high: 'bg-red-200 text-red-800',
  }[priority]
}
</script>
