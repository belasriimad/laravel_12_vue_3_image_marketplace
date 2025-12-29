<template>
  <div class="container">
    <Navbar />
    <router-view></router-view>
  </div>
</template>

<script setup>
  import { onMounted } from 'vue'
  import { useCategoryStore } from './stores/useCategoryStore'
  import Navbar from "./components/layouts/Navbar.vue"

  const categoryStore = useCategoryStore()

  onMounted(() => categoryStore.fetchCategories())
</script>

<style scoped>
</style>