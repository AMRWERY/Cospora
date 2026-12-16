<template>
  <section class="max-w-5xl px-4 py-8 mx-auto">
    <h1 class="mb-2 text-3xl font-semibold text-center">{{ $t('contact.title') }}</h1>
    <p class="mb-10 text-center text-gray-600">{{ $t('contact.intro') }}</p>

    <div class="grid gap-10 md:grid-cols-2">
      <form class="space-y-4" novalidate @submit.prevent="submit">
        <div v-for="f in fields" :key="f.key">
          <label :for="f.key" class="block mb-1 text-sm font-medium">{{ $t(`contact.${f.key}`) }}</label>
          <textarea v-if="f.key === 'message'" :id="f.key" v-model="form[f.key]" rows="4"
            class="w-full px-3 py-2 border rounded" :class="{ 'border-red-500': errors[f.key] }" />
          <input v-else :id="f.key" v-model="form[f.key]" :type="f.type"
            class="w-full px-3 py-2 border rounded" :class="{ 'border-red-500': errors[f.key] }" />
          <p v-if="errors[f.key]" class="mt-1 text-xs text-red-600">{{ $t(errors[f.key]) }}</p>
        </div>
        <button type="submit" class="px-6 py-2 text-white bg-black rounded hover:bg-gray-700">{{ $t('contact.send') }}</button>
        <p v-if="sent" class="text-sm text-green-600">{{ $t('contact.sent') }}</p>
      </form>

      <div class="space-y-4 text-sm">
        <div>
          <h2 class="mb-1 font-semibold">{{ $t('contact.address_title') }}</h2>
          <p class="text-gray-600">{{ $t('contact.address') }}</p>
        </div>
        <div>
          <h2 class="mb-1 font-semibold">{{ $t('contact.reach_us') }}</h2>
          <p class="text-gray-600">support@cospora.com</p>
          <p class="text-gray-600" dir="ltr">+20 2 1234 5678</p>
        </div>
        <div>
          <h2 class="mb-1 font-semibold">{{ $t('contact.hours_title') }}</h2>
          <p class="text-gray-600">{{ $t('contact.hours') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
useHead({ title: () => t('contact.title') })

const fields = [
  { key: 'name', type: 'text' },
  { key: 'email', type: 'email' },
  { key: 'phone', type: 'tel' },
  { key: 'message', type: 'text' },
] as const
type Key = (typeof fields)[number]['key']

const form = reactive<Record<Key, string>>({ name: '', email: '', phone: '', message: '' })
const errors = reactive<Partial<Record<Key, string>>>({})
const sent = ref(false)

const submit = () => {
  sent.value = false
  errors.name = form.name.trim() ? undefined : 'contact.required'
  errors.email = /^\S+@\S+\.\S+$/.test(form.email.trim()) ? undefined : 'contact.invalid_email'
  errors.message = form.message.trim() ? undefined : 'contact.required'
  if (errors.name || errors.email || errors.message) return
  // UI only: nothing is submitted yet, the backend comes later
  sent.value = true
  Object.assign(form, { name: '', email: '', phone: '', message: '' })
}
</script>
