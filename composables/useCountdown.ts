import { useNow } from '@vueuse/core'

export const useCountdown = (endsAt: MaybeRefOrGetter<Date>) => {
  const now = useNow({ interval: 1000 })
  const remaining = computed(() => Math.max(0, toValue(endsAt).getTime() - now.value.getTime()))
  const pad = (n: number) => String(n).padStart(2, '0')
  return {
    expired: computed(() => remaining.value === 0),
    days: computed(() => pad(Math.floor(remaining.value / 86_400_000))),
    hours: computed(() => pad(Math.floor(remaining.value / 3_600_000) % 24)),
    minutes: computed(() => pad(Math.floor(remaining.value / 60_000) % 60)),
    seconds: computed(() => pad(Math.floor(remaining.value / 1000) % 60)),
  }
}
