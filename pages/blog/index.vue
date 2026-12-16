<template>
  <section class="max-w-6xl px-4 py-8 mx-auto">
    <h1 class="mb-8 text-2xl font-semibold text-center">{{ $t('blog.title') }}</h1>
    <div class="grid gap-8 md:grid-cols-3">
      <article v-for="post in posts" :key="post.slug" class="overflow-hidden border rounded-lg shadow-sm group">
        <NuxtLinkLocale :to="`/blog/${post.slug}`" class="block h-48 overflow-hidden">
          <div class="flex items-center justify-center w-full h-full transition-transform duration-500 group-hover:scale-105"
            :style="{ backgroundColor: post.color }">
            <icon name="heroicons-outline:sparkles" class="w-12 h-12 text-white" />
          </div>
        </NuxtLinkLocale>
        <div class="p-5">
          <div class="flex flex-wrap gap-2 mb-2">
            <span v-for="tag in post.tags" :key="tag.en" class="px-2 py-0.5 text-xs bg-gray-100 rounded">{{ loc(tag) }}</span>
          </div>
          <h2 class="mb-2 text-lg font-semibold">{{ loc(post.title) }}</h2>
          <p class="mb-3 text-sm text-gray-600 line-clamp-3">{{ loc(post.excerpt) }}</p>
          <p class="mb-3 text-xs text-gray-400">{{ post.author }} · {{ post.date }}</p>
          <NuxtLinkLocale :to="`/blog/${post.slug}`" class="text-sm font-semibold underline">{{ $t('blog.read_more') }}</NuxtLinkLocale>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const { posts } = useBlog()
const loc = useLocalized()
const { t } = useI18n()
useHead({ title: () => t('blog.title') })
</script>
