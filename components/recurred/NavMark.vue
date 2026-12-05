<script setup lang="ts">
// "Recurred" for the main site's navbar: the app's own R glyph stands in for the first letter,
// in the text colour, and the word turns Recurred violet on hover. Opens the app's page in a new
// tab, since it is a separate product from the blog.
</script>

<template>
  <a
    href="/apps/recurred"
    target="_blank"
    rel="noopener"
    aria-label="Recurred (opens in a new tab)"
    class="recurred-mark transition-colors duration-200"
  >
    <!-- One child: daisyUI's menu lays a link out as a grid with gaps, which split the glyph off. -->
    <span class="inline-flex items-baseline">
      <svg
        viewBox="0 0 668 656"
        aria-hidden="true"
        class="mr-[0.04em] inline-block h-[0.74em] w-[0.75em] shrink-0 self-baseline transition-transform duration-200"
      >
        <path
          transform="translate(-168 -185)"
          fill="currentColor"
          d="M604.5,185C731.44,185 834.5,288.06 834.5,415C834.5,518.109 766.504,605.463 672.944,634.627L836,841L666,841L518,646C444.557,639.497 402.172,668.761 378,719L332,841L184,841L247.07,675.441C247.07,675.441 262.538,640.789 265.942,635.428C315.602,557.223 384.463,513.854 474,508L604.5,508C655.276,508 696.5,466.776 696.5,416C696.5,365.224 656.776,324 606,324L427,324C427,324 496.776,412.899 497.989,413.99C497.991,413.991 367.499,414 342,414L168,185L604.5,185Z"
        />
      </svg>
      <span>ecurred</span>
    </span>
  </a>
</template>

<style scoped>
/* Recurred's accent pair: the light-theme violet, a faint tint behind it inside daisyUI's menu. */
a.recurred-mark:hover,
a.recurred-mark:focus-visible {
  color: #6455e0;
}
.recurred-mark:hover svg {
  transform: rotate(-8deg);
}
@media (prefers-reduced-motion: reduce) {
  .recurred-mark:hover svg {
    transform: none;
  }
}
</style>
