import { clientes as clientesMock, companias as companiasMock, polizas as polizasMock } from '~/data/mock'
import type { PolizaDetalle } from '~/types'

export function usePolizas() {
  // TODO Supabase: reemplazar por la consulta a `polizas` con join a `clientes` y `companias`.
  const busqueda = useState('polizas-busqueda', () => '')
  const companiaId = useState<string | null>('polizas-compania', () => null)
  const pagina = useState('polizas-pagina', () => 1)
  const porPagina = useState('polizas-por-pagina', () => 10)
  const polizas = computed<PolizaDetalle[]>(() =>
    polizasMock.map((poliza) => {
      const cliente = clientesMock.find((c) => c.id === poliza.cliente_id)
      const compania = companiasMock.find((c) => c.id === poliza.compania_id)
      return {
        ...poliza,
        cliente_nombre: cliente ? `${cliente.nombres} ${cliente.apellidos}` : 'Sin cliente',
        cliente_rut: cliente?.rut ?? '',
        compania_nombre: compania?.nombre ?? 'Sin compañía',
      }
    }),
  )

  const polizasFiltradas = computed(() => {

    let lista = polizas.value
    if (companiaId.value) {
      lista = lista.filter((poliza) => poliza.compania_id === companiaId.value)
    }

    const texto = normalizarTexto(busqueda.value)
    if (!texto) return lista

    const palabras = texto.split(/\s+/)
    const textoCompacto = texto.replace(/[.\s-]/g, '')
    const textoFecha = texto.replace(/\//g, '-')

    return lista.filter((poliza) => {
      const nombre = normalizarTexto(poliza.cliente_nombre)
      const coincideNombre = palabras.every((palabra) => nombre.includes(palabra))

      const numero = poliza.numero_poliza.replace(/[.\s-]/g, '').toLowerCase()
      const rut = poliza.cliente_rut.replace(/[.\s-]/g, '').toLowerCase()
      const coincideNumeroORut =
        textoCompacto !== '' && (numero.includes(textoCompacto) || rut.includes(textoCompacto))

      const coincideFecha = formatearFecha(poliza.fecha_vencimiento).includes(textoFecha)

      return coincideNombre || coincideNumeroORut || coincideFecha
    })
  })

  const total = computed(() => polizasFiltradas.value.length)
  const totalCartera = computed(() => polizas.value.length)

  const polizasPaginadas = computed(() => {
    const inicio = (pagina.value - 1) * porPagina.value
    return polizasFiltradas.value.slice(inicio, inicio + porPagina.value)
  })

  watch([busqueda, companiaId, porPagina], () => {
    pagina.value = 1
  })

  function polizasDeCliente(clienteId: string) {
    return polizas.value.filter((poliza) => poliza.cliente_id === clienteId)
  }

  return {
    polizas,
    polizasDeCliente,
    busqueda,
    companiaId,
    pagina,
    porPagina,
    total,
    totalCartera,
    polizasPaginadas,
  }
}
