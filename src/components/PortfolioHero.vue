<script setup lang="ts">
defineProps<{
  copy: {
    headline: readonly string[]
    summary: string
    contact: string
  }
  portraitAlt: string
  cvLabel: string
  cvUrl?: string
}>()
</script>

<template>
  <section id="top" class="profile-hero" aria-labelledby="hero-title">
    <p class="profile-headline">{{ copy.headline.join(' ') }}</p>
    <div class="profile-stage">
      <h1 id="hero-title" class="profile-name rakan-wordmark" aria-label="M RAKAN NAUFAL">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <text x="500" y="95" text-anchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs">M RAKAN NAUFAL</text>
        </svg>
      </h1>
      <div class="profile-image">
        <img
          src="/profile.png"
          :alt="portraitAlt"
          width="1086"
          height="1448"
          fetchpriority="high"
          decoding="async"
        />
      </div>
    </div>
    <div class="profile-story">
      <p class="profile-summary">{{ copy.summary }}</p>
      <div class="profile-links">
        <a v-if="cvUrl" class="cv-link" :href="cvUrl" download>
          {{ cvLabel }}
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M8 2v8m-3-3 3 3 3-3M2.5 11v2.5h11V11" />
          </svg>
        </a>
        <a class="contact-link" href="#contact">{{ copy.contact }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.profile-hero {
  container-type: inline-size;
  width: min(112rem, calc(100% - clamp(1rem, 3.2vw, 3.5rem)));
  margin-inline: auto;
  padding-block: calc(84px + clamp(0.875rem, 2.8svh, 1.75rem)) clamp(1rem, 2.7svh, 1.5rem);
  text-align: center;
}

.profile-stage {
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  align-items: start;
  margin-top: clamp(1.125rem, min(4cqw, 4.6svh), 2.625rem);
}

.profile-stage::after {
  content: '';
  width: clamp(12rem, 54%, 45rem);
  max-width: 100%;
  height: 1px;
  background: var(--line);
}

.profile-name {
  grid-area: 1 / 1;
  position: relative;
  place-self: stretch;
  color: var(--text-strong);
}

.profile-name svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 96%;
  fill: currentColor;
}

.profile-name text {
  font-size: 140px;
  letter-spacing: -0.024em;
  word-spacing: 0.095em;
}

.profile-image {
  --portrait-height: clamp(12rem, min(36cqw, 47.5svh), 29rem);
  grid-area: 1 / 1;
  z-index: 1;
  margin-top: min(4.6cqw, 8.1svh);
  height: calc(var(--portrait-height) * 0.762);
  overflow: hidden;
  pointer-events: none;
}

.profile-image img {
  width: auto;
  height: var(--portrait-height);
  max-width: none;
}

.profile-headline {
  max-width: min(100%, 42rem);
  margin-inline: auto;
  color: var(--text-strong);
  font-size: clamp(1.5rem, min(2.86cqw, 4.8svh), 2.375rem);
  line-height: 1.015;
  font-weight: 575;
  letter-spacing: -0.044em;
  text-wrap: balance;
}

.profile-summary {
  margin: clamp(0.625rem, 1.6svh, 0.875rem) auto clamp(0.75rem, 2svh, 1.125rem);
  max-width: 36.25rem;
  color: var(--muted-strong);
  font-size: clamp(1rem, 1.44cqw, 1.1875rem);
  line-height: 1.4;
  letter-spacing: -0.015em;
}

.profile-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.3rem clamp(0.5rem, 2cqw, 1.5rem);
  font-weight: 670;
}

.profile-links a {
  display: inline-flex;
  align-items: center;
  min-height: 46px;
}

.cv-link {
  justify-content: space-between;
  gap: 1.3rem;
  padding: 0.7rem 1.25rem;
  border-radius: var(--radius-pill);
  background: var(--text-strong);
  color: var(--bg);
}

.contact-link { color: var(--text-strong); text-decoration: underline; text-underline-offset: 0.32em; }
.contact-link:hover { color: var(--accent-deep); }

@media (max-width: 767px) {
  .profile-hero { padding-top: calc(72px + clamp(1rem, 3.4svh, 1.875rem)); }
  .profile-headline { max-width: 24ch; }
  .profile-name svg { height: 78%; }
  .profile-summary { max-width: 32ch; }
  .cv-link { gap: 0.625rem; padding-inline: 1rem; }
}
</style>
