<script setup lang="ts">
import { LogOut, Settings } from '@lucide/vue'

const supabase = useSupabase()
const sesion = useState<{ email?: string } | null>('auth-usuario')

const correo = computed(() => sesion.value?.email ?? '')
const rol = 'Agente'

async function salir() {
  await supabase.auth.signOut()
  await navigateTo('/login')
}
</script>

<template>
  <div class="flex items-center gap-3">
    <span
      class="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold uppercase text-slate-900"
      aria-hidden="true">
      {{ correo.charAt(0) }}
    </span>
    <div class="min-w-0 flex-1">
      <p class="truncate text-sm font-semibold text-white">{{ correo }}</p>
      <p class="truncate text-xs text-slate-400">{{ rol }}</p>
    </div>

    <NuxtLink to="/configuracion"
      class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700"
      aria-label="Configuración">
      <Settings class="size-5" />
    </NuxtLink>
    <button type="button"
      class="flex size-10 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      aria-label="Cerrar sesión" @click="salir">
      <LogOut class="size-5" />
    </button>
  </div>
</template>
