<script setup>
const { locale, setLocale } = useI18n()

const locales = [
  { code: "ua", label: "🇺🇦 UA" },
  { code: "en", label: "🇬🇧 EN" },
  { code: "pl", label: "🇵🇱 PL" },
  { code: "ru", label: "🇷🇺 RU" },
]

const currentLocale = computed({
  get: () => locale.value,
  set: (val) => setLocale(val),
})
</script>

<template>
  <select v-model="currentLocale" class="language-select">
    <option v-for="l in locales" :key="l.code" :value="l.code">
      {{ l.label }}
    </option>
  </select>
</template>

<style scoped lang="scss">
.language-select {
  padding: 0.2rem; // p-2

  border-radius: 0.25rem; // rounded

  font-family: var(--font-heading);
  font-weight: 500;
  color: var(--themes-text);
  transition: color 1.5s ease;

  &:hover {
    cursor: pointer;
  }
  option {
    background-color: var(--themes-bg);
    // color: var(--themes-text);
  }
}
</style>
