<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div class="bg-white p-6 rounded shadow-lg w-full max-w-md relative">
      <!-- Close button -->
      <button @click="close" class="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
        &times;
      </button>

      <!-- Title -->
      <h2 class="text-lg font-semibold mb-4">Add Task</h2>

      <!-- Form -->
      <form @submit.prevent="submitTask">
        <input
          v-model="form.title"
          type="text"
          placeholder="Title"
          class="border p-2 rounded w-full mb-2"
          required
        />
        <textarea
          v-model="form.description"
          placeholder="Description"
          class="border p-2 rounded w-full mb-2"
        ></textarea>
        <div class="flex gap-2 mb-2">
          <select v-model="form.status" class="border p-2 rounded flex-1">
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <select v-model="form.priority" class="border p-2 rounded flex-1">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded w-full">
          Add Task
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useTaskStore } from '../stores/task'

const props = defineProps({
  show: Boolean,
})

const emit = defineEmits(['close', 'saved'])

const taskStore = useTaskStore()

// Always reset form
const form = reactive({
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
})

// Watch for modal open to reset form
watch(
  () => props.show,
  (newVal) => {
    if (newVal) {
      form.title = ''
      form.description = ''
      form.status = 'pending'
      form.priority = 'medium'
    }
  },
)

async function submitTask() {
  await taskStore.addTask(form) // add task only
  emit('saved') // notify parent to refresh
  close()
}

function close() {
  emit('close')
}
</script>
