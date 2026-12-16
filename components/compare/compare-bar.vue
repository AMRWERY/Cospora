<template>
  <div>
    <transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200" leave-to-class="opacity-0">
      <p v-if="compare.fullNotice"
        class="fixed z-50 px-4 py-2 text-xs text-white -translate-x-1/2 bg-red-600 rounded shadow bottom-24 start-1/2">
        {{ $t('compare.max_reached', { max: MAX_COMPARE }) }}
      </p>
    </transition>
    <transition enter-active-class="transition duration-300 ease-out" enter-from-class="translate-y-full"
      leave-active-class="transition duration-200 ease-in" leave-to-class="translate-y-full">
      <div v-if="compare.count"
        class="fixed inset-x-0 bottom-0 z-40 flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white shadow-[0_-2px_8px_rgba(0,0,0,0.1)]">
        <div class="flex items-center gap-3">
          <div v-for="p in compare.items" :key="p.id" class="relative">
            <img :src="p.imgOne" :alt="p.title" class="object-cover w-12 h-12 rounded" />
            <button type="button" :aria-label="$t('compare.remove')"
              class="absolute flex items-center justify-center w-4 h-4 text-white bg-gray-800 rounded-full -top-1 -end-1"
              @click="compare.remove(p.id)">
              <icon name="ci:close-sm" class="w-3 h-3" />
            </button>
          </div>
        </div>
        <div class="flex items-center gap-3 text-sm">
          <button type="button" class="text-gray-500 underline" @click="compare.clear()">{{ $t('compare.clear') }}</button>
          <NuxtLinkLocale to="/compare" class="px-4 py-2 font-semibold text-white bg-gray-900 rounded">
            {{ $t('compare.compare_n', { n: compare.count }) }}
          </NuxtLinkLocale>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { MAX_COMPARE } from '~/stores/compareStore'
const compare = useCompareStore()
</script>
