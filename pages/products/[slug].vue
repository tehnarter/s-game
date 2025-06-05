<template>
  <div v-if="translatedProduct" class="product-wrapper">
    <h1 class="product-title">
      <span class="text-fill">{{ translatedProduct.name }}</span>
    </h1>

    <div
      v-for="(block, index) in translatedProduct.review"
      :key="index"
      class="review-block"
    >
      <!-- Зображення -->
      <picture v-if="block.type === 'image'">
        <!-- WebP версії -->
        <source
          :srcset="`
      ${block.src}-480.webp 480w,
      ${block.src}-768.webp 768w,
      ${block.src}-1024.webp 1024w,
      ${block.src}-1440.webp 1440w,
      ${block.src}-1920.webp 1920w
    `"
          type="image/webp"
          sizes="(max-width: 480px) 100vw,
           (max-width: 768px) 100vw,
           (max-width: 1024px) 90vw,
           (max-width: 1440px) 80vw,
           60vw"
        />

        <!-- JPEG fallback -->
        <source
          :srcset="`
      ${block.src}-480.jpg 480w,
      ${block.src}-768.jpg 768w,
      ${block.src}-1024.jpg 1024w,
      ${block.src}-1440.jpg 1440w,
      ${block.src}-1920.jpg 1920w
    `"
          type="image/jpeg"
          sizes="(max-width: 480px) 100vw,
           (max-width: 768px) 100vw,
           (max-width: 1024px) 90vw,
           (max-width: 1440px) 80vw,
           60vw"
        />

        <!-- fallback зображення -->
        <img
          :src="`${block.src}-1024.jpg`"
          :alt="block.alt || translatedProduct.name"
          class="product-image"
          loading="lazy"
          decoding="async"
          width="auto"
          height="auto"
        />
      </picture>

      <h2 v-if="block.type === 'text-title'" class="section-title">
        {{ block.title }}
      </h2>
      <p v-else-if="block.type === 'text'" class="text-paragraph">
        {{ block.content }}
      </p>
      <h3 v-else-if="block.type === 'list-title'" class="list-title">
        {{ block.title }}
      </h3>
      <ul v-else-if="block.type === 'list'" class="review-list">
        <li v-for="(item, i) in block.items" :key="i">
          <span class="checkmark">✓</span>
          <span class="list-text">{{ item }}</span>
        </li>
      </ul>
    </div>
  </div>

  <p v-else-if="isProductPage" class="not-found">
    {{ $t("not_found") }}
  </p>
</template>

<script setup>
definePageMeta({ layout: "product" })

import { computed, watch, onMounted, nextTick } from "vue"
import {
  useHead,
  useRuntimeConfig,
  useRoute,
  useFetch,
  useI18n,
} from "#imports"

const route = useRoute()
const { locale } = useI18n()
const config = useRuntimeConfig()
const lang = locale.value

const isProductPage = computed(() =>
  route.name?.toString().includes("products-slug")
)

const slug = computed(() => route.params.slug)

const { data: productData } = await useFetch(() =>
  slug.value ? `/api/product/${slug.value}` : null
)

const translatedProduct = computed(() => {
  if (!productData.value) return null
  const translations = productData.value.translations?.[lang]
  if (!translations) return null

  return {
    ...productData.value,
    ...translations,
  }
})

// SEO
const baseUrl =
  config.public.siteUrl?.replace(/\/$/, "") || "https://example.com"
const urlPrefix = lang !== "ua" ? `/${lang}` : ""

watch(
  () => translatedProduct.value,
  (product) => {
    if (!product) return

    const title = product.title || product.name
    const description = product.description || ""
    const ogUrl = `${baseUrl}${urlPrefix}/products/${product.slug}`
    const ogImage = `${baseUrl}/images/preview.jpg`

    useHead({
      title,
      meta: [
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: ogImage },
        { property: "og:url", content: ogUrl },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
      htmlAttrs: { lang },
    })
  },
  { immediate: true }
)

const animateTextFill = async () => {
  const gsap = (await import("gsap")).default
  gsap.to(".text-fill", {
    duration: 2,
    ease: "power2.inOut",
    x: "0%",
    backgroundPosition: "100% 0",
  })
}

onMounted(async () => {
  if (!process.client) return

  await nextTick()

  const gsap = (await import("gsap")).default
  const ScrollTrigger = (await import("gsap/ScrollTrigger")).default
  gsap.registerPlugin(ScrollTrigger)

  gsap.utils.toArray(".review-block").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    })
  })

  gsap.utils.toArray(".list-text").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(el, { scale: 1.05, duration: 0.3 })
    })
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { scale: 1, duration: 0.3 })
    })
  })

  gsap.set(".text-fill", { x: "-100%", backgroundPosition: "0% 0" })
  animateTextFill()
})

watch(
  () => translatedProduct.value,
  async (newVal) => {
    if (newVal && process.client) {
      const gsap = (await import("gsap")).default
      gsap.set(".text-fill", { x: "-100%", backgroundPosition: "0% 0" })
      animateTextFill()
    }
  }
)
</script>

<style lang="scss">
@use "@/assets/styles/utils/mixins" as *;
@use "@/assets/styles/utils/functions" as *;

.product-wrapper {
  padding: 1rem 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.product-title {
  font-size: 2.2rem; // fallback
  font-size: clamp(1.8rem, 5vw, 2.5rem);
  font-weight: 800;
  text-align: center;
  margin-bottom: 2.5rem;
  position: relative;
  color: transparent;
  -webkit-text-stroke: 1px #cc2a68;
  overflow: hidden;

  .text-fill {
    display: inline-block;
    background: linear-gradient(90deg, #cc2a68, #b52b94, #cc2a68);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 4px rgba(204, 42, 104, 0.7));
    transform: translateX(-100%);
  }
}

.review-block {
  margin-bottom: 2rem; // fallback
  margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
}

.product-image {
  width: 100%;
  max-height: 500px;
  object-fit: cover;
  border-radius: 1rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 1.5rem; // fallback
  font-size: clamp(1.25rem, 4vw, 1.75rem);
  font-weight: 600;
  margin-bottom: 1rem;
  color: #b52b94;
}

.text-paragraph {
  font-size: 1rem; // fallback
  font-size: adap-fonts(16, 16, 18);
  line-height: 1.5;
}

.list-title {
  font-size: 1.375rem; // fallback
  font-size: clamp(1.2rem, 3.5vw, 1.5rem);
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  color: #b52b94;
}

.review-list {
  list-style: none;
  padding-left: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    position: relative;
    padding-left: 1.5rem;

    .checkmark {
      position: absolute;
      left: 0;
      color: #10b981;
      animation: pulse 2s infinite;
    }

    .list-text {
      display: inline-block;
      transition: transform 0.3s;
    }
  }
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.6;
  }
}

.not-found {
  text-align: center;
  color: gray;
  font-size: 1rem; // fallback
  font-size: clamp(1rem, 3vw, 1.125rem);
}
</style>
