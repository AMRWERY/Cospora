<template>
  <div>
    <breadcrumb />

    <div class="mt-5">
      <products-dashboard />
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

definePageMeta({
  layout: 'dashboard',
});

useHead({
  titleTemplate: () => t('head.products'),
});
</script>