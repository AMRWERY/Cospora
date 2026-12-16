<template>
  <div v-if="visible" class="fixed inset-x-0 bottom-0 z-50 px-4 py-3 text-white bg-gray-900">
    <div class="flex flex-col items-center justify-between max-w-5xl gap-3 mx-auto sm:flex-row">
      <p class="text-xs text-center sm:text-start">{{ $t('cookie.message') }}</p>
      <div class="flex items-center gap-4 shrink-0">
        <NuxtLinkLocale to="/faqs" class="text-xs underline">{{ $t('cookie.privacy') }}</NuxtLinkLocale>
        <button type="button" class="px-4 py-1.5 text-xs font-semibold text-gray-900 bg-white rounded"
          @click="prefs.acceptCookies()">
          {{ $t('cookie.accept') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const prefs = usePreferencesStore()
const visible = computed(() => !prefs.cookiesAccepted)
</script>
