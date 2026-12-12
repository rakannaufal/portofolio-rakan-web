<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import { gsap } from "gsap";
import ProjectDetails from "./ProjectDetails.vue";
import ProjectFilm from "./ProjectFilm.vue";

interface Project {
  id: string;
  title: string;
  domain: string;
  problem?: string;
  solution: string;
  contribution: string;
  stack: readonly string[];
  demo: string;
  source: string;
  sourceVisible?: boolean;
  video?: string;
  film?: { src: string; poster: string; duration: string; captions: string };
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  mobileImage?: string;
  mobileImageAlt?: string;
  screenshots?: readonly { src: string; alt: string; caption: string }[];
}

const props = defineProps<{
  projects: readonly Project[];
  labels: {
    problem: string;
    solution: string;
    contribution: string;
    demo: string;
    source: string;
    video: string;
  };
  language: "en" | "id";
  title: string;
  body: string;
  githubUrl?: string;
  filmLabels: { play: string; unavailable: string; download: string };
  filmRole: string;
  filmTechniques: string;
}>();

const filters = [
  { id: "all", en: "All projects", idLabel: "Semua proyek" },
  { id: "commerce", en: "Commerce", idLabel: "Perdagangan", projects: ["seblakku", "mariles"] },
  { id: "web", en: "Web apps", idLabel: "Aplikasi web", projects: ["danarapi", "bantuin", "seblakku", "mariles", "jemuran", "undangan"] },
  { id: "sites", en: "Websites", idLabel: "Situs web", projects: ["khay", "zaustory", "hauhaubetta", "teza-caca"] },
  { id: "mobile", en: "iOS apps", idLabel: "Aplikasi iOS", projects: ["danarapi", "lunemira"] },
  { id: "ai", en: "Applied AI", idLabel: "AI terapan", projects: ["bantuin", "undangan"] },
  { id: "iot", en: "IoT", idLabel: "IoT", projects: ["jemuran"] },
  { id: "motion", en: "Motion Design", idLabel: "Motion Design", projects: ["dr67coffe", "khay-promo"] },
] as const;

type Filter = typeof filters[number]["id"];
const gallery = ref<HTMLElement | null>(null);
const selectedFilter = ref<Filter>("all");
const platformOptions = ["Web", "iOS"] as const;
const localizedDomains: Readonly<Record<string, string>> = {
  "Web Development": "Pengembangan web",
  "iOS Development": "Pengembangan iOS",
  "Fullstack & iOS Development": "Pengembangan fullstack dan iOS",
  "Internet of Things": "Internet of Things",
  "Artificial Intelligence": "Kecerdasan buatan",
};
const danaPlatform = ref<"Web" | "iOS">("Web");
const luneIndex = ref(0);
const activeProjects = computed(() => {
  const filter = filters.find(({ id }) => id === selectedFilter.value);
  return filter && "projects" in filter ? new Set<string>(filter.projects) : null;
});
const visibleCount = computed(() => props.projects.filter(({ id }) => !activeProjects.value || activeProjects.value.has(id)).length);

const animations = new Map<HTMLElement, gsap.core.Tween>();
let motionPreference: MediaQueryList | undefined;

function stopAnimation(target: HTMLElement) {
  animations.get(target)?.revert();
  animations.delete(target);
}

function resetAnimations() {
  for (const target of animations.keys()) stopAnimation(target);
}

function reveal(target: HTMLElement, direction: "x" | "y") {
  stopAnimation(target);
  if (!motionPreference?.matches) return;

  const tween = gsap.fromTo(target, { [direction]: direction === "x" ? 10 : -7, opacity: 0.55 }, {
    [direction]: 0,
    opacity: 1,
    duration: 0.34,
    ease: "power3.out",
    clearProps: "transform,opacity",
    onComplete: () => animations.delete(target),
  });
  animations.set(target, tween);
}

function onDetailToggle(event: Event) {
  if (!(event.target instanceof HTMLDetailsElement)) return;
  const content = event.target.querySelector<HTMLElement>(":scope > .case-details");
  if (!content) return;

  if (event.target.open) reveal(content, "y");
  else stopAnimation(content);
}

function animatePreview(event: MouseEvent) {
  const controlled = (event.currentTarget as HTMLButtonElement).getAttribute("aria-controls");
  const preview = document.getElementById(controlled ?? "");
  if (preview && gallery.value?.contains(preview)) reveal(preview, "x");
}

function selectPlatform(platform: typeof platformOptions[number], event: MouseEvent) {
  if (danaPlatform.value === platform) return;
  danaPlatform.value = platform;
  animatePreview(event);
}

