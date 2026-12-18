import { polizas as polizasMock } from '~/data/mock'
import type { Cliente, ClienteConEstado, EstadoPoliza, NuevoCliente } from '~/types'

// Mientras más alto, más crítico.
const prioridadEstado: Record<EstadoPoliza, number> = {
  vigente: 0,
  por_vencer: 1,
  vencida: 2,
}

function estadoMasCritico(estados: EstadoPoliza[]): EstadoPoliza | null {
  if (estados.length === 0) return null
  return estados.reduce((peor, actual) =>
    prioridadEstado[actual] > prioridadEstado[peor] ? actual : peor,
  )
}

export function useClientes() {
  // useState mantiene la búsqueda y la página al navegar entre pantallas.
  const busqueda = useState('clientes-busqueda', () => '')
  const pagina = useState('clientes-pagina', () => 1)
  const porPagina = useState('clientes-por-pagina', () => 10)

  const supabase = useSupabase()

  const cargando = useState('clientes-cargando', () => false)
  const errorCarga = useState('clientes-error', () => '')
  const datos = useState<Cliente[]>('clientes-datos', () => [])

  async function cargar() {
    cargando.value = true
    errorCarga.value = ''

    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error al cargar clientes:', error)
      errorCarga.value = 'No se pudo conectar con la base de datos. Intenta nuevamente.'
    } else {
      datos.value = data
    }
    cargando.value = false
  }

  const clientes = computed<ClienteConEstado[]>(() =>
    datos.value.map((cliente) => ({
      ...cliente,
      nombre_completo: `${cliente.nombres} ${cliente.apellidos}`,
      estado_poliza: estadoMasCritico(
        polizasMock.filter((p) => p.cliente_id === cliente.id).map((p) => p.estado),
      ),
    })),
  )

  const clientesFiltrados = computed(() => {
    const texto = normalizarTexto(busqueda.value)
    if (!texto) return clientes.value

    // Cada palabra debe aparecer en el nombre, en cualquier orden ("camila rojas" encuentra "Camila Andrea Rojas Donoso").
    const palabras = texto.split(/\s+/)
    // Para el RUT se ignoran puntos, guion y espacios.
    const textoRut = texto.replace(/[.\s-]/g, '')

    return clientes.value.filter((cliente) => {
      const nombre = normalizarTexto(cliente.nombre_completo)
      const coincideNombre = palabras.every((palabra) => nombre.includes(palabra))
      const coincideRut = textoRut !== '' && cliente.rut.replace('-', '').toLowerCase().includes(textoRut)
      return coincideNombre || coincideRut
    })
  })

  const total = computed(() => clientesFiltrados.value.length)

  const clientesPaginados = computed(() => {
    const inicio = (pagina.value - 1) * porPagina.value
    return clientesFiltrados.value.slice(inicio, inicio + porPagina.value)
  })

  watch([busqueda, porPagina], () => {
    pagina.value = 1
  })

  function existeRut(rut: string) {
    return datos.value.some((cliente) => limpiarRut(cliente.rut) === limpiarRut(rut))
  }

  async function agregarCliente(nuevo: NuevoCliente): Promise<Cliente> {
    const { data, error } = await supabase
      .from('clientes')
      .insert(nuevo)
      .select()
      .single()

    if (error) throw error
    datos.value.unshift(data)
    return data
  }

  return {
    clientes,
    cargando,
    errorCarga,
    cargar,
    busqueda,
    pagina,
    porPagina,
    total,
    clientesPaginados,
    existeRut,
    agregarCliente,
  }

}
