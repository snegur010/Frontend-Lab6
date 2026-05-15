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
import { useTaskStore } from '../stores/taskStore'

const router = useRouter()
const taskStore = useTaskStore()
const newTask = ref({ title: '' })

const addTask = () => {
  taskStore.addTask(newTask.value.title)
  newTask.value.title = ''
  router.push('/')
}
</script> 