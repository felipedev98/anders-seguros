<script setup lang="ts">
// ARCHIVO NUEVO: créalo en app/components/clientes/FichaModal.vue.
// En la página se usa como <ClientesFichaModal> (Nuxt une la carpeta y el nombre del archivo).
import { SquarePen, User } from '@lucide/vue'
import type { ClienteConEstado, PolizaDetalle } from '~/types'

// PASO 2: define las props cliente (ClienteConEstado) y polizas (PolizaDetalle[]).
//         Guárdalas en una constante `props`, porque las vas a usar en el computed del PASO 8.

const props = defineProps<{
  cliente: ClienteConEstado
  polizas: PolizaDetalle[]
}>()

// PASO 2: define el modelo `abierto` con defineModel<boolean>('abierto', { default: false }).

const abierto = defineModel<boolean>('abierto', { default: false })

// PASO 8: computed que cuente las pólizas cuyo estado NO es 'vencida'.

// PASO 8: computed con el texto: "1 Póliza Activa" si es una, o "N Pólizas Activas" si son varias.

const cantidadActivas = computed(
  () => props.polizas.filter((poliza) => poliza.estado !== 'vencida').length,
)

const textoActivas = computed(() =>
  cantidadActivas.value === 1
    ? '1 Póliza Activa'
    : `${cantidadActivas.value} Pólizas Activas`,
)


// PASO 6: función editar() que por ahora solo tiene el comentario
//         // TODO: modo edición del cliente (RF-02)

function editar() {

}

// PASO 10: función nuevaPoliza() que por ahora solo tiene
//          // TODO: abrir formulario de nueva póliza

function nuevaPoliza() {

}

</script>

<template>
  <!--
    PASO 3: usa UiModal con:
    - v-model:abierto="abierto"
    - el nombre completo del cliente como título
    - subtitulo "Ficha de Cliente Asegurado"
    - ancho "xl"
    - el icono User en el slot #icono
  -->

  <UiModal v-model:abierto="abierto" :titulo="`${cliente.nombres} ${cliente.apellidos}`"
    subtitulo="Ficha de Cliente Asegurado" ancho="xl">
    <template #icono>
      <User class="w-6 h-6" />
    </template>


    <!--
    PASO 4: una <section> con el título "Información del cliente" (un <h2>)
    y una lista de definiciones <dl> en dos columnas, sobre fondo slate-100 y bordes redondeados.
    Cada dato es un <div> con <dt> (la etiqueta) y <dd> (el valor).

    PASO 5: los tres datos:
    - RUT, con formatearRut
    - Email, o "Sin correo registrado" si es null
    - Teléfono, con formatearTelefono

    PASO 6: bajo el <dl>, un UiButton variant="secondary" de ancho completo,
    con el icono SquarePen y el texto "Editar Información", que llama a editar().
  -->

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

    <!--
    PASO 7: otra <section> con el título "Pólizas del cliente" (un <h2>)
    y una lista <ul> con un <li> por póliza (v-for). Cada una muestra:
    número de póliza, compañía, tipo, "Vence: dd-mm-aaaa" (formatearFecha) y <EstadoBadge>.

    PASO 8: a la derecha del título, el texto de pólizas activas.
    Muéstralo solo si el cliente tiene pólizas.

    PASO 9: si no hay pólizas, en vez de la lista muestra
    "Este cliente no tiene pólizas registradas."
  -->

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

    <!--
    PASO 10: en el slot #acciones del modal:
    - "Volver", variant="secondary", que cierra el modal (abierto = false)
    - "Nueva Póliza", primary, que llama a nuevaPoliza()
  -->

    <template #acciones>
      <UiButton variant="secondary" @click="abierto = false">Volver</UiButton>
      <UiButton variant="primary" @click="nuevaPoliza">Nueva Póliza</UiButton>
    </template>
  </UiModal>
</template>
