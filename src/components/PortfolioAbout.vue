<script setup lang="ts">
defineProps<{
  copy: {
    title: string
    lead: string
    profileAlt: string
    working: string
    topics: readonly { title: string; body: string }[]
    cv: string
    cvPending: string
  }
  location: string
  cvUrl?: string
}>()
</script>

<template>
  <section id="about" class="about-profile" aria-labelledby="about-title">
    <header class="about-intro">
      <h2 id="about-title">{{ copy.title }}</h2>
      <p class="about-lead">{{ copy.lead }}</p>
    </header>

    <figure class="about-profile-photo">
      <img class="about-portrait" src="/profile.png" alt="" width="1086" height="1448" loading="lazy" decoding="async" />
      <figcaption>
        <div class="about-byline">
          <strong>{{ copy.profileAlt }}</strong>
          <span>{{ location }}</span>
        </div>
        <a v-if="cvUrl" class="about-download" :href="cvUrl" download="CV_M_Rakan_Naufal.pdf">
          {{ copy.cv }}
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M8 2v8m-3-3 3 3 3-3M2.5 11v2.5h11V11" />
          </svg>
        </a>
        <span v-else>{{ copy.cvPending }}</span>
      </figcaption>
    </figure>

    <div class="about-story">
      <h3>{{ copy.working }}</h3>
      <details v-for="(topic, index) in copy.topics" :key="index" name="about-topics">
        <summary>{{ topic.title }}<span class="about-toggle" aria-hidden="true"></span></summary>
        <p>{{ topic.body }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.about-profile {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
  grid-template-areas: "photo intro" "photo story";
  align-content: start;
  align-items: start;
  gap: clamp(1.75rem, 3vw, 3rem) clamp(2.5rem, 6.5vw, 7rem);
  width: min(var(--content), 80rem);
  margin-inline: auto;
  padding-block: clamp(2.75rem, 6vw, 5.75rem) clamp(3.5rem, 8vw, 7rem);
  color: var(--text-strong);
}

.about-intro { grid-area: intro; }

.about-intro h2 {
  max-width: 19ch;
  font-size: clamp(2.5rem, 4.6vw, 4.65rem);
  font-weight: 730;
  letter-spacing: -0.04em;
  line-height: 1.01;
  text-wrap: balance;
}

.about-lead {
  max-width: 60ch;
  margin-top: clamp(1rem, 1.8vw, 1.625rem);
  color: var(--muted-strong);
  font-size: clamp(1.05rem, 1.4vw, 1.225rem);
  line-height: 1.55;
}

.about-profile-photo {
  grid-area: photo;
  min-width: 0;
  margin: 0;
}

.about-portrait {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 0.97;
  object-fit: cover;
  object-position: center top;
  background: var(--surface-muted);
}

.about-profile-photo figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-block: 1rem;
  border-bottom: 1px solid var(--line);
}

.about-byline { display: grid; gap: 0.15rem; }
.about-byline strong { font-size: 1.1rem; font-weight: 720; }
.about-byline span { font-size: 0.9rem; color: var(--muted-strong); }

.about-download {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 44px;
  font-size: 0.95rem;
  font-weight: 660;
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.about-story { grid-area: story; }
.about-story h3 {
  margin-bottom: 0.8rem;
  font-size: clamp(1.2rem, 2vw, 1.6rem);
  font-weight: 690;
  letter-spacing: -0.025em;
}

.about-story details { border-top: 1px solid var(--line); }
.about-story details:last-child { border-bottom: 1px solid var(--line); }
.about-story summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 48px;
  padding-block: 0.8rem;
  font-size: clamp(1rem, 1.3vw, 1.15rem);
  line-height: 1.35;
  font-weight: 580;
  list-style: none;
  cursor: pointer;
}
.about-story summary::-webkit-details-marker { display: none; }
.about-toggle {
  position: relative;
  flex: 0 0 1rem;
  height: 1rem;
  margin-inline-end: 0.25rem;
  color: var(--accent-deep);
}
.about-toggle::before, .about-toggle::after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 2px;
  margin: auto;
  background: currentColor;
  content: "";
}
.about-toggle::after { transform: rotate(90deg); }
details[open] .about-toggle::after { transform: none; }
.about-story p {
  max-width: 68ch;
  padding: 0.125rem 1.5rem 1.25rem 0;
  color: var(--muted-strong);
  line-height: 1.65;
}
.about-profile :focus-visible {
  outline: 2px solid var(--accent-deep);
  outline-offset: 2px;
}
@media (hover: hover) {
  .about-download:hover, .about-story summary:hover { color: var(--accent-deep); }
}
@media (prefers-reduced-motion: no-preference) {
  .about-toggle::after { transition: transform 180ms ease-out; }
}
@media (max-width: 760px) {
  .about-profile {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "intro" "photo" "story";
    gap: 1.75rem;
  }
  .about-profile-photo {
    display: grid;
    grid-template-columns: clamp(6.25rem, 25vw, 10rem) minmax(0, 1fr);
    gap: 1.25rem;
    align-items: center;
  }
  .about-profile-photo figcaption {
    align-items: start;
    flex-direction: column;
    gap: 0.25rem;
    padding-block: 0;
    border: 0;
  }
}
</style>
