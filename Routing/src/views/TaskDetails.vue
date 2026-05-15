<template>
  <div>
    <div v-if="message" class="message" :class="message.type">
      {{ message.text }}
    </div>
    
    <div v-if="task">
      <h1>Task Details</h1>
      <div class="task-item">
        <input type="checkbox" :checked="task.completed" @change="toggleTask">
        <span class="task-title">{{ task.title }}</span>
        <div class="task-actions">
          <router-link :to="'/task/' + task.id + '/complete'">
            <button class="primary">Toggle Status</button>
          </router-link>
          <router-link :to="'/task/' + task.id + '/delete'">
            <button class="danger">Delete</button>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const task = ref(null)
const message = ref(null)

const loadTask = () => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  task.value = tasks.find(t => t.id === parseInt(route.params.id))
}

const toggleTask = () => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  tasks.forEach(t => {
    if (t.id === task.value.id) {
      t.completed = !t.completed
    }
  })
  localStorage.setItem('tasks', JSON.stringify(tasks))
  task.value.completed = !task.value.completed
}

const handleRouteChange = () => {
  const path = route.path
  if (path.endsWith('/delete')) {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    const updatedTasks = tasks.filter(t => t.id !== parseInt(route.params.id))
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    message.value = { type: 'success', text: 'Task deleted' }
    setTimeout(() => {
      router.push('/')
    }, 1500)
  } else if (path.endsWith('/complete')) {
    // Update task status in localStorage
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    const updatedTasks = tasks.map(t => {
      if (t.id === parseInt(route.params.id)) {
        return { ...t, completed: !t.completed }
      }
      return t
    })
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    
    // Update local task state
    if (task.value) {
      task.value.completed = !task.value.completed
    }
    
    // Show message
    message.value = { type: 'success', text: 'Task status has been changed' }
    
    // Redirect back to task details after delay
    setTimeout(() => {
      router.push('/task/' + route.params.id)
    }, 1500)
  }
}

// Watch for route changes
watch(() => route.path, () => {
  handleRouteChange()
})

onMounted(() => {
  loadTask()
  handleRouteChange()
})
</script> 