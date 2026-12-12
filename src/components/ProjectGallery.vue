<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import { gsap } from "gsap";
import ProjectDetails from "./ProjectDetails.vue";
import ProjectFilm from "./ProjectFilm.vue";

interface Project {
  id: string;
  title: string;
  mobileTitle: string;
  mobileCaption: string;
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
const phoneLayout = window.matchMedia("(max-width: 600px)");
const isMobile = ref(phoneLayout.matches);
const pageSize = 4;
const page = ref(0);
const expanded = ref<string | null>(null);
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
const filteredProjects = computed(() => props.projects.filter(({ id }) => !activeProjects.value || activeProjects.value.has(id)));
const visibleCount = computed(() => filteredProjects.value.length);
const pageStart = computed(() => page.value * pageSize);
const entries = computed(() => isMobile.value
  ? filteredProjects.value.slice(pageStart.value, pageStart.value + pageSize)
  : props.projects);
const pageRange = computed(() => {
  const first = pageStart.value + 1;
  const last = pageStart.value + entries.value.length;
  const range = first === last ? String(last) : `${first}–${last}`;
  return props.language === "id" ? `${range} dari ${visibleCount.value} proyek` : `${range} of ${visibleCount.value} projects`;
});

function setFilter(filter: Filter) {
  selectedFilter.value = filter;
  page.value = 0;
  expanded.value = null;
}

function keepTriggerInView(trigger: HTMLButtonElement) {
  const top = trigger.getBoundingClientRect().top;
  const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
  if (top < headerBottom || top >= window.innerHeight) {
    trigger.scrollIntoView({ behavior: "instant", block: "start" });
  }
}

async function changePage(direction: number) {
  const next = page.value + direction;
  if (next < 0 || next * pageSize >= visibleCount.value) return;
  expanded.value = null;
  page.value = next;
  await nextTick();
  const first = gallery.value?.querySelector<HTMLButtonElement>(".mobile-project");
  if (first) {
    first.focus({ preventScroll: true });
    keepTriggerInView(first);
  }
}

async function toggleProject(id: string, event: MouseEvent) {
  const trigger = event.currentTarget as HTMLButtonElement;
  expanded.value = expanded.value === id ? null : id;
  await nextTick();
  keepTriggerInView(trigger);
  const panel = document.getElementById(`panel-${id}`);
  if (panel && expanded.value === id) reveal(panel, "y");
}

function onLayoutChange(event: MediaQueryListEvent) {
  isMobile.value = event.matches;
  expanded.value = null;
  void openLinkedProject();
}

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
    setFilter("all");
    return;
  }
  const anchor = target === "motion" ? "project-dr67coffe" : target;
  const project = props.projects.find(item => anchor === `project-${item.id}`);
  if (!project) return;
  const wasFiltered = activeProjects.value && !activeProjects.value.has(project.id);
  if (project.film) setFilter("motion");
  else if (wasFiltered) setFilter("all");
  if (isMobile.value) {
    page.value = Math.floor(filteredProjects.value.findIndex(item => item.id === project.id) / pageSize);
    expanded.value = project.id;
  }
  await nextTick();
  if (location.hash.slice(1) !== target) return;
  const entry = document.getElementById(`project-${project.id}`);
  const disclosure = entry?.querySelector("details");
  if (disclosure) disclosure.open = true;
  if (wasFiltered || project.film || isMobile.value) entry?.scrollIntoView({ behavior: "instant" });
}

onMounted(() => {
  motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
  motionPreference.addEventListener("change", resetAnimations);
  phoneLayout.addEventListener("change", onLayoutChange);
  void openLinkedProject();
  window.addEventListener("hashchange", openLinkedProject);
});

onUnmounted(() => {
  window.removeEventListener("hashchange", openLinkedProject);
  phoneLayout.removeEventListener("change", onLayoutChange);
  motionPreference?.removeEventListener("change", resetAnimations);
  resetAnimations();
});
</script>

