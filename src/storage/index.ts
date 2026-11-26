import type {
  GardenEntry,
  StorageResult,
  BackupPayload,
  EntryType,
  DesafioPayload,
  RespiracionPayload,
  GardenState,
} from './types'
import { DEFAULT_REMINDERS, validateReminderConfig } from '../reminders'

export const CURRENT_SCHEMA_VERSION = 4
const STORAGE_PREFIX = 'roro_entry_'
const GARDEN_STATE_KEY = 'roro_garden_state'
const BACKUP_APP_NAME = 'RoRoGarden'

/**
 * Tabla de migraciones por versión.
 * Transforma datos desde versiones anteriores hasta la versión actual.
 */
export const MIGRATIONS: Record<number, (entry: any) => any> = {
  1: (entry) => {
    // Migración de v1 a v2: actualiza el número de versión conservando integridad
    return {
      ...entry,
      version: 2,
    }
  },
  2: (entry) => {
    // Migración de v2 a v3: actualiza versión a v3
    return {
      ...entry,
      version: 3,
    }
  },
  3: (entry) => {
    // Migración de v3 a v4: actualiza versión a v4
    return {
      ...entry,
      version: 4,
    }
  },
}

/**
 * Estado del jardín por defecto (v4).
 */
export const DEFAULT_GARDEN_STATE: GardenState = {
  version: 4,
  obtainedItemIds: [],
  placedDecorations: [],
  frogName: null,
  lastGiftDate: null,
  gardenAnimationsEnabled: true,
  hemisphere: 'sur',
  frogNameAnswered: false,
  frogOutfit: {},

  // Campos Etapa 5
  showWeekInGarden: true,
  weekShowWeekend: false,
  showPatterns: false,
  dismissedPatternIds: [],
  reminders: DEFAULT_REMINDERS,
  vacationMode: false,
  lastSupportNoticeDate: null,
  supportSuggestionsEnabled: true,
  dismissedInAppReminders: {},
}

/**
 * Memoria volátil de respaldo en caso de que localStorage esté bloqueado o inaccesible.
 */
const memoryFallback = new Map<string, string>()

/**
 * Verifica si localStorage está disponible y operativo en el entorno actual.
 */
export function isStorageAvailable(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false
    }
    const testKey = '__roro_test__'
    window.localStorage.setItem(testKey, '1')
    window.localStorage.removeItem(testKey)
    return true
  } catch {
    return false
  }
}

/**
 * Genera la fecha local en formato YYYY-MM-DD.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Crea el identificador único canónico: ${type}_${YYYY-MM-DD} o ${type}_${YYYY-MM-DD}_${suffix}
 */
export function makeEntryId(type: EntryType, dateStr: string, suffix?: string): string {
  if (suffix) {
    return `${type}_${dateStr}_${suffix}`
  }
  return `${type}_${dateStr}`
}

/**
 * Guarda en silencio un registro de pausa (micro-desafío o respiración)
 * sin interrumpir la experiencia de la usuaria.
 */
export function savePauseEntry(
  type: 'desafio' | 'respiracion',
  payload: DesafioPayload | RespiracionPayload,
  dateStr: string = getLocalDateString()
): StorageResult<GardenEntry> {
  const timestamp = Date.now().toString()
  const nowIso = new Date().toISOString()
  const entry: GardenEntry = {
    id: makeEntryId(type, dateStr, timestamp),
    version: CURRENT_SCHEMA_VERSION,
    type,
    date: dateStr,
    createdAt: nowIso,
    updatedAt: nowIso,
    data: payload,
  }
  return saveEntry(entry)
}

/**
 * Aplica la cadena de migraciones a un registro si su versión es inferior a la actual.
 */
export function migrateEntry(raw: any): GardenEntry {
  let entry = { ...raw }
  let v = Number(entry.version ?? 1)

  while (v < CURRENT_SCHEMA_VERSION) {
    const migrator = MIGRATIONS[v]
    if (typeof migrator === 'function') {
      entry = migrator(entry)
    }
    v += 1
    entry.version = v
  }

  return entry as GardenEntry
}

/**
 * Guarda o actualiza un registro.
 * Un solo registro por tipo y fecha (si ya existe, lo pisa/actualiza).
 */
export function saveEntry(entry: GardenEntry): StorageResult<GardenEntry> {
  try {
    const stamped: GardenEntry = {
      ...entry,
      version: CURRENT_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
    }
    const key = `${STORAGE_PREFIX}${stamped.id}`
    const serialized = JSON.stringify(stamped)

    if (isStorageAvailable()) {
      window.localStorage.setItem(key, serialized)
    } else {
      memoryFallback.set(key, serialized)
    }

    if (typeof document !== 'undefined') {
      try {
        document.dispatchEvent(new CustomEvent('roro:dataChanged'))
      } catch {
        // Ignorado
      }
    }

    return { success: true, data: stamped }
  } catch (err) {
    return {
      success: false,
      error: 'No se pudo guardar el registro localmente. El jardín seguirá funcionando.',
    }
  }
}

