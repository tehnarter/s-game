<template>
  <section class="top-products">
    <h1 class="title">{{ $t("page.title") }}</h1>
    <article
      v-for="(product, index) in translatedProducts"
      :key="product.slug"
      class="product-item"
      :class="{ reverse: index % 2 !== 0 }"
      :ref="setItemRefs"
    >
      <div class="product-image">
        <NuxtLink :to="localePath(`/products/${product.slug}`)">
          <picture>
            <!-- WebP версії -->
            <source
              :srcset="`
      ${product.image}-480.webp 480w,
      ${product.image}-768.webp 768w,
      ${product.image}-1024.webp 1024w,
      ${product.image}-1440.webp 1440w,

    `"
              type="image/webp"
              sizes="(max-width: 480px) 100vw,
           (max-width: 768px) 100vw,
           (max-width: 1024px) 90vw,
           (max-width: 1440px) 50vw,
           60vw"
            />

            <!-- JPEG fallback -->
            <source
              :srcset="`
      ${product.image}-480.png 480w,
      ${product.image}-768.png 768w,
      ${product.image}-1024.png 1024w,
      ${product.image}-1440.png 1440w,

    `"
              type="image/png"
              sizes="(max-width: 480px) 100vw,
           (max-width: 768px) 100vw,
           (max-width: 1024px) 90vw,
           (max-width: 1440px) 50vw,
           60vw"
            />

            <!-- fallback зображення -->
            <img
              :src="`${product.image}-1024.png`"
              :alt="product.name"
              class="product-image"
              loading="lazy"
              decoding="async"
              width="auto"
              height="auto"
            />
          </picture>
        </NuxtLink>
      </div>
      <div class="product-content">
        <h2>
          <NuxtLink :to="localePath(`/products/${product.slug}`)">
            {{ product.name }}
          </NuxtLink>
        </h2>
        <p>{{ product.shortDescription }}</p>
        <NuxtLink
          :to="localePath(`/products/${product.slug}`)"
          class="read-more"
        >
          {{ $t("page.next") }}
          <svg
            class="icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M5 12h14M13 5l7 7-7 7"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </NuxtLink>
      </div>
    </article>
  </section>
</template>

<script setup>
import { ref, watchEffect, onMounted, nextTick } from "vue"
import { useI18n } from "vue-i18n"

const itemRefs = ref([])

function setItemRefs(el) {
  if (el) itemRefs.value.push(el)
}

const localePath = useLocalePath()
const translatedProducts = ref([])
const { t, locale } = useI18n()
const lang = locale.value

// Завантаження продуктів
const { data: rawProducts } = await useAsyncData("products", async () => {
  try {
    return await $fetch("/api/product")
  } catch (e) {
    console.error("Помилка при fetch:", e)
    return []
  }
})

// Формування локалізованого масиву
watchEffect(() => {
  itemRefs.value = []
  if (!rawProducts.value) return

  translatedProducts.value = rawProducts.value.map((product) => {
    const t = product.translations[locale.value] || product.translations.en
    return {
      slug: product.slug,
      image: product.image,
      name: t.name,
      shortDescription: t.shortDescription,
      description: t.description,
    }
  })
})

// Анімація GSAP
onMounted(async () => {
  if (!process.client) return

  const gsap = (await import("gsap")).default
  const ScrollTrigger = (await import("gsap/ScrollTrigger")).default
  gsap.registerPlugin(ScrollTrigger)

  await nextTick()

  itemRefs.value.forEach((el, i) => {
    if (!el) return
    gsap.from(el, {
      opacity: 0,
      y: 60,
      duration: 0.8,
      delay: i * 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    })
  })
})

const config = useRuntimeConfig()
const baseUrl =
  config.public.siteUrl?.replace(/\/$/, "") || "https://example.com"
// Додаємо префікс до URL лише якщо мова НЕ українська
const urlPrefix = lang !== "ua" ? `/${lang}` : ""
const ogUrl = `${baseUrl}${urlPrefix}/`
const Image = `${baseUrl}/images/preview.jpg` //1200×630px
useHead({
  title: t("seo.title"),
  meta: [
    { name: "description", content: t("seo.description") },
    { name: "keywords", content: t("seo.keywords") },

    // Open Graph
    { property: "og:title", content: t("og.title") },
    { property: "og:description", content: t("og.description") },
    { property: "og:image", content: Image },
    { property: "og:url", content: ogUrl },
    { property: "og:type", content: "website" },

    // Twitter
    { name: "twitter:card", content: t("twitter.card") },
    { name: "twitter:title", content: t("twitter.title") },
    { name: "twitter:description", content: t("twitter.description") },
    { name: "twitter:image", content: Image },
  ],
  htmlAttrs: {
    lang,
  },
})
</script>

<style lang="scss" scoped>
@use "@/assets/styles/utils/mixins" as *;
@use "@/assets/styles/utils/functions" as *;

.top-products {
  padding: 2rem; // fallback
  padding: clamp(1rem, 5vw, 3rem);
  max-width: 1200px;
  margin: 0 auto;

  .title {
    text-align: center;
    font-size: 2.2rem; // fallback
    font-size: clamp(1.8rem, 5vw, 2.8rem);
    color: #cc2a68;
  }

  .product-item {
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-bottom: 4rem;

    &:nth-child(even) {
      flex-direction: row-reverse;
    }

    .product-image {
      flex: 1;

      img {
        width: 100%;
        border-radius: 1rem;
        object-fit: cover;
        aspect-ratio: 4 / 3;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      }
    }

    .product-content {
      flex: 2;

      h2 {
        font-size: 1.6rem; // fallback
        font-size: clamp(1.2rem, 4vw, 1.8rem);
        margin-bottom: 0.5rem;

        a {
          color: #9a2cc9;
          text-decoration: none;

          &:hover {
            text-decoration: underline;
          }
        }
      }

      p {
        font-size: 1rem; // fallback
        font-size: adap-fonts(16, 16, 18);
        margin-bottom: 1rem;
        line-height: 1.5;
      }

      .read-more {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        font-size: 0.95rem;
        color: #cb2a6a;
        font-weight: 500;
        text-decoration: none;

        .icon {
          transition: transform 0.3s ease;
        }

        &:hover .icon {
          transform: translateX(4px);
        }
      }
    }
  }

  // Планшет: до 1023px
  @include tablet {
    .product-item {
      flex-direction: column;
      gap: 1.5rem;
      &:nth-child(even) {
        flex-direction: column;
        gap: 1.5rem;
      }

      .product-image,
      .product-content {
        flex: none;
        width: 80%;
      }

      .product-image {
        margin-bottom: 1rem;
      }
    }
  }

  // Мобільні: до 480px
  @include mobile {
    .title {
      font-size: 1.8rem; // fallback
      font-size: clamp(1.4rem, 6vw, 2rem);
    }

    .product-item {
      flex-direction: column !important;
      gap: 1.5rem;

      .product-image,
      .product-content {
        flex: none;
        width: 100%;
      }

      .product-image {
        margin-bottom: 0.5rem;
      }

      .product-content {
        h2 {
          font-size: 1.4rem; // fallback
          font-size: clamp(1.1rem, 5vw, 1.6rem);
        }
      }
    }
  }
}

// Загальний стиль для .read-more (щоб не дублювати)
.read-more {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;

  .icon {
    transition: transform 0.3s ease;
  }

  &:hover .icon {
    transform: translateX(4px);
  }
}
</style>
