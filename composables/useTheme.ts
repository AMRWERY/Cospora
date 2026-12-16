import { useColorMode } from '@vueuse/core'

export type ThemeMode = 'light' | 'dark' | 'auto'

const ORDER: ThemeMode[] = ['light', 'dark', 'auto']

/**
 * Light / dark / follow-system theme. VueUse adds the `dark` or `light` class to <html>
 * (Tailwind `darkMode: 'class'`) and saves the choice in localStorage.
 */
export const useTheme = () => {
  const mode = useColorMode<ThemeMode>({
    attribute: 'class',
    storageKey: 'cospora-theme',
    initialValue: 'auto',
    modes: { light: 'light', dark: 'dark' },
  })

  const isDark = computed(() => mode.state.value === 'dark')
  const cycle = () => {
    mode.value = ORDER[(ORDER.indexOf(mode.value as ThemeMode) + 1) % ORDER.length]
  }

  return { mode, isDark, cycle }
}
