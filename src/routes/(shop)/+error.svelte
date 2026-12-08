<script>
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</title>
</svelte:head>

<div class="wrap">
  <h1>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
  <p>
    {page.status === 404
      ? 'That page does not exist, or it has moved.'
      : 'Please try again in a moment.'}
  </p>
  <p><a href="/">Go to the home page</a></p>
</div>

<style>
  .wrap {
    max-width: 40rem;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  h1 {
    font-size: 2.5rem;
    line-height: 1.1;
    margin: 0 0 1rem;
  }

  p {
    line-height: 1.7;
    margin: 0 0 1rem;
  }

  a {
    color: inherit;
    text-underline-offset: 0.25em;
  }
</style>
