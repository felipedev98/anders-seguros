<script setup lang="ts">
import { SquarePen, User } from '@lucide/vue'
import type { ClienteConEstado, PolizaDetalle } from '~/types'

const props = defineProps<{
  cliente: ClienteConEstado
  polizas: PolizaDetalle[]
}>()

const abierto = defineModel<boolean>('abierto', { default: false })

const cantidadActivas = computed(
  () => props.polizas.filter((poliza) => poliza.estado !== 'vencida').length,
)

const textoActivas = computed(() =>
  cantidadActivas.value === 1
    ? '1 Póliza Activa'
    : `${cantidadActivas.value} Pólizas Activas`,
)

function editar() {
  // TODO: abrir formulario de edición
}

function nuevaPoliza() {
  // TODO: abrir formulario de nueva póliza
}
</script>

<template>
  <UiModal v-model:abierto="abierto" :titulo="`${cliente.nombres} ${cliente.apellidos}`"
    subtitulo="Ficha de Cliente Asegurado" ancho="xl">
    <template #icono>
      <User class="w-6 h-6" />
    </template>

    <section>
      <h2 class="mb-2 font-semibold">Información del cliente</h2>

      <dl class="grid grid-cols-2 gap-4 rounded-lg bg-slate-100 p-4">
        <div>
          <dt class="text-sm text-slate-500">RUT</dt>
          <dd>{{ formatearRut(props.cliente.rut) }}</dd>
        </div>
        <div>
          <dt class="text-sm text-slate-500">Email</dt>
          <dd class="break-all">{{ props.cliente.email ?? 'Sin correo registrado' }}</dd>
        </div>
        <div>
          <dt class="text-sm text-slate-500">Teléfono</dt>
          <dd>{{ formatearTelefono(props.cliente.telefono) }}</dd>
        </div>
      </dl>

      <UiButton variant="secondary" class="mt-3 w-full justify-center" @click="editar">
        <SquarePen class="size-4" />
        Editar Información
      </UiButton>
    </section>

    <section class="mt-6">
      <div class="mb-2 flex items-center justify-between">
        <h2 class="font-semibold">Pólizas del cliente</h2>
        <span v-if="polizas.length > 0" class="text-sm text-slate-500">
          {{ textoActivas }}
        </span>
      </div>

      <ul v-if="polizas.length > 0" class="space-y-2">
        <li v-for="poliza in polizas" :key="poliza.id"
          class="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-3">
          <div>
            <p class="font-medium">{{ poliza.numero_poliza }}</p>
            <p class="text-sm text-slate-500">
              {{ poliza.compania_nombre }} · {{ poliza.tipo }}
            </p>
            <p class="text-sm text-slate-500">
              Vence: {{ formatearFecha(poliza.fecha_vencimiento) }}
            </p>
          </div>
          <EstadoBadge :estado="poliza.estado" />
        </li>
      </ul>

      <p v-else class="text-sm text-slate-500">
        Este cliente no tiene pólizas registradas.
      </p>
    </section>

    <template #acciones>
      <UiButton variant="secondary" @click="abierto = false">Volver</UiButton>
      <UiButton variant="primary" @click="nuevaPoliza">Nueva Póliza</UiButton>
    </template>
  </UiModal>
</template>
