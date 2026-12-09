<!-- The newsletter form that sits on the front of the envelope.
     Email only. It posts to /api/subscribe, like the coming-soon form. -->
<script>
  import { validateEmail } from '#lib/validation.js';

  /** Optional https link to the shop's Instagram. */
  let { instagramUrl = null } = $props();

  let email = $state('');
  let error = $state('');
  let status = $state('idle'); // idle | submitting | error | done
  let serverError = $state('');
  let input;

  async function submit(event) {
    event.preventDefault();
    serverError = '';
    error = validateEmail(email);
    if (error) {
      input?.focus();
      return;
    }

    status = 'submitting';
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() })
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        status = 'error';
        serverError = body.error || 'Something went wrong. Please try again.';
        return;
      }
      status = 'done';
    } catch {
      status = 'error';
      serverError = 'Could not reach the server. Check your connection and try again.';
    }
  }
</script>

<section class="signup" aria-labelledby="mailing-list-heading">
  {#if instagramUrl}
    <a class="instagram" href={instagramUrl} rel="noopener noreferrer" aria-label="Instagram">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
      </svg>
    </a>
  {/if}

  <h2 id="mailing-list-heading">Join our mailing list</h2>

  {#if status === 'done'}
    <p class="thanks" role="status">Thank you! You are on the list.</p>
  {:else}
    <p class="intro">Sign up to receive exclusive promos and new designs.</p>

    <form onsubmit={submit} novalidate>
      <div class="row">
        <label class="visually-hidden" for="home-email">Email</label>
        <input
          id="home-email"
          name="email"
          type="email"
          placeholder="Email"
          autocomplete="email"
          maxlength="250"
          bind:this={input}
          bind:value={email}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby="home-email-error"
          onblur={() => email && (error = validateEmail(email))}
        />
        <button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Joining…' : 'Join'}
        </button>
      </div>
      <p class="error" id="home-email-error" role="alert" hidden={!error && status !== 'error'}>
        {error || serverError}
      </p>
    </form>
  {/if}
</section>

<style>
  .signup {
    width: 100%;
    max-width: 30rem;
    text-align: center;
    color: var(--text-green);
  }

  h2 {
    margin: 0;
    font-size: clamp(1.25rem, 4.6vw, 2rem);
    line-height: 1.1;
  }

  .intro,
  .thanks {
    margin: 0.35rem 0 0.6rem;
    font-size: clamp(0.72rem, 2.9vw, 0.9rem);
    line-height: 1.35;
  }

  .instagram {
    display: inline-block;
    width: 1.6rem;
    margin-bottom: 0.25rem;
    color: var(--text-green);
  }

  .instagram svg {
    display: block;
    width: 100%;
    height: auto;
  }

  .row {
    display: flex;
    border: 2px solid var(--text-green);
    background: var(--white);
  }

  input {
    flex: 1;
    min-width: 0;
    padding: 0.5rem 0.65rem;
    border: 0;
    background: transparent;
    font: inherit;
    font-size: 0.9rem;
    color: var(--text-green);
  }

  input::placeholder {
    color: #6b7460;
    text-transform: none;
  }

  button {
    padding: 0.5rem 1rem;
    border: 0;
    border-left: 2px solid var(--text-green);
    background: var(--text-green);
    color: var(--white);
    font: inherit;
    font-size: 0.9rem;
    cursor: pointer;
  }

  button:hover:not(:disabled) {
    background: #38402f;
  }

  button:disabled {
    cursor: progress;
    opacity: 0.8;
  }

  .error {
    margin: 0.35rem 0 0;
    font-size: 0.8rem;
    color: var(--error-red);
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>