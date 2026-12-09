<!-- The front of the envelope: the left, right and bottom pieces. The gap
     between them is where the paper shows. Points come from the placeholder
     envelope.svg, converted to a 100 × 100 grid (x ÷ 1097.5, y ÷ 681). -->
<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <polygon class="piece" points="0,0.15 45.3,63.2 33.7,99.6 0,99.6" />
  <polygon class="piece" points="100,0 58.4,61.5 66.3,99.4 100,99.4" />
  <polygon class="piece" points="12.7,54.5 87.9,54.5 100,100 0.1,100" />
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .piece {
    fill: var(--secondary-brand-green);
    stroke: var(--primary-brand-green);
    stroke-width: 2;
    stroke-linejoin: round;
    /* Keeps lines an even thickness however the shape is stretched. */
    vector-effect: non-scaling-stroke;
  }
</style>