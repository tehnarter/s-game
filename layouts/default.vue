<template>
  <div class="wrapper">
    <div class="def-layouts-bg">
      <AppHeader />
      <main class="main">
        <NuxtPage />
      </main>
      <AppFooter />
    </div>
  </div>
</template>

<style scoped lang="scss">
.def-layouts-bg {
  background-color: var(--themes-bg-layouts);
  transition: background-color 3s ease;
}
</style>
