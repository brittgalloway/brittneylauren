<script>
  import RichText from '#lib/components/shop/RichText.svelte';

  let { data } = $props();
  const page = $derived(data.page);
</script>

<svelte:head>
  <title>{page.title} | {data.chrome.siteName}</title>
  {#if page.seoDescription}
    <meta name="description" content={page.seoDescription} />
  {/if}
</svelte:head>

<article class="page">
  <h1>{page.title}</h1>
  <RichText value={page.body} />
</article>

<style>
  .page {
    max-width: 42rem;
    margin: 0 auto;
    padding: 2.5rem 1rem 0;
  }

  h1 {
    margin: 0 0 1.5rem;
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    line-height: 1.05;
  }
</style>
