<script>
  import { PortableText } from '@portabletext/svelte';
  import SafeLink from './SafeLink.svelte';

  /** @type {{ value: unknown[] | null | undefined }} */
  let { value } = $props();
</script>

{#if value?.length}
  <div class="prose">
    <PortableText {value} components={{ marks: { link: SafeLink } }} />
  </div>
{/if}

<style>
  /* The text is drawn by another package's components, so reach into them. */
  .prose :global(:is(p, ul, ol)) {
    margin: 0 0 1.1em;
    line-height: 1.7;
  }

  .prose :global(h2),
  .prose :global(h3) {
    font-family: var(--title-font);
    font-weight: 700;
    line-height: 1.15;
    margin: 1.75em 0 0.5em;
  }

  .prose :global(h2) {
    font-size: 1.9rem;
  }

  .prose :global(h3) {
    font-size: 1.5rem;
  }

  .prose :global(:is(h2, h3):first-child) {
    margin-top: 0;
  }

  .prose :global(:is(ul, ol)) {
    padding-left: 1.4em;
  }

  .prose :global(li) {
    font-family: var(--text-font);
    margin-bottom: 0.35em;
  }

  .prose :global(a) {
    color: inherit;
    text-underline-offset: 0.25em;
  }
</style>
