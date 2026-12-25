<script setup lang="ts">
// <Reflection id="02-trust" prompt="..." /> — a private note, saved only in this browser.
import { onMounted, ref, watch } from 'vue'
const props = defineProps<{ id: string; prompt: string }>()
const key = `gtl-note-${props.id}`
const text = ref('')
onMounted(() => {
  try {
    text.value = localStorage.getItem(key) ?? ''
  } catch {
    /* storage unavailable: the note just won't persist */
  }
  watch(text, (t) => {
    try {
      localStorage.setItem(key, t)
    } catch {
      /* ignore */
    }
  })
})
</script>

<template>
  <LabFrame title="Your turn" badge="✍️ REFLECT">
    <label>
      <p>{{ prompt }}</p>
      <textarea v-model="text" placeholder="Private: saved only in this browser." />
    </label>
  </LabFrame>
</template>
