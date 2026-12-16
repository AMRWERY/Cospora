<template>
  <section class="max-w-3xl px-4 py-8 mx-auto">
    <h1 class="mb-8 text-3xl font-semibold text-center">{{ $t('faq.title') }}</h1>
    <div v-for="group in FAQ_GROUPS" :key="group.id" class="mb-8">
      <h2 class="mb-3 text-lg font-semibold">{{ $t(`faq.groups.${group.id}`) }}</h2>
      <HeadlessDisclosure v-for="(item, i) in group.items" :key="i" v-slot="{ open }" as="div" class="border-b">
        <HeadlessDisclosureButton class="flex items-center justify-between w-full py-3 text-sm font-medium text-start">
          {{ loc(item.q) }}
          <icon name="ic:twotone-keyboard-arrow-down" class="w-5 h-5 transition-transform duration-200"
            :class="{ 'rotate-180': open }" />
        </HeadlessDisclosureButton>
        <transition enter-active-class="transition duration-150 ease-out" enter-from-class="opacity-0 -translate-y-1"
          leave-active-class="transition duration-100 ease-in" leave-to-class="opacity-0">
          <HeadlessDisclosurePanel class="pb-4 text-sm text-gray-600">{{ loc(item.a) }}</HeadlessDisclosurePanel>
        </transition>
      </HeadlessDisclosure>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FAQ_GROUPS } from '~/data/faqs'
const loc = useLocalized()
const { t } = useI18n()
useHead({ title: () => t('faq.title') })
</script>
