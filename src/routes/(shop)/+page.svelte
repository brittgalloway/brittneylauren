<script>
  import Envelope from '#lib/components/envelope/Envelope.svelte';
  import EnvelopeSignup from '#lib/components/envelope/EnvelopeSignup.svelte';
  import Vine from '#lib/components/envelope/Vine.svelte';
  import RichText from '#lib/components/shop/RichText.svelte';
  import { themeFor } from '#lib/collectionThemes.js';

  let { data } = $props();

  const home = $derived(data.home);
  const siteName = $derived(data.chrome.siteName);

  const flapText = $derived(home?.flapText || 'for those that share love');
  const featured = $derived((home?.featured ?? []).filter((c) => c?.label && c.href));
  const hasStory = $derived(Boolean(home?.storyHeading || home?.storyBody?.length));
</script>

<svelte:head>
  <title>{siteName}</title>
  {#if home?.seoDescription}
    <meta name="description" content={home.seoDescription} />
  {/if}
</svelte:head>

<Envelope {flapText}>
  {#snippet paper()}
    <section class="shop" aria-labelledby="shop-heading">
      <div class="shop-title">
        <span class="vine"><Vine /></span>
        <h2 id="shop-heading">{home?.featuredHeading || 'Shop'}</h2>
        <span class="vine"><Vine flip /></span>
      </div>

      {#if hasStory}
        <div class="story">
          {#if home.storyHeading}
            <h3>{home.storyHeading}</h3>
          {/if}
          <RichText value={home.storyBody} />
        </div>
      {/if}

      {#if featured.length}
        <ul class="tiles">
          {#each featured as collection (collection.href)}
            {@const theme = themeFor(collection.theme)}
            <li>
              <a
                class="tile"
                href={collection.href}
                style:--tile-bg={theme.background}
                style:--tile-accent={theme.accent}
                style:--tile-text={theme.text}
              >
                <span class="name">{collection.label}</span>
                {#if collection.description}
                  <span class="description">{collection.description}</span>
                {/if}
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </section>
  {/snippet}

  {#snippet signup()}
    <EnvelopeSignup instagramUrl={data.chrome.instagramUrl} />
  {/snippet}
</Envelope>

<style>
  .shop-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    color: var(--primary-brand-green);
  }

  .vine {
    flex: 1;
    min-width: 0;
    max-width: 9rem;
  }

  h2 {
    margin: 0;
    padding: 0.35rem 1.75rem;
    border: 2px solid var(--primary-brand-green);
    font-size: 2.25rem;
    line-height: 1.1;
    color: var(--text-green);
  }

  h3 {
    margin: 0 0 0.75rem;
    font-family: var(--title-font);
    font-size: 1.6rem;
    line-height: 1.15;
  }

  .story {
    margin-bottom: 1.75rem;
    line-height: 1.6;
  }

  .tiles {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  @container (min-width: 28rem) {
    .tiles {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  /* Each tile takes its colours from the collection's theme, like a stamp
     with a dashed border inside the edge. */
  .tile {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    height: 100%;
    padding: 1.4rem 1.25rem;
    background: var(--tile-bg);
    color: var(--tile-text);
    outline: 2px dashed var(--tile-accent);
    outline-offset: -0.55rem;
    text-decoration: none;
  }

  .name {
    font-family: var(--title-font);
    font-size: 1.7rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .description {
    font-size: 0.85rem;
    line-height: 1.45;
  }

  .tile:hover .name {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 0.2em;
  }
</style>