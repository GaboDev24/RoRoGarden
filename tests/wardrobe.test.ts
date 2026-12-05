import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
  WARDROBE_ITEMS,
  WARDROBE_SLOTS_ORDER,
  toggleWardrobeItem,
  clearWardrobeSlot,
  getEquippedItems,
} from '../src/wardrobe'
import { SPRITE_CHAR_MAP } from '../src/palette/colors'
import {
  loadGardenState,
  saveGardenState,
  exportBackup,
  importBackup,
  clearAllEntries,
} from '../src/storage'
import { renderJardin } from '../src/views/Jardin'

describe('Vestuario del sapo (wardrobe)', () => {
  beforeEach(() => {
    localStorage.clear()
    clearAllEntries()
  })

  it('todos los sprites de vestuario miden exactamente 32x32 y usan caracteres válidos', () => {
    expect(WARDROBE_ITEMS.length).toBeGreaterThanOrEqual(12)

    for (const item of WARDROBE_ITEMS) {
      expect(item.sprite.frames.length).toBeGreaterThanOrEqual(1)
      for (const frame of item.sprite.frames) {
        expect(frame.length).toBe(32)
        for (const row of frame) {
          expect(row.length).toBe(32)
          for (const ch of row) {
            expect(SPRITE_CHAR_MAP[ch]).toBeDefined()
          }
        }
      }
    }
  })

  it('incluye jardinera con girasol, lentes transparentes, lentes de sol, botas y peinado de cubata', () => {
    const ids = WARDROBE_ITEMS.map((i) => i.id)
    expect(ids).toContain('jardinera-girasol')
    expect(ids).toContain('lentes-redondos')
    expect(ids).toContain('lentes-sol')
    expect(ids).toContain('botas-lluvia')
    expect(ids).toContain('pantuflas-calidas')
    expect(ids).toContain('sombrero-sol')
    expect(ids).toContain('delantal-jardin')
    expect(ids).toContain('peinado-cubata')
    expect(ids).toContain('hongo-rojo-cabeza')
    expect(ids).toContain('remera-hongo')
    expect(ids).toContain('vincha-girasol')
    expect(ids).toContain('piloto-lluvia')
    expect(ids).toContain('lentes-corazon')
    expect(ids).toContain('medias-rayas')

    // Verificar que los lentes redondos tienen interior transparente (.) para dejar ver los ojos
    const lentes = WARDROBE_ITEMS.find((i) => i.id === 'lentes-redondos')!
    const eyeRow = lentes.sprite.frames[0][10] // fila 10 atraviesa los ojos
    expect(eyeRow.slice(6, 12)).toContain('.')
    expect(eyeRow.slice(20, 26)).toContain('.')

    // Verificar que los lentes de sol tienen cristales oscuros (P)
    const lentesSol = WARDROBE_ITEMS.find((i) => i.id === 'lentes-sol')!
    expect(lentesSol.sprite.frames[0][9]).toContain('P')
  })

  it('permite equipar, alternar y limpiar ranuras independientemente', () => {
    let outfit = toggleWardrobeItem({}, 'jardinera-girasol')
    expect(outfit.cuerpo).toBe('jardinera-girasol')

    outfit = toggleWardrobeItem(outfit, 'lentes-redondos')
    outfit = toggleWardrobeItem(outfit, 'peinado-cubata')
    outfit = toggleWardrobeItem(outfit, 'botas-lluvia')
    expect(outfit).toEqual({
      cuerpo: 'jardinera-girasol',
      ojos: 'lentes-redondos',
      cabeza: 'peinado-cubata',
      patitas: 'botas-lluvia',
    })

    // Orden de renderizado: patitas -> cuerpo -> ojos -> cabeza
    const equipped = getEquippedItems(outfit)
    expect(equipped.map((i) => i.id)).toEqual([
      'botas-lluvia',
      'jardinera-girasol',
      'lentes-redondos',
      'peinado-cubata',
    ])

    // Tocar la misma prenda la quita (toggle)
    outfit = toggleWardrobeItem(outfit, 'lentes-redondos')
    expect(outfit.ojos).toBeNull()

    // Limpiar ranura de cabeza
    outfit = clearWardrobeSlot(outfit, 'cabeza')
    expect(outfit.cabeza).toBeNull()
    expect(outfit.cuerpo).toBe('jardinera-girasol')
  })

  it('persiste frogOutfit en GardenState y en exportBackup/importBackup', () => {
    const state = loadGardenState()
    saveGardenState({
      ...state,
      frogOutfit: {
        cabeza: 'peinado-cubata',
        ojos: 'lentes-redondos',
        cuerpo: 'jardinera-girasol',
      },
    })

    const reloaded = loadGardenState()
    expect(reloaded.frogOutfit).toEqual({
      cabeza: 'peinado-cubata',
      ojos: 'lentes-redondos',
      cuerpo: 'jardinera-girasol',
    })

    const backup = exportBackup()
    expect(backup.success).toBe(true)

    clearAllEntries()
    const imported = importBackup(backup.data!)
    expect(imported.success).toBe(true)

    const afterImport = loadGardenState()
    expect(afterImport.frogOutfit).toEqual({
      cabeza: 'peinado-cubata',
      ojos: 'lentes-redondos',
      cuerpo: 'jardinera-girasol',
    })
  })

  it('renderJardin muestra el botón Vestir y permite abrir el panel de vestuario', () => {
    const mockCtx = {
      scale: vi.fn(),
      fillRect: vi.fn(),
      beginPath: vi.fn(),
      ellipse: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
    }
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(mockCtx as any)
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const cleanup = renderJardin(container)

    const vestirBtn = container.querySelector('button[aria-label="Vestir al sapo"]') as HTMLButtonElement | null
    expect(vestirBtn).not.toBeNull()

    vestirBtn!.click()
    const panel = container.querySelector('.vestir-panel') as HTMLElement | null
    expect(panel).not.toBeNull()
    expect(panel!.style.display).toBe('flex')

    const tabs = panel!.querySelectorAll('.vestir-tab')
    expect(tabs.length).toBe(WARDROBE_SLOTS_ORDER.length)

    // Equipar peinado de cubata desde la pestaña Cabeza
    const cubataBtn = Array.from(panel!.querySelectorAll('.vestir-item-btn')).find((b) =>
      b.textContent?.includes('Peinado de cubata')
    ) as HTMLButtonElement | undefined
    expect(cubataBtn).toBeDefined()
    cubataBtn!.click()

    expect(loadGardenState().frogOutfit?.cabeza).toBe('peinado-cubata')

    cleanup()
    container.remove()
  })
})
