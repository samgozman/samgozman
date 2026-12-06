<script setup lang="ts">
import { reviewRounds } from '~/utils/reviewRounds'

type RoundResult = 'done' | 'miss' | null

// One playthrough is four rounds. The first deck is always the first four, so the server and
// the browser render the same thing; Play again deals four the visitor hasn't seen yet.
const PER_GAME = 4
const deck = ref<number[]>([0, 1, 2, 3])
const seen = new Set<number>(deck.value)

function dealNewDeck(): number[] {
  let pool = reviewRounds.map((_, i) => i).filter((i) => !seen.has(i))
  if (pool.length < PER_GAME) {
    // Everything has been seen: start over, but avoid repeating the deck just played.
    seen.clear()
    pool = reviewRounds.map((_, i) => i).filter((i) => !deck.value.includes(i))
  }
  const picked: number[] = []
  while (picked.length < PER_GAME && pool.length) {
    picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]!)
  }
  picked.forEach((i) => seen.add(i))
  return picked
}

const index = ref(0)
const score = ref(0)
// Wrong picks in the current round. Two of them reveal the answer.
const tries = ref(0)
const revealed = ref(false)
const lead = ref('')
const results = ref<RoundResult[]>(Array(PER_GAME).fill(null))
const wrongLines = ref<number[]>([])
const rightLines = ref<number[]>([])
const nearLines = ref<number[]>([])
const briefEl = ref<HTMLElement | null>(null)

const round = computed(() => reviewRounds[deck.value[index.value]!]!)
const isLast = computed(() => index.value === PER_GAME - 1)
const hint = computed(() => (tries.value === 1 && !revealed.value ? round.value.hint : ''))

// Light keyword colouring, built as plain text segments so nothing goes through v-html.
const KEYWORDS =
  /\b(func|return|if|for|nil|err|var|const|BEGIN|COMMIT|SELECT|FROM|WHERE|UPDATE|SET|AND|AS|SUM)\b/
interface Segment {
  text: string
  kind: 'kw' | 'comment' | 'plain'
}
function segments(line: string): Segment[] {
  // Go and SQL comments; ignores '//' inside a string like "https://".
  const at = line.search(/(^|\s)(\/\/|--)\s/)
  const code = at >= 0 ? line.slice(0, at) : line
  const out: Segment[] = code
    .split(KEYWORDS)
    .map((text, i) => ({ text, kind: i % 2 ? 'kw' : 'plain' }) as Segment)
    .filter((s) => s.text)
  if (at >= 0) out.push({ text: line.slice(at), kind: 'comment' })
  return out
}
const lines = computed(() => round.value.code.map(segments))

// Umami: one game-start per page view (the first click), a game-round per answered round,
// game-complete with the score, and game-replay when a visitor asks for four more.
let started = false
let decksPlayed = 1

function pick(n: number) {
  if (revealed.value) return
  if (!started) {
    started = true
    trackEvent('game-start')
  }
  const r = round.value
  const firstTry = tries.value === 0
  if (r.bug.includes(n)) {
    rightLines.value = [n]
    if (firstTry) score.value++
    reveal(firstTry ? 'done' : 'miss', firstTry ? 'Yes.' : 'There it is.', 'root')
    return
  }
  if (r.near?.includes(n)) {
    // A fair catch, but the visitor should see where the bug really starts.
    rightLines.value = [...r.bug]
    nearLines.value = [n]
    if (firstTry) score.value++
    const root = r.bug.length > 1 ? `lines ${r.bug.join(' and ')}` : `line ${r.bug[0]}`
    reveal(firstTry ? 'done' : 'miss', `Close. The root of it is ${root}.`, 'near')
    return
  }
  // Clicking a line that's already struck through isn't a second guess.
  if (wrongLines.value.includes(n)) return
  wrongLines.value.push(n)
  tries.value++
  if (tries.value >= 2) {
    rightLines.value = [...r.bug]
    reveal('miss', 'This one.', 'missed')
  }
}

function reveal(result: RoundResult, text: string, how: 'root' | 'near' | 'missed') {
  results.value[index.value] = result
  lead.value = text
  revealed.value = true
  trackEvent('game-round', {
    bug: round.value.brief,
    result: how === 'missed' ? 'missed' : result === 'done' ? 'first-try' : 'second-try',
    // root: clicked the line where the bug starts; near: a fair neighbouring line.
    catch: how
  })
  if (isLast.value) trackEvent('game-complete', { score: score.value, deck: decksPlayed })
}

function startRound(i: number) {
  index.value = i
  tries.value = 0
  revealed.value = false
  lead.value = ''
  wrongLines.value = []
  rightLines.value = []
  nearLines.value = []
  // The Next / Play again button disappears, so move focus to the new brief.
  nextTick(() => briefEl.value?.focus())
}

function next() {
  startRound(index.value + 1)
}

function playAgain() {
  score.value = 0
  results.value = Array(PER_GAME).fill(null)
  deck.value = dealNewDeck()
  decksPlayed++
  trackEvent('game-replay', { deck: decksPlayed })
  startRound(0)
}

function lineClass(n: number) {
  if (rightLines.value.includes(n)) return 'line-right'
  if (nearLines.value.includes(n)) return 'line-near'
  if (wrongLines.value.includes(n)) return 'line-wrong'
  return ''
}

