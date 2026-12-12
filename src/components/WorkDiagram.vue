<script setup lang="ts">
defineProps<{ step: number; language: "en" | "id" }>();
</script>

<template>
  <svg class="work-diagram" viewBox="0 0 340 160" aria-hidden="true" focusable="false">
    <g v-if="step === 0">
      <path class="route alternate" d="M23 85h63c38 0 35 36 81 36h72"/>
      <path class="route accent" d="M23 85h63c38 0 35-43 81-43h72"/>
      <circle class="node" cx="23" cy="85" r="6"/>
      <circle class="stamp" cx="247" cy="42" r="13"/>
      <path class="route light" d="m241 42 4 4 8-9"/>
      <path class="route" d="m242 116 10 10m0-10-10 10"/>
      <text x="16" y="112">{{ language === 'id' ? 'Asumsi' : 'Assumption' }}</text>
      <text x="268" y="47">{{ language === 'id' ? 'Dipilih' : 'Selected' }}</text>
      <text x="268" y="126">{{ language === 'id' ? 'Ditolak' : 'Rejected' }}</text>
    </g>
    <g v-else-if="step === 1">
      <text x="16" y="20">{{ language === 'id' ? 'Masukan' : 'Feedback' }}</text>
      <path class="route" d="M19 44h16l5-8 8 17 7-9h26c48 0 45 40 85 40M19 84h23l5-12 8 21 6-9h105M19 124h14l4-6 8 13 5-7h31c48 0 45-40 85-40"/>
      <path class="route accent" d="M166 84h85"/>
      <circle class="node" cx="166" cy="84" r="7"/>
      <circle class="stamp" cx="254" cy="84" r="11"/>
      <text x="211" y="115">{{ language === 'id' ? 'Pola bersama' : 'Shared pattern' }}</text>
    </g>
    <g v-else-if="step === 2">
      <text x="15" y="114">{{ language === 'id' ? 'Arah tim' : 'Team direction' }}</text>
      <path class="route accent" d="M24 80h102c31 0 34-45 72-45h45m-117 45h117m-117 0c31 0 34 45 72 45h45"/>
      <circle class="stamp" cx="24" cy="80" r="9"/>
      <circle class="node" cx="126" cy="80" r="6"/>
      <g v-for="y in [35, 80, 125]" :key="y">
        <rect class="node" x="242" :y="y-5" width="10" height="10"/>
      </g>
      <text x="265" y="40">{{ language === 'id' ? 'Desain' : 'Design' }}</text>
      <text x="265" y="85">{{ language === 'id' ? 'Kode' : 'Code' }}</text>
      <text x="265" y="130">{{ language === 'id' ? 'Uji' : 'Test' }}</text>
    </g>
    <g v-else>
      <path class="route" d="M79 114a34 34 0 0 1 0-68h113m-8-6 8 6-8 6"/>
      <path class="route accent" d="M255 46a34 34 0 0 1 0 68H126m8 6-8-6 8-6"/>
      <circle class="node" cx="79" cy="46" r="6"/>
      <circle class="stamp" cx="255" cy="114" r="7"/>
      <text x="80" y="27" text-anchor="middle">{{ language === 'id' ? 'Coba' : 'Try' }}</text>
      <text x="225" y="51" text-anchor="middle">{{ language === 'id' ? 'Amati' : 'Observe' }}</text>
      <text x="251" y="143" text-anchor="middle">{{ language === 'id' ? 'Perbaiki' : 'Refine' }}</text>
    </g>
  </svg>
</template>

<style scoped>
.work-diagram { display: block; width: 100%; height: auto; color: var(--text-strong); }
text { fill: currentColor; font: 600 13px var(--portfolio-type, sans-serif); }
.route { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.alternate { stroke-dasharray: 3 5; }
.accent { stroke: var(--accent-deep); stroke-width: 3; }
.node { fill: var(--surface-raised); stroke: currentColor; stroke-width: 2; }
.stamp { fill: var(--accent-deep); }
.light { stroke: var(--surface-raised); }
</style>
