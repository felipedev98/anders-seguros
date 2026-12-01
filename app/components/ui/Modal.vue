<!--
  PASO 4: CÓDIGO DE APOYO. Copia este archivo tal cual en app/components/ui/Modal.vue.
  No tienes que escribirlo, pero sí entenderlo: en la revisión en clase te
  voy a pedir que expliques el watch con flush: 'post' y cómo se cierra al hacer clic fuera.
-->
<script setup lang="ts">
import { X } from '@lucide/vue'

// Uso:
// <UiModal v-model:abierto="mostrar" titulo="Título" subtitulo="Opcional">
//   <template #icono><User /></template>
//   Contenido
//   <template #acciones><UiButton @click="mostrar = false">Cerrar</UiButton></template>
// </UiModal>
//
// Se cierra con la X, con Esc o haciendo clic fuera del modal.

withDefaults(
  defineProps<{
    titulo: string
    subtitulo?: string
    ancho?: 'md' | 'lg' | 'xl'
  }>(),
  { ancho: 'lg' },
)

const abierto = defineModel<boolean>('abierto', { default: false })

const anchos = {
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
}

const dialogo = ref<HTMLDialogElement | null>(null)
const idTitulo = useId()

function sincronizar(valor: boolean) {
  const el = dialogo.value
  if (!el) return
  if (valor && !el.open) el.showModal()
  if (!valor && el.open) el.close()
}

// flush 'post': abrir después de renderizar el contenido, para que el foco inicial lo encuentre.
watch(abierto, sincronizar, { flush: 'post' })

onMounted(() => {
  sincronizar(abierto.value)

  // Navegadores sin soporte para closedby (Safari): cerrar al hacer clic fuera del modal.
  const el = dialogo.value
  if (!el || 'closedBy' in HTMLDialogElement.prototype) return

  const fuera = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }
  let presionadoFuera = false
  el.addEventListener('pointerdown', (e) => {
    presionadoFuera = fuera(e)
  })
  el.addEventListener('pointerup', (e) => {
    if (presionadoFuera && fuera(e)) el.close()
  })
})

function alCerrar() {
  abierto.value = false
}
</script>

<template>
  <dialog
    ref="dialogo"
    closedby="any"
    :aria-labelledby="idTitulo"
    class="m-auto w-[calc(100%-2rem)] overscroll-contain rounded-2xl bg-white p-0 text-slate-900 shadow-xl backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-slate-900/50"
    :class="anchos[ancho]"
    @close="alCerrar"
  >
    <div v-if="abierto" class="flex max-h-[calc(100dvh-4rem)] flex-col">
      <header class="flex items-start gap-4 px-6 pt-6 pb-4">
        <span
          v-if="$slots.icono"
          class="flex size-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 [&>svg]:size-6"
        >
          <slot name="icono" />
        </span>
        <div class="min-w-0 flex-1">
          <h1 :id="idTitulo" class="text-2xl font-bold text-slate-900">{{ titulo }}</h1>
          <p v-if="subtitulo" class="mt-0.5 text-slate-500">{{ subtitulo }}</p>
        </div>
        <button
          type="button"
          class="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
          aria-label="Cerrar"
          @click="abierto = false"
        >
          <X class="size-5" />
        </button>
      </header>

      <div class="min-h-0 flex-1 overflow-y-auto px-6" :class="$slots.acciones ? 'pb-2' : 'pb-6'">
        <slot />
      </div>

      <footer v-if="$slots.acciones" class="flex justify-end gap-3 px-6 pt-4 pb-6">
        <slot name="acciones" />
      </footer>
    </div>
  </dialog>
</template>
