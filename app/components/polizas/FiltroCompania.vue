<script setup lang="ts">
// ARCHIVO NUEVO: créalo en app/components/polizas/FiltroCompania.vue.
// En la página se usa como <PolizasFiltroCompania v-model="companiaId" ...>.
import type { Compania } from '~/types'

// PASO 11: props companias (Compania[]) y colores (un objeto: id de compañía y clase de color).

// PASO 11: modelo de la compañía elegida con defineModel<string | null>({ default: null }).
//          null significa "Todas".

const props = defineProps<{
  companias: Compania[]
  colores: Record<string, string>
}>()

const seleccionada = defineModel<string | null>({ default: null })

// PASO 12: computed con las opciones a mostrar:
//          primero { id: null, nombre: 'Todas', color: 'bg-emerald-500' }
//          y después una por compañía, con su color (o 'bg-slate-400' si no tiene).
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
  <!--
    PASO 13: un contenedor con role="group" y aria-label="Filtrar por compañía",
    con borde, fondo blanco y bordes redondeados.

    PASO 12: dentro, un <button type="button"> por opción (v-for), con:
    - un punto de color (un <span> redondo de size-2 con la clase de color, aria-hidden="true")
    - el nombre de la opción
    - al hacer clic, deja esa opción como la elegida

    PASO 13: el botón elegido se ve distinto (fondo slate-100, texto slate-900)
    y lleva :aria-pressed="true"; los demás, aria-pressed en false.
  -->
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
