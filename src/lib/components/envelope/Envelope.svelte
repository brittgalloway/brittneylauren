<!--
  A closed envelope that opens as you scroll.

  Layers, back to front (each is its own HTML box so the flap can use real CSS 3D):
    back    inside of the envelope
    flap    two faces: outside (with the heading) and inside. Hinged at the top.
    paper   the page content, which slides up out of the envelope
    pocket  front of the envelope (left, right, bottom) with the sign-up form on it

  Scroll sequence (GSAP ScrollTrigger, scrubbed, page pinned):
    1. the flap opens and the envelope settles lower to make room for it
    2. the paper slides up out of the envelope
    3. the paper's content scrolls up behind the pocket

  Without JavaScript, or with "reduce motion" on, there is no envelope art:
  the heading, the paper content and the sign-up form are shown as plain sections.
-->
<script>
  import { onMount } from 'svelte';
  import FlapArt from './FlapArt.svelte';
  import PocketArt from './PocketArt.svelte';
  import BackArt from './BackArt.svelte';
  import Sprig from './Sprig.svelte';

  /** @type {{ flapText: string, paper: import('svelte').Snippet, signup: import('svelte').Snippet }} */
  let { flapText, paper: paperContent, signup } = $props();

  let root;
  let stage;
  let envelope;
  let flap;
  let paper;
  let hint;

  // Layout numbers that CSS and the animation share. The CSS uses the same
  // values (see --flap-ratio, --paper-start and --paper-end below).
  const FLAP_RATIO = 0.714; // flap height ÷ envelope height
  const PAPER_START = 0.14; // paper top, as a fraction of the envelope, before it rises
  const PAPER_END = 0.4; // paper bottom, as a fraction of the envelope, when it stops
  const MARGIN = 16; // px of breathing room at the top and bottom of the screen

  onMount(() => {
    // Lets CSS leave room for the header above the envelope.
    const header = document.querySelector('.site-header');
    if (header) root.style.setProperty('--header-h', `${header.offsetHeight}px`);

    let teardown = () => {};
    let disposed = false;

    (async () => {
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();
      let rebuildTimer;
      let observer;

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let timeline;
        let riseDone = 0; // share of the scroll at which the paper has finished rising

        function build() {
          timeline?.scrollTrigger?.kill();
          timeline?.kill();
          gsap.set([flap, envelope, paper, hint], { clearProps: 'all' });

          const vh = window.innerHeight;
          const h = envelope.offsetHeight;
          const flapH = h * FLAP_RATIO;
          const stageH = stage.offsetHeight;
          const y0 = envelope.offsetTop;
          // Where the envelope ends up: near the bottom of the screen, which
          // leaves the most room for the open flap and the paper above it.
          const y1 = Math.max(y0, Math.min(stageH - h - MARGIN, stageH));
          const shift = Math.max(0, Math.max(y1, flapH + MARGIN) - y0);
          const envelopeTop = y0 + shift;

          // Paper: where it starts, where the rise ends, and how far its text
          // then travels. All measured on the screen (stage) from the top.
          const paperH = paper.offsetHeight;
          const topStart = envelopeTop + h * PAPER_START;
          const bottomEnd = envelopeTop + h * PAPER_END;
          const topAfterRise = Math.max(MARGIN, bottomEnd - paperH);
          const rise = Math.max(0, topStart - topAfterRise);
          const travel = Math.max(0, paperH - (bottomEnd - MARGIN));

          // Durations are in pixels of scrolling, so the paper's text moves at
          // the same speed as the page scroll.
          const flapLen = Math.round(vh * 0.75);
          const riseLen = Math.round(Math.max(rise, vh * 0.3));
          const holdLen = Math.round(vh * 0.2);

          timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: () => `+=${timeline.duration()}`,
              // Pin the stage (not the whole section): GSAP wraps what it pins,
              // and Svelte must keep owning the outermost element.
              pin: stage,
              scrub: 0.5,
              invalidateOnRefresh: true
            }
          });

          timeline
            .fromTo(
              flap,
              { rotationX: 0 },
              {
                rotationX: 180,
                ease: 'power1.inOut',
                duration: flapLen,
                // Once the flap is past upright it lies behind the paper.
                onUpdate() {
                  flap.style.zIndex = this.progress() > 0.5 ? '2' : '5';
                }
              },
              0
            )
            .fromTo(envelope, { y: 0 }, { y: shift, ease: 'power1.inOut', duration: flapLen }, 0)
            .fromTo(hint, { autoAlpha: 1 }, { autoAlpha: 0, duration: flapLen * 0.2 }, 0)
            .fromTo(paper, { y: 0 }, { y: -rise, duration: riseLen }, flapLen * 0.85)
            .to(paper, { y: -(rise + travel), duration: Math.max(travel, 1) })
            .to({}, { duration: holdLen });

          riseDone = (flapLen * 0.85 + riseLen) / timeline.duration();
        }

        build();

        // The paper's height changes when fonts load or the window is resized,
        // so rebuild the animation to match (after a short pause).
        let lastWidth = window.innerWidth;
        let lastPaperH = paper.offsetHeight;
        const schedule = () => {
          clearTimeout(rebuildTimer);
          rebuildTimer = setTimeout(() => {
            const w = window.innerWidth;
            const ph = paper.offsetHeight;
            if (w === lastWidth && Math.abs(ph - lastPaperH) < 2) return;
            lastWidth = w;
            lastPaperH = ph;
            build();
            ScrollTrigger.refresh();
          }, 150);
        };
        observer = new ResizeObserver(schedule);
        observer.observe(paper);
        window.addEventListener('resize', schedule);
        document.fonts?.ready.then(schedule);

        // Tabbing into the paper before it has risen jumps ahead to it.
        const onFocusIn = () => {
          const st = timeline?.scrollTrigger;
          if (!st) return;
          const target = st.start + (st.end - st.start) * riseDone;
          if (window.scrollY < target) window.scrollTo({ top: target, behavior: 'instant' });
        };
        paper.addEventListener('focusin', onFocusIn);

        return () => {
          clearTimeout(rebuildTimer);
          observer?.disconnect();
          window.removeEventListener('resize', schedule);
          paper.removeEventListener('focusin', onFocusIn);
          timeline?.scrollTrigger?.kill();
          timeline?.kill();
        };
      });

      teardown = () => mm.revert();
    })();

    return () => {
      disposed = true;
      teardown();
    };
  });
