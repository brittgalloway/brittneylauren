<script>
  import { onMount } from 'svelte';
  import '#lib/styles/reset.css';
  import '#lib/styles/global.css';
  import '#lib/styles/signup.css';

  let { children } = $props();

  // Tests wait for this flag so they never click before the page is interactive.
  onMount(() => {
    document.documentElement.dataset.hydrated = 'true';
  });
</script>

{@render children()}

<footer>
  <p>Copyright Brittney Lauren 2026</p>
</footer>