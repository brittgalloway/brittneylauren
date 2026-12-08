<script>
  let { data } = $props();
  const collection = $derived(data.collection);
</script>

<svelte:head>
  <title>{collection.label} | {data.chrome.siteName}</title>
  {#if collection.description}
    <meta name="description" content={collection.description} />
  {/if}
</svelte:head>

<div class="page">
  <h1>{collection.label}</h1>
  {#if collection.description}
    <p class="description">{collection.description}</p>
  {/if}

  <!-- Products will be listed here once they are added. -->
  <p class="empty">Products are coming soon to this collection.</p>
</div>

<style>
  .page {
    max-width: 72rem;
    margin: 0 auto;
    padding: 2.5rem 1rem 0;
  }

  h1 {
    margin: 0 0 0.75rem;
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    line-height: 1.05;
  }

  .description {
    max-width: 40rem;
    margin: 0 0 2rem;
    line-height: 1.7;
  }

  .empty {
    margin: 0;
    padding: 2rem 1.5rem;
    background: var(--secondary-brand-green);
    max-width: 40rem;
  }
</style>
