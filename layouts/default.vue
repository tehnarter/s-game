<template>
  <div class="layout">
    <div class="wrapper wrapper-bg">
      <AppHeader />
      <main class="main">
        <NuxtPage />
      </main>
      <AppFooter />
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrapper-bg {
  background-color: var(--themes-bg-layouts);
  transition: background-color 3s ease;
}
</style>
