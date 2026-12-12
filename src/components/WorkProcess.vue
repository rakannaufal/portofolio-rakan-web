<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WorkDiagram from './WorkDiagram.vue'

const props = defineProps<{
  title: string
  topics: readonly { title: string; body: string }[]
  language: 'en' | 'id'
}>()

const stage = ref<HTMLElement | null>(null)
const canvas = ref<HTMLElement | null>(null)
const active = ref(0)
const pinned = ref(false)
let pin: ScrollTrigger | undefined
let media: gsap.MatchMedia | undefined

const number = (value: number) => String(value).padStart(2, '0')
const topInset = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 96

function syncChapter(trigger: ScrollTrigger) {
  active.value = Math.min(props.topics.length - 1, Math.floor(trigger.progress * props.topics.length))
  stage.value?.style.setProperty('--read', String(trigger.progress))
}

function goToChapter(index: number) {
  if (!pin) return
  const middle = (index + 0.5) / props.topics.length
  window.scrollTo({ top: pin.start + (pin.end - pin.start) * middle, behavior: 'instant' })
  ScrollTrigger.update()
}

onMounted(() => {
  const el = stage.value
  const inner = canvas.value
  if (!el || !inner || props.topics.length < 2) return
  gsap.registerPlugin(ScrollTrigger)
  media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference) and (min-height: 600px)', () => {
    let frame = 0
    function clearPin() {
      pin?.kill()
      pin = undefined
      pinned.value = false
      active.value = 0
      el!.removeAttribute('data-scene')
      el!.style.removeProperty('--read')
    }
    function measure() {
      // Stack the chapters in one grid cell to measure the tallest translation.
      el!.setAttribute('data-scene', '')
      if (inner!.offsetHeight + topInset() > window.innerHeight) {
        clearPin()
        return
      }
      pinned.value = true
      if (pin) {
        pin.refresh()
        return
      }
      pin = ScrollTrigger.create({
        trigger: el,
        pin: el,
        start: () => 'top ' + topInset() + 'px',
        end: () => '+=' + Math.round(window.innerHeight * .68 * props.topics.length),
        onUpdate: syncChapter,
        onRefresh: syncChapter,
      })
    }
    function scheduleMeasure() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    measure()
    const stopWatching = watch(() => props.topics, scheduleMeasure, { flush: 'post' })
    const layoutObserver = new ResizeObserver(scheduleMeasure)
    const about = document.getElementById('about')
    if (about) layoutObserver.observe(about)
    window.addEventListener('resize', scheduleMeasure)
    document.fonts.addEventListener('loadingdone', scheduleMeasure)
    return () => {
      stopWatching()
      layoutObserver.disconnect()
      window.removeEventListener('resize', scheduleMeasure)
      document.fonts.removeEventListener('loadingdone', scheduleMeasure)
      cancelAnimationFrame(frame)
      clearPin()
    }
  }, el)
})

onBeforeUnmount(() => media?.revert())
</script>

