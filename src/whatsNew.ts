/**
 * whatsNew.ts — Sistema de "Novedades" versionado para RoRoGarden.
 *
 * Cada vez que hay una actualización con nuevas funcionalidades, se agrega
 * una entrada al array WHATS_NEW_ENTRIES. La app muestra el cartel UNA SOLA
 * vez por versión, la primera vez que la usuaria abre la app tras la actualización.
 *
 * La clave en localStorage es: `roro_seen_news_<id>` donde `id` es el ID único
 * de cada entrada.
 */

export interface WhatsNewEntry {
  /** ID único e inmutable de esta novedad. Se usa como clave en localStorage. */
  id: string
  /** Emoji decorativo (pixel art cuando sea posible). */
  emoji: string
  /** Título corto de la novedad. */
  title: string
  /** Descripción cálida de máximo 2 líneas. */
  description: string
  /** Texto del botón para cerrar. */
  dismissLabel: string
  /** Texto opcional del botón de acción (ej: ir a Vestir). */
  actionLabel?: string
  /** Hash de la ruta a la que navegar al tocar el botón de acción. */
  actionRoute?: string
}

/**
 * Lista versionada de novedades.
 * Agregar nuevas entradas AL COMIENZO del array para que la más reciente
 * sea la que se muestra primero. Solo se muestra UNA novedad por apertura.
 */
export const WHATS_NEW_ENTRIES: WhatsNewEntry[] = [
  {
    id: 'jardin-grande-v3',
    emoji: '🌿',
    title: 'Un jardín más grande',
    description:
      'Ampliamos el jardín con más espacio para decorar, más detalles en el estanque ' +
      'y nuevas cositas y ropita para tu sapito.',
    dismissLabel: '¡Qué lindo!',
  },
  {
    id: 'wardrobe-v2',
    emoji: '🍄',
    title: 'Más ropita para tu sapito',
    description:
      'Sumamos sombrero de hongo rojo, remera de honguito, vincha de girasol, ' +
      'piloto de lluvia, lentes corazón y medias a rayas.',
    dismissLabel: '¡Qué lindo!',
    actionLabel: 'Ir a vestirlo',
    actionRoute: '#/jardin',
  },
  {
    id: 'jardin-novedades-v2',
    emoji: '🌻',
    title: 'Más espacio y cosas lindas',
    description:
      'Tu jardín ahora tiene más lugares para decorar y sumamos girasol, ' +
      'hongo rojo con manchas blancas, patito, lavanda, arcoíris y regadera.',
    dismissLabel: '¡Qué lindo!',
  },
  {
    id: 'wardrobe-v1',
    emoji: '👕',
    title: 'Ropita para tu sapito',
    description:
      'Tu sapo ahora puede usar jardinera, bufanda, lentes, botas y más. ' +
      'Tocá "Vestir" en el jardín para elegir su look.',
    dismissLabel: '¡Qué bueno!',
    actionLabel: 'Ir a vestirlo',
    actionRoute: '#/jardin',
  },
]

const KEY_PREFIX = 'roro_seen_news_'

/** Devuelve la primera novedad que la usuaria todavía no vio, o null si ya las vio todas. */
export function getUnseen(): WhatsNewEntry | null {
  for (const entry of WHATS_NEW_ENTRIES) {
    try {
      if (localStorage.getItem(KEY_PREFIX + entry.id) !== 'true') {
        return entry
      }
    } catch {
      // localStorage bloqueado; no mostrar cartel para no interrumpir
      return null
    }
  }
  return null
}

/** Marca una novedad como vista para que no vuelva a aparecer. */
export function markSeen(id: string): void {
  try {
    localStorage.setItem(KEY_PREFIX + id, 'true')
  } catch {
    /* silencio si localStorage no está disponible */
  }
}

/** Solo para tests: resetea el estado visto de una entrada. */
export function _resetSeenForTest(id: string): void {
  try {
    localStorage.removeItem(KEY_PREFIX + id)
  } catch { /* noop */ }
}
