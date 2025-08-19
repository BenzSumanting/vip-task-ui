<template>
  <div class="p-4 border rounded flex justify-between items-center mb-2" :class="statusClass">
    <div>
      <h3 class="font-bold">{{ task.title }}</h3>
      <p class="text-sm">{{ task.description }}</p>
      <span class="text-xs px-2 py-1 rounded" :class="priorityClass">
        {{ task.priority }}
      </span>
    </div>
    <div class="flex gap-2">
      <button @click="$emit('edit', task)" class="text-blue-500">Edit</button>
      <button @click="$emit('delete', task.id)" class="text-red-500">Delete</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: Object,
})

const statusClass = computed(() =>
  props.task.status === 'completed' ? 'bg-green-50' : 'bg-yellow-50',
)

const priorityClass = computed(() => {
  switch (props.task.priority) {
    case 'low':
      return 'bg-green-200'
    case 'medium':
      return 'bg-yellow-200'
    case 'high':
      return 'bg-red-200'
    default:
      return ''
  }
})
</script>
