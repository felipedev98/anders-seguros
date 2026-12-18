import { createClient } from '@supabase/supabase-js'
import type { User } from '@supabase/supabase-js'
export default defineNuxtPlugin(async () => {
const config = useRuntimeConfig()
const supabase = createClient(config.public.supabaseUrl, config.public.supabaseKey)
// Estado compartido con el usuario que inició sesión (null si no hay sesión).
const usuario = useState<User | null>('auth-usuario', () => null)
const { data } = await supabase.auth.getSession()
usuario.value = data.session?.user ?? null
supabase.auth.onAuthStateChange((_evento, sesion) => {
usuario.value = sesion?.user ?? null
})
return { provide: { supabase } }
})