<!-- A small leafy vine, used on either side of the "Shop" heading.
     Pass `flip` to mirror it for the other side. -->
<script>
  let { flip = false } = $props();
</script>

<svg viewBox="0 0 200 40" aria-hidden="true" focusable="false" class:flip>
  <path d="M2 26 C40 26 60 12 100 18 S160 28 198 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <g fill="currentColor">
    <path d="M46 22 C48 10 58 6 66 8 C64 18 56 24 46 22Z" />
    <path d="M70 27 C70 37 78 40 86 38 C88 30 80 25 70 27Z" />
    <path d="M104 18 C108 6 118 4 126 8 C122 18 114 21 104 18Z" />
    <path d="M132 25 C134 35 142 38 150 35 C150 27 142 23 132 25Z" />
    <path d="M166 22 C170 12 180 10 188 13 C184 22 176 26 166 22Z" />
  </g>
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  .flip {
    transform: scaleX(-1);
  }
</style>