import { companias as companiasMock } from '~/data/mock'
import type { Compania } from '~/types'

export function useCompanias() {
  // TODO Supabase: reemplazar por la consulta a la tabla `companias`.
  const companias = useState<Compania[]>('companias-datos', () =>
    companiasMock.map((compania) => ({ ...compania })),
  )

  function actualizarPortal(id: string, url_portal: Compania['url_portal']) {
    // TODO Supabase: actualizar `url_portal` en la tabla `companias`.
    companias.value = companias.value.map((compania) =>
      compania.id === id ? { ...compania, url_portal } : compania,
    )
  }

  return { companias, actualizarPortal }
}
