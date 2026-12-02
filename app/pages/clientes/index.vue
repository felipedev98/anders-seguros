<script setup lang="ts">
import { CircleCheck, Plus, Search } from '@lucide/vue'
import type { ClienteConEstado, NuevoCliente } from '~/types'

useHead({ title: 'Clientes · Anders Seguros' })

const { busqueda, pagina, porPagina, total, clientesPaginados, existeRut, agregarCliente } = useClientes()

const formularioAbierto = ref(false)
const aviso = ref('')
let temporizador: ReturnType<typeof setTimeout> | undefined

const { polizasDeCliente } = usePolizas()

const clienteSeleccionado = ref<ClienteConEstado | null>(null)
const fichaAbierta = ref(false)

const polizasSeleccionadas = computed(() =>
  clienteSeleccionado.value
    ? polizasDeCliente(clienteSeleccionado.value.id)
    : [],
)

function abrirNuevoCliente() {
  formularioAbierto.value = true
}
// TODO: abrir ClienteFormModal

function guardarCliente(datos: NuevoCliente) {
  const cliente = agregarCliente(datos)
  busqueda.value = ''
  pagina.value = 1
  aviso.value = `${cliente.nombres} ${cliente.apellidos} se agregó correctamente.`

  clearTimeout(temporizador)
  temporizador = setTimeout(() => {
    aviso.value = ''
  }, 5000)
}

function verCliente(cliente: ClienteConEstado) {
  clienteSeleccionado.value = cliente
  fichaAbierta.value = true
}
</script>

<template>
  <AppPageHeader titulo="Clientes">
    <template #acciones>
      <UiInput v-model="busqueda" name="busqueda" type="search" class="w-80" placeholder="Buscar por nombre, RUT..."
        aria-label="Buscar clientes por nombre o RUT">
        <template #icono>
          <Search />
        </template>
      </UiInput>
      <UiButton @click="abrirNuevoCliente">
        <template #icono>
          <Plus />
        </template>
        Agregar Cliente
      </UiButton>
    </template>
  </AppPageHeader>

  <div class="px-10 py-10">
    <div role="status">
      <p v-if="aviso"
        class="mb-6 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
        <CircleCheck class="size-5" />
        {{ aviso }}
      </p>
    </div>
    <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <ClientesTabla :clientes="clientesPaginados" :busqueda="busqueda" @seleccionar="verCliente" />
    </div>

    <div class="mt-6 flex justify-end">
      <UiPagination v-model:pagina="pagina" v-model:por-pagina="porPagina" :total="total" />
    </div>
  </div>

  <ClientesFichaModal v-if="clienteSeleccionado" v-model:abierto="fichaAbierta" :cliente="clienteSeleccionado"
    :polizas="polizasSeleccionadas" />

  <ClientesFormModal v-model:abierto="formularioAbierto" :existe-rut="existeRut" @guardar="guardarCliente" />
</template>