/**
 * Obtiene un registro por su ID único.
 */
export function getEntry(id: string): StorageResult<GardenEntry | null> {
  try {
    const key = `${STORAGE_PREFIX}${id}`
    let raw: string | null = null

    if (isStorageAvailable()) {
      raw = window.localStorage.getItem(key)
    } else {
      raw = memoryFallback.get(key) ?? null
    }

    if (!raw) {
      return { success: true, data: null }
    }

    const parsed = JSON.parse(raw)
    const migrated = migrateEntry(parsed)
    return { success: true, data: migrated }
  } catch (err) {
    return {
      success: false,
      error: 'No se pudo leer el registro solicitado.',
    }
  }
}

/**
 * Lista todos los registros guardados, ordenados de más nuevo a más viejo
 * por fecha (y por createdAt si coinciden).
 */
export function listEntries(): StorageResult<GardenEntry[]> {
  try {
    const entries: GardenEntry[] = []

    if (isStorageAvailable()) {
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i)
        if (k && k.startsWith(STORAGE_PREFIX)) {
          const val = window.localStorage.getItem(k)
          if (val) {
            try {
              const parsed = JSON.parse(val)
              entries.push(migrateEntry(parsed))
            } catch {
              // Entrada corrupta ignorada defensivamente
            }
          }
        }
      }
    } else {
      for (const [k, val] of memoryFallback.entries()) {
        if (k.startsWith(STORAGE_PREFIX)) {
          try {
            entries.push(migrateEntry(JSON.parse(val)))
          } catch {
            // Ignorada
          }
        }
      }
    }

    // Ordenar de más reciente a más antiguo
    entries.sort((a, b) => {
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date)
      }
      return b.createdAt.localeCompare(a.createdAt)
    })

    return { success: true, data: entries }
  } catch (err) {
    return {
      success: false,
      data: [],
      error: 'No se pudieron recuperar los registros guardados.',
    }
  }
}

/**
 * Borra un registro por su ID.
 */
export function deleteEntry(id: string): StorageResult<boolean> {
  try {
    const key = `${STORAGE_PREFIX}${id}`
    if (isStorageAvailable()) {
      window.localStorage.removeItem(key)
    } else {
      memoryFallback.delete(key)
    }
    return { success: true, data: true }
  } catch (err) {
    return {
      success: false,
      data: false,
      error: 'No se pudo eliminar el registro.',
    }
  }
}

/**
 * Borra todos los registros de RoRoGarden.
 */
export function clearAllEntries(): StorageResult<boolean> {
  try {
    if (isStorageAvailable()) {
      const keysToRemove: string[] = []
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i)
        if (k && k.startsWith(STORAGE_PREFIX)) {
          keysToRemove.push(k)
        }
      }
      for (const k of keysToRemove) {
        window.localStorage.removeItem(k)
      }
    }
    memoryFallback.clear()
    clearGardenState()
    return { success: true, data: true }
  } catch (err) {
    return {
      success: false,
      data: false,
      error: 'No se pudieron borrar todos los registros.',
    }
  }
}

/**
 * Carga el estado del jardín desde el almacenamiento local.
 */
export function loadGardenState(): GardenState {
  try {
    let raw: string | null = null
    if (isStorageAvailable()) {
      raw = window.localStorage.getItem(GARDEN_STATE_KEY)
    } else {
      raw = memoryFallback.get(GARDEN_STATE_KEY) ?? null
    }

    if (!raw) {
      return { ...DEFAULT_GARDEN_STATE }
    }

    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_GARDEN_STATE,
      ...parsed,
      version: CURRENT_SCHEMA_VERSION,
    }
  } catch {
    return { ...DEFAULT_GARDEN_STATE }
  }
}

/**
 * Guarda el estado del jardín en el almacenamiento local.
 */
export function saveGardenState(state: GardenState): StorageResult<GardenState> {
  try {
    const toSave: GardenState = {
      ...state,
      version: CURRENT_SCHEMA_VERSION,
    }
    const serialized = JSON.stringify(toSave)

    if (isStorageAvailable()) {
      window.localStorage.setItem(GARDEN_STATE_KEY, serialized)
    } else {
      memoryFallback.set(GARDEN_STATE_KEY, serialized)
    }

    if (typeof document !== 'undefined') {
      try {
        document.dispatchEvent(new CustomEvent('roro:dataChanged'))
      } catch {
        // Ignorado
      }
    }

    return { success: true, data: toSave }
  } catch {
    return {
      success: false,
      error: 'No se pudo guardar el jardín.',
    }
  }
}

/**
 * Borra solo el estado del jardín (decoraciones, colección, nombre del sapo).
 * No borra registros de bienestar.
 */
export function clearGardenState(): StorageResult<boolean> {
  try {
    if (isStorageAvailable()) {
      window.localStorage.removeItem(GARDEN_STATE_KEY)
    } else {
      memoryFallback.delete(GARDEN_STATE_KEY)
    }
    return { success: true, data: true }
  } catch {
    return {
      success: false,
      data: false,
      error: 'No se pudo reiniciar el jardín.',
    }
  }
}

