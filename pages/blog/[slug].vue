<template>
  <section class="max-w-3xl px-4 py-8 mx-auto">
    <div v-if="!post" class="py-16 text-center">
      <p class="mb-4 text-gray-600">{{ $t('blog.not_found') }}</p>
      <NuxtLinkLocale to="/blog" class="underline">{{ $t('blog.back') }}</NuxtLinkLocale>
    </div>

    <article v-else>
      <NuxtLinkLocale to="/blog" class="text-sm text-gray-500 underline">{{ $t('blog.back') }}</NuxtLinkLocale>
      <div class="flex items-center justify-center h-56 mt-4 rounded-lg" :style="{ backgroundColor: post.color }">
        <icon name="heroicons-outline:sparkles" class="w-14 h-14 text-white" />
      </div>
      <h1 class="mt-6 mb-2 text-3xl font-semibold">{{ loc(post.title) }}</h1>
      <p class="mb-6 text-xs text-gray-400">{{ post.author }} · {{ post.date }}</p>
      <p v-for="(para, i) in post.body" :key="i" class="mb-4 leading-7 text-gray-700">{{ loc(para) }}</p>
      <social-media-sharing />
    </article>
  </section>
</template>

<script setup lang="ts">
const route = useRoute()
const { getBySlug } = useBlog()
const loc = useLocalized()
const post = computed(() => getBySlug(String(route.params.slug)))
useHead({ title: () => (post.value ? loc(post.value.title) : '') })
</script>
