import type { SpriteDefinition } from './sprites/renderer'
import {
  outfitJardineraGirasol,
  outfitBufanda,
  outfitDelantalJardin,
  outfitLentesRedondos,
  outfitLentesCuadrados,
  outfitLentesSol,
  outfitPeinadoCubata,
  outfitGorritoHongo,
  outfitBroteFlor,
  outfitSombreroSol,
  outfitBotasLluvia,
  outfitPantuflas,
  outfitHongoRojoCabeza,
  outfitVinchaGirasol,
  outfitRemeraHongo,
  outfitPilotoLluvia,
  outfitLentesCorazon,
  outfitMediasRayas,
} from './sprites/wardrobe'
import type { FrogOutfit } from './storage/types'

export type WardrobeSlot = 'cabeza' | 'ojos' | 'cuerpo' | 'patitas'

export interface WardrobeItem {
  id: string
  name: string
  slot: WardrobeSlot
  description: string
  sprite: SpriteDefinition
}

export const WARDROBE_SLOTS_ORDER: { slot: WardrobeSlot; label: string }[] = [
  { slot: 'cabeza', label: 'Cabeza' },
  { slot: 'ojos', label: 'Lentes' },
  { slot: 'cuerpo', label: 'Ropita' },
  { slot: 'patitas', label: 'Patitas' },
]

export const WARDROBE_ITEMS: WardrobeItem[] = [
  // Cabeza
  {
    id: 'peinado-cubata',
    name: 'Peinado de cubata',
    slot: 'cabeza',
    description: 'Rodete alto bien recogido con colita cálida.',
    sprite: outfitPeinadoCubata,
  },
  {
    id: 'gorrito-hongo',
    name: 'Gorrito de hongo',
    slot: 'cabeza',
    description: 'Boina suave de honguito con lunares crema.',
    sprite: outfitGorritoHongo,
  },
  {
    id: 'brote-flor',
    name: 'Brote con flor',
    slot: 'cabeza',
    description: 'Una hojita fresca con florcita arriba.',
    sprite: outfitBroteFlor,
  },
  {
    id: 'sombrero-sol',
    name: 'Sombrero de sol',
    slot: 'cabeza',
    description: 'Sombrerito de ala ancha con cinta cálida.',
    sprite: outfitSombreroSol,
  },
  {
    id: 'hongo-rojo-cabeza',
    name: 'Hongo rojo',
    slot: 'cabeza',
    description: 'Sombrerito de hongo rojo con manchas blancas.',
    sprite: outfitHongoRojoCabeza,
  },
  {
    id: 'vincha-girasol',
    name: 'Vincha de girasol',
    slot: 'cabeza',
    description: 'Vincha verde con un girasol alegre al costado.',
    sprite: outfitVinchaGirasol,
  },

  // Ojos
  {
    id: 'lentes-redondos',
    name: 'Lentes redondos',
    slot: 'ojos',
    description: 'Anteojos redondos con cristal claro.',
    sprite: outfitLentesRedondos,
  },
  {
    id: 'lentes-cuadrados',
    name: 'Lentes de lectura',
    slot: 'ojos',
    description: 'Anteojos rectangulares marco bosque.',
    sprite: outfitLentesCuadrados,
  },
  {
    id: 'lentes-sol',
    name: 'Lentes de sol',
    slot: 'ojos',
    description: 'Gafas oscuras con brillito para los días de sol.',
    sprite: outfitLentesSol,
  },
  {
    id: 'lentes-corazon',
    name: 'Lentes corazón',
    slot: 'ojos',
    description: 'Anteojos rojos en forma de corazón.',
    sprite: outfitLentesCorazon,
  },

  // Cuerpo
  {
    id: 'jardinera-girasol',
    name: 'Jardinera con girasol',
    slot: 'cuerpo',
    description: 'Jardinera azul con un girasol en el pecho.',
    sprite: outfitJardineraGirasol,
  },
  {
    id: 'bufanda-tejida',
    name: 'Bufanda tejida',
    slot: 'cuerpo',
    description: 'Bufanda cálida y suave para los días frescos.',
    sprite: outfitBufanda,
  },
  {
    id: 'delantal-jardin',
    name: 'Delantal de sala',
    slot: 'cuerpo',
    description: 'Delantal celeste con bolsillito y flor.',
    sprite: outfitDelantalJardin,
  },
  {
    id: 'remera-hongo',
    name: 'Remera de hongo',
    slot: 'cuerpo',
    description: 'Remera clara con un honguito rojo estampado.',
    sprite: outfitRemeraHongo,
  },
  {
    id: 'piloto-lluvia',
    name: 'Piloto de lluvia',
    slot: 'cuerpo',
    description: 'Impermeable amarillo para los días nublados.',
    sprite: outfitPilotoLluvia,
  },

  // Patitas
  {
    id: 'botas-lluvia',
    name: 'Botas de lluvia',
    slot: 'patitas',
    description: 'Botitas de goma turquesa para chapotear.',
    sprite: outfitBotasLluvia,
  },
  {
    id: 'pantuflas-calidas',
    name: 'Pantuflas cálidas',
    slot: 'patitas',
    description: 'Pantuflas suaves y calentitas para descansar.',
    sprite: outfitPantuflas,
  },
  {
    id: 'medias-rayas',
    name: 'Medias a rayas',
    slot: 'patitas',
    description: 'Medias rayadas rojas y crema bien abrigadas.',
    sprite: outfitMediasRayas,
  },
]

export const WARDROBE_ITEMS_BY_ID = new Map<string, WardrobeItem>(
  WARDROBE_ITEMS.map((item) => [item.id, item])
)

/**
 * Equipa o quita una prenda en su ranura correspondiente (toggle).
 */
export function toggleWardrobeItem(outfit: FrogOutfit | undefined, itemId: string): FrogOutfit {
  const current: FrogOutfit = { ...(outfit ?? {}) }
  const item = WARDROBE_ITEMS_BY_ID.get(itemId)
  if (!item) return current

  if (current[item.slot] === item.id) {
    current[item.slot] = null
  } else {
    current[item.slot] = item.id
  }
  return current
}

/**
 * Quita la prenda de una ranura específica.
 */
export function clearWardrobeSlot(outfit: FrogOutfit | undefined, slot: WardrobeSlot): FrogOutfit {
  const current: FrogOutfit = { ...(outfit ?? {}) }
  current[slot] = null
  return current
}

/**
 * Devuelve las prendas equipadas en orden de renderizado (patitas -> cuerpo -> ojos -> cabeza).
 */
export function getEquippedItems(outfit: FrogOutfit | undefined): WardrobeItem[] {
  if (!outfit) return []
  const order: WardrobeSlot[] = ['patitas', 'cuerpo', 'ojos', 'cabeza']
  const result: WardrobeItem[] = []
  for (const slot of order) {
    const id = outfit[slot]
    if (id) {
      const item = WARDROBE_ITEMS_BY_ID.get(id)
      if (item) result.push(item)
    }
  }
  return result
}
