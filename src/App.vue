<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppNavbar from '@/components/layout/AppNavbar.vue'
</script>

<template>
  <AppNavbar />
  
  <div class="page-content">
    <RouterView />
  </div>
</template>

<style scoped>
.page-content {
  /* On décale le contenu pour ne pas qu'il soit caché par la Navbar fixe (80px) */
  padding-top: 80px;
  min-height: 100vh;
}
</style>