function selectScreen(index: number, event: MouseEvent) {
  if (luneIndex.value === index) return;
  luneIndex.value = index;
  animatePreview(event);
}

function onFilmPlay(event: Event) {
  if (!(event.target instanceof HTMLVideoElement)) return;
  gallery.value?.querySelectorAll<HTMLVideoElement>(".gallery-film video").forEach(video => {
    if (video !== event.target && !video.paused) video.pause();
  });
}

async function openLinkedProject() {
  const target = location.hash.slice(1);
  if (target === "project-archive") {
    selectedFilter.value = "all";
    return;
  }
  const entry = document.getElementById(target === "motion" ? "project-dr67coffe" : target);
  if (!entry?.classList.contains("gallery-card") || !gallery.value?.contains(entry)) return;
  const isMotionLink = props.projects.some(project => project.id === entry.dataset.project && project.film);
  const wasHidden = entry.style.display === "none";
  if (isMotionLink) selectedFilter.value = "motion";
  else if (wasHidden) selectedFilter.value = "all";
  await nextTick();
  if (location.hash.slice(1) !== target) return;
  const disclosure = entry.querySelector("details");
  if (disclosure) disclosure.open = true;
  if (wasHidden || isMotionLink) entry.scrollIntoView();
}

onMounted(() => {
  motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
  motionPreference.addEventListener("change", resetAnimations);
  void openLinkedProject();
  window.addEventListener("hashchange", openLinkedProject);
});

onUnmounted(() => {
  window.removeEventListener("hashchange", openLinkedProject);
  motionPreference?.removeEventListener("change", resetAnimations);
  resetAnimations();
});
</script>

<template>
  <section id="projects" ref="gallery" class="portfolio-edit" aria-labelledby="projects-title"
    @toggle.capture="onDetailToggle" @play.capture="onFilmPlay">
    <header class="gallery-heading folio-inner">
      <h2 id="projects-title">{{ title }}</h2>
      <div class="gallery-intro">
        <p>{{ body }}</p>
        <a v-if="githubUrl" :href="githubUrl" target="_blank" rel="noreferrer">
          {{ language === "id" ? "Lihat GitHub" : "View GitHub" }}
          <span class="external-arrow" aria-hidden="true"></span>
        </a>
      </div>
    </header>

    <div class="gallery-filter-bar">
      <div class="gallery-filters folio-inner" role="group" :aria-label="language === 'id' ? 'Kategori proyek' : 'Project categories'">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          :aria-pressed="selectedFilter === filter.id"
          aria-controls="project-archive"
          @click="selectedFilter = filter.id"
        >{{ language === "id" ? filter.idLabel : filter.en }}</button>
      </div>
    </div>

    <p class="gallery-announcement" role="status">
      {{ language === "id" ? visibleCount + " proyek" : visibleCount + (visibleCount === 1 ? " project" : " projects") }}
    </p>

    <div id="project-archive" class="gallery-grid folio-inner">
      <article
        v-for="project in projects"
        v-show="!activeProjects || activeProjects.has(project.id)"
        :id="`project-${project.id}`"
        :key="project.id"
        class="gallery-card"
        :data-project="project.id"
        :aria-labelledby="`title-${project.id}`"
      >
        <div v-if="project.film" class="gallery-film">
          <ProjectFilm
            :film="project.film"
            :title="project.title"
            :labels="filmLabels"
            :visible="!activeProjects || activeProjects.has(project.id)"
          />
        </div>
        <div v-else class="gallery-art">
          <img
            v-if="project.image"
            :src="project.image"
            :alt="project.imageAlt"
            :width="project.imageWidth ?? 1800"
            :height="project.imageHeight ?? 969"
            class="gallery-website"
            loading="lazy"
            decoding="async"
          />
          <img
            v-if="project.mobileImage"
            class="gallery-phone"
            :src="project.mobileImage"
            :alt="project.mobileImageAlt"
            width="780"
            height="1688"
            loading="lazy"
            decoding="async"
          />
          <div v-if="project.screenshots" class="gallery-phone-lineup">
            <img v-for="screen in project.screenshots" :key="screen.src" :src="screen.src" :alt="screen.alt" width="780" height="1688" loading="lazy" decoding="async" />
          </div>
        </div>
        <div class="gallery-copy">
          <p class="gallery-category">{{ language === "id" ? localizedDomains[project.domain] ?? project.domain : project.domain }}</p>
          <h3 :id="`title-${project.id}`">{{ project.title }}</h3>
          <p class="gallery-summary">{{ project.solution }}</p>
          <ul class="gallery-stack" :aria-label="project.film ? filmTechniques : language === 'id' ? 'Teknologi proyek' : 'Project stack'">
            <li v-for="technology in project.stack" :key="technology">{{ technology }}</li>
          </ul>
        </div>
        <details class="gallery-notes">
          <summary>{{ language === "id" ? "Detail proyek" : "Project details" }}</summary>
          <ProjectDetails :project="project" :labels="labels" :film-role="project.film ? filmRole : undefined">
            <div v-if="project.mobileImage" class="detail-media">
              <div class="detail-options" role="group" :aria-label="language === 'id' ? 'Tampilan Danarapi' : 'Danarapi platform'">
                <button
                  v-for="platform in platformOptions"
                  :key="platform"
                  type="button"
                  :aria-pressed="danaPlatform === platform"
                  aria-controls="danarapi-preview"
                  @click="selectPlatform(platform, $event)"
                >{{ platform }}</button>
              </div>
              <figure id="danarapi-preview" class="detail-preview">
                <img v-if="danaPlatform === 'Web'" :src="project.image" :alt="project.imageAlt" width="1800" height="969" loading="lazy" decoding="async" />
                <img v-else :src="project.mobileImage" :alt="project.mobileImageAlt" class="detail-phone" width="780" height="1688" loading="lazy" decoding="async" />
              </figure>
            </div>
            <div v-else-if="project.screenshots?.length" class="detail-media">
              <div class="detail-options" role="group" :aria-label="language === 'id' ? 'Layar Lunemira' : 'Lunemira screens'">
                <button
                  v-for="(screen, index) in project.screenshots"
                  :key="screen.src"
                  type="button"
                  :aria-pressed="luneIndex === index"
                  aria-controls="lunemira-preview"
                  @click="selectScreen(index, $event)"
                >{{ screen.caption }}</button>
              </div>
              <figure v-if="project.screenshots[luneIndex]" id="lunemira-preview" class="detail-preview">
                <img :src="project.screenshots[luneIndex].src" :alt="project.screenshots[luneIndex].alt" class="detail-phone" width="780" height="1688" loading="lazy" decoding="async" />
              </figure>
            </div>
          </ProjectDetails>
        </details>
      </article>
    </div>
  </section>
