<script setup lang="ts">
// Shared shell for every playable lab.
withDefaults(defineProps<{ title: string; badge?: string }>(), { badge: '🧪 PLAY' })
</script>

<template>
  <section class="lab vp-raw" :aria-label="title">
    <header class="lab-head">
      <span class="lab-badge">{{ badge }}</span>
      <span class="lab-title">{{ title }}</span>
    </header>
    <div class="lab-body"><slot /></div>
  </section>
</template>
