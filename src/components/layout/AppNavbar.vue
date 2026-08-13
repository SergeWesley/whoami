<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <header class="navbar">
    <div class="container nav-container">
      <div class="logo">
        <RouterLink to="/">
          Serge<span class="text-gradient">Wesley</span>
        </RouterLink>
      </div>
      
      <nav class="nav-links">
        <RouterLink 
          to="/projects" 
          class="nav-item"
          :class="{ active: route.path === '/projects' }"
        >
          Projets
        </RouterLink>

        <!-- Bulle d'info (Contact) -->
        <div class="info-bubble-container">
          <span class="info-icon">i</span>
          <div class="info-tooltip">
            <a href="mailto:ton.email@exemple.com" class="tooltip-link">Email</a>
            <a href="https://linkedin.com/in/tonprofil" target="_blank" rel="noopener" class="tooltip-link">LinkedIn</a>
          </div>
        </div>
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

.nav-item {
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  transition: color var(--transition-fast);
  position: relative;
}

.nav-item:hover {
  color: var(--text-primary);
}

.nav-item.active {
  color: var(--text-primary);
}

.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--accent-gradient);
  border-radius: var(--radius-full);
}

/* Info Bubble Styles */
.info-bubble-container {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.info-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
  font-weight: bold;
  font-size: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all var(--transition-fast);
}

.info-bubble-container:hover .info-icon {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-glow);
}

.info-tooltip {
  position: absolute;
  top: 140%;
  right: 0;
  background: var(--bg-secondary);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: var(--spacing-sm) 0;
  border-radius: var(--radius-md);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  min-width: 150px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all var(--transition-normal);
  z-index: 200;
}

/* Petit triangle au-dessus de la bulle */
.info-tooltip::before {
  content: '';
  position: absolute;
  top: -6px;
  right: 12px;
  width: 10px;
  height: 10px;
  background: var(--bg-secondary);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  transform: rotate(45deg);
}

.info-bubble-container:hover .info-tooltip {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.tooltip-link {
  display: block;
  padding: var(--spacing-sm) var(--spacing-md);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.9rem;
  transition: background var(--transition-fast), color var(--transition-fast);
}

.tooltip-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}
</style>
