<template>
  <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100" leave-to-class="opacity-0">
    <div v-if="visible && current"
      class="fixed z-40 flex items-start w-72 gap-3 p-3 bg-white rounded-lg shadow-lg bottom-16 start-4 ring-1 ring-black/5">
      <icon name="heroicons-outline:shopping-bag" class="w-6 h-6 mt-0.5 text-red-500 shrink-0" />
      <div class="flex-1 text-xs">
        <p class="font-semibold text-gray-900">
          {{ $t('recent_purchase.bought', { name: current.name, city: current.city }) }}
        </p>
        <p class="text-gray-700">{{ current.product }}</p>
        <p class="mt-1 text-gray-400">{{ $t('recent_purchase.minutes_ago', { minutes: current.minutesAgo }) }}</p>
      </div>
      <button type="button" :aria-label="$t('recent_purchase.close')" class="text-gray-400 hover:text-gray-600"
        @click="dismiss">
        <icon name="ci:close-sm" class="w-4 h-4" />
      </button>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { useIntervalFn, useTimeoutFn } from '@vueuse/core'
import { RECENT_PURCHASES } from '~/data/recentPurchases'

const SHOW_MS = 5000
const CYCLE_MS = 15000

const index = ref(0)
const visible = ref(false)
const dismissed = ref(false)
const current = computed(() => RECENT_PURCHASES[index.value % RECENT_PURCHASES.length])

const { start: scheduleHide } = useTimeoutFn(() => (visible.value = false), SHOW_MS, { immediate: false })

const show = () => {
  if (dismissed.value) return
  visible.value = true
  scheduleHide()
}

// first popup after 6s, then one every CYCLE_MS; both are cleaned up on unmount by VueUse
useTimeoutFn(show, 6000)
useIntervalFn(() => {
  index.value++
  show()
}, CYCLE_MS)

const dismiss = () => {
  visible.value = false
  dismissed.value = true
}
</script>
