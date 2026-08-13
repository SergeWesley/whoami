<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Liste des pages disponibles dans le carrousel
const links = [
  { path: '/projects', label: 'Projets' },
  { path: '/about', label: 'À propos' },
]

const currentIndex = ref(0)
const direction = ref('up') // 'up' ou 'down' pour le sens de l'animation
let intervalId: ReturnType<typeof setInterval> | null = null
const isHovered = ref(false)

const activeLink = computed(() => links[currentIndex.value]!)

const next = () => {
  direction.value = 'up'
  currentIndex.value = (currentIndex.value + 1) % links.length
  resetInteraction()
}

const prev = () => {
  direction.value = 'down'
  currentIndex.value = (currentIndex.value - 1 + links.length) % links.length
  resetInteraction()
}

const startAutoScroll = () => {
  if (intervalId) clearInterval(intervalId)
  intervalId = setInterval(() => {
    // Si la souris n'est pas dessus, on passe au suivant automatiquement
    if (!isHovered.value) {
      direction.value = 'up'
      currentIndex.value = (currentIndex.value + 1) % links.length
    }
  }, 2500)
}

const stopAutoScroll = () => {
  if (intervalId) clearInterval(intervalId)
}

const resetInteraction = () => {
  // Force la reprise du défilement après un clic manuel (surtout pour mobile où le "hover" reste actif après un clic)
  isHovered.value = false
  startAutoScroll()
}

onMounted(() => {
  startAutoScroll()
})

onUnmounted(() => {
  stopAutoScroll()
})

// Navigation vers la page sélectionnée
const goToLink = () => {
  router.push(activeLink.value.path)
}
</script>

<template>
  <div class="carousel-container" @mouseenter="isHovered = true" @mouseleave="isHovered = false">
    <!-- Flèche Haut -->
    <button class="nav-arrow up-arrow" @click.stop="prev" aria-label="Lien précédent">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2.5"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
      </svg>
    </button>

    <!-- Zone de texte qui défile (Slot) -->
    <div class="carousel-slot" @click="goToLink" role="button" tabindex="0">
      <Transition :name="'slide-' + direction" mode="out-in">
        <div :key="activeLink.path" class="nav-item-active">
          {{ activeLink.label }}
        </div>
      </Transition>
    </div>

    <!-- Flèche Bas -->
    <button class="nav-arrow down-arrow" @click.stop="next" aria-label="Lien suivant">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2.5"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.carousel-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 40px; /* Hauteur fixe pour éviter les sursauts */
  min-width: 100px;
}

.carousel-slot {
  position: relative;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden; /* Masque le texte qui sort du cadre pendant l'animation */
}

.nav-item-active {
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.95rem;
  transition: color var(--transition-fast);
  white-space: nowrap;
}

.carousel-slot:hover .nav-item-active {
  color: var(--text-primary);
}

/* Style des flèches */
.nav-arrow {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  visibility: hidden;
  transition: all var(--transition-fast);
  z-index: 10;
  padding: 0;
}

.nav-arrow svg {
  width: 14px;
  height: 14px;
}

.nav-arrow:hover {
  color: var(--text-primary);
  transform: translateX(-50%) scale(1.2);
}

/* Positionnement des flèches en dehors du conteneur central */
.up-arrow {
  top: -14px;
}
.down-arrow {
  bottom: -14px;
}

/* Afficher les flèches au survol (Desktop) */
.carousel-container:hover .nav-arrow {
  opacity: 1;
  visibility: visible;
}

/* Animations de transition Vue (Transition) */
.slide-up-enter-active,
.slide-up-leave-active,
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Slide UP (Quand on va au Suivant) */
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Slide DOWN (Quand on va au Précédent) */
.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* --- Responsive (Mobile) --- */
@media (max-width: 768px) {
  /* Sur mobile, on affiche toujours les flèches pour indiquer la navigation manuelle */
  .nav-arrow {
    opacity: 0.6;
    visibility: visible;
  }

  .carousel-container {
    height: 60px; /* Plus grand sur mobile pour la zone de toucher (Touch Target) */
  }

  .up-arrow {
    top: -2px;
  }
  .down-arrow {
    bottom: -2px;
  }
}
</style>
