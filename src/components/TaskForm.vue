<template>
  <div class="bg-white p-4 rounded shadow mb-4">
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
      <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">
        {{ isEdit ? 'Update Task' : 'Add Task' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive, watch, toRefs } from 'vue'
import { useTaskStore } from '../stores/task'

const props = defineProps({
  task: Object,
})

const emit = defineEmits(['saved'])

const taskStore = useTaskStore()

const isEdit = !!props.task

const form = reactive({
  title: props.task?.title || '',
  description: props.task?.description || '',
  status: props.task?.status || 'pending',
  priority: props.task?.priority || 'medium',
})

async function submitTask() {
  if (isEdit) {
    await taskStore.updateTask({ ...props.task, ...form })
  } else {
    await taskStore.addTask(form)
  }
  emit('saved')
}
</script>
