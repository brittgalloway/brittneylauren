<script>
  import PaymentMethods from './PaymentMethods.svelte';
  import LogoSvg from '#lib/components/svg/LogoSvg.svelte';

  /** @type {{ chrome: ReturnType<typeof import('#lib/chrome.js').buildChrome> }} */
  let { chrome } = $props();

  const columns = $derived(chrome.footer.columns);
  const finePrint = $derived(chrome.finePrint);
  const year = new Date().getFullYear();
</script>

<footer class="site-footer">
  <div class="social-media">
    <a class="logo " href="/" aria-label="{chrome.siteName}, home">
      <LogoSvg />
    </a>
    <a href="">Instagram</a>
  </div>
  {#if columns.length}
    <div class="columns">
      {#each columns as column, i (i)}
        <section aria-labelledby="footer-heading-{i}">
          <h2 id="footer-heading-{i}">{column.title}</h2>
          <ul>
            {#each column.items as item, j (j)}
              {#if item.kind === 'link'}
                <li>
                  <a href={item.href} rel={item.external ? 'noopener noreferrer' : undefined}>{item.label}</a>
                </li>
              {:else}
                <li class="text">{item.text}</li>
              {/if}
            {/each}
          </ul>
        </section>
      {/each}
    </div>
  {/if}

  <div class="fine-print">
    <div class="inner">
      <p class="copyright">&copy; {year} {finePrint.copyrightHolder}</p>

      <PaymentMethods methods={finePrint.paymentMethods} />

      {#if finePrint.poweredBy.length}
        <p class="powered">
          Powered by
          {#each finePrint.poweredBy as item, i (i)}
            {#if i > 0}{i === finePrint.poweredBy.length - 1 ? ' and ' : ', '}{/if}
            {#if item.url}<a href={item.url} rel="noopener noreferrer">{item.name}</a>{:else}{item.name}{/if}
          {/each}
        </p>
      {/if}
    </div>
  </div>
</footer>

<style>
  .site-footer {
    margin-top: 4rem;
    background: var(--secondary-brand-green);
    color: var(--text-green);
    font-family: var(--text-font);
  }

  /* A row of postage-stamp perforations along the top edge: circles of the
     page colour cut into the footer. */
  .site-footer::before {
    content: '';
    display: block;
    height: 12px;
    background: radial-gradient(circle at 9px 0, var(--off-white) 6px, transparent 6.5px) 0 0 / 18px 12px
      repeat-x;
  }
  .social-media {
    display: flex;
    flex-flow: row wrap;
  }
  .logo {
    display: block;
    width: 100%;
    --theme-accent: var(--primary-brand-green);
    max-width: 300px;
  }
  .columns {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    max-width: 72rem;
    margin: 0 auto;
    padding: 2rem 1rem 2.5rem;
  }

  h2 {
    margin: 0 0 0.75rem;
    font-family: var(--title-font);
    font-size: 1.75rem;
    font-weight: 700;
    line-height: 1.1;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }

  li {
    font-size: 0.95rem;
    line-height: 1.5;
  }

  li.text {
    white-space: pre-line;
  }

  a {
    color: inherit;
    text-underline-offset: 0.25em;
    text-decoration-thickness: 1px;
  }

  a:hover {
    text-decoration-thickness: 2px;
  }

  .fine-print {
    background: var(--text-green);
    color: var(--secondary-brand-green);
    font-size: 0.8rem;
  }

  .inner {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-width: 72rem;
    margin: 0 auto;
    padding: 1rem;
  }

  .inner p {
    margin: 0;
  }

  .fine-print a:focus-visible {
    outline-color: var(--secondary-brand-green);
  }

  @media (width >= 768px) {
    .columns {
      grid-template-columns: repeat(3, 1fr);
      gap: 3rem;
      padding: 2.5rem 1.5rem 3rem;
    }

    .inner {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem 2rem;
      padding: 1rem 1.5rem;
    }
  }
</style>
