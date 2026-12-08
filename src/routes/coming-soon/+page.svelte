<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { THEMES, CYCLE_DURATION, FADE_DURATION } from '#lib/themes.js';
  import { playMailAnimation, revealSuccess } from '#lib/animations/mailAnimation.js';
  import SubscribeForm from '#lib/components/SubscribeForm.svelte';
  import MailboxSvg from '#lib/components/svg/MailboxSvg.svelte';
  import LogoSvg from '#lib/components/svg/LogoSvg.svelte';
  import StampSvg from '#lib/components/svg/StampSvg.svelte';

  // ---------------------------------------------------------------------------
  // Theme cycling
  //
  // Two pieces of state mirror the old theme-cycle.js timing:
  //  - `cardTheme` changes immediately, so the card background and stamp letters
  //    cross-fade through CSS transitions.
  //  - `theme` changes once the heading and illustration have faded out, so the
  //    tagline, illustration and accent colours swap while they are invisible.
  // ---------------------------------------------------------------------------

  let theme = $state(THEMES[0]);
  let cardTheme = $state(THEMES[0]);
  let cycling = $state(true);

  let index = 0;
  let isTransitioning = false;

  let headingEl;
  let illustrationEl;

  function applyTheme(next) {
    if (isTransitioning) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      theme = cardTheme = next;
      return;
    }

    isTransitioning = true;
    cardTheme = next;

    gsap.to([headingEl, illustrationEl], {
      opacity: 0,
      duration: FADE_DURATION,
      ease: 'power2.in',
      onComplete: () => {
        theme = next;
        gsap.to([headingEl, illustrationEl], {
          opacity: 1,
          duration: FADE_DURATION,
          ease: 'power2.out',
          onComplete: () => {
            isTransitioning = false;
          }
        });
      }
    });
  }

  function advance() {
    index = (index + 1) % THEMES.length;
    applyTheme(THEMES[index]);
  }

  // Runs while `cycling` is true; stopping is just setting it to false.
  $effect(() => {
    if (!cycling) return;
    const id = setInterval(advance, CYCLE_DURATION);
    return () => clearInterval(id);
  });

  // The page text colour lives on <body> so the footer picks it up too.
  $effect(() => {
    document.body.style.setProperty('--theme-accent-text', theme.accentText);
  });

  onMount(() => {
    // Exposed so the Playwright tests can read the theme list without
    // importing app internals.
    window.__THEME_NAMES__ = THEMES.map((t) => t.name);
  });

  // ---------------------------------------------------------------------------
  // Success animation
  // ---------------------------------------------------------------------------

  let done = $state(false);

  let mailboxEl;
  let wrapperEl;
  let envelopeEl;
  let successEl;

  function handleSuccess() {
    // Stop theme cycling before animating — prevents the card
    // changing color mid-flight
    cycling = false;

    playMailAnimation(
      {
        envelope: envelopeEl,
        wrapper: wrapperEl,
        slot: mailboxEl.querySelector('#mailbox-slot')
      },
      () => {
        done = true;
      }
    );
  }

  // After the envelope is hidden and the success message is un-hidden,
  // remove the clip and fade the message in.
  $effect(() => {
    if (!done) return;
    wrapperEl.style.clipPath = '';
    revealSuccess(successEl);
  });
</script>

<svelte:head>
  <title>Brittney Lauren Stationery — Coming Soon</title>
  <meta
    name="description"
    content="Brittney Lauren Stationery — hand-crafted letters, cards, and envelopes. Sign up to be notified when the shop launches."
  />
  <meta name="keywords" content="Letters, Cards, Envelopes, Stationery" />
</svelte:head>

<a class="skip-link" href="#signup-heading">Skip to sign-up form</a>

<main id="scene">
  <div id="success-message" aria-live="polite" hidden={!done} bind:this={successEl}>
    <p>You're on the list!<br />Watch your inbox for launch updates.</p>
  </div>

  <div id="mailbox-container" aria-hidden="true" bind:this={mailboxEl}>
    <MailboxSvg />
  </div>

  <div id="envelope-wrapper" bind:this={wrapperEl}>
    <article
      id="envelope"
      aria-labelledby="signup-heading"
      bind:this={envelopeEl}
      hidden={done}
      data-theme={theme.name}
      style:background-color={cardTheme.cardBg}
      style:--stamp-letter-color={cardTheme.stampLetterColor}
      style:--theme-accent={theme.accent}
    >
      <a href="/coming-soon" class="logo-link" aria-label="Brittney Lauren Stationery, home">
        <LogoSvg />
      </a>

      <div id="stamp" aria-hidden="true">
        <StampSvg />
      </div>

      <div id="signup">
        <h1 id="signup-heading" aria-live="polite" bind:this={headingEl}>{theme.tagline}</h1>

        <SubscribeForm onsuccess={handleSuccess} />

        <p id="comingsoon">
          Get notified of the<br />
          Brittney Lauren Stationery launch!
        </p>
      </div>

      <!-- Theme illustration: src and position follow the current theme -->
      <img
        id="theme-illustration"
        src={theme.illustration}
        alt={theme.illustrationAlt}
        aria-hidden="true"
        style:--justify={theme.illustrationPosition}
        bind:this={illustrationEl}
      />
    </article>
  </div>
</main>
