// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from "node:url";

// absolute page path (the i18n module cannot resolve the ~ alias in pages:extend)
const page = (file: string) => fileURLToPath(new URL(`./pages/${file}`, import.meta.url));

export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@pinia/nuxt",
    "@formkit/nuxt",
    "@nuxt/icon",
    "nuxt-headlessui",
    "vue3-carousel-nuxt",
    "@stefanobartoletti/nuxt-social-share",
    "@nuxtjs/i18n",
    "@vueuse/nuxt",
  ],
  hooks: {
    "pages:extend"(pages) {
      const routesToSameComponent = ["accessories", "makeup"];
      for (const route of routesToSameComponent) {
        pages.push({
          name: route,
          path: `/${route}/:id`,
          file: page("collections/[...slug].vue"),
        });
        pages.push({
          name: `${route}-detail`,
          path: `/${route}/details/:id`,
          file: page("collections/[id].vue"),
        });
      }

      const routes = ["add-product", "edit-product"];
      for (const router of routes) {
        pages.push({
          name: router,
          path: "/products/add-products",
          file: page("products/[...slug].vue"),
        });
        pages.push({
          name: router,
          path: "/products/edit-product/:id",
          file: page("products/[...slug].vue"),
        });
      }
    },
  },
  routeRules: {
    "/accessories/(?!details).+": {
      redirect: "/collections/**",
    },
    "/makeup/(?!details).+": {
      redirect: "/collections/**",
    },
    "/add-product": {
      redirect: "/products/add-products",
    },
    "/edit-product/(?!details).+": {
      redirect: "/products/edit-product/**",
    },
  },
  tailwindcss: {
    cssPath: ["~/assets/css/tailwind.css", { injectPosition: "first" }],
    configPath: "tailwind.config",
    viewer: true,
  },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  pinia: {
    storesDirs: ["./stores/**", "./custom-folder/stores/**"],
  },
  formkit: {
    autoImport: true,
    configFile: "./formkit.config.ts",
  },
  headlessui: {
    prefix: "Headless",
  },
  carousel: {
    prefix: "MyPrefix",
  },
  i18n: {
    vueI18n: "./i18n.config.ts",
    locales: [
      { code: "en", language: "en-US", name: "English", dir: "ltr" },
      { code: "ar", language: "ar-EG", name: "العربية", dir: "rtl" },
    ],
    defaultLocale: "en",
    // always show the locale in the URL: /en/... and /ar/...
    strategy: "prefix",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "all",
    },
  },
  css: ["~/assets/css/main.css"],
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],
  app: {
    head: {
      title: "Cospora",
      script: [
        {
          // src: "https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/datepicker.min.js",
        },
      ],
      noscript: [],
      link: [
        {
          //   rel: "stylesheet",
          //   href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css",
        },
      ],
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },
        {
          charset: "utf-8",
        },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
    layoutTransition: { name: "layout", mode: "out-in" },
  },
});
