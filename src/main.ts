import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import './index.css'
import App from './App.vue'

const app = createApp(App)

import './index.css'

app.use(createPinia())
app.use(router)

app.mount('#app')
