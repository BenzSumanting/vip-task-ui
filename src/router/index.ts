// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Import your views
import Register from '../views/Register.vue'
import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import TaskList from '@/components/TaskList.vue'
import TaskView from '@/views/TaskView.vue'
import TaskManager from '@/components/TaskManager.vue'
import TaskForm from '@/components/TaskForm.vue'
import TaskPage from '@/components/TaskPage.vue'
import AdminDashboard from '@/components/AdminDashboard.vue'
// import Login from '../views/Login.vue'

// Define routes with type safety
const routes: Array<RouteRecordRaw> = [
  {
    path: '/register',
    name: 'Register',
    component: Register,
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardView,
  },
  {
    path: '/tasks',
    name: 'Tasks', // Must be a string
    component: TaskPage,
    meta: { requiresAuth: true }, // Correct way to add route meta
  },
  {
    path: '/admin',
    name: 'Tasks', // Must be a string
    component: AdminDashboard,
    meta: { requiresAuth: true }, // Correct way to add route meta
  },
]

// Create router instance
const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
