<template>
  <div class="container">
    <nav class="nav">
      <router-link to="/">Home</router-link>
      <router-link to="/add">Add Task</router-link>
      <router-link to="/about">About</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>

<script setup>
// No additional logic needed for the main App component
</script> 