/**
 * The "envelope goes into the mailbox" animation.
 *
 * Ported as-is from the old signup-form.js: same steps, same numbers. The only
 * change is that elements are passed in (via bind:this in the page) instead of
 * being looked up with getElementById, and `onComplete` replaces showSuccess().
 *
 * 1. Tilt back and rise.
 * 2. Re-measure, centre over the slot and push back in z.
 * 3. Clip the stationary wrapper down to the slot so the envelope appears to
 *    slide inside, then fly in and disappear.
 *
 * getBoundingClientRect() is read inside .call() callbacks so each step
 * measures positions after the previous step has finished.
 *
 * Respects prefers-reduced-motion with a simple crossfade.
 */

import gsap from 'gsap';

/**
 * @param {{ envelope: HTMLElement, wrapper: HTMLElement, slot: Element }} els
 * @param {() => void} onComplete  called once the envelope is gone
 */
export function playMailAnimation({ envelope, wrapper, slot }, onComplete) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    gsap.to(envelope, { opacity: 0, duration: 0.3, onComplete });
    return;
  }

  gsap.set(envelope, {
    rotateX: 0,
    y: 0,
    z: 0,
    transformPerspective: 1100,
    transformOrigin: 'center bottom'
  });

  const tl = gsap.timeline({ onComplete });

  tl
    // Step 1 — tilt back and rise simultaneously
    .to(envelope, {
      transformPerspective: 1100,
      rotateX: 60,
      y: '-55vh',
      z: -10,
      duration: 0.6,
      ease: 'power1.in'
    })

    // Step 2 — re-measure after step 1, center over slot and push back in z
    .call(() => {
      const slotRect = slot.getBoundingClientRect();
      const envRect = envelope.getBoundingClientRect();

      tl.to(envelope, {
        transformPerspective: 1000,
        rotateX: 100,
        x: slotRect.left + slotRect.width / 2 - (envRect.left + envRect.width / 2),
        y: `+=${slotRect.top + slotRect.height / 2 - (envRect.top + envRect.height / 2)}`,
        z: `-=500`,
        duration: 0.7,
        ease: 'none'
      })
        .to(envelope, {
          rotateX: 60,
          y: `+=${slotRect.top + slotRect.height / 2}`,
          z: `-=30`,
          scale: 0.9,
          duration: 0.5,
          ease: 'none'
        })

        // Step 3 — clip the envelope so it appears to slide into the slot.
        .call(() => {
          const slotRect2 = slot.getBoundingClientRect();
          const wrapRect = wrapper.getBoundingClientRect();

          // Clip the wrapper (which never moves) from the top down to the slot
          // making it look like it slides into the mailbox.
          const clipTop = Math.min(
            100,
            Math.max(0, ((slotRect2.top - wrapRect.top) / wrapRect.height) * 100)
          );
          wrapper.style.clipPath = `inset(${clipTop}% 0 0 0)`;

          const envRect2 = envelope.getBoundingClientRect();

          tl.to(envelope, {
            transformPerspective: 1000,
            rotateX: 0,
            x: `+=${slotRect2.left + slotRect2.width / 2 - (envRect2.left + envRect2.width / 2)}`,
            y: `-=${(envRect2.top + envRect2.height) * 2}`,
            z: `-=2000`,
            scale: 0.6,
            duration: 1.5,
            ease: 'power1.out'
          }).to(envelope, {
            opacity: 0,
            duration: 0
          });
        });
    });
}

/** Fades the success message in over the mailbox. */
export function revealSuccess(success) {
  gsap.fromTo(success, { opacity: 0, y: -200 }, { opacity: 1, y: -260, duration: 1, ease: 'power2.out' });
}
