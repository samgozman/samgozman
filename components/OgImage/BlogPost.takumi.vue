<script setup lang="ts">
// Blog post card: the site's canvas, wordmark and Geist type. Long titles step down in size, and a
// four-line clamp is the safety net (every current title fits in three).
const props = withDefaults(defineProps<{ title?: string; date?: string; minutes?: number }>(), {
  title: 'Blog',
  date: '',
  minutes: 0
})

// A trailing period gives way to the orange one. Titles ending in other punctuation or code,
// like `BlogV2.Init()`, keep their ending and get no dot.
const text = computed(() => props.title.trim().replace(/\.$/, ''))
const dot = computed(() => /[\p{L}\p{N}]$/u.test(text.value))
const size = computed(() => {
  const n = text.value.length
  return n <= 34 ? 84 : n <= 52 ? 74 : n <= 70 ? 64 : n <= 88 ? 56 : 50
})
const meta = computed(() =>
  [props.date, props.minutes ? `${props.minutes} min read` : ''].filter(Boolean).join('  ·  ')
)
</script>

<template>
  <div
    class="w-full h-full flex flex-col"
    style="
      background: #fbfaf8;
      color: #1c1917;
      font-family: 'Geist', sans-serif;
      padding: 60px 72px 56px;
    "
  >
    <div class="flex w-full items-center justify-between">
      <div
        style="
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 34px;
          letter-spacing: -0.01em;
        "
      >
        gozman<span style="color: #f97316">.</span>
      </div>
      <div style="font-family: 'Geist Mono', monospace; font-size: 21px; color: #78716c">
        {{ meta }}
      </div>
    </div>

    <div class="flex flex-1 items-center w-full">
      <!-- Inline spans need display:inline in takumi, or the dot drops to its own line. -->
      <div
        :style="{
          fontSize: `${size}px`,
          fontWeight: 600,
          lineHeight: 1.08,
          letterSpacing: '-0.032em',
          display: 'block',
          lineClamp: 4,
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          maxHeight: `${size * 1.08 * 4 + 4}px`
        }"
      >
        <span style="display: inline">{{ text }}</span
        ><span v-if="dot" style="display: inline; color: #f97316">.</span>
      </div>
    </div>

    <div style="width: 100%; height: 2px; background: #e7e5e4; margin-bottom: 28px"></div>
    <div class="flex w-full items-center justify-between">
      <div class="flex items-center">
        <img src="/img/sam-square.jpg" style="width: 60px; height: 60px; border-radius: 15px" />
        <div class="flex flex-col" style="margin-left: 18px">
          <div style="font-size: 25px; font-weight: 600">Sam Gozman</div>
          <div style="font-size: 21px; color: #78716c; margin-top: 2px">
            Engineering manager &amp; tech lead in fintech
          </div>
        </div>
      </div>
      <div style="font-family: 'Geist Mono', monospace; font-size: 21px; color: #c2410c">
        gozman.space/blog
      </div>
    </div>
  </div>
</template>