</template>

<style scoped>
.portfolio-edit {
  padding: clamp(3.5rem, 7vw, 7rem) 0;
}

.gallery-heading {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  align-items: end;
  gap: 1.1rem 4rem;
  padding-bottom: clamp(1.7rem, 4.1vw, 3.75rem);
}

.gallery-heading h2 {
  font-size: clamp(2.65rem, 6.25vw, 6rem);
  font-weight: 725;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.gallery-intro p {
  max-width: 48ch;
  color: var(--ed-muted);
  line-height: 1.55;
}

.gallery-intro a {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  min-height: 44px;
  margin-top: 0.35rem;
  color: var(--ed-accent);
  font-weight: 700;
  text-decoration: none;
}

.gallery-intro a:hover {
  text-decoration: underline;
  text-underline-offset: 0.24em;
}

.external-arrow {
  position: relative;
  width: 0.75rem;
  height: 0.75rem;
  border-top: 1.5px solid currentColor;
  border-right: 1.5px solid currentColor;
}

.external-arrow::after {
  content: "";
  position: absolute;
  right: 0;
  top: -1px;
  width: 130%;
  height: 1.5px;
  background: currentColor;
  transform: rotate(-45deg);
  transform-origin: right center;
}

.gallery-filter-bar {
  border-block: 1px solid var(--ed-rule);
}

.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem clamp(0.35rem, 1.6vw, 1.55rem);
  padding-block: 0.55rem;
}

.gallery-filters button,
.detail-options button {
  min-height: 44px;
  padding: 0.35rem clamp(0.55rem, 1.3vw, 1rem);
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--ed-muted);
  font-size: 0.92rem;
  font-weight: 650;
  cursor: pointer;
}

.gallery-filters button[aria-pressed="true"] {
  color: var(--ed-paper);
  background: var(--ed-ink);
}

.gallery-filters button[aria-pressed="false"]:hover,
.detail-options button[aria-pressed="false"]:hover {
  background: var(--ed-surface);
  color: var(--ed-ink);
}

.gallery-announcement {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  column-gap: clamp(1rem, 2.5vw, 2rem);
  row-gap: clamp(1.3rem, 3.2vw, 3rem);
  margin-top: clamp(1.6rem, 3.6vw, 3.6rem);
}

