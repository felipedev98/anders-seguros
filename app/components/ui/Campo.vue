<script setup lang="ts">
defineProps<{
  id: string
  etiqueta: string
  error?: string
  obligatorio?: boolean
}>()
</script>

<template>
  <div>
    <label :for="id">
      {{ etiqueta }}
      <span v-if="obligatorio" class="text-red-600" aria-hidden="true">*</span>
      <span v-else class="text-slate-400">(opcional)</span>
    </label>
    <slot />

    <p v-if="error" :id="`${id}-error`" class="text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>
