<script setup lang="ts">
import type { Compania } from '~/types'

const props = defineProps<{
  companias: Compania[]
  colores: Record<string, string>
}>()

// null significa "Todas".
const seleccionada = defineModel<string | null>({ default: null })

const opciones = computed(() => [
  { id: null as string | null, nombre: 'Todas', color: 'bg-emerald-500' },
  ...props.companias.map((compania) => ({
    id: compania.id as string | null,
    nombre: compania.nombre,
    color: props.colores[compania.id] ?? 'bg-slate-400',
  })),
])
</script>

<template>
  <div role="group" aria-label="Filtrar por compañía"
    class="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
    <button v-for="opcion in opciones" :key="opcion.id ?? 'todas'" type="button"
      class="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors" :class="seleccionada === opcion.id
          ? 'bg-slate-100 text-slate-900'
          : 'text-slate-500 hover:text-slate-900'
        " :aria-pressed="seleccionada === opcion.id" @click="seleccionada = opcion.id">
      <span class="size-2 rounded-full" :class="opcion.color" aria-hidden="true" />
      {{ opcion.nombre }}
    </button>
  </div>
</template>