<template>
  <section id="projects" ref="gallery" class="portfolio-edit" aria-labelledby="projects-title"
    @toggle.capture="onDetailToggle" @play.capture="onFilmPlay">
    <header class="gallery-heading folio-inner">
      <h2 id="projects-title">{{ title }}</h2>
      <div v-if="!isMobile" class="gallery-intro">
        <p>{{ body }}</p>
        <a v-if="githubUrl" :href="githubUrl" target="_blank" rel="noreferrer">
          {{ language === "id" ? "Lihat GitHub" : "View GitHub" }}
          <span class="external-arrow" aria-hidden="true"></span>
        </a>
      </div>
    </header>

    <div v-if="isMobile" class="mobile-toolbar folio-inner">
      <label class="mobile-filter">
        <select :value="selectedFilter" :aria-label="language === 'id' ? 'Kategori proyek' : 'Project category'"
          aria-controls="project-archive" @change="setFilter(($event.target as HTMLSelectElement).value as Filter)">
          <option v-for="filter in filters" :key="filter.id" :value="filter.id">
            {{ filter.id === 'all' ? (language === 'id' ? 'Semua kategori' : 'All categories') : (language === 'id' ? filter.idLabel : filter.en) }}
          </option>
        </select>
      </label>
      <a v-if="githubUrl" class="mobile-github" :href="githubUrl" target="_blank" rel="noreferrer">
        GitHub <span class="external-arrow" aria-hidden="true"></span>
      </a>
    </div>
    <div v-else class="gallery-filter-bar">
      <div class="gallery-filters folio-inner" role="group" :aria-label="language === 'id' ? 'Kategori proyek' : 'Project categories'">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          :aria-pressed="selectedFilter === filter.id"
          aria-controls="project-archive"
          @click="setFilter(filter.id)"
        >{{ language === "id" ? filter.idLabel : filter.en }}</button>
      </div>
    </div>

    <p class="gallery-announcement" role="status">
      {{ isMobile && visibleCount ? pageRange : language === "id" ? visibleCount + " proyek" : visibleCount + (visibleCount === 1 ? " project" : " projects") }}
    </p>

    <div id="project-archive" class="gallery-grid folio-inner">
      <article
        v-for="(project, index) in entries"
        v-show="!activeProjects || activeProjects.has(project.id)"
        :id="`project-${project.id}`"
        :key="project.id"
        class="gallery-card"
        :class="{ 'mobile-lead': isMobile && index === 0 }"
        :data-project="project.id"
        :aria-labelledby="`title-${project.id}`"
      >
        <h3 v-if="isMobile" class="mobile-heading">
          <button class="mobile-project" type="button" :aria-expanded="expanded === project.id"
            :aria-controls="`panel-${project.id}`" @click="toggleProject(project.id, $event)">
            <span class="mobile-thumb" :class="{ portrait: !!project.film || !!project.screenshots || (project.imageHeight ?? 0) > (project.imageWidth ?? 0) }">
              <img :src="project.image || project.film?.poster || project.screenshots?.[0]?.src"
                :alt="index === 0 && expanded === project.id ? project.imageAlt || '' : ''" loading="lazy" decoding="async" />
            </span>
            <span class="mobile-label">
              <span v-if="index === 0" class="mobile-kicker">{{ language === "id" ? "Proyek pilihan" : "Featured project" }}</span>
              <span :id="`title-${project.id}`" class="mobile-title">{{ project.mobileTitle }}</span>
              <span class="mobile-caption">{{ project.mobileCaption }}</span>
            </span>
            <span class="mobile-chevron" aria-hidden="true"></span>
          </button>
        </h3>
        <div :id="`panel-${project.id}`" :hidden="isMobile && expanded !== project.id" class="project-panel">
          <template v-if="!isMobile || expanded === project.id">
            <div v-if="project.film" class="gallery-film">
              <ProjectFilm
                :film="project.film"
                :title="project.title"
                :labels="filmLabels"
                :visible="!activeProjects || activeProjects.has(project.id)"
              />
            </div>
            <div v-else-if="!isMobile || index !== 0 || project.mobileImage || project.screenshots" class="gallery-art">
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
              <template v-if="!isMobile">
                <p class="gallery-category">{{ language === "id" ? localizedDomains[project.domain] ?? project.domain : project.domain }}</p>
                <h3 :id="`title-${project.id}`">{{ project.title }}</h3>
              </template>
              <p v-if="!isMobile || project.film" class="gallery-summary">{{ project.solution }}</p>
              <ul class="gallery-stack" :aria-label="project.film ? filmTechniques : language === 'id' ? 'Teknologi proyek' : 'Project stack'">
                <li v-for="technology in project.stack" :key="technology">{{ technology }}</li>
              </ul>
            </div>
            <component :is="isMobile ? 'div' : 'details'" class="gallery-notes">
              <summary v-if="!isMobile">{{ language === "id" ? "Detail proyek" : "Project details" }}</summary>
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
            </component>
          </template>
        </div>
      </article>
    </div>
    <nav v-if="isMobile && visibleCount > pageSize" class="project-pager folio-inner"
      :aria-label="language === 'id' ? 'Halaman proyek' : 'Project pages'">
      <span>{{ pageRange }}</span>
      <button type="button" :aria-label="language === 'id' ? 'Halaman sebelumnya' : 'Previous page'"
        aria-controls="project-archive" :disabled="page === 0" @click="changePage(-1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
      </button>
      <button type="button" :aria-label="language === 'id' ? 'Halaman berikutnya' : 'Next page'"
        aria-controls="project-archive" :disabled="pageStart + pageSize >= visibleCount" @click="changePage(1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
      </button>
    </nav>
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
  .portfolio-edit {
    padding-block: 1.4rem 2.5rem;
  }

  .gallery-heading,
  .gallery-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .gallery-heading { padding-bottom: 0.65rem; }
  .gallery-heading h2 {
    max-width: 13ch;
    font-size: clamp(2.5rem, 11.8vw, 3.2rem);
  }

  .mobile-toolbar,
  .project-pager {
    display: flex;
    align-items: center;
  }

  .mobile-toolbar {
    justify-content: space-between;
    gap: 0.75rem;
    border-bottom: 1px solid var(--ed-rule);
  }

  .mobile-filter { position: relative; min-width: 0; }
  .mobile-filter::after,
  .mobile-chevron {
    width: 0.46rem;
    height: 0.46rem;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
  }

  .mobile-filter::after {
    content: "";
    position: absolute;
    right: 4px;
    top: 45%;
    transform: translateY(-50%) rotate(45deg);
    pointer-events: none;
  }

  .mobile-filter select {
    appearance: none;
    max-width: 100%;
    min-height: 44px;
    padding: 0 1.15rem 0 0;
    border: 0;
    background: var(--ed-paper);
    color: var(--ed-ink);
    font: inherit;
    font-size: 0.875rem;
    font-weight: 650;
    cursor: pointer;
  }

  .mobile-github {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: 0.45rem;
    color: var(--ed-muted);
    font-size: 0.85rem;
    font-weight: 650;
    text-decoration: none;
  }
  .mobile-github .external-arrow { width: 0.6rem; height: 0.6rem; }

  .gallery-grid { margin-top: 0.8rem; gap: 0; }
  .gallery-card { padding: 0; border-bottom: 1px solid var(--ed-rule); }
  .mobile-heading { margin: 0; }
  .mobile-project {
    display: grid;
    grid-template-columns: clamp(3.5rem, 18vw, 4.75rem) minmax(0, 1fr) 0.75rem;
    align-items: center;
    gap: 0 0.8rem;
    width: 100%;
    min-height: 64px;
    padding: 0.55rem 0;
    border: 0;
    color: var(--ed-ink);
    background: transparent;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }
  .mobile-thumb {
    display: block;
    aspect-ratio: 1.5;
    overflow: hidden;
    border-radius: 4px;
    background: var(--ed-surface);
  }
  .mobile-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
  [data-project="zaustory"] .mobile-thumb img { object-position: 80% center; }
  .mobile-label { display: grid; gap: 0.15rem; overflow-wrap: anywhere; }
  .mobile-title { font-size: 1.13rem; font-weight: 730; letter-spacing: -0.025em; line-height: 1.12; }
  .mobile-caption { color: var(--ed-muted); font-size: 0.84rem; font-weight: 450; line-height: 1.35; }
  .mobile-chevron { justify-self: center; color: var(--ed-muted); transform: rotate(-45deg); }
  .mobile-project[aria-expanded="true"] .mobile-chevron { color: var(--ed-accent); transform: rotate(45deg); }

  .mobile-lead .mobile-project {
    grid-template-columns: minmax(0, 1fr) 0.75rem;
    row-gap: 0.6rem;
    padding: 0 0 0.85rem;
  }
  .mobile-lead .mobile-thumb {
    grid-column: 1 / -1;
    width: 100%;
    aspect-ratio: 2.25;
  }
  .mobile-lead .mobile-title { font-size: 1.7rem; letter-spacing: -0.035em; }
  .mobile-kicker { font-size: 0.75rem; line-height: 1.2; font-weight: 700; color: var(--ed-accent); }
  .mobile-lead .portrait img,
  .mobile-lead .mobile-project[aria-expanded="true"] .mobile-thumb img { object-fit: contain; }
  .mobile-lead:has(.gallery-film) .mobile-thumb { display: none; }

  .project-panel:not([hidden]) { padding-bottom: 1rem; }
  .gallery-copy { gap: 0.55rem; margin-top: 0.6rem; }
  .gallery-summary { display: block; }
  .gallery-notes { margin-top: 0.8rem; }
  .project-pager { gap: 0.25rem; padding-top: 0.35rem; }
  .project-pager span {
    margin-right: auto;
    color: var(--ed-muted);
    font-size: 0.84rem;
    font-variant-numeric: tabular-nums;
  }
  .project-pager button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    color: var(--ed-ink);
    background: transparent;
    border: 0;
    cursor: pointer;
  }
  .project-pager button:disabled { opacity: 0.28; cursor: default; }
  .project-pager button:active:not(:disabled),
  .mobile-project:active .mobile-title { color: var(--ed-accent); }
  .project-pager svg {
    width: 1.25rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.65;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
}
</style>
