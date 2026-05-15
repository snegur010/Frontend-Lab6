<template>
  <div>
    <h1>Add New Task</h1>
    <form @submit.prevent="addTask">
      <div class="form-group">
        <label for="title">Task Title</label>
        <input type="text" id="title" v-model="newTask.title" required>
      </div>
      <button type="submit" class="primary">Add Task</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const newTask = ref({ title: '' })

const addTask = () => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1
  
  const task = {
    id: newId,
    title: newTask.value.title,
    completed: false
  }
  
  tasks.push(task)
  localStorage.setItem('tasks', JSON.stringify(tasks))
  newTask.value.title = ''
  router.push('/')
}
</script> 