<script setup lang="ts">
import { gsap } from 'gsap'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ language: 'en' | 'id'; contactHref: string }>()
const invitation = computed(() => props.language === 'id' ? 'Mari berkarya bersama.' : 'Let’s create something together.')
const emailLabel = computed(() => props.language === 'id' ? 'Kirim email' : 'Email me')
const stage = ref<HTMLElement | null>(null)
const segment = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
let resizeObserver: ResizeObserver | undefined
let intersectionObserver: IntersectionObserver | undefined
let media: gsap.MatchMedia | undefined
let tween: gsap.core.Tween | undefined
let width = 0
let phase = 0
let inView = false
let hovered = false
let focused = false

function syncPlayback() {
  tween?.paused(hovered || focused || !inView || document.hidden)
}

function updateHover(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  hovered = event.type === 'pointerenter'
  syncPlayback()
}

function updateFocus(isFocused: boolean) {
  focused = isFocused
  syncPlayback()
}

onMounted(() => {
  const container = stage.value
  const content = segment.value
  const row = track.value
  if (!container || !content || !row) return

  media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    inView = !('IntersectionObserver' in window)
    const refresh = () => {
      const newWidth = content.getBoundingClientRect().width
      if (!newWidth || newWidth === width) return
      tween?.kill()
      width = newWidth
      tween = gsap.fromTo(row, { x: 0 }, {
        x: -width,
        duration: width / 34,
        ease: 'none',
        repeat: -1,
        paused: true,
        onUpdate: () => { phase = tween?.progress() ?? phase },
      }).progress(phase)
      syncPlayback()
    }

    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(refresh)
      resizeObserver.observe(content)
      resizeObserver.observe(container)
    }
    if ('IntersectionObserver' in window) {
      intersectionObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting
        syncPlayback()
      })
      intersectionObserver.observe(container)
    }
    document.addEventListener('visibilitychange', syncPlayback)
    refresh()

    return () => {
      tween?.kill()
      tween = undefined
      width = 0
      gsap.set(row, { clearProps: 'transform' })
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
    }
  })
})

onBeforeUnmount(() => media?.revert())
</script>

<template>
  <div ref="stage" class="discipline-marquee" @pointerenter="updateHover" @pointerleave="updateHover">
    <a class="marquee-link" :href="contactHref" @focus="updateFocus(true)" @blur="updateFocus(false)">
      <span class="marquee-description">
        <span>{{ invitation }}</span>
        <span class="marquee-highlight">{{ emailLabel }}</span>
      </span>
      <div class="marquee-viewport" aria-hidden="true">
        <div ref="track" class="marquee-track">
          <div ref="segment" class="marquee-segment">
            <div v-for="copy in 2" :key="copy" class="marquee-phrase">
              <span>{{ invitation }}</span>
              <span class="marquee-highlight">{{ emailLabel }}</span>
            </div>
          </div>
          <div class="marquee-segment">
            <div v-for="copy in 2" :key="copy" class="marquee-phrase">
              <span>{{ invitation }}</span>
              <span class="marquee-highlight">{{ emailLabel }}</span>
            </div>
          </div>
        </div>
      </div>
    </a>
  </div>
</template>

<style scoped>
.discipline-marquee {
  --marquee-gap: clamp(0.75rem, 2.25vw, 2rem);
  --marquee-size: clamp(2.25rem, 5.1vw, 6rem);
  position: relative;
  padding-block: clamp(1.6rem, 4vw, 3.15rem);
  border-block: 1px solid var(--line);
  background: var(--bg);
  color: var(--text-strong);
}

.marquee-link {
  display: block;
  min-width: 0;
  min-height: 44px;
  color: inherit;
  text-decoration: none;
}

.marquee-link:hover .marquee-highlight {
  background: var(--accent-deep);
  color: var(--bg);
}

.marquee-link:focus-visible {
  outline: 2px solid var(--accent-deep);
  outline-offset: -2px;
}

.marquee-description {
  position: absolute;
  width: 1px;
  height: 1px;
  white-space: nowrap;
  overflow: hidden;
  clip-path: inset(50%);
}

.marquee-viewport {
  min-width: 0;
  overflow: hidden;
}

.marquee-track {
  display: flex;
  width: max-content;
  font-family: var(--portfolio-type);
  font-size: var(--marquee-size);
  font-weight: 790;
  letter-spacing: -0.04em;
  line-height: 1;
}

.marquee-segment,
.marquee-phrase {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--marquee-gap);
}

.marquee-segment {
  min-width: 100vw;
  justify-content: space-around;
  padding-inline-end: var(--marquee-gap);
  white-space: nowrap;
}

.marquee-highlight {
  padding: 0.04em 0.13em 0.087em;
  background: var(--text-strong);
  color: var(--bg);
  font-size: 0.84em;
}

@media (prefers-reduced-motion: reduce) {
  .marquee-viewport {
    display: none;
  }

  .marquee-description {
    position: static;
    width: var(--content);
    height: auto;
    margin-inline: auto;
    white-space: normal;
    overflow: visible;
    clip-path: none;
    font-size: clamp(1.55rem, 3.35vw, 3rem);
    font-weight: 700;
    line-height: 1.15;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.35em 0.5em;
  }
}
</style>
