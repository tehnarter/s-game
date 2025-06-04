export default defineNuxtConfig({
  compatibilityDate: "2025-05-03",
  typescript: {
    shim: false,
  },
  ssr: true,
  devtools: { enabled: false },
  css: ["@/assets/styles/main.scss", "swiper/css"],
  // vite: {
  //   css: {
  //     preprocessorOptions: {
  //       scss: {
  //         additionalData: '@use "@/assets/styles/utils" as*;',
  //       },
  //     },
  //   },
  // },
  modules: [
    "@nuxtjs/color-mode",
    "@pinia/nuxt",
    "@nuxtjs/i18n",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
    "nuxt-gtag",
    "@nuxt/image",
  ],
  // image: {
  //   quality: 80,
  //   densities: [1, 2, 3],
  // },
  site: {
    // або вручну звідси підтягни
    url: process.env.NUXT_PUBLIC_SITE_URL || "https://example.com",
    name: process.env.NUXT_SITE_NAME || "Default Site Name",
  },

  gtag: {
    // id: "G-EFSP2Y6YBS", // 🔁 Увімкни, коли отримаєш ID від Google Analytics
  },

  app: {
    layoutTransition: { name: "layout", mode: "out-in" },
    // pageTransition: { name: "page", mode: "out-in" },
    head: {
      charset: "utf-8",
      title: "Game",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "theme-color",
          content: "#0e0e0e",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          property: "og:image:width",
          content: "600",
        },
        {
          property: "og:image:height",
          content: "314",
        },
        {
          property: "og:image:type",
          content: "image/jpeg",
        },
        {
          property: "og:site_name",
          content: "Project Title",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          name: "title",
          content: "Title",
        },
        {
          name: "description",
          content: "Description",
        },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
  },
  i18n: {
    lazy: true,
    langDir: "locales",
    strategy: "prefix_except_default",
    defaultLocale: "ua",
    locales: [
      {
        code: "ua",
        iso: "uk-UA",
        file: "ua.json",
        name: "Українська",
      },
      {
        code: "en",
        iso: "en-US",
        file: "en.json",
        name: "English",
      },
      {
        code: "pl",
        iso: "pl-PL",
        file: "pl.json",
        name: "Polski",
      },
      {
        code: "ru",
        iso: "ru-RU",
        file: "ru.json",
        name: "Русский",
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      alwaysRedirect: true,
      fallbackLocale: "ua",
    },
  },
  colorMode: {
    preference: "system",
    fallback: "light",
    classSuffix: "",
    storageKey: "nuxt-color-mode",
  },
  runtimeConfig: {
    public: {
      // автоматично підтягнеться з NUXT_PUBLIC_SITE_URL
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://example.com",
    },
    // підтягнеться з NUXT_SITE_NAME, доступне лише на сервері
    siteName: process.env.NUXT_SITE_NAME || "Default Site Name",
  },
  nitro: {
    preset: "static", //"node" — серверний режим (SSR) | "static"— повністю статичний сайт (SSG)
    prerender: {
      // Вкажи тут усі маршрути, які потрібно обов’язково зберегти як HTML
      routes: [
        // "/", // index.html
        // "/about", // about/index.html
      ],
    },
    logLevel: "debug",
    // Це примусово виведе помилки під час SSR
    errorHandler: "~/server/error-handler",
  },
  devServer: {
    host: "0.0.0.0", // дозволяє доступ з інших пристроїв у мережі
    port: 3000,
  },
})
