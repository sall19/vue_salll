<script setup>
import Navbar from "./components/navbar.vue";
import HelloWorld from "./components/HelloWorld.vue";
// import Student from "./components/student.vue";
</script>

<template>
  <Navbar />
  <div class="container mt-4">
    <router-view />
  </div>
</template>
