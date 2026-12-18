import type { User } from '@supabase/supabase-js'
export default defineNuxtRouteMiddleware((to) => {
const usuario = useState<User | null>('auth-usuario')
if (!usuario.value && to.path !== '/login') {
return navigateTo('/login')
}
if (usuario.value && to.path === '/login') {
return navigateTo('/clientes')
}
})