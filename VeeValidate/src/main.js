import { createApp } from 'vue'
import { configure } from 'vee-validate'
import App from './App.vue'
import './style.css'

// Configure VeeValidate
configure({
  validateOnBlur: true,
  validateOnChange: true,
  validateOnInput: true,
  validateOnModelUpdate: true,
})

createApp(App).mount('#app') 