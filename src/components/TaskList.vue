<template>
  <div class="p-4 max-w-2xl mx-auto">
    <!-- Add Task Button & Filters -->
    <div class="flex flex-wrap gap-2 mb-4">
      <button @click="openModalForNew" class="bg-blue-500 text-white px-4 py-2 rounded">
        Add Task
      </button>

      <!-- Status Filter -->
      <select v-model="filterStatus" class="border p-2 rounded">
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <!-- Priority Filter -->
      <select v-model="filterPriority" class="border p-2 rounded">
        <option value="">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <!-- Search Bar -->
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search tasks..."
        class="border p-2 rounded flex-1"
      />
    </div>

    <!-- Task List -->
    <draggable
      v-if="filteredTasks.length"
      v-model="orderedTasks"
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
            <button @click="taskStore.toggleComplete(element)" class="text-blue-500">Toggle</button>
            <button v-if="isAdmin" @click="taskStore.deleteTask(element.id)" class="text-red-500">
              Delete
            </button>
          </div>
        </div>
      </template>
    </draggable>
    <p v-else class="text-center text-gray-500">No tasks found.</p>

    <!-- Task Modal -->
    <TaskModal :show="showModal" @close="showModal = false" @saved="onSaved" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTaskStore } from '../stores/task'
import draggable from 'vuedraggable'
import TaskModal from '../components/TaskModal.vue'

const taskStore = useTaskStore()
const showModal = ref(false)
const isAdmin = true // replace with real auth check

// Filters & Search
const filterStatus = ref('')
const filterPriority = ref('')
const searchQuery = ref('')

// Fetch tasks on mount
onMounted(() => taskStore.fetchTasks())

// Computed filtered tasks
const filteredTasks = computed(() => {
  return taskStore.tasks
    .filter((t) => (filterStatus.value ? t.status === filterStatus.value : true))
    .filter((t) => (filterPriority.value ? t.priority === filterPriority.value : true))
    .filter(
      (t) =>
        t.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.value.toLowerCase()),
    )
})

// Drag-and-drop ordered tasks
const orderedTasks = computed({
  get: () => filteredTasks.value,
  set: (val) => taskStore.reorderTasks(val.map((t) => t.id)),
})

// Color helpers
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

// Open modal for adding new task
function openModalForNew() {
  showModal.value = true
}

// Refresh tasks after saving
function onSaved() {
  taskStore.fetchTasks()
}

// Drag end event
function onDragEnd() {
  console.log('Tasks reordered')
}
</script>
