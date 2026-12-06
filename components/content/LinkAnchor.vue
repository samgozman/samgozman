<template>
  <a :href="`#${id}`" class="anchor"></a>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>()
</script>

<style>
.anchor::before {
  content: '#';
}

/* Phones have no hover and no margin to spare: the # would push the heading off the text's
   left edge, so it's hidden there. From md up it hangs in the left margin, so headings stay
   aligned with the paragraphs. */
.anchor {
  display: none;
}

@media (min-width: 768px) {
  .anchor {
    display: inline;
    position: absolute;
    left: -1.1em;
    top: 50%;
    transform: translateY(-50%);
    width: 1em;
    text-align: center;
    text-decoration: none;
    font-size: 0.8em;
    color: var(--tw-prose-body);
    opacity: 0.25;
    transition:
      opacity 0.2s ease,
      color 0.2s ease;
  }

  h2:hover > .anchor,
  h3:hover > .anchor,
  .anchor:focus-visible {
    opacity: 1;
    color: var(--color-link);
  }
}
</style>