.gallery-card {
  min-width: 0;
  padding-bottom: 0.55rem;
}

.gallery-art {
  --art-ground: #a7aec4;
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--ed-rule);
  border-radius: 9px;
  background: color-mix(in srgb, var(--ed-surface) 40%, var(--art-ground));
}

.gallery-film {
  --film-stage-height: auto;
  --film-stage-ratio: 16 / 9;
  border: 1px solid var(--ed-rule);
  border-radius: 9px;
  overflow: hidden;
}

[data-project="khay"] .gallery-art { --art-ground: #edcab3; }
[data-project="zaustory"] .gallery-art { --art-ground: #94a9c9; }
[data-project="bantuin"] .gallery-art { --art-ground: #adc3d6; }
[data-project="danarapi"] .gallery-art { --art-ground: #afc7a9; }
[data-project="lunemira"] .gallery-art { --art-ground: #cfacbe; }
[data-project="seblakku"] .gallery-art { --art-ground: #e1a785; }
[data-project="mariles"] .gallery-art { --art-ground: #abcabf; }
[data-project="jemuran"] .gallery-art { --art-ground: #a8bcd2; }
[data-project="undangan"] .gallery-art { --art-ground: #aaaecd; }
[data-project="teza-caca"] .gallery-art { --art-ground: #c8ba88; }
[data-project="khay-promo"] .gallery-film { --film-stage-background: #dcc7ae; }

.gallery-art img {
  display: block;
  height: auto;
  border-radius: 4px;
  box-shadow: 0 7px 20px #11111129;
}

.gallery-website {
  width: 86%;
}

[data-project="teza-caca"] .gallery-website {
  position: absolute;
  inset: 0;
  margin: auto;
  width: auto;
  height: 90%;
  object-fit: contain;
}

[data-project="danarapi"] .gallery-website {
  width: 76%;
  justify-self: start;
  margin-inline-start: 5%;
}

.gallery-phone {
  position: absolute;
  bottom: 5%;
  right: 5%;
  width: 20%;
}

.gallery-phone-lineup {
  display: flex;
  width: 72%;
  justify-content: center;
  align-items: end;
  gap: 5%;
}

.gallery-phone-lineup img {
  width: 26%;
  border-radius: 8% / 4%;
}

.gallery-phone-lineup img:first-child {
  width: 29%;
}

.gallery-copy {
  display: grid;
  gap: 0.65rem;
  margin-top: 0.95rem;
}

.gallery-category {
  color: var(--ed-accent);
  font-size: 0.84rem;
  font-weight: 700;
}

.gallery-copy h3 {
  font-size: clamp(1.18rem, 1.75vw, 1.68rem);
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.gallery-summary {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  color: var(--ed-muted);
  font-size: 0.94rem;
  line-height: 1.65;
}

.gallery-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0;
  margin: 0.2rem 0 0;
  list-style: none;
}

.gallery-stack li {
  padding: 0.2rem 0.42rem;
  border: 1px solid var(--ed-rule);
  border-radius: 4px;
  color: var(--ed-muted);
  font-size: 0.75rem;
}

.gallery-notes {
  margin-top: 0.4rem;
}

.gallery-notes summary {
  display: list-item;
  width: fit-content;
  min-height: 44px;
  padding-block: 0.7rem 0.55rem;
  color: var(--ed-ink);
  font-size: 0.86rem;
  font-weight: 650;
  cursor: pointer;
}

.gallery-notes summary::marker {
  color: var(--ed-accent);
}

.gallery-notes[open] {
  margin-bottom: 0.7rem;
}

.detail-media {
  margin-bottom: 0.85rem;
}

.detail-options {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem;
}

.detail-options button[aria-pressed="true"] {
  color: var(--ed-accent);
  border-color: var(--ed-accent);
}

.detail-preview {
  display: grid;
  place-items: center;
  margin: 0.65rem 0 0;
  min-height: clamp(8rem, 18vw, 11rem);
  padding: 0.5rem;
  border-radius: 6px;
  background: var(--ed-surface);
}

.detail-preview img {
  display: block;
  width: 100%;
  height: auto;
}

.detail-preview .detail-phone {
  width: min(100%, 9rem);
}

@media (max-width: 960px) {
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .gallery-heading,
  .gallery-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .gallery-filters {
    gap: 0.2rem;
  }

  .gallery-filters button {
    font-size: 0.79rem;
  }
}
</style>
