<script setup lang="ts">
import { RouterLink } from 'vue-router'
import VerticalNavCarousel from '@/components/ui/VerticalNavCarousel.vue'
</script>

<template>
  <header class="navbar">
    <div class="container nav-container">
      <div class="logo">
        <RouterLink to="/">
          S<span class="text-gradient">W</span>
        </RouterLink>
      </div>
      
      <nav class="nav-links">
        <VerticalNavCarousel />
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background: var(--bg-primary); /* Utilise exactement la même couleur que le fond */
  /* On remplace la bordure par une ombre très douce pour détacher la navbar du reste sans casser la couleur */
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid var(--bg-secondary);
  z-index: 100;
  display: flex;
  align-items: center;
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  text-decoration: none;
  letter-spacing: -0.5px;
}

.nav-links {
  display: flex;
  gap: var(--spacing-lg);
}

</style>
