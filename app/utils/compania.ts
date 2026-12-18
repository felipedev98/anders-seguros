// Color del punto que identifica a cada compañía en filtros y tablas.
const paleta = ['bg-amber-400', 'bg-blue-600', 'bg-red-600', 'bg-violet-500', 'bg-cyan-500']

/** Asigna un color según la posición de la compañía en la lista. */
export function colorCompania(indice: number): string {
  return paleta[indice % paleta.length] ?? 'bg-slate-400'
}
