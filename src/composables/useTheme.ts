import { ref, watch, onMounted } from 'vue'

// État global (singleton) pour que tous les composants partagent le même thème
const theme = ref<'dark' | 'light'>('dark')
let isInitialized = false

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  // L'initialisation (lire le LocalStorage) ne doit se faire qu'une seule fois
  if (!isInitialized) {
    watch(theme, (newTheme) => {
      document.documentElement.setAttribute('data-theme', newTheme)
      localStorage.setItem('whoami-theme', newTheme)
    })
    
    isInitialized = true
  }

  // Au montage de l'application, on récupère le thème sauvegardé
  onMounted(() => {
    const savedTheme = localStorage.getItem('whoami-theme') as 'dark' | 'light'
    if (savedTheme) {
      theme.value = savedTheme
    } else {
      // Optionnel : vérifier la préférence système de l'utilisateur
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
      if (prefersLight) {
        theme.value = 'light'
      }
    }
    
    // On force l'application initiale
    document.documentElement.setAttribute('data-theme', theme.value)
  })

  return {
    theme,
    toggleTheme
  }
}
