// src/stores/tasks.js
import { defineStore } from 'pinia'
import api from '../api/axios' // <-- use the configured axios instance

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: [],
  }),
  actions: {
    async fetchTasks({ status, priority, per_page = 10 } = {}) {
      try {
        const params = { per_page }
        if (status) params.status = status
        if (priority) params.priority = priority

        console.log(params)

        const res = await api.get('/task', { params })

        // Backend response uses res.data.data.data for tasks array
        this.tasks = res.data.data.data || []
        // this.total = res.data.data.total || this.tasks.length
        // this.currentPage = res.data.data.current_page || 1
      } catch (error) {
        console.error('Error fetching tasks', error)
      }
    },

    async addTask(task) {
      try {
        const res = await api.post('/task', task)
        console.log(res.data)
        this.tasks.push(res.data)
      } catch (error) {
        console.error('Error adding task', error)
      }
    },
    async updateTask(task) {
      try {
        console.log('hello')
        const res = await api.put(`/task/${task.id}`, task)
        const index = this.tasks.findIndex((t) => t.id === task.id)
        if (index !== -1) this.tasks[index] = res.data
      } catch (error) {
        console.error('Error updating task', error)
      }
    },
    async deleteTask(id) {
      try {
        await api.delete(`/task/${id}`)
        this.tasks = this.tasks.filter((t) => t.id !== id)
      } catch (error) {
        console.error('Error deleting task', error)
      }
    },
    async reorderTasks(newOrder) {
      try {
        await api.post('/task/reorder', { tasks: newOrder })
        this.tasks = newOrder
      } catch (error) {
        console.error('Error reordering tasks', error)
      }
    },
  },
})
