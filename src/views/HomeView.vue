<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="home">
    <section class="hero container">
      <div class="hero-content">
        <h1 class="hero-title">
          Créer des expériences web 
          <span class="text-gradient">mémorables.</span>
        </h1>
        <p class="hero-subtitle">
          Salut, je suis Serge Wesley. Je suis un développeur passionné par la création 
          d'applications modernes, performantes et esthétiques.
        </p>
        <div class="hero-actions">
          <RouterLink to="/projects" class="btn-primary">
            Voir mes réalisations
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero {
  min-height: calc(100vh - 80px); /* 100vh - hauteur de la navbar */
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-content {
  text-align: center;
  max-width: 800px;
  animation: fadeIn 1s ease-out;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -1.5px;
  margin-bottom: var(--spacing-lg);
}

.hero-subtitle {
  font-size: clamp(1.1rem, 2vw, 1.3rem);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-2xl);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
