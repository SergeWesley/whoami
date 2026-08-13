<script setup lang="ts">
import { ref } from 'vue'
import SkillCloud from '@/components/portfolio/SkillCloud.vue'

// Données structurées par catégories
const skillCategories = [
  {
    id: 'frontend',
    name: 'Front-end',
    skills: ['Vue.js', 'React', 'Angular', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'SCSS / Tailwind']
  },
  {
    id: 'backend',
    name: 'Back-end',
    skills: ['PHP', 'Symfony', 'Java', 'Spring Boot', 'Node.js']
  },
  {
    id: 'data',
    name: 'Data & Messaging',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka']
  },
  {
    id: 'devops',
    name: 'Serveurs & DevOps',
    skills: ['Docker', 'Kubernetes', 'Apache', 'Nginx', 'Linux', 'AWS']
  },
  {
    id: 'tools',
    name: 'Outils & API',
    skills: ['Git / GitHub', 'CI/CD', 'REST API', 'GraphQL']
  }
]

const activeCategoryIndex = ref(0)
const carouselRef = ref<HTMLElement | null>(null)

// Navigation par onglets
const scrollToCategory = (index: number) => {
  activeCategoryIndex.value = index
  if (carouselRef.value) {
    const width = carouselRef.value.clientWidth
    carouselRef.value.scrollTo({
      left: width * index,
      behavior: 'smooth'
    })
  }
}

// Mise à jour de l'onglet actif lors du scroll/swipe
const onScroll = () => {
  if (carouselRef.value) {
    const width = carouselRef.value.clientWidth
    const scrollLeft = carouselRef.value.scrollLeft
    // On calcule l'index en fonction de la position de scroll
    activeCategoryIndex.value = Math.round(scrollLeft / width)
  }
}
</script>

<template>
  <main class="page-container">
    <div class="container">
      <div class="content-wrapper">
        <!-- Intro / Bio -->
        <section class="section-intro">
          <h1 class="page-title">Serge <span class="text-gradient">Wesley</span></h1>
          <h2 class="role">Développeur & Créatif</h2>

          <div class="bio-content">
            <p class="bio">
              Passionné par la création d'expériences web modernes et interactives. J'aime
              transformer des idées complexes en interfaces simples, élégantes et performantes.
            </p>
            <p class="bio">
              Toujours à l'affût des nouvelles technologies pour enrichir mon panel de compétences
              et relever de nouveaux défis avec créativité.
            </p>
          </div>
        </section>

        <!-- Séparateur minimaliste -->
        <hr class="divider" />

        <div class="bottom-layout">
          <!-- Compétences (Carrousel de nuages) -->
          <section class="section-skills">
            <div class="skills-header">
              <h3 class="section-title">Stack Technique</h3>
              <div class="category-tabs">
                <button 
                  v-for="(cat, idx) in skillCategories" 
                  :key="cat.id"
                  class="cat-tab"
                  :class="{ active: activeCategoryIndex === idx }"
                  @click="scrollToCategory(idx)"
                >
                  {{ cat.name }}
                </button>
              </div>
            </div>

            <div class="skills-carousel-wrapper">
              <div class="skills-carousel" ref="carouselRef" @scroll="onScroll">
                <div 
                  class="carousel-slide" 
                  v-for="cat in skillCategories" 
                  :key="cat.id"
                >
                  <SkillCloud :skills="cat.skills" />
                </div>
              </div>
            </div>
          </section>

          <!-- Réseaux -->
          <section class="section-social">
            <h3 class="section-title">Réseaux</h3>
            <div class="social-links">
              <a
                href="https://github.com/SergeWesley"
                target="_blank"
                rel="noopener"
                class="social-link"
              >
                <span>GitHub</span>
                <span class="arrow">↗</span>
              </a>
              <a href="#" class="social-link disabled" title="Prochainement">
                <span>LinkedIn</span>
                <span class="arrow">↗</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.page-container {
  padding: var(--spacing-2xl) 0;
  min-height: 100%;
}

.content-wrapper {
  max-width: 850px;
  margin: 0 auto;
}

.section-intro {
  margin-bottom: var(--spacing-2xl);
}

.page-title {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -1.5px;
  margin-bottom: var(--spacing-xs);
}

.role {
  font-size: clamp(1.2rem, 3vw, 1.5rem);
  color: var(--text-secondary);
  font-weight: 500;
  margin-bottom: var(--spacing-xl);
}

.bio-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  max-width: 700px;
}

.bio {
  font-size: clamp(1.1rem, 2vw, 1.3rem);
  line-height: 1.6;
  color: var(--text-secondary);
}

.divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin: var(--spacing-2xl) 0;
}

[data-theme='light'] .divider {
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.bottom-layout {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

/* --- Skills Carousel & Tabs --- */
.skills-header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.section-title {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  font-weight: 600;
}

.category-tabs {
  display: flex;
  gap: var(--spacing-sm);
  overflow-x: auto;
  padding-bottom: var(--spacing-xs);
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.cat-tab {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-secondary);
  padding: 8px 16px;
  border-radius: 100px;
  font-size: 0.9rem;
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

[data-theme='light'] .cat-tab {
  border-color: rgba(0, 0, 0, 0.1);
}

@media (hover: hover) {
  .cat-tab:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  [data-theme='light'] .cat-tab:hover {
    background: rgba(0, 0, 0, 0.05);
  }
}

.cat-tab.active {
  background: var(--text-primary);
  color: var(--bg-primary);
  border-color: var(--text-primary);
  font-weight: 600;
}

.skills-carousel-wrapper {
  position: relative;
  width: 100%;
}

.skills-carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  width: 100%;
  border-radius: var(--radius-lg);
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.skills-carousel::-webkit-scrollbar {
  display: none;
}

.carousel-slide {
  min-width: 100%;
  height: 450px;
  scroll-snap-align: start;
}

/* --- Social --- */
.section-social {
  margin-top: var(--spacing-xl);
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}

.social-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.1rem;
  color: var(--text-primary);
  text-decoration: none;
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all var(--transition-normal);
}

[data-theme='light'] .social-link {
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.arrow {
  font-family: system-ui, sans-serif;
  transition: transform var(--transition-normal);
}

.social-link:hover:not(.disabled) {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
}

.social-link:hover:not(.disabled) .arrow {
  transform: translate(3px, -3px);
}

.social-link.disabled {
  color: var(--text-secondary);
  cursor: not-allowed;
  opacity: 0.5;
}

@media (max-width: 768px) {
  .carousel-slide {
    height: 500px; /* Légèrement réduit sur mobile */
  }

  .bottom-layout {
    gap: var(--spacing-xl);
  }

  .divider {
    margin: var(--spacing-xl) 0;
  }
}
</style>
