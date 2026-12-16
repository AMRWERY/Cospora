<template>
  <div>
    <div class="relative group">
      <NuxtLinkLocale to="" class="text-base font-bold cursor-pointer hover:underline hover:underline-offset-2"
        id="dropdownMenuButton1" aria-expanded="false" Dropdown divider>
        {{ $t('layout.new_in') }}
      </NuxtLinkLocale>

      <ul
        class="absolute z-[1000] float-left m-0 hidden min-w-max list-none overflow-hidden rounded-lg border-none bg-white bg-clip-padding text-base shadow-lg group-hover:block dark:bg-surface-dark py-2"
        aria-labelledby="dropdownMenuButton1">
        <li class="relative group">
          <NuxtLinkLocale to=""
            class="flex w-full px-4 py-2 text-sm font-normal transition-transform transform bg-white cursor-pointer whitespace-nowrap text-neutral-700 hover:translate-x-1 hover:text-zinc-800 focus:outline-none active:no-underline dark:bg-surface-dark dark:text-white dark:hover:bg-neutral-800/25">
            <icon name="solar:alt-arrow-down-line-duotone"
              class="hidden text-sm text-gray-500 me-2 group-hover:inline-block dark:text-gray-300" size="15px" />
            <span>Sustoproines</span>
          </NuxtLinkLocale>
        </li>
        <hr class="w-3/4 h-0 mx-auto my-1 border border-t-0 border-gray-300 border-solid dark:border-white/10" />
        <li class="relative group">
          <NuxtLinkLocale to=""
            class="flex w-full px-4 py-2 text-sm font-normal transition-transform transform bg-white cursor-pointer whitespace-nowrap text-neutral-700 hover:translate-x-1 hover:text-zinc-800 focus:outline-none active:no-underline dark:bg-surface-dark dark:text-white dark:hover:bg-neutral-800/25">
            <icon name="solar:alt-arrow-down-line-duotone"
              class="hidden text-sm text-gray-500 me-2 group-hover:inline-block dark:text-gray-300" size="15px" />
            <span>Destetos Sarcudos</span>
          </NuxtLinkLocale>
        </li>
        <hr class="w-3/4 h-0 mx-auto my-1 border border-t-0 border-gray-300 border-solid dark:border-white/10" />
        <li class="relative group">
          <NuxtLinkLocale to=""
            class="flex w-full px-4 py-2 text-sm font-normal transition-transform transform bg-white cursor-pointer whitespace-nowrap text-neutral-700 hover:translate-x-1 hover:text-zinc-800 focus:outline-none active:no-underline dark:bg-surface-dark dark:text-white dark:hover:bg-neutral-800/25">
            <icon name="solar:alt-arrow-down-line-duotone"
              class="hidden text-sm text-gray-500 me-2 group-hover:inline-block dark:text-gray-300" size="15px" />
            <span>Hendrer Dulamocos</span>
          </NuxtLinkLocale>
        </li>
        <hr class="w-3/4 h-0 mx-auto my-1 border border-t-0 border-gray-300 border-solid dark:border-white/10" />
        <li class="relative group">
          <NuxtLinkLocale to=""
            class="flex w-full px-4 py-2 text-sm font-normal transition-transform transform bg-white cursor-pointer whitespace-nowrap text-neutral-700 hover:translate-x-1 hover:text-zinc-800 focus:outline-none active:no-underline dark:bg-surface-dark dark:text-white dark:hover:bg-neutral-800/25">
            <icon name="solar:alt-arrow-down-line-duotone"
              class="hidden text-sm text-gray-500 me-2 group-hover:inline-block dark:text-gray-300" size="15px" />
            <span>Loremous</span>
          </NuxtLinkLocale>
        </li>
        <hr class="w-3/4 h-0 mx-auto my-1 border border-t-0 border-gray-300 border-solid dark:border-white/10" />
        <li class="relative group">
          <NuxtLinkLocale to=""
            class="flex w-full px-4 py-2 text-sm font-normal transition-transform transform bg-white cursor-pointer whitespace-nowrap text-neutral-700 hover:translate-x-1 hover:text-zinc-800 focus:outline-none active:no-underline dark:bg-surface-dark dark:text-white dark:hover:bg-neutral-800/25">
            <icon name="solar:alt-arrow-down-line-duotone"
              class="hidden text-sm text-gray-500 me-2 group-hover:inline-block dark:text-gray-300" size="15px" />
            <span>Maecenas Conguros</span>
          </NuxtLinkLocale>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
onMounted(async () => {
  const { Dropdown, initTWE } = await import("tw-elements");
  initTWE({ Dropdown });
});
</script>