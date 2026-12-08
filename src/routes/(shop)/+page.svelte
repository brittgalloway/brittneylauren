<script>
  import leaf from '#lib/assets/images/leaf2.svg';
  import { imageUrl } from '#lib/images.js';
  import { isSafeHref } from '#lib/chrome.js';
  import { themeFor } from '#lib/collectionThemes.js';
  import RichText from '#lib/components/shop/RichText.svelte';

  let { data } = $props();

  const home = $derived(data.home);
  const siteName = $derived(data.chrome.siteName);

  const headline = $derived(home?.heroHeadline || siteName);
  const cta = $derived(home?.cta?.label && isSafeHref(home.cta.href) ? home.cta : null);
  const image = $derived(home?.heroImage?.url ? home.heroImage : null);
  const featured = $derived((home?.featured ?? []).filter((c) => c?.label && c.href));
  const hasStory = $derived(Boolean(home?.storyHeading || home?.storyBody?.length));
</script>

<svelte:head>
  <title>{siteName}</title>
  {#if home?.seoDescription}
    <meta name="description" content={home.seoDescription} />
  {/if}
</svelte:head>

<div class="page">
  <section class="hero" aria-labelledby="hero-heading">
    <div class="copy">
      <h1 id="hero-heading">{headline}</h1>
      {#if home?.heroSubheading}
        <p class="sub">{home.heroSubheading}</p>
      {/if}
      {#if cta}
        <a class="button" href={cta.href} rel={cta.external ? 'noopener noreferrer' : undefined}>{cta.label}</a>
      {/if}
    </div>

    <div class="art">
      {#if image}
        <img
          src={imageUrl(image.url, 800)}
          srcset="{imageUrl(image.url, 480)} 480w, {imageUrl(image.url, 800)} 800w, {imageUrl(image.url, 1200)} 1200w"
          sizes="(width >= 768px) 40vw, 90vw"
          width={image.width}
          height={image.height}
          alt={image.alt ?? ''}
        />
      {:else}
        <img class="leaf" src={leaf} alt="" />
      {/if}
    </div>
  </section>

  {#if featured.length}
    <section class="collections" aria-labelledby="collections-heading">
      <h2 id="collections-heading">{home?.featuredHeading || 'Shop by collection'}</h2>
      <ul>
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
    </section>
  {/if}

  {#if hasStory}
    <section class="story" aria-labelledby="story-heading">
      {#if home.storyHeading}
        <h2 id="story-heading">{home.storyHeading}</h2>
      {/if}
      <RichText value={home.storyBody} />
    </section>
  {/if}
</div>

<style>
  .page {
    max-width: 72rem;
    margin: 0 auto;
    padding: 1.5rem 1rem 0;
  }

  /* The hero borrows the sign-up card's look: pale green, soft shadow. */
  .hero {
    display: grid;
    gap: 1.5rem;
    padding: 2rem 1.5rem;
    background: var(--secondary-brand-green);
    box-shadow: 0 4px 6px rgb(0 0 0 / 0.25);
  }

  h1 {
    margin: 0 0 1rem;
    font-size: clamp(2.5rem, 7vw, 4.25rem);
    line-height: 1.05;
  }

  .sub {
    margin: 0 0 1.5rem;
    max-width: 36ch;
    font-size: 1.125rem;
    line-height: 1.6;
  }

  .button {
    display: inline-block;
    padding: 0.75rem 1.75rem;
    border: 2px solid var(--primary-brand-green);
    color: var(--text-green);
    text-decoration: none;
  }

  .button:hover {
    background: var(--text-green);
    border-color: var(--text-green);
    color: var(--white);
  }

  .art {
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .art img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  .art .leaf {
    width: 9rem;
    justify-self: end;
  }

  .collections,
  .story {
    margin-top: 3.5rem;
  }

  h2 {
    margin: 0 0 1.25rem;
    font-size: 2.25rem;
    line-height: 1.1;
  }

  .collections ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  /* Each tile takes its colours from the collection's theme, like a stamp
     with a dashed border inside the edge. */
  .tile {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    height: 100%;
    padding: 1.75rem 1.5rem;
    background: var(--tile-bg);
    color: var(--tile-text);
    outline: 2px dashed var(--tile-accent);
    outline-offset: -0.6rem;
    text-decoration: none;
  }

  .name {
    font-family: var(--title-font);
    font-size: 1.9rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .description {
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .tile:hover .name {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 0.2em;
  }

  .story {
    max-width: 40rem;
  }

  @media (width >= 600px) {
    .collections ul {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (width >= 768px) {
    .page {
      padding: 2.5rem 1.5rem 0;
    }

    .hero {
      grid-template-columns: 3fr 2fr;
      align-items: center;
      gap: 2rem;
      padding: 3.5rem 3rem;
    }

    .art .leaf {
      width: 12rem;
    }
  }

  @media (width >= 1000px) {
    .collections ul {
      grid-template-columns: repeat(4, 1fr);
    }
  }
</style>
