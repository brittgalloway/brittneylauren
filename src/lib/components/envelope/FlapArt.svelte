<script>
  /** The inside of the flap is the same shape in a slightly darker green. */
  let { inside = false } = $props();
</script>

<!-- The flap (placeholder envelope.svg, converted to a 100 × 100 grid). -->
<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <polygon class:inside points="0,0 100,0 97.9,31.3 52.1,100 2.9,31.3" />
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  polygon {
    fill: var(--secondary-brand-green);
    stroke: var(--primary-brand-green);
    stroke-width: 3;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }

  polygon.inside {
    fill: var(--envelope-lining);
  }
</style>