/**
 * Exporta todos los registros y el estado del jardín en formato JSON.
 */
export function exportBackup(): StorageResult<string> {
  try {
    const listRes = listEntries()
    if (!listRes.success || !listRes.data) {
      return { success: false, error: 'Error al reunir los registros para exportar.' }
    }

    const gardenState = loadGardenState()

    const payload: BackupPayload = {
      app: BACKUP_APP_NAME,
      version: CURRENT_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      entries: listRes.data,
      gardenState,
    }

    return { success: true, data: JSON.stringify(payload, null, 2) }
  } catch (err) {
    return { success: false, error: 'No se pudo generar el archivo de respaldo.' }
  }
}

/**
 * Importa un archivo de respaldo JSON previamente validado de forma estricta.
 */
export function importBackup(jsonString: string): StorageResult<{ imported: number }> {
  try {
    let parsed: any
    try {
      parsed = JSON.parse(jsonString)
    } catch {
      return { success: false, error: 'El archivo no contiene un JSON válido.' }
    }

    // Validación básica de la estructura del respaldo
    if (!parsed || parsed.app !== BACKUP_APP_NAME || !Array.isArray(parsed.entries)) {
      return {
        success: false,
        error: 'El archivo no corresponde a un respaldo válido de RoRoGarden.',
      }
    }

    // Validar todas las entradas antes de escribir cualquier cambio
    for (const item of parsed.entries) {
      if (!item || typeof item !== 'object' || !item.id || !item.type || !item.date || !item.data) {
        return {
          success: false,
          error: 'El archivo contiene registros incompletos o corruptos. No se modificaron tus datos.',
        }
      }
    }

    // Validar estado del jardín si viene incluido
    let validGardenState: GardenState | null = null
    if (parsed.gardenState && typeof parsed.gardenState === 'object') {
      const gs = parsed.gardenState

      const isValidPlacements =
        !Array.isArray(gs.placedDecorations) ||
        gs.placedDecorations.every(
          (p: any) =>
            typeof p.id === 'string' &&
            typeof p.catalogId === 'string' &&
            typeof p.x === 'number' &&
            p.x >= 0 &&
            p.x <= 4 &&
            typeof p.y === 'number' &&
            p.y >= 0 &&
            p.y <= 4
        )

      const isValidFrogName =
        gs.frogName === null || (typeof gs.frogName === 'string' && gs.frogName.length <= 20)

      const isValidReminders =
        !('reminders' in gs) ||
        (Array.isArray(gs.reminders) && gs.reminders.every((r: any) => validateReminderConfig(r)))

      const isValidBooleans =
        (gs.weekShowWeekend === undefined || typeof gs.weekShowWeekend === 'boolean') &&
        (gs.showWeekInGarden === undefined || typeof gs.showWeekInGarden === 'boolean') &&
        (gs.showPatterns === undefined || typeof gs.showPatterns === 'boolean') &&
        (gs.vacationMode === undefined || typeof gs.vacationMode === 'boolean') &&
        (gs.supportSuggestionsEnabled === undefined || typeof gs.supportSuggestionsEnabled === 'boolean')

      const isValidDismissedPatterns =
        gs.dismissedPatternIds === undefined ||
        (Array.isArray(gs.dismissedPatternIds) && gs.dismissedPatternIds.every((id: any) => typeof id === 'string'))

      const isValidFrogOutfit =
        gs.frogOutfit === undefined ||
        (typeof gs.frogOutfit === 'object' &&
          gs.frogOutfit !== null &&
          !Array.isArray(gs.frogOutfit) &&
          ['cabeza', 'ojos', 'cuerpo', 'patitas'].every(
            (slot) =>
              gs.frogOutfit[slot] === undefined ||
              gs.frogOutfit[slot] === null ||
              typeof gs.frogOutfit[slot] === 'string'
          ))

      if (
        !isValidPlacements ||
        !isValidFrogName ||
        !isValidReminders ||
        !isValidBooleans ||
        !isValidDismissedPatterns ||
        !isValidFrogOutfit
      ) {
        return {
          success: false,
          error: 'La configuración del jardín en el archivo no es válida. No se modificaron tus datos.',
        }
      }

      validGardenState = {
        ...DEFAULT_GARDEN_STATE,
        ...gs,
        version: CURRENT_SCHEMA_VERSION,
      }
    }

    // Si todo es válido, realizar la importación
    let count = 0
    for (const item of parsed.entries) {
      const migrated = migrateEntry(item)
      const saveRes = saveEntry(migrated)
      if (saveRes.success) {
        count++
      }
    }

    if (validGardenState) {
      saveGardenState(validGardenState)
    }

    return { success: true, data: { imported: count } }
  } catch (err) {
    return { success: false, error: 'Ocurrió un error inesperado al importar el respaldo.' }
  }
}
