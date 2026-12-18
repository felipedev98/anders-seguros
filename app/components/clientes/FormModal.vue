<script setup lang="ts">
import { UserPlus } from '@lucide/vue'
import type { NuevoCliente } from '~/types'

const props = defineProps<{
  existeRut: (rut: string) => boolean
}>()

const emit = defineEmits<{
  guardar: [cliente: NuevoCliente]
}>()

const abierto = defineModel<boolean>('abierto', { default: false })

const campos = ['nombres', 'apellidos', 'rut', 'telefono', 'email'] as const
type Campo = (typeof campos)[number]

const formulario = reactive<Record<Campo, string>>({
  nombres: '',
  apellidos: '',
  rut: '',
  telefono: '',
  email: '',
})
const errores = reactive<Partial<Record<Campo, string>>>({})

// Se pone en true al presionar Guardar.
const intentoGuardar = ref(false)

function validar(campo: Campo): string | undefined {
  const valor = formulario[campo].trim()

  switch (campo) {
    case 'nombres':
      return valor ? undefined : 'Ingresa los nombres'
    case 'apellidos':
      return valor ? undefined : 'Ingresa los apellidos'
    case 'rut':
      if (!valor) return 'Ingresa el RUT'
      if (!validarRut(valor)) return 'El RUT no es válido. Revisa el dígito verificador'
      if (props.existeRut(valor)) return 'Ya existe un cliente con este RUT'
      return undefined
    case 'telefono':
      if (!valor) return 'Ingresa el teléfono'
      if (!normalizarTelefono(valor)) return 'Ingresa un móvil chileno, por ejemplo 9 8172 4432'
      return undefined
    case 'email':
      if (valor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return 'El correo no es válido'
      return undefined
  }
}

function revisar(campo: Campo) {
  errores[campo] = validar(campo)
}

function alSalir(campo: Campo) {
  const valor = formulario[campo].trim()
  if (valor || intentoGuardar.value) revisar(campo)

  if (errores[campo] || !valor) return

  if (campo === 'rut') {
    formulario.rut = formatearRut(limpiarRut(valor))
  }
  if (campo === 'telefono') {
    const normalizado = normalizarTelefono(valor)
    if (normalizado) formulario.telefono = formatearTelefono(normalizado)
  }
}

function alEscribir(campo: Campo) {
  if (errores[campo]) revisar(campo)
}

function guardar() {
  intentoGuardar.value = true
  campos.forEach(revisar)

  const primerError = campos.find((campo) => errores[campo])
  if (primerError) {
    document.getElementById(`cliente-${primerError}`)?.focus()
    return
  }

  emit('guardar', {
    nombres: formulario.nombres.trim(),
    apellidos: formulario.apellidos.trim(),
    rut: limpiarRut(formulario.rut),
    telefono: normalizarTelefono(formulario.telefono) ?? '',
    email: formulario.email.trim() || null,
  })
  abierto.value = false
}

// Al abrir el modal, deja el formulario limpio.
watch(abierto, (valor) => {
  if (!valor) return
  campos.forEach((campo) => {
    formulario[campo] = ''
    delete errores[campo]
  })
  intentoGuardar.value = false
})
</script>

<template>
  <UiModal v-model:abierto="abierto" titulo="Agregar Cliente" subtitulo="Ingresa los datos del nuevo cliente">
    <template #icono>
      <UserPlus class="w-6 h-6" />
    </template>

    <form id="form-nuevo-cliente" novalidate class="grid gap-4 sm:grid-cols-2" @submit.prevent="guardar">
      <UiCampo id="cliente-nombres" etiqueta="Nombres" obligatorio :error="errores.nombres">
        <UiInput id="cliente-nombres" v-model="formulario.nombres" placeholder="Camila Andrea" autofocus
          :aria-invalid="errores.nombres ? true : undefined"
          :aria-describedby="errores.nombres ? 'cliente-nombres-error' : undefined" @blur="alSalir('nombres')"
          @input="alEscribir('nombres')" />
      </UiCampo>

      <UiCampo id="cliente-apellidos" etiqueta="Apellidos" obligatorio :error="errores.apellidos">
        <UiInput id="cliente-apellidos" v-model="formulario.apellidos" placeholder="Rojas Donoso"
          :aria-invalid="errores.apellidos ? true : undefined"
          :aria-describedby="errores.apellidos ? 'cliente-apellidos-error' : undefined" @blur="alSalir('apellidos')"
          @input="alEscribir('apellidos')" />
      </UiCampo>

      <UiCampo id="cliente-rut" etiqueta="RUT" obligatorio :error="errores.rut">
        <UiInput id="cliente-rut" v-model="formulario.rut" placeholder="12.345.678-9"
          :aria-invalid="errores.rut ? true : undefined"
          :aria-describedby="errores.rut ? 'cliente-rut-error' : undefined" @blur="alSalir('rut')"
          @input="alEscribir('rut')" />
      </UiCampo>

      <UiCampo id="cliente-telefono" etiqueta="Teléfono" obligatorio :error="errores.telefono">
        <UiInput id="cliente-telefono" v-model="formulario.telefono" type="tel" placeholder="+56 9 1234 5678"
          :aria-invalid="errores.telefono ? true : undefined"
          :aria-describedby="errores.telefono ? 'cliente-telefono-error' : undefined" @blur="alSalir('telefono')"
          @input="alEscribir('telefono')" />
      </UiCampo>

      <UiCampo id="cliente-email" etiqueta="Correo" :error="errores.email" class="sm:col-span-2">
        <UiInput id="cliente-email" v-model="formulario.email" type="email" placeholder="nombre@correo.cl"
          :aria-invalid="errores.email ? true : undefined"
          :aria-describedby="errores.email ? 'cliente-email-error' : undefined" @blur="alSalir('email')"
          @input="alEscribir('email')" />
      </UiCampo>
    </form>

    <p class="mt-4 text-sm text-slate-500">
      Los campos marcados con <span class="text-red-600" aria-hidden="true">*</span> son obligatorios.
    </p>

    <!-- form="form-nuevo-cliente" permite que Guardar envíe el formulario aunque esté fuera del <form>. -->
    <template #acciones>
      <UiButton variant="secondary" @click="abierto = false">Cancelar</UiButton>
      <UiButton type="submit" form="form-nuevo-cliente">Guardar</UiButton>
    </template>
  </UiModal>
</template>
