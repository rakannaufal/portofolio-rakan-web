<script setup lang="ts">
defineProps<{
  project: {
    problem?: string;
    solution: string;
    contribution: string;
    demo: string;
    source: string;
    sourceVisible?: boolean;
    video?: string;
  };
  labels: {
    problem: string;
    solution: string;
    contribution: string;
    demo: string;
    source: string;
    video: string;
  };
  filmRole?: string;
}>();
</script>

<template>
  <div class="case-details">
    <slot />
    <dl>
      <div v-if="project.problem && !filmRole">
        <dt>{{ labels.problem }}</dt>
        <dd>{{ project.problem }}</dd>
      </div>
      <div v-if="!filmRole">
        <dt>{{ labels.solution }}</dt>
        <dd>{{ project.solution }}</dd>
      </div>
      <div>
        <dt>{{ filmRole || labels.contribution }}</dt>
        <dd>{{ project.contribution }}</dd>
      </div>
    </dl>
    <div v-if="project.demo || (project.source && project.sourceVisible !== false) || project.video" class="case-links">
      <a v-if="project.demo" :href="project.demo" target="_blank" rel="noreferrer">{{ labels.demo }}</a>
      <a v-if="project.source && project.sourceVisible !== false" :href="project.source" target="_blank" rel="noreferrer">{{ labels.source }}</a>
      <a v-if="project.video" :href="project.video" target="_blank" rel="noreferrer">{{ labels.video }}</a>
    </div>
  </div>
</template>

<style scoped>
.case-details dl {
  display: grid;
  gap: 0.85rem;
}

.case-details dt {
  color: var(--text-strong);
  font-size: 0.79rem;
  font-weight: 700;
}

.case-details dd {
  max-width: 65ch;
  margin: 0.18rem 0 0;
  color: var(--muted-strong);
  font-size: 0.91rem;
  line-height: 1.55;
}

.case-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.85rem;
}

.case-links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--text-strong);
  font-size: 0.84rem;
  font-weight: 650;
  text-decoration: underline;
  text-decoration-color: var(--accent-deep);
  text-underline-offset: 0.25em;
}

.case-links a:hover {
  text-decoration-thickness: 2px;
}
</style>