const dotClass = (r: RoundResult) =>
  r === 'done' ? 'bg-brand' : r === 'miss' ? 'bg-[#a8a29e]' : 'bg-hairline'
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-hairline bg-white">
    <div
      class="flex items-center justify-between border-b border-hairline px-[18px] py-3.5 font-geist-mono text-[13px] text-muted"
    >
      <span>bug {{ index + 1 }} of {{ PER_GAME }}</span>
      <span class="flex gap-1.5" aria-hidden="true">
        <i
          v-for="(r, i) in results"
          :key="i"
          class="block size-2 rounded-full"
          :class="dotClass(r)"
        ></i>
      </span>
    </div>

    <div
      ref="briefEl"
      tabindex="-1"
      class="px-[18px] pt-[18px] pb-1.5 text-base text-ink focus:outline-none"
    >
      {{ round.brief }}
      <small class="mt-0.5 block text-sm text-muted">{{ round.sub }}</small>
    </div>

    <div
      class="overflow-x-auto pt-2.5 pb-3.5 font-geist-mono text-xs leading-[1.75] md:text-[13.5px]"
    >
      <div class="w-full sm:w-max sm:min-w-full">
        <button
          v-for="(segs, i) in lines"
          :key="`${deck[index]}-${i}`"
          type="button"
          class="code-line"
          :class="lineClass(i + 1)"
          :aria-disabled="revealed ? 'true' : undefined"
          @click="pick(i + 1)"
        >
          <span class="line-number" aria-hidden="true" v-text="i + 1"></span>
          <span class="sr-only" v-text="`Line ${i + 1}: `"></span>
          <span class="code-text"
            ><span
              v-for="(s, j) in segs"
              :key="j"
              :class="{ 'text-[#9a3412]': s.kind === 'kw', 'text-muted': s.kind === 'comment' }"
              v-text="s.text"
            ></span
          ></span>
          <span
            v-if="wrongLines.includes(i + 1)"
            class="sr-only"
            v-text="', flagged, not the bug'"
          ></span>
          <span v-else-if="rightLines.includes(i + 1)" class="sr-only" v-text="', the bug'"></span>
          <span
            v-else-if="nearLines.includes(i + 1)"
            class="sr-only"
            v-text="', close to the bug'"
          ></span>
        </button>
      </div>
    </div>

    <div class="min-h-[1.6em] px-[18px] pb-3.5 text-sm text-muted" aria-live="polite">
      {{ hint }}
    </div>

    <div
      class="text-[15.5px]"
      :class="revealed ? 'border-t border-hairline px-[18px] pt-4 pb-[18px]' : ''"
    >
      <div aria-live="polite" class="verdict">
        <template v-if="revealed">
          {{ lead }}
          <span v-html="round.why"></span>
          <span v-if="isLast" class="sr-only">
            You got {{ score }} of {{ PER_GAME }} on the first try.
          </span>
        </template>
      </div>
      <div v-if="revealed" class="mt-3 flex flex-wrap items-center gap-4">
        <template v-if="isLast">
          <span>
            <b class="font-semibold text-ink">{{ score }} of {{ PER_GAME }}</b> on the first try.
          </span>
          <a
            href="https://www.linkedin.com/in/samgozman/"
            target="_blank"
            :rel="externalLinkRel('https://www.linkedin.com/in/samgozman/')"
            v-bind="profileClickEvent('https://www.linkedin.com/in/samgozman/', 'game')"
            class="game-link"
            >Follow me on LinkedIn for new posts →</a
          >
          <button type="button" class="game-link" @click="playAgain">Four new bugs →</button>
        </template>
        <button v-else type="button" class="game-pill" @click="next">
          Next bug <span aria-hidden="true" class="arrow">→</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.code-line {
  @apply flex min-h-6 w-full cursor-pointer border-l-[3px] border-transparent pr-[18px] text-left text-[#292524] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-link motion-reduce:transition-none;
}
.line-number {
  @apply flex-none;
}
/* Phones wrap long lines inside their row (continuations indent 2ch) instead of hiding the
   end of the line off-screen; from sm up the block scrolls sideways like an editor. */
.code-text {
  @apply min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere] pl-[2ch] -indent-[2ch] sm:whitespace-pre sm:pl-0 sm:indent-0;
}
.code-line:not([aria-disabled='true']):hover {
  @apply border-hairline bg-[#fafaf9];
}
.code-line[aria-disabled='true'] {
  @apply cursor-default;
}
.line-number {
  @apply inline-block w-[30px] pr-2.5 text-right text-[#a8a29e] select-none md:w-[42px] md:pr-4;
}
.code-line.line-wrong,
.code-line.line-wrong:hover {
  @apply border-[#a8a29e] bg-[#fafaf9] line-through decoration-[#a8a29e];
}
.code-line.line-right,
.code-line.line-right:hover {
  @apply border-brand bg-[#fff7ed];
}
.code-line.line-near,
.code-line.line-near:hover {
  @apply border-brand/40 bg-[#fffbf6];
}

.verdict :deep(b) {
  @apply font-semibold text-ink;
}
.verdict :deep(a) {
  @apply text-link underline decoration-link/35 underline-offset-[3px] transition-colors hover:decoration-link;
}
.verdict :deep(code) {
  @apply rounded bg-[#f5f5f4] px-1 py-px font-geist-mono text-[0.875em] text-ink;
}

.game-link {
  @apply cursor-pointer rounded-sm text-link underline decoration-[rgb(194_65_12/0.35)] decoration-1 underline-offset-[3px] transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link;
}

.game-pill {
  @apply inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-ink px-[1.125rem] text-[0.90625rem] font-medium text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link active:translate-y-px motion-reduce:transition-none;
}
.game-pill .arrow {
  @apply transition-transform duration-200 motion-reduce:transition-none;
}
.game-pill:hover .arrow {
  @apply translate-x-0.5;
}
</style>
