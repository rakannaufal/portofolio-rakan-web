<script setup lang="ts">
import { nextTick, ref, watch } from "vue";

const props = defineProps<{
  film: { src: string; poster: string; duration: string; captions: string };
  title: string;
  labels: { play: string; unavailable: string; download: string };
  visible: boolean;
}>();

const isActive = ref(false);
const hasError = ref(false);
const player = ref<HTMLVideoElement | null>(null);

watch(() => props.visible, visible => {
  if (!visible) player.value?.pause();
});

async function playFilm() {
  isActive.value = true;
  await nextTick();
  if (!props.visible) return;
  player.value?.focus({ preventScroll: true });
  try {
    await player.value?.play();
  } catch (error) {
    // Native controls remain available if the browser blocks scripted playback.
    if (error instanceof DOMException && error.name === "NotSupportedError") {
      hasError.value = true;
    }
  }
}
</script>

<template>
  <div class="film-stage">
    <div class="film-frame">
      <button
        v-if="!isActive"
        class="film-trigger"
        type="button"
        :aria-label="`${props.labels.play}: ${props.title}`"
        @click="playFilm"
      >
        <img :src="props.film.poster" alt="" width="540" height="960" loading="lazy" />
        <span class="film-play">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M5 2.75 13 8l-8 5.25z" />
          </svg>
          {{ props.labels.play }}
        </span>
      </button>
      <video
        v-else
        ref="player"
        :src="props.film.src"
        :poster="props.film.poster"
        :aria-label="props.title"
        controls
        playsinline
        preload="none"
        @error="hasError = true"
      >
        <track kind="captions" :src="props.film.captions" srclang="id" label="Bahasa Indonesia" />
      </video>
    </div>
    <span v-if="!isActive" class="film-duration">{{ props.film.duration }}</span>
  </div>
  <p v-if="hasError" class="film-error" role="status">
    {{ props.labels.unavailable }}
    <a :href="props.film.src" target="_blank" rel="noreferrer">{{ props.labels.download }}</a>
  </p>
</template>

<style scoped>
.film-stage {
  position: relative;
  display: grid;
  place-items: center;
  height: var(--film-stage-height, clamp(17rem, 32vw, 24rem));
  aspect-ratio: var(--film-stage-ratio, auto);
  background: var(--film-stage-background, #2b1914);
}

.film-frame {
  position: relative;
  height: 100%;
  aspect-ratio: 9 / 16;
}

.film-trigger,
.film-frame video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.film-trigger {
  display: grid;
  place-items: center;
  border: 0;
  padding: 0;
  cursor: pointer;
  background: transparent;
}

.film-trigger img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.film-trigger:focus-visible,
.film-frame video:focus-visible {
  outline-offset: -4px;
}

.film-play,
.film-duration {
  pointer-events: none;
  position: absolute;
  border: 1px solid rgb(255 255 255 / 0.24);
  border-radius: var(--radius-pill);
  background: #2b1914;
  color: #fff6e8;
  font-weight: 700;
}

.film-play {
  bottom: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 44px;
  padding-inline: 0.8rem;
  font-size: 0.8rem;
  white-space: nowrap;
  transition: background-color 160ms ease, color 160ms ease;
}

.film-trigger:hover .film-play,
.film-trigger:focus-visible .film-play {
  background: #fff6e8;
  color: #2b1914;
}

.film-duration {
  right: 0.75rem;
  bottom: 0.75rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
}

.film-error {
  padding: 0.75rem 1.15rem 0;
  color: var(--muted-strong);
  font-size: 0.875rem;
}

.film-error a {
  text-decoration: underline;
}
</style>
