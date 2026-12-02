<script setup lang="ts">
// ARCHIVO NUEVO: créalo en app/components/configuracion/PortalFila.vue.
// En la página se usa como <ConfiguracionPortalFila>.
import { Check, SquareArrowOutUpRight } from '@lucide/vue'
import type { Compania } from '~/types'

// PASO 4: prop compania (Compania), guardada en `props`.

// PASO 4: evento guardar, que envía la dirección (string).

const props = defineProps<{
  compania: Compania
}>()

const emit = defineEmits<{
  guardar: [direccion: string]
}>()

// PASO 5: computed `actual`: la url_portal de la compañía, o texto vacío si es '#'
//         ('#' es el valor de un portal que todavía no tiene dirección).

const actual = computed(() =>
  props.compania.url_portal === '#' ? '' : (props.compania.url_portal ?? ''),
)

// PASO 6: refs `borrador` (parte con actual), `error` (texto vacío) y `guardado` (false),
//         más una variable para el temporizador del "Guardado".
// PASO 6: computed `urlBorrador` con normalizarUrl(borrador) y computed `cambiado`
//         (true si el borrador, sin espacios, es distinto de actual).
// PASO 6: un id para el campo: `portal-${props.compania.id}`.

const borrador = ref(actual.value)
const error = ref('')
const guardado = ref(false)
let temporizador: ReturnType<typeof setTimeout> | undefined

const urlBorrador = computed(() => normalizarUrl(borrador.value))
const cambiado = computed(() => borrador.value.trim() !== actual.value)
const idCampo = `portal-${props.compania.id}`

// PASO 9: función guardar(): si urlBorrador es null, pone en error
//         "Ingresa una dirección válida, por ejemplo https://www.sitio.cl" y termina.
// PASO 10: si es válida: limpia el error, reemplaza el borrador por la dirección normalizada,
//          emite guardar y muestra "Guardado" por 3 segundos (clearTimeout antes de cada setTimeout).

function guardar() {
  const direccion = urlBorrador.value
  if (!direccion) {
    error.value = 'Ingresa una dirección válida, por ejemplo https://www.sitio.cl'
    return
  }

  error.value = ''
  borrador.value = direccion
  emit('guardar', direccion)

  guardado.value = true
  clearTimeout(temporizador)
  temporizador = setTimeout(() => {
    guardado.value = false
  }, 3000)
}

// PASO 11: función alEscribir(): limpia el error y oculta "Guardado".

function alEscribir() {
  error.value = ''
  guardado.value = false
}
</script>

<template>
  <!--
    PASO 7: cada fila es su propio <form novalidate> que llama a guardar al enviarse (@submit.prevent).
    A la izquierda: un <label :for="idCampo"> con el nombre de la compañía y, si no tiene dirección,
    el aviso "Sin configurar" en ámbar (text-xs text-amber-600).

    Al centro: UiInput con :id, v-model="borrador", type="url", placeholder "https://www.sitio.cl",
    @input="alEscribir", y :aria-invalid / :aria-describedby cuando hay error.

    PASO 9: bajo el input, si hay error, un <p> rojo con id `${idCampo}-error`.
    PASO 10: si no hay error y se guardó, un <p> verde con role="status", el icono Check y "Guardado".

    PASO 12: a la derecha, el enlace "Probar" con el icono SquareArrowOutUpRight:
    - si urlBorrador es válida: un <a> con :href="urlBorrador", target="_blank" y rel="noopener noreferrer",
      con un texto oculto (sr-only) que diga que abre el portal en una pestaña nueva
    - si no: el mismo contenido en gris (text-slate-300) dentro de un <span> con aria-hidden="true"

    PASO 8: al lado, UiButton type="submit" "Guardar", deshabilitado si no hay cambios (:disabled="!cambiado").
  -->

  <form novalidate class="grid grid-cols-[14rem_1fr_auto_auto] items-start gap-4" @submit.prevent="guardar">
    <label :for="idCampo" class="pt-2 font-medium text-slate-900">
      {{ compania.nombre }}
      <span v-if="!actual" class="block text-xs font-normal text-amber-600">Sin configurar</span>
    </label>

    <div>
      <UiInput :id="idCampo" v-model="borrador" type="url" placeholder="https://www.sitio.cl"
        :aria-invalid="error ? true : undefined" :aria-describedby="error ? `${idCampo}-error` : undefined"
        @input="alEscribir" />

      <p v-if="error" :id="`${idCampo}-error`" class="mt-1 text-sm text-red-600">
        {{ error }}
      </p>

      <p v-else-if="guardado" role="status" class="mt-1 flex items-center gap-1 text-sm text-green-600">
        <Check class="size-4" />
        Guardado
      </p>
    </div>

    <a v-if="urlBorrador" :href="urlBorrador" target="_blank" rel="noopener noreferrer"
      class="flex items-center gap-1 pt-2 text-sm font-medium text-blue-600 hover:underline">
      Probar
      <SquareArrowOutUpRight class="size-4" />
      <span class="sr-only">(abre el portal en una pestaña nueva)</span>
    </a>
    <span v-else class="flex items-center gap-1 pt-2 text-sm font-medium text-slate-300" aria-hidden="true">
      Probar
      <SquareArrowOutUpRight class="size-4" />
    </span>

    <UiButton type="submit" :disabled="!cambiado">Guardar</UiButton>
  </form>
</template>
