<script>
  import SiteHeader from '#lib/components/shop/SiteHeader.svelte';
  import SiteFooter from '#lib/components/shop/SiteFooter.svelte';

  let { data, children } = $props();
</script>

<div class="shop">
  <a class="skip-link" href="#main">Skip to main content</a>

  <SiteHeader chrome={data.chrome} />

  <main id="main">
    {@render children()}
  </main>

  <SiteFooter chrome={data.chrome} />
</div>

<style>
  .shop {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    color: var(--text-green);
    font-family: var(--text-font);
  }

  main {
    flex: 1;
  }
</style>
