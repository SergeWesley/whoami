<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps<{
  skills: string[]
}>()

const containerRef = ref<HTMLElement | null>(null)
const bubbleRefs = ref<HTMLElement[]>([])

const physicsState = props.skills.map(() => ({
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  width: 0,
  height: 0,
}))

let animationId: number

const setBubbleRef = (el: unknown, index: number) => {
  if (el instanceof HTMLElement) {
    bubbleRefs.value[index] = el
  }
}

onMounted(() => {
  if (!containerRef.value) return

  // Utilisation d'un petit délai pour s'assurer que le layout du carrousel est stabilisé
  setTimeout(() => {
    if (!containerRef.value) return
    const w = containerRef.value.clientWidth
    const h = containerRef.value.clientHeight

    bubbleRefs.value.forEach((el, i) => {
      if (!el) return
      const state = physicsState[i]
      if (!state) return

      const rect = el.getBoundingClientRect()
      state.width = rect.width || 100
      state.height = rect.height || 40

      state.x = Math.random() * (w - state.width)
      state.y = Math.random() * (h - state.height)

      const isMobile = w < 768
      const baseSpeed = 1.5
      const speedVariability = isMobile ? 1.2 : 1.5
      const speed = baseSpeed + Math.random() * speedVariability
      const angle = Math.random() * Math.PI * 2
      state.vx = Math.cos(angle) * speed
      state.vy = Math.sin(angle) * speed
    })

    const update = () => {
      if (!containerRef.value) return
      const cw = containerRef.value.clientWidth
      const ch = containerRef.value.clientHeight

      // Si le conteneur a une taille nulle (ex: caché par un autre onglet non affiché), on ne fait rien
      if (cw === 0 || ch === 0) {
        animationId = requestAnimationFrame(update)
        return
      }

      for (let i = 0; i < bubbleRefs.value.length; i++) {
        const el = bubbleRefs.value[i]
        const state = physicsState[i]
        if (!el || !state) continue

        state.x += state.vx
        state.y += state.vy

        if (state.x <= 0) {
          state.x = 0
          state.vx *= -1
        } else if (state.x >= cw - state.width) {
          state.x = cw - state.width
          state.vx *= -1
        }

        if (state.y <= 0) {
          state.y = 0
          state.vy *= -1
        } else if (state.y >= ch - state.height) {
          state.y = ch - state.height
          state.vy *= -1
        }

        for (let j = i + 1; j < bubbleRefs.value.length; j++) {
          const other = physicsState[j]
          if (!other) continue

          if (
            state.x < other.x + other.width &&
            state.x + state.width > other.x &&
            state.y < other.y + other.height &&
            state.y + state.height > other.y
          ) {
            const tempVx = state.vx
            const tempVy = state.vy
            state.vx = other.vx
            state.vy = other.vy
            other.vx = tempVx
            other.vy = tempVy

            const cx1 = state.x + state.width / 2
            const cy1 = state.y + state.height / 2
            const cx2 = other.x + other.width / 2
            const cy2 = other.y + other.height / 2

            const dx = cx1 - cx2
            const dy = cy1 - cy2
            const len = Math.sqrt(dx * dx + dy * dy) || 1

            state.x += (dx / len) * 1
            state.y += (dy / len) * 1
            other.x -= (dx / len) * 1
            other.y -= (dy / len) * 1
          }
        }

        el.style.transform = `translate(${state.x}px, ${state.y}px)`
      }

      animationId = requestAnimationFrame(update)
    }

    animationId = requestAnimationFrame(update)
  }, 100)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
})
</script>

<template>
  <div class="skills-cloud-container" ref="containerRef">
    <div
      v-for="(skill, index) in skills"
      :key="skill"
      :ref="(el) => setBubbleRef(el, index)"
      class="skill-bubble"
    >
      {{ skill }}
    </div>
  </div>
</template>

<style scoped>
.skills-cloud-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

[data-theme='light'] .skills-cloud-container {
  background: rgba(0, 0, 0, 0.01);
  border-color: rgba(0, 0, 0, 0.05);
}

.skill-bubble {
  position: absolute;
  top: 0;
  left: 0;
  font-size: 0.95rem;
  color: var(--text-primary);
  font-weight: 500;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 100px;
  backdrop-filter: blur(4px);
  white-space: nowrap;
  user-select: none;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
  will-change: transform;
}

[data-theme='light'] .skill-bubble {
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.08);
}

.skill-bubble:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  z-index: 10;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
}

[data-theme='light'] .skill-bubble:hover {
  background: rgba(0, 0, 0, 0.05);
}

@media (max-width: 768px) {
  .skill-bubble {
    font-size: 0.8rem;
    padding: 8px 16px;
  }
}
</style>
