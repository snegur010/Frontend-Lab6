<template>
  <div>
    <h1>Todo List</h1>
    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item" :class="{ completed: task.completed }">
        <input type="checkbox" :checked="task.completed" @change="toggleTask(task.id)">
        <span class="task-title">{{ task.title }}</span>
        <div class="task-actions">
          <router-link :to="'/task/' + task.id">
            <button class="primary">View</button>
          </router-link>
          <router-link :to="'/task/' + task.id + '/delete'">
            <button class="danger">Delete</button>
          </router-link>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const tasks = ref([])

const loadTasks = () => {
  const storedTasks = localStorage.getItem('tasks')
  if (storedTasks) {
    tasks.value = JSON.parse(storedTasks)
  }
}

const toggleTask = (id) => {
  tasks.value = tasks.value.map(task => {
    if (task.id === id) {
      return { ...task, completed: !task.completed }
    }
    return task
  })
  saveTasks()
}

const saveTasks = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

onMounted(() => {
  loadTasks()
})
</script> 