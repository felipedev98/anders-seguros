<script setup lang="ts">
import { ShieldCheck } from '@lucide/vue'

definePageMeta({ layout: 'auth' })
useHead({ title: 'Ingresar · Anders Seguros' })

const supabase = useSupabase()

const correo = ref('')
const contrasena = ref('')
const cargando = ref(false)
const error = ref('')

async function ingresar() {
  error.value = ''
  cargando.value = true

  const { error: fallo } = await supabase.auth.signInWithPassword({
    email: correo.value.trim(),
    password: contrasena.value,
  })

  cargando.value = false

  if (fallo) {
    error.value = 'Correo o contraseña incorrectos.'
    return
  }
  await navigateTo('/clientes')
}
</script>

<template>
  <div class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8">
    <div class="flex flex-col items-center text-center">
      <span class="flex size-12 items-center justify-center rounded-xl bg-blue-600 text-white">
        <ShieldCheck class="size-7" />
      </span>
      <h1 class="mt-4 text-xl font-bold text-slate-900">Anders Seguros</h1>
      <p class="text-sm text-slate-500">Agencia de Seguros Coyhaique</p>
    </div>

    <form class="mt-8 space-y-4" @submit.prevent="ingresar">
      <div>
        <label for="correo" class="mb-1.5 block text-sm font-medium text-slate-700">Correo</label>
        <UiInput id="correo" v-model="correo" type="email" autocomplete="email" placeholder="nombre@correo.cl"
          required />
      </div>
      <div>
        <label for="contrasena" class="mb-1.5 block text-sm font-medium text-slate-700">Contraseña</label>
        <UiInput id="contrasena" v-model="contrasena" type="password" autocomplete="current-password" required />
      </div>
      <p v-if="error" role="alert" class="text-sm text-red-600">{{ error }}</p>
      <UiButton type="submit" class="w-full" :disabled="cargando">
        {{ cargando ? 'Ingresando...' : 'Ingresar' }}
      </UiButton>
    </form>
  </div>
</template>
