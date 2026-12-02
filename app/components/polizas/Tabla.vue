<script setup lang="ts">
// ARCHIVO NUEVO: créalo en app/components/polizas/Tabla.vue.
// Guía: copia la estructura de app/components/clientes/Tabla.vue (table-fixed, anchos por columna,
// encabezado slate-50, filas divididas y mensaje cuando no hay resultados).
import type { PolizaDetalle } from '~/types'

// PASO 14: props polizas (PolizaDetalle[]), colores (objeto id de compañía y clase) y busqueda (opcional).
defineProps<{
  polizas: PolizaDetalle[]
  colores: Record<string, string>
  busqueda?: string
}>()
</script>

<template>
  <!--
    PASO 15: tabla con estas columnas, en este orden:
    - Cliente: UiAvatar con el nombre + el nombre del cliente
    - N° Póliza
    - Compañía: punto de color (colores[poliza.compania_id], o bg-slate-400) + nombre de la compañía
    - Ramo: poliza.tipo (sin cortar el texto, "Accidentes Personales" debe leerse completo)
    - Vencimiento: formatearFecha
    - Estado: EstadoBadge

    PASO 16: si no hay pólizas, una fila que ocupe las 6 columnas (colspan="6") con:
    - «No se encontraron pólizas para "texto"» si hay búsqueda
    - "No hay pólizas para la compañía seleccionada" si no la hay
  -->
  <table class="w-full table-fixed text-left text-[15px]">
    <thead class="border-b border-slate-200 bg-slate-50 text-slate-600">
      <tr>
        <th scope="col" class="w-[24%] px-6 py-4 font-semibold">Cliente</th>
        <th scope="col" class="w-[14%] px-6 py-4 font-semibold">N° Póliza</th>
        <th scope="col" class="w-[17%] px-6 py-4 font-semibold">Compañía</th>
        <th scope="col" class="w-[20%] px-6 py-4 font-semibold">Ramo</th>
        <th scope="col" class="w-[13%] px-6 py-4 font-semibold">Vencimiento</th>
        <th scope="col" class="px-6 py-4 font-semibold">Estado</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200">
      <tr v-for="poliza in polizas" :key="poliza.id">
        <td class="px-6 py-4">
          <div class="flex items-center gap-3">
            <UiAvatar :nombre="poliza.cliente_nombre" />
            <span class="truncate font-medium text-slate-900">{{ poliza.cliente_nombre }}</span>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-slate-500">{{ poliza.numero_poliza }}</td>
        <td class="px-6 py-4">
          <div class="flex items-center gap-2">
            <span class="size-2 shrink-0 rounded-full" :class="colores[poliza.compania_id] ?? 'bg-slate-400'"
              aria-hidden="true" />
            <span class="truncate text-slate-500">{{ poliza.compania_nombre }}</span>
          </div>
        </td>
        <td class="px-6 py-4 text-slate-500">{{ poliza.tipo }}</td>
        <td class="px-6 py-4 whitespace-nowrap text-slate-500">{{ formatearFecha(poliza.fecha_vencimiento) }}</td>
        <td class="px-6 py-4">
          <EstadoBadge :estado="poliza.estado" />
        </td>
      </tr>

      <tr v-if="polizas.length === 0">
        <td colspan="6" class="px-6 py-12 text-center text-slate-500">
          <template v-if="busqueda">No se encontraron pólizas para «{{ busqueda }}»</template>
          <template v-else>No hay pólizas para la compañía seleccionada</template>
        </td>
      </tr>
    </tbody>
  </table>
</template>
