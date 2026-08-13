<script setup lang="ts">
import { computed } from 'vue'

// On définit l'interface pour s'assurer du typage strict des données de projet
interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  link: string
}

// Le composant reçoit un objet 'project' en propriété (props)
const props = defineProps<{
  project: Project
}>()

// Calcul de la source de l'image
const imageSource = computed(() => {
  // Si on n'a pas défini d'image manuellement ET qu'il y a un vrai lien
  if (!props.project.image && props.project.link && props.project.link !== '#') {
    // Utilise l'API de capture d'écran (Thum.io)
    return `https://image.thum.io/get/width/800/crop/800/${props.project.link}`
  }
  // Sinon on retourne l'image définie (ou un placeholder par défaut)
  return props.project.image || 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop'
})
</script>

<template>
  <article class="project-card">
    <div class="card-image">
      <img :src="imageSource" :alt="'Aperçu de ' + project.title" loading="lazy" />
    </div>
    <div class="card-content">
      <h3 class="card-title">{{ project.title }}</h3>
      <p class="card-description">{{ project.description }}</p>
      
      <div class="card-tags">
        <span v-for="tag in project.tags" :key="tag" class="tag">
          {{ tag }}
        </span>
      </div>
      
      <a :href="project.link" class="card-link" target="_blank" rel="noopener">
        Voir le projet &rarr;
      </a>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
  border: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-glow);
  border-color: rgba(255, 255, 255, 0.1);
}

.card-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.project-card:hover .card-image img {
  transform: scale(1.05);
}

.card-content {
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: var(--spacing-sm);
  color: var(--text-primary);
}

.card-description {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: var(--spacing-lg);
  flex-grow: 1;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}

.tag {
  background: rgba(99, 102, 241, 0.1);
  color: var(--accent-primary);
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
}

.card-link {
  color: var(--text-primary);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  transition: color var(--transition-fast);
}

.card-link:hover {
  color: var(--accent-primary);
}
</style>
