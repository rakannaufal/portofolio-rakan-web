<script setup lang="ts">
defineProps<{
  copy: {
    title: string
    lead: string
    profileAlt: string
    working: string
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
      <a class="about-work-link" href="#how-i-work">
        {{ copy.working }}
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2v11m-5-5 5 5 5-5"/></svg>
      </a>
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

  </section>
</template>

<style scoped>
.about-profile {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
  grid-template-areas: "photo intro";
  align-content: start;
  align-items: start;
  gap: clamp(1.75rem, 3vw, 3rem) clamp(2.5rem, 6.5vw, 7rem);
  width: min(var(--content), 80rem);
  margin-inline: auto;
  padding-block: clamp(2.75rem, 6vw, 5.75rem) clamp(3.5rem, 8vw, 7rem);
  color: var(--text-strong);
}

.about-intro { grid-area: intro; align-self: center; }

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

.about-work-link {
  display: inline-flex;
  align-items: center;
  gap: .55rem;
  min-height: 44px;
  margin-top: .75rem;
  color: var(--accent-deep);
  font-weight: 670;
}
.about-profile :focus-visible {
  outline: 2px solid var(--accent-deep);
  outline-offset: 2px;
}
@media (hover: hover) {
  .about-download:hover, .about-work-link:hover { color: var(--accent-deep); text-decoration: underline; }
}
@media (max-width: 760px) {
  .about-profile {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "intro" "photo";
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
