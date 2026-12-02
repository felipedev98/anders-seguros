<script setup lang="ts">
import { Plus, Search } from '@lucide/vue'

useHead({ title: 'Pólizas · Anders Seguros' })

const { busqueda, companiaId, pagina, porPagina, total, totalCartera, polizasPaginadas } = usePolizas()
const { companias } = useCompanias()

const colores = computed<Record<string, string>>(() =>
  Object.fromEntries(companias.value.map((compania, indice) => [compania.id, colorCompania(indice)])),
)

function abrirNuevaPoliza() {
  // TODO: abrir formulario de nueva póliza
}
</script>

<template>
  <AppPageHeader titulo="Pólizas">
    <template #acciones>
      <UiInput v-model="busqueda" name="busqueda" type="search" class="w-80" placeholder="N° Póliza, RUT, Cliente..."
        aria-label="Buscar pólizas por número, RUT, cliente o fecha">
        <template #icono>
          <Search />
        </template>
      </UiInput>
      <UiButton @click="abrirNuevaPoliza">
        <template #icono>
          <Plus />
        </template>
        Nueva Póliza
      </UiButton>
    </template>
  </AppPageHeader>

  <div class="px-10 py-10">
    <div class="mb-6 flex items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-slate-900">Cartera de pólizas</h2>
      <PolizasFiltroCompania v-model="companiaId" :companias="companias" :colores="colores" />
    </div>

    <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <PolizasTabla :polizas="polizasPaginadas" :colores="colores" :busqueda="busqueda" />
    </div>

    <div class="mt-6 flex items-center justify-between gap-4">
      <p class="text-sm text-slate-500">
        Mostrando {{ total }} de {{ totalCartera }} pólizas en cartera
      </p>
      <UiPagination v-model:pagina="pagina" v-model:por-pagina="porPagina" :total="total" />
    </div>
  </div>
</template>
