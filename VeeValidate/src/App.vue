<template>
  <div class="form-container">
    <h2>Registration Form</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="email">Email</label>
        <input
          type="email"
          id="email"
          v-model="email"
          :class="{ error: emailError, success: emailSuccess }"
          @blur="validateEmail"
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input
          type="password"
          id="password"
          v-model="password"
          :class="{ error: passwordError, success: passwordSuccess }"
          @input="validatePassword"
        />
        <div class="password-criteria">
          <div class="criteria-item" :class="{ success: hasMinLength, error: !hasMinLength }">
            <span>✓</span>
            <span>Length at least 8 characters</span>
          </div>
          <div class="criteria-item" :class="{ success: hasNumber, error: !hasNumber }">
            <span>✓</span>
            <span>Contains numbers</span>
          </div>
          <div class="criteria-item" :class="{ success: hasLowercase, error: !hasLowercase }">
            <span>✓</span>
            <span>Contains lowercase letters</span>
          </div>
          <div class="criteria-item" :class="{ success: hasUppercase, error: !hasUppercase }">
            <span>✓</span>
            <span>Contains uppercase letters</span>
          </div>
          <div class="criteria-item" :class="{ success: hasSpecialChar, error: !hasSpecialChar }">
            <span>✓</span>
            <span>Contains special characters</span>
          </div>
        </div>
      </div>

      <div class="checkbox-group">
        <input
          type="checkbox"
          id="agreement"
          v-model="agreement"
        />
        <label for="agreement">I agree with license agreement</label>
      </div>

      <button
        type="submit"
        :disabled="!isFormValid"
      >
        Register
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const email = ref('')
const password = ref('')
const agreement = ref(false)

const emailError = ref(false)
const emailSuccess = ref(false)
const passwordError = ref(false)
const passwordSuccess = ref(false)

const hasMinLength = computed(() => password.value.length >= 8)
const hasNumber = computed(() => /\d/.test(password.value))
const hasLowercase = computed(() => /[a-z]/.test(password.value))
const hasUppercase = computed(() => /[A-Z]/.test(password.value))
const hasSpecialChar = computed(() => /[!@#$%^&*(),.?":{}|<>]/.test(password.value))

const isPasswordValid = computed(() => {
  return hasMinLength.value &&
    hasNumber.value &&
    hasLowercase.value &&
    hasUppercase.value &&
    hasSpecialChar.value
})

const isEmailValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.value)
})

const isFormValid = computed(() => {
  return isEmailValid.value && isPasswordValid.value && agreement.value
})

const validateEmail = () => {
  if (email.value === '') {
    emailError.value = false
    emailSuccess.value = false
    return
  }
  emailError.value = !isEmailValid.value
  emailSuccess.value = isEmailValid.value
}

const validatePassword = () => {
  if (password.value === '') {
    passwordError.value = false
    passwordSuccess.value = false
    return
  }
  passwordError.value = !isPasswordValid.value
  passwordSuccess.value = isPasswordValid.value
}

const handleSubmit = () => {
  if (isFormValid.value) {
    // Here you would typically send the data to your backend
    console.log('Form submitted:', {
      email: email.value,
      password: password.value
    })
  }
}
</script> 