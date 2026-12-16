<template>
  <div>
    <header class="sticky top-0 flex w-full bg-white z-999 drop-shadow-1">
      <div class="flex items-center justify-between flex-grow px-4 py-4 shadow-2 md:px-6 2xl:px-11">
        <div class="flex items-center gap-2 sm:gap-4 lg:hidden">
          <!-- Hamburger Toggle BTN -->
          <button class="z-50 block rounded-sm border border-stroke bg-white p-1.5 shadow-sm lg:hidden"
            v-if="!isAuthPage" @click="() => { toggleSidebar() }">
            <span class="relative block h-[1.375rem] w-[1.375rem] cursor-pointer">
              <icon name="material-symbols:menu-rounded" />
            </span>
          </button>
        </div>

        <div class="flex ms-auto">
          <NuxtLinkLocale class="me-4 text-neutral-600 dark:text-white" :to="switchLocalePath('en')" role="button" v-if="isRTL">
            <span class="[&>svg]:w-5">
              En
            </span>
          </NuxtLinkLocale>
          <NuxtLinkLocale class="me-4 text-neutral-600 dark:text-white" :to="switchLocalePath('ar')" role="button" v-else>
            <span class="[&>svg]:w-5">
              العربية
            </span>
          </NuxtLinkLocale>

          <NuxtLinkLocale to="/" type="button" class="relative hidden text-gray-700 rounded-full sm:flex"
            data-twe-toggle="tooltip" data-twe-placement="bottom" :title="$t('tooltip.back_to_home')"
            v-if="store.isUserAuthenticated">
            <span class="absolute -inset-1.5" />
            <span class="sr-only">Back to Home Page</span>
            <icon name="ph:house-line-bold" />
          </NuxtLinkLocale>

          <NuxtLinkLocale to="/admin-login" v-if="!store.isUserAuthenticated" class="text-neutral-600 dark:text-white">{{
            $t('form.login') }}</NuxtLinkLocale>
        </div>
      </div>
    </header>
  </div>
</template>

<script setup lang="ts">
import { changeLocale } from '@formkit/vue'

const { toggleSidebar } = useSidebarStore()

const { locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const isRTL = computed(() => locale.value === 'ar');
// keep FormKit's locale in sync with the locale in the URL
watch(locale, (value) => changeLocale(value), { immediate: true });

// const { locale, setLocale } = useI18n();

// const updateLocale = (value) => {
//   setLocale(value);
//   sessionStorage.setItem("locale", value);
//   setTimeout(() => {
//     location.reload();
//   }, 1000);
// };

// const isRTL = ref(false);

// watch(locale, (newVal) => {
//   isRTL.value = newVal === 'ar';
// });

// onMounted(() => {
//   const storedLocale = sessionStorage.getItem("locale");
//   if (storedLocale) {
//     setLocale(storedLocale);
//   }
// });

//hide routes composable
const { isAuthPage } = useAuthPage();

const store = useAuthStore()

onMounted(async () => {
  const { Tooltip, initTWE } = await import("tw-elements");
  initTWE({ Tooltip });
});
</script>