<script setup lang="ts">
import ProjectCard from '@/components/portfolio/ProjectCard.vue'
import projectsData from '@/data/projects.json'

// Typage basique pour notre liste
const projects = projectsData
</script>

<template>
  <main class="projects-page container">
    <div class="page-header">
      <h1 class="page-title">Mes <span class="text-gradient">Projets</span></h1>
      <p class="page-subtitle">Découvrez une sélection de mes récentes réalisations techniques.</p>
    </div>
    
    <div class="projects-grid">
      <!-- Boucle v-for pour rendre une carte par projet présent dans le JSON -->
      <ProjectCard 
        v-for="project in projects" 
        :key="project.id" 
        :project="project" 
      />
    </div>
  </main>
</template>

<style scoped>
.projects-page {
  padding-top: var(--spacing-2xl);
  padding-bottom: var(--spacing-2xl);
}

.page-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
  animation: fadeIn 0.8s ease-out;
}

.page-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: -1px;
  margin-bottom: var(--spacing-sm);
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-xl);
  animation: slideUp 0.8s ease-out forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
