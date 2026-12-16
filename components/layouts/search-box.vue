<template>
  <div ref="root" class="relative flex items-center">
    <button type="button" :aria-label="$t('search.open')" class="text-neutral-600" @click="toggle">
      <icon name="heroicons-outline:magnifying-glass" class="w-5 h-5" />
    </button>
    <transition enter-active-class="transition duration-150 ease-out" enter-from-class="opacity-0 scale-95"
      leave-active-class="transition duration-100 ease-in" leave-to-class="opacity-0 scale-95">
      <form v-if="open" role="search" class="absolute z-20 flex mt-2 top-full end-0 w-72" @submit.prevent="submit">
        <input ref="input" v-model="term" type="search" :placeholder="$t('search.placeholder')"
          class="w-full px-3 py-2 text-sm bg-white border rounded-s shadow focus:outline-none" />
        <button type="submit" class="px-3 text-white bg-gray-900 rounded-e" :aria-label="$t('search.submit')">
          <icon name="heroicons-outline:magnifying-glass" class="w-4 h-4" />
        </button>
      </form>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { onClickOutside, useFocus } from '@vueuse/core'

const open = ref(false)
const term = ref('')
const root = ref<HTMLElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const localePath = useLocalePath()
const router = useRouter()

const { focused } = useFocus(input)
onClickOutside(root, () => (open.value = false))

const toggle = async () => {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    focused.value = true
  }
}

const submit = () => {
  const q = term.value.trim()
  if (!q) return
  open.value = false
  router.push({ path: localePath('/search'), query: { q } })
}
</script>
