<script>
  // The payment methods you can choose in Site settings. Shown as plain text
  // labels: official card logos are trademarked artwork, so add those from
  // each provider's brand assets if you want them.
  const LABELS = {
    visa: 'Visa',
    mastercard: 'Mastercard',
    amex: 'American Express',
    discover: 'Discover',
    'apple-pay': 'Apple Pay',
    'google-pay': 'Google Pay',
    link: 'Link',
    paypal: 'PayPal'
  };

  /** @type {{ methods: string[] }} */
  let { methods } = $props();

  const labels = $derived(methods.map((key) => LABELS[key]).filter(Boolean));
</script>

{#if labels.length}
  <div class="payment">
    <span class="lead">We accept</span>
    <ul>
      {#each labels as label (label)}
        <li>{label}</li>
      {/each}
    </ul>
  </div>
{/if}

<style>
  .payment {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.75rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }

  li {
    padding: 0.1rem 0.55rem;
    border: 1px solid currentColor;
    font-size: 0.75rem;
    line-height: 1.5;
  }
</style>