</script>

<section class="envelope-story" bind:this={root} aria-labelledby="envelope-title">
  <div class="stage" bind:this={stage}>
    <p class="hint" bind:this={hint} aria-hidden="true">Scroll down <span>↓</span></p>

    <div class="envelope" bind:this={envelope}>
      <div class="layer back" aria-hidden="true"><BackArt /></div>

      <div class="flap" bind:this={flap}>
        <div class="face outside">
          <FlapArt />
          <div class="seal" aria-hidden="true"><Sprig /></div>
          <h1 id="envelope-title">{flapText}</h1>
        </div>
        <div class="face inside" aria-hidden="true"><FlapArt inside /></div>
      </div>

      <div class="paper-clip">
        <div class="paper" bind:this={paper}>
          {@render paperContent()}
        </div>
      </div>

      <div class="pocket">
        <div class="layer art"><PocketArt /></div>
        <div class="signup-slot">
          {@render signup()}
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .envelope-story {
    --envelope-lining: #cfe3bf;
    --paper-colour: #fffdf8;
    --header-h: 6rem;
    /* How far above the envelope the paper may travel (it is clipped at the
       envelope's bottom edge only). */
    --reach: 150svh;
    position: relative;
    color: var(--text-green);
  }

  /* ---------- Sizing ----------
     --h is the envelope's height: as tall as will fit with the flap open above
     it, and never shorter than 28rem on narrow screens so the form has room.
     --w follows from it so the shape stays pleasant on wide screens. */
  .stage {
    --w0: min(92vw, 68rem);
    --h-max: calc((100svh - 2rem) / 1.72);
    --h: min(var(--h-max), max(calc(var(--w0) * 0.62), 28rem));
    --w: min(var(--w0), calc(var(--h) * 1.75));
    position: relative;
    height: 100svh;
    overflow: clip;
  }

  .envelope {
    position: absolute;
    top: max(1rem, calc((100svh - var(--header-h) - var(--h)) / 2));
    left: 50%;
    width: var(--w);
    height: var(--h);
    margin-left: calc(var(--w) / -2);
    /* The flap is a direct child, so it gets its 3D depth from here. */
    perspective: 2000px;
    perspective-origin: 50% 0;
  }

  .layer {
    position: absolute;
    inset: 0;
  }

  .back {
    z-index: 1;
  }

  /* ---------- Flap ---------- */
  .flap {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(var(--h) * 0.714);
    transform-origin: 50% 0;
    /* Lets each face hide itself when it is turned away. */
    transform-style: preserve-3d;
    z-index: 5;
  }

  .face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
  }

  /* Flips the flap */
  .inside {
    transform: rotateY(180deg);
  }

  .seal {
    position: absolute;
    left: 52.1%;
    top: 76%;
    width: calc(var(--w) * 0.13);
    transform: translate(-50%, -100%);
    color: var(--primary-brand-green);
  }

  h1 {
    position: absolute;
    top: 9%;
    left: 8%;
    right: 8%;
    margin: 0;
    text-align: center;
    font-size: clamp(1.5rem, calc(var(--w) * 0.062), 4rem);
    line-height: 1.1;
    color: var(--text-green);
  }

  /* ---------- Paper ---------- */
  .paper-clip {
    position: absolute;
    left: 7%;
    right: 7%;
    bottom: 0;
    height: calc(var(--h) + var(--reach));
    z-index: 3;
    /* Anything below the envelope's bottom edge is cut off. */
    clip-path: inset(0);
    pointer-events: none;
  }

  .paper {
    position: absolute;
    left: 0;
    right: 0;
    top: calc(var(--reach) + var(--h) * 0.14);
    padding: 3rem 4rem;
    background: var(--paper-colour);
    box-shadow: 0 2px 6px rgb(0 0 0 / 0.18);
    pointer-events: auto;
    container-type: inline-size;
  }

  /* ---------- Pocket and sign-up ---------- */
  .pocket {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
  }

  .pocket .art {
    z-index: 0;
  }

  .signup-slot {
    position: absolute;
    left: 15%;
    right: 15%;
    top: 58%;
    bottom: 3%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
  }

  /* ---------- Scroll hint ---------- */
  .hint {
    position: absolute;
    bottom: 1.25rem;
    left: 0;
    right: 0;
    z-index: 6;
    margin: 0;
    font-family: var(--title-font);
    font-size: 1.25rem;
    line-height: 1.1;
    text-align: center;
  }

  .hint span {
    display: block;
    font-family: var(--text-font);
  }

  /* ---------- Plain layout: no JavaScript, or "reduce motion" ----------
     No envelope art. The heading, the paper's content and the form are laid
     out as ordinary sections. */
  @media (prefers-reduced-motion: reduce), (scripting: none) {
    .stage {
      height: auto;
      overflow: visible;
    }

    .envelope {
      position: static;
      width: auto;
      height: auto;
      margin: 0 auto;
      max-width: 44rem;
      padding: 2rem 1rem 3rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
      perspective: none;
    }

    .back,
    .seal,
    .inside,
    .pocket .art,
    .hint {
      display: none;
    }

    .flap {
      position: static;
      height: auto;
      transform-style: flat;
    }

    .face {
      position: static;
    }

    .flap :global(svg) {
      display: none;
    }

    h1 {
      position: static;
      font-size: clamp(2.25rem, 8vw, 3.5rem);
    }

    .paper-clip {
      position: static;
      height: auto;
      clip-path: none;
    }

    .paper {
      position: static;
      padding: 1.5rem 1.25rem 2rem;
    }

    .pocket {
      position: static;
    }

    .signup-slot {
      position: static;
      padding: 1.5rem 1rem;
      background: var(--secondary-brand-green);
      outline: 2px dashed var(--primary-brand-green);
      outline-offset: -0.6rem;
    }
  }
</style>