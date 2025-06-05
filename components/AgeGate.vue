<template>
  <div v-if="showGate" class="age-gate">
    <div class="age-gate__box">
      <h1>{{ $t("age-check.text") }}</h1>
      <div class="age-gate__buttons">
        <button @click="accept">{{ $t("age-check.yes") }}</button>
        <button @click="decline">{{ $t("age-check.no") }}</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const showGate = ref(false)

onMounted(() => {
  if (process.client) {
    const accepted = localStorage.getItem("age-verified")
    showGate.value = !accepted
  }
})

watch(
  showGate,
  (val) => {
    if (process.client) {
      document.body.style.overflow = val ? "hidden" : ""
    }
  },
  { immediate: true }
)

const accept = () => {
  localStorage.setItem("age-verified", "true")
  showGate.value = false
}

const decline = () => {
  const referrer = document.referrer
  window.location.href = referrer || "https://google.com"
}
</script>

<style scoped>
.age-gate {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4); /* Напівпрозорий фон */
  backdrop-filter: blur(12px); /* Розмиття */
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.age-gate__box {
  background: #222;
  padding: 2rem 3rem;
  border-radius: 1rem;
  text-align: center;
  max-width: 90vw;
}

.age-gate__buttons {
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

button {
  padding: 0.75rem 1.5rem;
  font-size: 1.1rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

button:first-child {
  background: #4caf50;
  color: white;
}

button:last-child {
  background: #f44336;
  color: white;
}
</style>
