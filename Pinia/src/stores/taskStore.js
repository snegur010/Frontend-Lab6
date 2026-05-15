import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
    message: null
  }),

  getters: {
    getTaskById: (state) => (id) => {
      return state.tasks.find(task => task.id === parseInt(id))
    }
  },

  actions: {
    loadTasks() {
      const storedTasks = localStorage.getItem('tasks')
      if (storedTasks) {
        this.tasks = JSON.parse(storedTasks)
      }
    },

    addTask(title) {
      const newId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1
      const task = {
        id: newId,
        title,
        completed: false
      }
      this.tasks.push(task)
      this.saveTasks()
    },

    toggleTask(id) {
      this.tasks = this.tasks.map(task => {
        if (task.id === id) {
          return { ...task, completed: !task.completed }
        }
        return task
      })
      this.saveTasks()
    },

    deleteTask(id) {
      this.tasks = this.tasks.filter(task => task.id !== id)
      this.saveTasks()
      this.message = { type: 'success', text: 'Task deleted' }
    },

    setMessage(message) {
      this.message = message
    },

    clearMessage() {
      this.message = null
    },

    saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
    }
  }
}) 