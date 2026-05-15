<template>
  <div>
    <h1>Todo List</h1>
    <ul class="task-list">
      <li v-for="task in taskStore.tasks" :key="task.id" class="task-item" :class="{ completed: task.completed }">
        <input type="checkbox" :checked="task.completed" @change="taskStore.toggleTask(task.id)">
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
import { useTaskStore } from '../stores/taskStore'
import { onMounted } from 'vue'

const taskStore = useTaskStore()

onMounted(() => {
  taskStore.loadTasks()
})
</script> 