<script setup lang="ts">
import { computed } from 'vue'

type Technology = { name: string; nameId?: string } & (
  | { icon: string; color: string }
  | { mark: string }
)

type Category = {
  id: string
  title: { en: string; id: string }
  items: readonly Technology[]
}

const props = defineProps<{ language: 'en' | 'id' }>()

const categories: readonly Category[] = [
  {
    id: 'languages',
    title: { en: 'Languages & web', id: 'Bahasa & web' },
    items: [
      { name: 'JavaScript', mark: 'JS' },
      { name: 'TypeScript', icon: 'typescript', color: '#3178C6' },
      { name: 'Python', icon: 'python', color: '#3776AB' },
      { name: 'HTML', icon: 'html5', color: '#E34F26' },
      { name: 'CSS', icon: 'css', color: '#663399' },
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Frontend', id: 'Frontend' },
    items: [
      { name: 'Vue.js', mark: 'Vue' },
      { name: 'React', icon: 'react', color: '#61DAFB' },
      { name: 'Next.js', icon: 'nextdotjs', color: '#000000' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', color: '#06B6D4' },
      { name: 'Vite', icon: 'vite', color: '#646CFF' },
      { name: 'Pinia', icon: 'pinia', color: '#FFD859' },
      { name: 'Vue Router', mark: 'VR' },
      { name: 'Three.js', icon: 'threedotjs', color: '#000000' },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend', id: 'Backend' },
    items: [
      { name: 'Node.js', icon: 'nodedotjs', color: '#5FA04E' },
      { name: 'Flask', icon: 'flask', color: '#3BABC3' },
      { name: 'Midtrans', mark: 'Mt' },
    ],
  },
  {
    id: 'data',
    title: { en: 'Data & storage', id: 'Data & penyimpanan' },
    items: [
      { name: 'Supabase', icon: 'supabase', color: '#3FCF8E' },
      { name: 'PostgreSQL', icon: 'postgresql', color: '#4169E1' },
      { name: 'Prisma', icon: 'prisma', color: '#2D3748' },
    ],
  },
  {
    id: 'mobile',
    title: { en: 'Native iOS', id: 'iOS native' },
    items: [
      { name: 'SwiftUI', icon: 'swift', color: '#F05138' },
      { name: 'SwiftData', mark: 'SD' },
      { name: 'WidgetKit', mark: 'WK' },
    ],
  },
  {
    id: 'ai',
    title: { en: 'AI agents', id: 'Agen AI' },
    items: [
      { name: 'Codex', mark: 'Cx' },
      { name: 'Claude Code', icon: 'claude', color: '#D97757' },
      { name: 'Copilot cloud agent', mark: 'GH' },
      { name: 'Gemini CLI', icon: 'googlegemini', color: '#8E75B2' },
      { name: 'OpenCode', mark: 'OC' },
      { name: 'Hermes Agent', mark: 'HA' },
    ],
  },
  {
    id: 'motion',
    title: { en: 'Motion & creative practice', id: 'Motion & praktik kreatif' },
    items: [
      { name: 'Motion Graphics', nameId: 'Grafis gerak', mark: 'MG' },
      { name: 'Brand Films', nameId: 'Film merek', mark: 'BF' },
      { name: 'GSAP', icon: 'gsap', color: '#0AE448' },
    ],
  },
  {
    id: 'iot',
    title: { en: 'Embedded & IoT', id: 'Embedded & IoT' },
    items: [
      { name: 'ESP32', icon: 'espressif', color: '#E7352C' },
      { name: 'Embedded C', icon: 'c', color: '#A8B9CC' },
      { name: 'WebSocket', mark: 'WS' },
    ],
  },
  {
    id: 'workflow',
    title: { en: 'Workflow & tools', id: 'Alur kerja & alat' },
    items: [
      { name: 'Git', icon: 'git', color: '#F05032' },
      { name: '9Router', mark: '9R' },
      { name: 'Vercel Analytics', icon: 'vercel', color: '#000000' },
    ],
  },
]

const numbers = computed(() => new Intl.NumberFormat(props.language))
</script>

<template>
  <section id="stack" class="portfolio-edit tech-index" aria-labelledby="stack-title">
    <div class="folio-inner">
      <header class="tech-header">
        <h2 id="stack-title" class="tech-heading">
          {{ language === 'id' ? 'Teknologi yang saya gunakan.' : 'The tools I work with.' }}
        </h2>
      </header>

      <div class="tech-catalog">
        <section
          v-for="category in categories"
          :key="category.id"
          class="tech-row"
          :aria-labelledby="`tech-${category.id}-title`"
        >
          <div class="tech-row-heading">
            <h3 :id="`tech-${category.id}-title`">{{ category.title[language] }}</h3>
            <p>{{ numbers.format(category.items.length) }} {{ language === 'id' ? 'item' : 'items' }}</p>
          </div>
          <ul class="tech-items">
            <li v-for="item in category.items" :key="item.name" class="tech-item">
              <span v-if="'icon' in item" class="tech-mark tech-logo" :style="{ '--tech-logo': `url(/icons/tech/${item.icon}.svg)`, '--tech-brand': item.color }" aria-hidden="true"></span>
              <span v-else class="tech-mark" aria-hidden="true">{{ item.mark }}</span>
              <span>{{ language === 'id' ? item.nameId ?? item.name : item.name }}</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tech-index {
  padding-block: clamp(2.5rem, 6vw, 5.75rem);
  border-block: 1px solid var(--ed-rule);
}

.tech-header {
  margin-block-end: clamp(1.75rem, 4.5vw, 3.5rem);
}

.tech-heading {
  max-inline-size: min(18ch, 100%);
  font-size: clamp(2.85rem, 7vw, 6rem);
  font-weight: 725;
  line-height: 1.01;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.tech-catalog { border-block-end: 1px solid var(--ed-rule); }

.tech-row {
  display: grid;
  grid-template-columns: minmax(9rem, 0.94fr) minmax(0, 3.06fr);
  gap: 0.85rem clamp(1rem, 5vw, 4rem);
  align-items: center;
  padding-block: clamp(1.15rem, 2.5vw, 1.95rem);
  border-block-start: 1px solid var(--ed-rule);
}

.tech-row-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.2rem 0.7rem;
}

.tech-row-heading h3 {
  font-size: clamp(1.03rem, 1.8vw, 1.45rem);
  font-weight: 720;
  line-height: 1.2;
  text-wrap: balance;
}

.tech-row-heading p {
  color: var(--ed-accent);
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  font-weight: 650;
}

.tech-items {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.6rem clamp(0.5rem, 2vw, 1.6rem);
  min-inline-size: 0;
}

.tech-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-inline-size: 0;
  min-block-size: 2rem;
  font-size: clamp(0.79rem, 1.2vw, 0.98rem);
  font-weight: 510;
  line-height: 1.28;
  overflow-wrap: anywhere;
}

.tech-mark {
  position: relative;
  display: grid;
  place-items: center;
  flex: 0 0 1.6rem;
  block-size: 1.6rem;
  border: 1px solid var(--ed-rule);
  border-radius: 0.24rem;
  background: var(--ed-surface);
  color: var(--ed-ink);
  font-size: 0.61rem;
  font-weight: 750;
  line-height: 1;
  letter-spacing: 0;
}

.tech-logo {
  background: #f3f5f4;
}

.tech-logo::after {
  position: absolute;
  inset: 0;
  background: var(--tech-brand);
  background: color-mix(in srgb, var(--tech-brand) 75%, #111);
  -webkit-mask: var(--tech-logo) center / 1rem no-repeat;
  mask: var(--tech-logo) center / 1rem no-repeat;
  content: '';
}

@media (max-width: 880px) {
  .tech-items { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 620px) {
  .tech-row { grid-template-columns: minmax(0, 1fr); }
  .tech-row-heading { justify-content: space-between; }
  .tech-items { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
