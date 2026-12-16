<template>
  <div>
    <filter-products />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

useHead({
  titleTemplate: () => t("head.products"),
});
</script>