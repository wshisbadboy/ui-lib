import { ref, watchEffect } from 'vue'

const theme = ref(localStorage.getItem('my-ui-theme') || 'light')

watchEffect(() => {
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem('my-ui-theme', theme.value)
})

export function useTheme() {
  const isDark = ref(theme.value === 'dark')

  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    isDark.value = theme.value === 'dark'
  }

  return { theme, isDark, toggle }
}
