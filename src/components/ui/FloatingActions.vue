<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <div class="floating-actions">
    
    <!-- Bouton Thème -->
    <button 
      class="action-button theme-toggle" 
      @click="toggleTheme" 
      :aria-label="'Passer au thème ' + (theme === 'dark' ? 'clair' : 'sombre')"
    >
      <svg v-if="theme === 'dark'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="theme-icon">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-2.25l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="theme-icon">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
      </svg>
    </button>

    <!-- Bulle de Contact -->
    <div class="contact-bubble-container">
      <span class="action-button info-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="contact-icon">
          <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
        </svg>
      </span>
      
      <div class="info-tooltip">
        <a href="mailto:ton.email@exemple.com" class="tooltip-link">Email</a>
        <a href="https://linkedin.com/in/tonprofil" target="_blank" rel="noopener" class="tooltip-link">LinkedIn</a>
      </div>
    </div>
    
  </div>
</template>

<style scoped>
.floating-actions {
  position: fixed;
  bottom: var(--spacing-xl);
  left: var(--spacing-xl);
  z-index: 999;
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
}

/* Base commune pour les boutons flottants */
.action-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  transition: all var(--transition-fast);
  cursor: pointer;
  padding: 0;
}

.action-button:hover {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-glow);
  transform: scale(1.05);
}

/* Theme Toggle Spécifique */
.theme-icon {
  width: 22px;
  height: 22px;
}
.theme-toggle:hover .theme-icon {
  transform: rotate(15deg);
}

.contact-icon {
  width: 20px;
  height: 20px;
}

/* Contact Bubble Spécifique */
.contact-bubble-container {
  position: relative;
  display: flex;
  align-items: center;
}

.info-tooltip {
  position: absolute;
  bottom: calc(100% + 15px); 
  left: 0;
  background: var(--bg-secondary);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: var(--spacing-sm) 0;
  border-radius: var(--radius-md);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  min-width: 150px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: all var(--transition-normal);
}

.info-tooltip::before {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 20px;
  width: 10px;
  height: 10px;
  background: var(--bg-secondary);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  transform: rotate(45deg);
}

.contact-bubble-container:hover .info-tooltip {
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

/* --- Responsive (Mobile) --- */
@media (max-width: 768px) {
  .floating-actions {
    bottom: var(--spacing-md);
    left: var(--spacing-md);
    gap: var(--spacing-sm);
  }

  .action-button {
    width: 40px;
    height: 40px;
  }

  .theme-icon,
  .contact-icon {
    width: 18px;
    height: 18px;
  }
}
</style>
