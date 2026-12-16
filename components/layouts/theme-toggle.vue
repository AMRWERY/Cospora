<template>
  <button type="button" class="relative text-neutral-600"
    :aria-label="$t('theme.toggle', { mode: $t(`theme.${mode}`) })" :title="$t(`theme.${mode}`)" @click="cycle">
    <transition mode="out-in" enter-active-class="transition duration-200"
      enter-from-class="opacity-0 rotate-90 scale-50" leave-active-class="transition duration-150"
      leave-to-class="opacity-0 -rotate-90 scale-50">
      <icon :key="mode" :name="icons[mode as ThemeMode]" class="w-5 h-5" />
    </transition>
  </button>
</template>

<script setup lang="ts">
import type { ThemeMode } from '~/composables/useTheme'

const { mode, cycle } = useTheme()
const icons: Record<ThemeMode, string> = {
  light: 'heroicons-outline:sun',
  dark: 'heroicons-outline:moon',
  auto: 'heroicons-outline:computer-desktop',
}
</script>
