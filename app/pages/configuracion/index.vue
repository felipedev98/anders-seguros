<script setup lang="ts">
// ARCHIVO NUEVO: créalo en app/pages/configuracion/index.vue (queda en /configuracion).
useHead({ title: 'Configuración · Anders Seguros' })

// PASO 14: trae companias y actualizarPortal desde useCompanias().
const { companias, actualizarPortal } = useCompanias()
</script>

<template>
  <!-- PASO 13: AppPageHeader con el título "Configuración". -->

  <AppPageHeader titulo="Configuración" />

  <!--
    PASO 14: una tarjeta <section> (borde, fondo blanco, bordes redondeados, max-w-4xl) con:
    - un header con el título <h2> "Portales de pago" y la explicación
      "Accesos directos que aparecen en el menú lateral. Si una compañía cambia la dirección
      de su portal, actualízala aquí."
    - una lista <ul> con un <li> por compañía, que muestra ConfiguracionPortalFila
      y, en @guardar, llama a actualizarPortal con el id de la compañía y la dirección recibida
  -->

  <div class="px-10 py-10">
    <section class="max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <header class="border-b border-slate-200 px-6 py-5">
        <h2 class="text-lg font-semibold text-slate-900">Portales de pago</h2>
        <p class="mt-1 text-sm text-slate-500">
          Accesos directos que aparecen en el menú lateral. Si una compañía cambia la dirección
          de su portal, actualízala aquí.
        </p>
      </header>

      <ul class="divide-y divide-slate-200">
        <li v-for="compania in companias" :key="compania.id" class="px-6 py-4">
          <ConfiguracionPortalFila :compania="compania"
            @guardar="(direccion) => actualizarPortal(compania.id, direccion)" />
        </li>
      </ul>
    </section>
  </div>

</template>
