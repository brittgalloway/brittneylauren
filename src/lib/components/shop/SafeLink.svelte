<script>
  import { isSafeHref } from '#lib/chrome.js';

  // How links inside page text are drawn. A link with an unsafe address
  // (javascript:, for example) is shown as plain text instead.
  let { portableText, children } = $props();

  const href = $derived(portableText.value?.href);
  const external = $derived(typeof href === 'string' && /^https:\/\//i.test(href));
</script>

{#if isSafeHref(href)}
  <a {href} rel={external ? 'noopener noreferrer' : undefined}>{@render children()}</a>
{:else}
  {@render children()}
{/if}
