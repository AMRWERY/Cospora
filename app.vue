<template>
  <div>
    <Transition name="fade" mode="out-in">
      <!-- real elements as roots: <Transition> cannot animate ClientOnly's placeholder node -->
      <div v-if="isLoading" key="skeleton">
        <ClientOnly>
          <skeleton-loader-main />
        </ClientOnly>
      </div>

      <div v-else key="app">
        <ClientOnly>
          <NuxtRouteAnnouncer />
          <NuxtLayout>
            <progress-bar />
            <our-mail-list />
            <NuxtPage />
            <scroll-to-top />
          </NuxtLayout>
        </ClientOnly>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const isLoading = ref(true);

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false;
  }, 1200);
});

// Use SSR-safe IDs for Headless UI
provideHeadlessUseId(() => useId())

// tailwind-elements referance
// onMounted(async () => {
//   const { Tooltip, initTWE } = await import("tw-elements");
//   initTWE({ Tooltip });
// });

const { locale } = useI18n()
useHead({
  titleTemplate: 'Cospora',
  htmlAttrs: {
    lang: computed(() => locale.value),
    dir: computed(() => (locale.value === 'ar' ? 'rtl' : 'ltr')),
  },
})
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.layout-enter-active,
.layout-leave-active {
  transition: all 0.4s;
}

.layout-enter-from,
.layout-leave-to {
  filter: grayscale(1);
}
</style>