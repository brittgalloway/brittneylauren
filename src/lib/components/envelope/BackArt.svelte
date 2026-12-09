<!-- The inside of the envelope, seen through the gap once the flap is open.
     Drawn on a 100 × 100 grid and stretched to fit, so it works at any shape. -->
<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <rect x="0" y="0" width="100" height="100" class="lining" />
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .lining {
    fill: var(--envelope-lining);
    stroke: var(--primary-brand-green);
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
  }
</style>