<template>
  <section class="top-products">
    <h1 class="title">{{ $t("page.title") }}</h1>
    <article
      v-for="(product, index) in translatedProducts"
      :key="product.slug"
      class="product-item"
      :class="{ reverse: index % 2 !== 0 }"
      ref="items"
    >
      <div class="product-image">
        <NuxtLink :to="localePath(`/products/${product.slug}`)">
          <img :src="product.image" :alt="product.name" />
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
          >{{ $t("page.next") }}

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
import { ref, watchEffect, onMounted } from "vue"
import { useI18n } from "vue-i18n"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const { locale } = useI18n()
const localePath = useLocalePath()
const { data: rawProducts } = await useFetch("/api/product")
const translatedProducts = ref([])

watchEffect(() => {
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

// GSAP анімація
const items = ref([])

onMounted(() => {
  // Кожен елемент анімуємо окремо при появі
  items.value.forEach((el, i) => {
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
    margin-bottom: 2rem;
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
