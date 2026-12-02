// PASO 1: CÓDIGO DE APOYO. Archivo nuevo: cópialo tal cual en app/utils/url.ts.
// new URL() lanza un error si el texto no es una dirección válida; por eso va dentro de try/catch.
// Además se exige un punto en el dominio, porque new URL() acepta cosas como "https://hola".

/**
 * Valida una dirección web y le agrega `https://` si no lo trae.
 * `www.sitio.cl` queda como `https://www.sitio.cl/`. Devuelve null si no es válida.
 */
export function normalizarUrl(texto: string): string | null {
  const valor = texto.trim()
  if (!valor) return null
  const conProtocolo = /^https?:\/\//i.test(valor) ? valor : `https://${valor}`
  try {
    const url = new URL(conProtocolo)
    if (!url.hostname.includes('.')) return null
    return url.href
  }
  catch {
    return null
  }
}
