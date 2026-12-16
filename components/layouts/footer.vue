<template>
  <div>
    <!-- Footer container -->
    <footer class="text-center text-white bg-black lg:text-start">
      <div class="py-10 mx-auto text-center md:text-start max-w-7xl">
        <div class="grid gap-8 grid-1 md:grid-cols-2 lg:grid-cols-5">
          <!-- Navigate section -->
          <div>
            <h6 class="flex justify-center mb-4 text-sm font-semibold capitalize md:justify-start">
              {{ $t('footer.navigate') }}
            </h6>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/blog">{{ $t('footer.blog') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/about-us">{{ $t('footer.about_us') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/contact-us">{{ $t('footer.contact_us') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/faqs">{{ $t('footer.shipping_returns') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.sitemap') }}</NuxtLinkLocale>
            </p>
          </div>
          <!-- Categories section -->
          <div>
            <h6 class="flex justify-center mb-4 text-sm font-semibold capitalize md:justify-start">
              {{ $t('footer.categories') }}
            </h6>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.new_in') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.makeup') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.nail') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.beauty_accessories') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.body_art') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.makeup_tools') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.fragrance') }}</NuxtLinkLocale>
            </p>
          </div>
          <!-- Popular Brands section -->
          <div>
            <h6 class="flex justify-center mb-4 text-sm font-semibold capitalize md:justify-start">
              {{ $t('footer.popular_brands') }}
            </h6>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.anna') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.benjamin_button') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.burberry') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.carhart') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.chanel') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.coco_lee') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('btn.view_all') }}</NuxtLinkLocale>
            </p>
          </div>
          <!-- Customer Service section -->
          <div>
            <h6 class="flex justify-center mb-4 text-sm font-semibold capitalize md:justify-start">
              {{ $t('footer.customer_service') }}
            </h6>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/search">{{ $t('footer.search_teams') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/search">{{ $t('footer.advanced_search') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/faqs">{{ $t('footer.help_faqs') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/contact-us">{{ $t('footer.ask_an_beauty_expert') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="/find-a-store">{{ $t('footer.find_a_store') }}</NuxtLinkLocale>
            </p>
          </div>
          <!-- Info section -->
          <div>
            <h6 class="flex justify-center mb-4 text-sm font-semibold capitalize md:justify-start">
              {{ $t('footer.info') }}
            </h6>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.685_market_street') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.san_francisco_ca_94105') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.united_states') }}</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs mt-6">
              <NuxtLinkLocale to="">{{ $t('footer.call_us_at') }} 1-888-699-8900</NuxtLinkLocale>
            </p>
            <p class="mb-2.5 text-xs">
              <NuxtLinkLocale to="">{{ $t('footer.email') }} email@cospora.com</NuxtLinkLocale>
            </p>
          </div>
        </div>
      </div>

      <!--Copyright section-->
      <div class="p-6 mx-auto border-t-2 bg-black/5 border-neutral-50 max-w-7xl">
        <div class="grid grid-cols-1 gap-4 p-6 md:grid-cols-2">
          <!-- Column 1: Newsletter Signup -->
          <div class="flex flex-col items-center space-y-4 sm:flex-row sm:space-y-0 sm:space-s-4">
            <p class="text-lg font-semibold whitespace-nowrap">{{ $t('footer.sign_up_for_our_newsletter') }}</p>
            <div class="relative w-[240px] sm:max-w-sm">
              <input type="email" :placeholder="$t('footer.your_email_address')"
                class="w-full p-2 text-gray-800 rounded-md pe-10" />
              <span class="absolute inset-y-0 flex items-center end-0 pe-2">
                <icon name="tdesign:arrow-right-circle" class="w-6 h-6 p-1 text-black" />
              </span>
            </div>
          </div>

          <!-- Column 2: Social Media Buttons -->
          <div class="flex mx-0 mt-4 space-s-5 sm:justify-center md:justify-end">
            <button class="flex items-center justify-center w-10 h-10 text-white bg-black rounded-full">
              <icon name="mdi:facebook-box" size="20px" />
            </button>
            <button class="flex items-center justify-center w-10 h-10 text-white bg-black rounded-full">
              <icon name="mdi:twitter" size="20px" />
            </button>
            <button class="flex items-center justify-center w-10 h-10 text-white bg-black rounded-full">
              <icon name="bx:bxl-pinterest-alt" size="20px" />
            </button>
            <button class="flex items-center justify-center w-10 h-10 text-white bg-black rounded-full">
              <icon name="jam:google-plus" size="20px" />
            </button>
            <button class="flex items-center justify-center w-10 h-10 text-white bg-black rounded-full">
              <icon name="mdi:instagram" size="20px" />
            </button>
            <button class="flex items-center justify-center w-10 h-10 text-white bg-black rounded-full">
              <icon name="mingcute:snapchat-fill" size="20px" />
            </button>
          </div>
        </div>
      </div>
      <div class="text-center">
        <span class="block max-w-md mx-auto text-xs text-gray-400">{{
          $t('footer.2019_cospora_demo_all_rights_reserved_powered_by_shopify_shopify_themes_templates_by') }}
          HaloThemes.com.</span>
        <div class="flex justify-center pb-8 mx-0 mt-5 space-s-5">
          <img src="https://justfields.com/storage/projects/7M5rV059/footer-01.jpg" class="w-[35px] h-[24px]">
          <img src="https://justfields.com/storage/projects/7M5rV059/footer-02.jpg" class="w-[35px] h-[24px]">
          <img src="https://justfields.com/storage/projects/7M5rV059/footer-03.jpg" class="w-[35px] h-[24px]">
          <img src="https://justfields.com/storage/projects/7M5rV059/footer-04.jpg" class="w-[35px] h-[24px]">
          <img src="https://justfields.com/storage/projects/7M5rV059/footer-05.jpg" class="w-[35px] h-[24px]">
          <img src="https://justfields.com/storage/projects/7M5rV059/footer-06.jpg" class="w-[35px] h-[24px]">
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">

</script>