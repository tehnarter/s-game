<template>
  <div v-if="translatedProduct" class="product-wrapper">
    <!-- SEO-заголовок -->
    <h1 class="product-title">
      <span class="text-fill">{{ translatedProduct.name }}</span>
    </h1>

    <!-- Блоки огляду -->
    <div
      v-for="(block, index) in translatedProduct.review"
      :key="index"
      class="review-block"
    >
      <!-- Зображення -->
      <picture v-if="block.type === 'image'">
        <source
          :srcset="`${block.src}@1x.webp 1x, ${block.src}@2x.webp 2x, ${block.src}@3x.webp 3x`"
          type="image/webp"
        />
        <source
          :srcset="`${block.src}@1x.jpg 1x, ${block.src}@2x.jpg 2x, ${block.src}@3x.jpg 3x`"
          type="image/jpeg"
        />
        <img
          :src="`${block.src}@2x.jpg`"
          :alt="block.alt || translatedProduct.name"
          class="product-image"
          loading="lazy"
        />
      </picture>

      <!-- Заголовок підрозділу -->
      <h2 v-else-if="block.type === 'text-title'" class="section-title">
        {{ block.title }}
      </h2>

      <!-- Абзац тексту -->
      <p v-else-if="block.type === 'text'" class="text-paragraph">
        {{ block.content }}
      </p>

      <!-- Заголовок списку -->
      <h3 v-else-if="block.type === 'list-title'" class="list-title">
        {{ block.title }}
      </h3>

      <!-- Список -->
      <ul v-else-if="block.type === 'list'" class="review-list">
        <li v-for="(item, i) in block.items" :key="i">
          <span class="checkmark">✓</span>
          <span class="list-text">{{ item }}</span>
        </li>
      </ul>
    </div>
  </div>

  <p v-else-if="isProductPage && !translatedProduct" class="not-found">
    {{ $t("not_found") }}
  </p>
</template>

<script setup>
definePageMeta({ layout: "product" })

import { useRoute } from "vue-router"
import { useI18n } from "vue-i18n"
import { computed, watchEffect, onMounted, nextTick } from "vue"
import { useHead, useRuntimeConfig } from "#imports"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const animateTextFill = () => {
  gsap.to(".text-fill", {
    duration: 2,
    ease: "power2.inOut",
    x: "0%",
    backgroundPosition: "100% 0",
  })
}
const route = useRoute()
const { locale } = useI18n()

const isProductPage = computed(() =>
  route.name?.toString().includes("products-slug")
)

const { data: productData } = await useFetch(
  () => `/api/product/${route.params.slug}`
)

const translatedProduct = computed(() => {
  if (!productData.value) return null
  const translations = productData.value.translations?.[locale.value]
  return {
    ...translations,
    ...productData.value,
  }
})

const lang = locale.value
const config = useRuntimeConfig()
const baseUrl =
  config.public.siteUrl?.replace(/\/$/, "") || "https://example.com"
const urlPrefix = lang !== "ua" ? `/${lang}` : ""

watchEffect(() => {
  if (!translatedProduct.value) return

  const title = translatedProduct.value.title || translatedProduct.value.name
  const description = translatedProduct.value.description || ""
  const ogUrl = `${baseUrl}${urlPrefix}/products/${translatedProduct.value.slug}`
  const ogImage = `${baseUrl}/images/cover.jpg`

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
})

onMounted(async () => {
  await nextTick()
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
  animateTextFill()
})
watch(
  () => translatedProduct.value,
  (newVal) => {
    if (newVal) {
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
