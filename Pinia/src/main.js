import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

// Import components
import Home from './views/Home.vue'
import AddTask from './views/AddTask.vue'
import TaskDetails from './views/TaskDetails.vue'
import About from './views/About.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/add', component: AddTask },
    { path: '/task/:id', component: TaskDetails },
    { path: '/task/:id/delete', component: TaskDetails },
    { path: '/task/:id/complete', component: TaskDetails },
    { path: '/about', component: About }
  ]
})

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app') 