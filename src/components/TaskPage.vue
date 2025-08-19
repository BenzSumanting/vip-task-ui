<template>
  <div class="p-4 max-w-2xl mx-auto">
    <!-- Filters -->
    <div class="flex flex-wrap gap-2 mb-4">
      <select v-model="filterStatus" class="border p-2 rounded">
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <select v-model="filterPriority" class="border p-2 rounded">
        <option value="">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input
        v-model.number="pageSize"
        type="number"
        min="1"
        placeholder="Page Size"
        class="border p-2 rounded w-24"
      />
    </div>

    <!-- Task List -->
    <draggable
      v-if="tasksList.length"
      v-model="tasksList"
      item-key="id"
      @end="onDragEnd"
      class="space-y-2"
    >
      <template #item="{ element }">
        <div
          class="p-3 rounded shadow flex justify-between items-center"
          :class="priorityColor(element.priority)"
        >
          <div>
            <h3 class="font-semibold">{{ element.title }}</h3>
            <p class="text-sm text-gray-700">{{ element.description }}</p>
            <span
              class="text-xs mt-1 inline-block px-2 py-1 rounded"
              :class="statusColor(element.status)"
            >
              {{ element.status }}
            </span>
          </div>
          <div class="flex gap-2">
            <button @click="toggleComplete(element)" class="text-blue-500">Toggle</button>
            <button v-if="isAdmin" @click="deleteTask(element.id)" class="text-red-500">
              Delete
            </button>
            <button @click="editTask(element)" class="text-green-500">Edit</button>
          </div>
        </div>
      </template>
    </draggable>

    <p v-else class="text-center text-gray-500">No tasks found.</p>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useTaskStore } from '../stores/task'
import draggable from 'vuedraggable'

const taskStore = useTaskStore()
const isAdmin = true

// Filters
const filterStatus = ref('')
const filterPriority = ref('')
const pageSize = ref(10)

// Local copy for draggable
const tasksList = ref([])

// Fetch tasks with filters
async function fetchTasksWithFilters() {
  await taskStore.fetchTasks({
    status: filterStatus.value,
    priority: filterPriority.value,
    per_page: pageSize.value,
  })
  tasksList.value = [...taskStore.tasks]
}

// Watch filters
watch([filterStatus, filterPriority, pageSize], fetchTasksWithFilters)

// Colors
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

// Task actions
function toggleComplete(task) {
  taskStore.toggleComplete(task)
}
function deleteTask(id) {
  taskStore.deleteTask(id).then(() => fetchTasksWithFilters())
}
function editTask(task) {
  alert(`Edit task: ${task.title}`) // replace with modal or router
}

// Drag end
function onDragEnd() {
  const ids = tasksList.value.map((t) => t.id)
  taskStore.reorderTasks(ids)
  console.log('Tasks reordered', ids)
}

// Initial fetch
onMounted(() => fetchTasksWithFilters())
</script>
