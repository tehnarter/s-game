<template>
  <footer class="app-footer">
    <div class="footer-content">
      <span>© {{ new Date().getFullYear() }} Mobile Reviews</span>
      <span>{{ $t("footer.rights") }}</span>
    </div>
  </footer>
</template>

<style lang="scss">
.app-footer {
  position: relative;
  z-index: 1;
  overflow: hidden; // щоб ::before не вилізав
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--themes-footer-border-color);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--themes-footer-background);
    transition: opacity 1.5s ease;
    opacity: 1;
  }

  // Плавний перехід при темі
  // :root.light &::before {
  //   opacity: 1;
  // }

  :root.dark &::before {
    opacity: 0;
  }

  .footer-content {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    font-size: 0.95rem;
    font-weight: 500;

    span {
      margin: 0.25rem 0;
    }
  }
}
</style>
