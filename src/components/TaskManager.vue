<template>
  <div class="p-4 max-w-3xl mx-auto">
    <h1 class="text-2xl mb-4">Task Manager</h1>

    <!-- Add/Edit Task Form -->
    <form @submit.prevent="submitTask" class="mb-4 flex flex-col gap-2">
      <input v-model="currentTask.title" placeholder="Task Title" class="border p-2" />
      <textarea
        v-model="currentTask.description"
        placeholder="Description"
        class="border p-2"
      ></textarea>
      <select v-model="currentTask.priority" class="border p-2">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <div class="flex gap-2">
        <button class="bg-blue-500 text-white p-2 rounded">
          {{ isEditing ? 'Update Task' : 'Add Task' }}
        </button>
        <button v-if="isEditing" type="button" @click="cancelEdit" class="bg-gray-300 p-2 rounded">
          Cancel
        </button>
      </div>
    </form>

    <!-- Task List -->
    <ul>
      <li
        v-for="task in tasks"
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
        <div class="flex gap-2">
          <button @click="editTask(task)" class="text-yellow-600">Edit</button>
          <button @click="deleteTask(task.id)" class="text-red-500">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useTaskStore } from '../stores/task'

const store = useTaskStore()
const tasks = computed(() => store.tasks)

const currentTask = ref({
  id: null,
  title: '',
  description: '',
  priority: 'low',
  status: 'pending',
  order: 0,
})

const isEditing = ref(false)

onMounted(() => store.fetchTasks())

// Add or update task
const submitTask = async () => {
  if (isEditing.value) {
    await store.updateTask(currentTask.value)
  } else {
    await store.addTask(currentTask.value)
  }
  resetForm()
}

// Prepare task for editing
const editTask = (task) => {
  currentTask.value = { ...task } // copy task data
  isEditing.value = true
}

// Cancel editing
const cancelEdit = () => resetForm()

const resetForm = () => {
  currentTask.value = {
    id: null,
    title: '',
    description: '',
    priority: 'low',
    status: 'pending',
    order: 0,
  }
  isEditing.value = false
}

// Toggle task status
const toggleStatus = async (task) => {
  task.status = task.status === 'completed' ? 'pending' : 'completed'
  await store.updateTask(task)
}

// Delete task
const deleteTask = async (id) => {
  await store.deleteTask(id)
}

// Priority color classes
const priorityClass = (priority) => {
  return {
    low: 'bg-blue-200 text-blue-800',
    medium: 'bg-yellow-200 text-yellow-800',
    high: 'bg-red-200 text-red-800',
  }[priority]
}
</script>
