<script setup lang="ts">
import { Check, SquareArrowOutUpRight } from '@lucide/vue'
import type { Compania } from '~/types'

const props = defineProps<{
  compania: Compania
}>()

const emit = defineEmits<{
  guardar: [direccion: string]
}>()

// '#' es el valor de un portal que todavía no tiene dirección.
const actual = computed(() =>
  props.compania.url_portal === '#' ? '' : (props.compania.url_portal ?? ''),
)

const borrador = ref(actual.value)
const error = ref('')
const guardado = ref(false)
let temporizador: ReturnType<typeof setTimeout> | undefined

const urlBorrador = computed(() => normalizarUrl(borrador.value))
const cambiado = computed(() => borrador.value.trim() !== actual.value)
const idCampo = `portal-${props.compania.id}`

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

function alEscribir() {
  error.value = ''
  guardado.value = false
}
</script>

<template>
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
