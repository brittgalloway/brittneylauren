<script>
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import LogoSvg from '#lib/components/svg/LogoSvg.svelte';

  /** @type {{ chrome: ReturnType<typeof import('#lib/chrome.js').buildChrome> }} */
  let { chrome } = $props();

  const nav = $derived(chrome.header.nav);
  const accountUrl = $derived(chrome.header.accountUrl);

  // Without JavaScript the menu is simply always open. Once the page is
  // interactive, small screens get a Menu button.
  let enhanced = $state(false);
  let open = $state(false);
  let menuButton = $state();

  onMount(() => {
    enhanced = true;
  });

  // Close the menu after following a link.
  $effect(() => {
    page.url.pathname;
    open = false;
  });

  function isCurrent(href) {
    const path = page.url.pathname;
    return path === href || path.startsWith(`${href}/`);
  }

  function onkeydown(event) {
    if (event.key === 'Escape' && open) {
      open = false;
      menuButton?.focus();
    }
  }
</script>

<svelte:window {onkeydown} />

<header class="site-header">
  <div class="bar">
    <a class="logo" href="/" aria-label="{chrome.siteName}, home">
      <LogoSvg />
    </a>

    {#if enhanced}
      <button
        bind:this={menuButton}
        class="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onclick={() => (open = !open)}
      >
        {open ? 'Close menu' : 'Menu'}
      </button>
    {/if}

    <nav id="site-nav" aria-label="Main" class:collapsed={enhanced && !open}>
      <ul>
        {#each nav as item (item.href)}
          <li>
            <a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a>
          </li>
        {/each}
        {#if accountUrl}
          <li class="account">
            <a href={accountUrl} rel="noopener noreferrer">Account</a>
          </li>
        {/if}
      </ul>
    </nav>
  </div>
</header>

<style>
  .site-header {
    border-bottom: 2px solid var(--primary-brand-green);
  }

  .bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 2rem;
    max-width: 72rem;
    margin: 0 auto;
    padding: 1rem;
  }

  .logo {
    display: block;
    line-height: 0;
    /* The logo's paths are filled with --theme-accent. */
    --theme-accent: var(--primary-brand-green);
  }

  .logo :global(svg) {
    display: block;
    width: 11rem;
    height: auto;
  }

  nav {
    flex-basis: 100%;
    font-family: var(--text-font);
  }

  nav.collapsed {
    display: none;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  li a {
    display: block;
    padding: 0.5rem 0;
    color: var(--text-green);
    text-decoration: none;
    text-underline-offset: 0.35em;
    text-decoration-thickness: 2px;
  }

  li a:hover {
    text-decoration-line: underline;
    text-decoration-color: var(--primary-brand-green);
  }

  li a[aria-current='page'] {
    text-decoration-line: underline;
    text-decoration-color: var(--primary-brand-green);
  }

  /* Account is an action rather than a place on the site, so it is outlined
     like the Submit button on the sign-up card. */
  .account a {
    display: inline-block;
    margin-top: 0.5rem;
    padding: 0.4rem 1.1rem;
    border: 2px solid var(--primary-brand-green);
    text-decoration: none;
  }

  .account a:hover {
    background: var(--text-green);
    color: var(--white);
    text-decoration: none;
  }

  .menu-button {
    font: inherit;
    font-family: var(--text-font);
    color: var(--text-green);
    background: transparent;
    border: 2px solid var(--primary-brand-green);
    padding: 0.4rem 1.1rem;
    cursor: pointer;
  }

  .menu-button:hover {
    background: var(--text-green);
    color: var(--white);
  }

  @media (width >= 768px) {
    .bar {
      flex-wrap: nowrap;
      padding: 1.25rem 1.5rem;
    }

    .logo :global(svg) {
      width: 14rem;
    }

    .menu-button {
      display: none;
    }

    nav,
    nav.collapsed {
      display: block;
      flex-basis: auto;
    }

    ul {
      flex-direction: row;
      align-items: center;
      gap: 0.5rem 1.75rem;
    }

    li a {
      padding: 0.25rem 0;
    }

    .account a {
      margin-top: 0;
    }
  }
</style>