<template>
  <section id="how-i-work" aria-labelledby="how-i-work-title">
    <div ref="stage" class="work-stage">
      <div ref="canvas" class="work-canvas">
        <header class="work-header">
          <h2 id="how-i-work-title">{{ title }}</h2>
          <a class="work-skip" href="#contributions">
            {{ language === 'id' ? 'Ke aktivitas GitHub' : 'Skip to GitHub activity' }}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2v11M3.5 8.5 8 13l4.5-4.5"/></svg>
          </a>
        </header>
        <div class="work-pages">
          <article v-for="(topic, index) in topics" :id="'work-topic-' + (index + 1)" :key="index"
            class="work-panel" :class="{ 'is-current': active === index }"
            :aria-labelledby="'work-title-' + index" :inert="pinned && active !== index">
            <div class="work-plate" aria-hidden="true">
              <div class="work-count"><strong>{{ number(index + 1) }}</strong><span>/ {{ number(topics.length) }}</span></div>
              <WorkDiagram :step="index" :language="language" />
            </div>
            <div class="work-copy">
              <h3 :id="'work-title-' + index">{{ topic.title }}</h3>
              <p>{{ topic.body }}</p>
            </div>
          </article>
        </div>
        <div class="work-navigation">
          <p class="work-hint">{{ language === 'id' ? 'Gulir atau pilih langkah' : 'Scroll or choose a step' }}</p>
          <div class="work-step-nav" role="group" :aria-label="title">
            <button v-for="(topic, index) in topics" :key="index" type="button"
              :aria-controls="'work-topic-' + (index + 1)" :aria-pressed="active === index"
              :aria-label="number(index + 1) + '. ' + topic.title" @click="goToChapter(index)">
              <span class="work-index">{{ number(index + 1) }}</span>
              <span class="work-nav-title">{{ topic.title }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#how-i-work { color: var(--text-strong); background: var(--surface-raised); }
.work-stage { --read: 0; background: var(--surface-raised); }
.work-canvas {
  display: flex;
  flex-direction: column;
  width: min(var(--content), 80rem);
  margin-inline: auto;
  padding-block: clamp(1.25rem, 3.2vh, 2.4rem);
}
.work-header {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid var(--line);
  padding-bottom: .85rem;
}
.work-header h2 {
  font-size: clamp(1.55rem, 2.7vw, 2.65rem);
  line-height: 1.05;
  letter-spacing: -.035em;
  font-weight: 690;
}
.work-skip {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  min-height: 44px;
  font-size: .875rem;
  color: var(--muted-strong);
  text-decoration: none;
}
.work-skip:hover { color: var(--text-strong); text-decoration: underline; text-underline-offset: .2em; }
.work-pages { display: grid; }
.work-panel {
  display: grid;
  grid-template-columns: minmax(0, .75fr) minmax(0, 1.38fr);
  align-items: center;
  gap: clamp(1.5rem, 6vw, 6rem);
  padding-block: clamp(1.5rem, 4vw, 4rem);
  border-bottom: 1px solid var(--line);
}
.work-plate { display: grid; gap: clamp(.8rem, 2vh, 1.5rem); }
.work-count {
  display: flex;
  align-items: baseline;
  gap: .65rem;
  color: var(--muted-strong);
  font-size: 1rem;
  font-variant-numeric: tabular-nums;
}
.work-count strong {
  color: var(--accent-deep);
  font-size: clamp(4rem, 7.6vw, 7.5rem);
  letter-spacing: -.04em;
  line-height: .88;
  font-weight: 630;
}
.work-plate svg { max-width: 24rem; }
.work-copy h3 {
  max-width: 16ch;
  font-size: clamp(2.55rem, 5.2vw, 5.5rem);
  font-weight: 730;
  line-height: 1;
  letter-spacing: -.04em;
  text-wrap: balance;
}
.work-copy p {
  margin-top: clamp(.9rem, 2vw, 1.6rem);
  max-width: 57ch;
  color: var(--muted-strong);
  font-size: clamp(1rem, 1.35vw, 1.22rem);
  line-height: 1.55;
}
.work-navigation { display: none; }
[data-scene] .work-canvas { min-height: min(46rem, calc(100svh - 7rem)); }
[data-scene] .work-header::after {
  position: absolute;
  content: '';
  inset: auto 0 -1px;
  height: 2px;
  background: var(--accent-deep);
  transform: scaleX(var(--read));
  transform-origin: left;
}
[data-scene] .work-pages { flex: 1; }
[data-scene] .work-panel { grid-area: 1 / 1; border: none; visibility: hidden; }
[data-scene] .work-panel.is-current { visibility: visible; }
[data-scene] .is-current .work-copy { animation: turn-page 320ms ease-out both; }
[data-scene] .is-current .work-plate svg { animation: trace-in 440ms ease-out both; }
@keyframes turn-page { from { opacity: .35; transform: translateY(.75rem); } }
@keyframes trace-in { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
[data-scene] .work-navigation { display: block; }
.work-hint { margin-bottom: .375rem; color: var(--muted-strong); font-size: .82rem; }
.work-step-nav { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(.4rem, 1.7vw, 1.75rem); }
.work-step-nav button {
  display: flex;
  align-items: baseline;
  gap: .55rem;
  padding: .8rem 0;
  min-height: 44px;
  border: 0;
  border-top: 2px solid var(--line);
  font: inherit;
  font-weight: 620;
  text-align: left;
  color: var(--muted-strong);
  background: transparent;
  cursor: pointer;
}
.work-step-nav button[aria-pressed="true"] { border-color: var(--accent-deep); color: var(--text-strong); }
.work-index { font-size: .82rem; font-variant-numeric: tabular-nums; }
button[aria-pressed="true"] .work-index { color: var(--accent-deep); }
.work-stage :focus-visible { outline: 2px solid var(--accent-deep); outline-offset: 3px; }
@media (max-width: 700px) {
  .work-canvas { padding-block: 1rem; }
  .work-header { gap: .5rem; padding-bottom: .5rem; }
  .work-skip { font-size: .79rem; }
  .work-panel { grid-template-columns: 1fr; align-content: center; gap: 1.2rem; padding-block: 1.5rem; }
  .work-plate { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
  .work-plate svg { width: min(58%, 14rem); }
  .work-count { gap: .35rem; font-size: .82rem; }
  .work-count strong { font-size: 3.7rem; }
  .work-copy h3 { font-size: clamp(2.25rem, 8.6vw, 3.15rem); }
  .work-nav-title { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .work-index { font-size: .96rem; }
}
</style>
