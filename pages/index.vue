<template>
  <div>
    <carousel-component />
    <new-products-tabs v-reveal />
    <featured-products v-reveal />
    <editor-picks v-reveal />
    <trending-now v-reveal />
    <recent-posts v-reveal />
    <on-instagram v-reveal />

    <!-- welcome-user toast -->
    <welcome-user v-if="store.showWelcomeMessage" :first-name="store.firstName" :last-name="store.lastName"
      @close="setWelcomeMessageVisibility = false" />
  </div>
</template>

<script setup lang="ts">
const store = useAuthStore()

watch(
  () => store.showWelcomeMessage,
  (newValue) => {
    store.showWelcomeMessage = true
    // console.log('Show welcome message changed:', newValue);
  }
);
</script>