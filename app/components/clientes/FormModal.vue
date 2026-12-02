<script setup lang="ts">
// ARCHIVO NUEVO: créalo en app/components/clientes/FormModal.vue.
// En la página se usa como <ClientesFormModal>.
import { UserPlus } from '@lucide/vue'
import type { NuevoCliente } from '~/types'

// PASO 8: prop existeRut, una función que recibe un RUT (string) y devuelve boolean.
// PASO 8: evento guardar, que envía un NuevoCliente.
// PASO 8: modelo `abierto` con defineModel<boolean>('abierto', { default: false }).

const props = defineProps<{
  existeRut: (rut: string) => boolean
}>()

const emit = defineEmits<{
  guardar: [cliente: NuevoCliente]
}>()

const abierto = defineModel<boolean>('abierto', { default: false })

// PASO 9: lista de campos como constante: ['nombres', 'apellidos', 'rut', 'telefono', 'email'] as const
//         y un tipo Campo con esos nombres.
// PASO 9: `formulario`, un reactive con los cinco campos en texto vacío.
// PASO 9: `errores`, otro reactive donde cada campo puede tener un mensaje.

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

// PASO 10: `intentoGuardar`, un ref en false. Se pone en true al presionar Guardar.

const intentoGuardar = ref(false)

// PASO 11: función validar(campo) que devuelve el mensaje de error o undefined. Usa un switch:
//   - nombres:   obligatorio                                   "Ingresa los nombres"
//   - apellidos: obligatorio                                   "Ingresa los apellidos"
//   - rut:       obligatorio                                   "Ingresa el RUT"
//                válido con validarRut                         "El RUT no es válido. Revisa el dígito verificador"
//                no repetido con existeRut                     "Ya existe un cliente con este RUT"
//   - telefono:  obligatorio                                   "Ingresa el teléfono"
//                válido con normalizarTelefono                 "Ingresa un móvil chileno, por ejemplo 9 8172 4432"
//   - email:     opcional; si se escribe, con formato válido   "El correo no es válido"
// Tip: una función revisar(campo) que guarde el resultado en errores[campo] te ahorra repetir código.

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

// PASO 12: función alSalir(campo): valida el campo si tiene texto o si intentoGuardar es true.
// PASO 13: en alSalir, si el RUT es válido, muéstralo con formatearRut;
//          si el teléfono es válido, muéstralo con formatearTelefono (usando el valor normalizado).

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


// PASO 14: función alEscribir(campo): si el campo ya tenía error, vuelve a validarlo.

function alEscribir(campo: Campo) {
  if (errores[campo]) revisar(campo)
}

// PASO 15: función guardar():
//          - pone intentoGuardar en true y valida todos los campos
//          - si hay errores, mueve el foco al primer campo con error
//            (document.getElementById(`cliente-${campo}`)?.focus()) y termina
// PASO 16: si no hay errores:
//          - emite guardar con nombres y apellidos sin espacios extra, el RUT con limpiarRut,
//            el teléfono con normalizarTelefono y el email en null si quedó vacío
//          - cierra el modal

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

// PASO 17: un watch sobre `abierto` que, cuando se abre, limpia el formulario,
//          los errores e intentoGuardar.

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
  <!--
    PASO 18: UiModal con v-model:abierto, titulo "Agregar Cliente",
    subtitulo "Ingresa los datos del nuevo cliente" y el icono UserPlus en #icono.
  -->

  <UiModal v-model:abierto="abierto" titulo="Agregar Cliente" subtitulo="Ingresa los datos del nuevo cliente">
    <template #icono>
      <UserPlus class="w-6 h-6" />
    </template>

    <!--
    PASO 19: <form id="form-nuevo-cliente" novalidate> en dos columnas (grid sm:grid-cols-2),
    que al enviarse llame a guardar sin recargar la página (@submit.prevent).
    Un UiCampo con su UiInput por cada campo:
    - Nombres (obligatorio), placeholder "Camila Andrea"
    - Apellidos (obligatorio), placeholder "Rojas Donoso"
    - RUT (obligatorio), placeholder "12.345.678-9"
    - Teléfono (obligatorio), type="tel", placeholder "+56 9 1234 5678"
    - Correo (opcional), type="email", placeholder "nombre@correo.cl", ocupando las dos columnas

    PASO 20: cada UiInput lleva:
    - id="cliente-<campo>" (el mismo id que su UiCampo)
    - :aria-invalid (true solo si hay error)
    - :aria-describedby="cliente-<campo>-error" (solo si hay error)
    - @blur que llama a alSalir y @input que llama a alEscribir
    - autofocus solo en Nombres

    PASO 21: bajo el formulario, la nota
    "Los campos marcados con * son obligatorios." (el * en rojo y con aria-hidden="true").
  -->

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

    <!--
    PASO 22: en #acciones:
    - "Cancelar", variant="secondary", que cierra el modal
    - "Guardar", type="submit" y form="form-nuevo-cliente"
      (así el botón envía el formulario aunque esté fuera del <form>)
  -->

    <template #acciones>
      <UiButton variant="secondary" @click="abierto = false">Cancelar</UiButton>
      <UiButton type="submit" form="form-nuevo-cliente">Guardar</UiButton>
    </template>
  </UiModal>
</template>
