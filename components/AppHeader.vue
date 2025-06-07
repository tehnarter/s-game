<script setup>
import { useRoute } from "vue-router"
import { useLocalePath } from "#i18n"
const route = useRoute()
const localePath = useLocalePath()
const isGamePage = computed(() =>
  route.name?.toString().includes("products-slug")
)
</script>

<template>
  <header class="header">
    <div class="logo-block">
      <NuxtLink :to="localePath('/')" class="logo">
        <span class="logo-text">S-Games</span>
      </NuxtLink>

      <NuxtLink v-if="isGamePage" :to="localePath('/')" class="back-button">
        {{ $t("back") }}
      </NuxtLink>
    </div>

    <div class="switchers">
      <ThemeSwitcher />
      <LanguageSwitcher />
    </div>
  </header>
</template>

<style lang="scss">
.header {
  padding: 1rem 1.5rem;
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: box-shadow 10s ease;

  :root.dark & {
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.8);
  }
  &::before,
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    transition: opacity 1.5s ease;
  }
  &::before {
    background: var(--themes-header-background);
    opacity: 1;
  }

  &::after {
    background: var(--themes-header-background);
    opacity: 0;
  }
  // Плавний перехід при зміні теми

  :root.dark &::before {
    opacity: 0;
  }

  :root.dark &::after {
    opacity: 0;
  }

  .logo-block {
    display: flex;
    align-items: center;
    gap: 1rem;

    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;

      .logo-icon {
        font-size: 2rem;
      }

      .logo-text {
        font-size: clamp(1.1rem, 2.5vw, 1.6rem);
        font-family: var(--font-heading);
        font-weight: 700;
        color: #ffc3dc; // ніжно-рожевий
        letter-spacing: -0.5px;
        :hover {
          color: #f8b6d2; // ніжно-рожевий
        }
      }
    }

    .back-button {
      padding: 0.1rem 0.5rem;
      font-size: 0.9rem;
      font-weight: 500;
      border-radius: 6px;

      background: linear-gradient(
        to right,
        #ff5e8a,
        #ff7f50
      ); // рожево-кораловий
      text-decoration: none;
      transition: background 0.3s ease;

      &:hover {
        background: linear-gradient(to right, #ff7f50, #ff5e8a);
      }
    }
  }

  .switchers {
    display: flex;
    align-items: center;
    gap: 0.8rem;
  }
}
</style>
