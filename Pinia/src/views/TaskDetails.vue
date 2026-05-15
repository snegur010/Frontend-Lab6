<template>
  <div>
    <div v-if="taskStore.message" class="message" :class="taskStore.message.type">
      {{ taskStore.message.text }}
    </div>
    
    <div v-if="task">
      <h1>Task Details</h1>
      <div class="task-item">
        <input type="checkbox" :checked="task.completed" @change="taskStore.toggleTask(task.id)">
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
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const route = useRoute()
const router = useRouter()
const taskStore = useTaskStore()

const task = computed(() => taskStore.getTaskById(route.params.id))

const handleRouteChange = () => {
  const path = route.path
  if (path.endsWith('/delete')) {
    taskStore.deleteTask(parseInt(route.params.id))
    setTimeout(() => {
      router.push('/')
    }, 1500)
  } else if (path.endsWith('/complete')) {
    taskStore.toggleTask(parseInt(route.params.id))
    taskStore.setMessage({ type: 'success', text: 'Task status has been changed' })
    setTimeout(() => {
      taskStore.clearMessage()
      router.push('/task/' + route.params.id)
    }, 1500)
  }
}

watch(() => route.path, () => {
  handleRouteChange()
})

onMounted(() => {
  handleRouteChange()
})
</script> 