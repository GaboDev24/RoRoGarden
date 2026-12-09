import { palette } from '../palette/colors'
import { copy } from '../copy'
import { createFaIcon } from '../icons'
import { checkInAppReminder } from '../reminders'
import { shouldShowSupportNotice } from '../support'
import {
  frogIdle,
  lilypad,
  moonCrescent,
  MOOD_SPRITES,
} from '../sprites/definitions'
import {
  createSpriteInstance,
  createPixelCanvas,
  drawSprite,
  tickSprite,
} from '../sprites/renderer'
import {
  loadGardenState,
  saveGardenState,
  getLocalDateString,
  listEntries,
} from '../storage'
import type { MoodType, GardenState } from '../storage/types'
import { getWorldState } from '../world'
import { CATALOG_ITEMS_BY_ID, CATALOG_ITEMS, type CatalogItem } from '../catalog'
import { tryGiveGift } from '../gifts'
import {
  getCellTerrain,
  isTerrainCompatible,
  placeItem,
  removeItem,
  GARDEN_GRID_COLS,
  GARDEN_GRID_ROWS,
} from '../placement'
import { playChime } from '../audio'
import {
  WARDROBE_ITEMS,
  WARDROBE_SLOTS_ORDER,
  toggleWardrobeItem,
  clearWardrobeSlot,
  getEquippedItems,
  type WardrobeSlot,
} from '../wardrobe'
import { getUnseen, markSeen } from '../whatsNew'

/**
 * Vista #/jardin — El escenario vivo y personal de RoRoGarden (Etapa 4).
 *
 * Características:
 * - Ciclo día/noche y estaciones automáticas vía WorldState.
 * - Sapo protagonista en el nenúfar central que refleja el último estado de ánimo.
 * - Nombre personalizable del sapo (una sola vez, sin insistir).
 * - Grilla de 5x5 con decoraciones y visitantes colocados.
 * - Modo "Acomodar" accesible para colocar y mover objetos.
 * - Entrega de regalo diario (1 por día al registrar bienestar).
 * - Animación optimizada a 30 FPS con pausa en pestaña oculta y respeto a prefers-reduced-motion.
 */
export function renderJardin(container: HTMLElement): () => void {
  container.innerHTML = ''

  let gardenState: GardenState = loadGardenState()
  const today = getLocalDateString()

  // Determinar si venimos directamente al modo acomodar vía query param
  const isAcomodarInitial = window.location.hash.includes('modo=acomodar')
  let isAcomodarMode = isAcomodarInitial
  let isVestirMode = false
  let activeWardrobeSlot: WardrobeSlot = 'cabeza'

  // Item preseleccionado si viene en la URL
  let selectedCatalogItemId: string | null = null
  if (isAcomodarMode) {
    const match = window.location.hash.match(/item=([^&]+)/)
    if (match && match[1]) {
      selectedCatalogItemId = match[1]
    }
  }

  // Obtener último mood de checkin/diario
  let lastMood: MoodType = 'tranquila'
  const entriesRes = listEntries()
  if (entriesRes.success && entriesRes.data && entriesRes.data.length > 0) {
    for (const ent of entriesRes.data) {
      if ((ent.type === 'checkin' || ent.type === 'diario') && 'mood' in ent.data && ent.data.mood) {
        lastMood = ent.data.mood
        break
      }
    }
  }

  // Comprobar si hubo actividad hoy para intentar regalo diario
  const hasActivityToday = entriesRes.success && entriesRes.data
    ? entriesRes.data.some((e) => e.date === today)
    : false

  let pendingGift: CatalogItem | null = null
  if (hasActivityToday && gardenState.lastGiftDate !== today) {
    const giftRes = tryGiveGift(
      {
        obtainedIds: gardenState.obtainedItemIds,
        lastGiftDate: gardenState.lastGiftDate,
      },
      today,
      CATALOG_ITEMS
    )
    if (giftRes.gift) {
      pendingGift = giftRes.gift
    }
  }

  // Estado del mundo (hora, estación, paleta)
  const world = getWorldState(new Date(), gardenState.hemisphere)

  // Modo PC adaptado (detección de pantalla y preferencia persistida)
  const PC_VIEW_STORAGE_KEY = 'roro_pc_view_mode'
  const isWideScreen = typeof window !== 'undefined' && window.innerWidth >= 601
  let isPcView = false
  try {
    const stored = localStorage.getItem(PC_VIEW_STORAGE_KEY)
    if (stored !== null) {
      isPcView = stored === 'true'
    } else {
      isPcView = isWideScreen
    }
  } catch {
    isPcView = isWideScreen
  }

  const section = document.createElement('section')
  section.className = 'jardin-screen'
  if (isPcView) {
    section.classList.add('jardin-pc-mode')
    container.classList.add('container-jardin-pc')
  }
  section.setAttribute('role', 'main')
  section.setAttribute('aria-label', copy.jardin.title)

  const applyPcView = () => {
    section.classList.toggle('jardin-pc-mode', isPcView)
    container.classList.toggle('container-jardin-pc', isPcView)
  }

  const style = document.createElement('style')
  style.textContent = `
    .jardin-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-sm) var(--space-md) var(--space-md);
      background: linear-gradient(
        180deg,
        ${world.skyColors.top} 0%,
        ${world.skyColors.bottom} 55%,
        ${world.foliageColor} 100%
      );
      overflow-y: auto;
      position: relative;
    }

    @media (max-width: 600px) {
      .jardin-screen {
        height: calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
        max-height: 100dvh;
        overflow: hidden;
        padding: var(--space-xs) var(--space-sm) var(--space-sm);
      }

      .jardin-screen .stage-wrapper {
        flex: 1 1 auto;
        min-height: 0;
        justify-content: center;
        margin: 4px 0;
      }

      .jardin-screen .canvas-container {
        width: min(100%, 344px);
        height: auto;
        max-height: 100%;
        aspect-ratio: 160 / 135;
      }
    }

    .jardin-nav {
      width: 100%;
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      z-index: 10;
    }

    .nav-btn {
      font-family: var(--font-ui);
      font-size: 9.5px;
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: 4px 2px;
      min-height: 40px;
      cursor: pointer;
      line-height: 1.15;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-align: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      flex: 1 1 0;
      min-width: 0;
    }

    .nav-btn.nav-btn-icon {
      flex: 1 1 0;
      min-width: 40px;
      max-width: 52px;
      min-height: 44px;
      padding: 6px;
    }

    .nav-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .nav-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .nav-btn.active {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border-color: var(--color-tinta);
    }

    .jardin-header {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      margin: var(--space-xs) 0;
    }

    .jardin-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.6;
      margin: 0;
    }

    .frog-name-badge {
      font-family: var(--font-pixel);
      font-size: 0.5625rem;
      color: var(--color-tinta);
      background-color: var(--color-overlay-crema);
      padding: 2px 8px;
      border-radius: var(--border-radius-sm);
      border: 1px solid var(--color-bosque);
      margin-top: 2px;
    }

    .jardin-world-hint {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      margin: 0;
      opacity: 0.85;
    }

    .stage-wrapper {
      position: relative;
      width: 100%;
      max-width: 344px;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: var(--space-xs) 0;
    }

    .canvas-container {
      position: relative;
      width: 320px;
      height: 270px;
      background: transparent;
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      cursor: pointer;
    }

    .stage-canvas {
      width: 100%;
      height: 100%;
      image-rendering: pixelated;
      display: block;
    }

    .frog-speech-bubble {
      position: absolute;
      top: 22%;
      left: 50%;
      transform: translate(-50%, -50%);
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: 6px 14px;
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      box-shadow: 0 4px 14px rgba(43, 58, 66, 0.28);
      pointer-events: auto;
      cursor: pointer;
      z-index: 30;
      white-space: nowrap;
      text-align: center;
      animation: floatSpeech 6s ease-out forwards;
      user-select: none;
    }

    /* ── Adaptación para PC / Escritorio ── */
    .jardin-screen.jardin-pc-mode {
      padding: var(--space-sm) var(--space-lg) var(--space-sm);
      overflow: hidden;
    }

    .jardin-screen.jardin-pc-mode .jardin-nav {
      max-width: 620px;
      flex-shrink: 0;
    }

    .jardin-screen.jardin-pc-mode .stage-wrapper {
      flex: 1 1 auto;
      max-width: 680px;
      width: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: var(--space-xs) 0;
    }

    .jardin-screen.jardin-pc-mode .canvas-container {
      /* Crece para llenar el espacio disponible manteniendo proporción 160:135 */
      width: 100%;
      max-width: 680px;
      height: auto;
      aspect-ratio: 160 / 135;
      max-height: calc(100% - 4px);
      border-width: 4px;
      box-shadow: 0 10px 30px rgba(43, 58, 66, 0.28);
    }

    .jardin-screen.jardin-pc-mode .jardin-actions {
      max-width: 620px;
      width: 100%;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-xs);
      flex-shrink: 0;
      margin-top: var(--space-xs);
    }

    .jardin-screen.jardin-pc-mode .jardin-header {
      flex-shrink: 0;
      margin: 2px 0;
    }

    .jardin-screen.jardin-pc-mode .action-btn {
      padding: var(--space-xs) var(--space-xs);
      font-size: 13px;
    }

    .jardin-screen.jardin-pc-mode .frog-speech-bubble {
      font-size: 15px;
      padding: 8px 18px;
      top: 32%;
      box-shadow: 0 6px 20px rgba(43, 58, 66, 0.35);
    }

    .jardin-screen.jardin-pc-mode .acomodar-panel {
      max-width: 580px;
    }

    .jardin-screen.jardin-pc-mode .acomodar-item-thumb {
      width: 50px;
      height: 50px;
    }

    .pc-keyboard-hint {
      font-family: var(--font-ui);
      font-size: 11px;
      color: var(--color-tinta);
      opacity: 0.82;
      margin-top: 6px;
      text-align: center;
      display: none;
      line-height: 1.3;
    }

    .jardin-screen.jardin-pc-mode .pc-keyboard-hint {
      display: block;
    }

    .frog-speech-bubble::after {
      content: '';
      position: absolute;
      bottom: -7px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 7px 6px 0 6px;
      border-style: solid;
      border-color: var(--color-tinta) transparent transparent transparent;
    }

    @keyframes floatSpeech {
      0% { opacity: 0; transform: translate(-50%, -35%) scale(0.9); }
      8% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -58%) scale(0.95); }
    }

    @media (prefers-reduced-motion: reduce) {
      .frog-speech-bubble {
        animation: none;
        opacity: 1;
        transform: translate(-50%, -50%);
      }
    }

    /* Grilla de colocación (Modo Acomodar) */
    .decor-grid-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: grid;
      grid-template-columns: repeat(8, minmax(0, 1fr));
      grid-template-rows: repeat(7, minmax(0, 1fr));
      gap: 0;
      padding: 0;
      box-sizing: border-box;
      background-color: rgba(43, 58, 66, 0.35);
      z-index: 15;
    }

    .grid-cell-btn {
      background-color: rgba(246, 239, 201, 0.15);
      border: 1px dashed rgba(246, 239, 201, 0.45);
      border-radius: 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      min-height: 0;
      min-width: 0;
      box-sizing: border-box;
      position: relative;
      transition: background-color var(--transition-fast), border-color var(--transition-fast);
      width: 100%;
      height: 100%;
    }

    .grid-cell-btn:hover, .grid-cell-btn:focus-visible {
      background-color: rgba(246, 239, 201, 0.5);
      outline: 2px solid var(--color-acento);
      outline-offset: -2px;
    }

    .grid-cell-btn.cell-compatible {
      background-color: rgba(142, 209, 207, 0.4);
      border: 2px dashed var(--color-menta);
      animation: pulseCell 2s infinite ease-in-out;
    }

    .grid-cell-btn.cell-incompatible {
      opacity: 0.25;
      cursor: not-allowed;
    }

    @keyframes pulseCell {
      0%, 100% { background-color: rgba(142, 209, 207, 0.3); }
      50% { background-color: rgba(142, 209, 207, 0.6); }
    }

    .grid-cell-btn.center-frog {
      background-color: rgba(63, 111, 94, 0.45);
      border: 1px solid var(--color-bosque);
      cursor: default;
    }

    .cell-placed-badge {
      font-size: 11px;
      font-weight: 700;
      color: var(--color-crema);
      background: var(--color-bosque);
      border-radius: 50%;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 1px 3px rgba(0,0,0,0.3);
    }

    .acomodar-panel {
      width: 100%;
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
      margin-top: var(--space-xs);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .acomodar-items-row {
      display: flex;
      gap: var(--space-xs);
      overflow-x: auto;
      padding: 4px 2px;
    }

    .acomodar-item-thumb {
      width: 44px;
      height: 44px;
      background-color: var(--color-salvia);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform var(--transition-fast);
      padding: 0;
    }

    .vestir-panel {
      width: 100%;
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
      margin-top: var(--space-xs);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      box-sizing: border-box;
    }

    .jardin-screen.jardin-pc-mode .vestir-panel {
      max-width: 620px;
    }

    .vestir-tabs {
      display: flex;
      gap: 6px;
      width: 100%;
    }

    .vestir-tab {
      flex: 1;
      min-height: 40px;
      min-width: 0;
      padding: 4px 4px;
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
      overflow: hidden;
      transition: background-color var(--transition-fast), color var(--transition-fast);
    }

    .vestir-tab.active {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border-color: var(--color-tinta);
    }

    .vestir-items-row {
      display: flex;
      gap: var(--space-xs);
      overflow-x: auto;
      padding: 4px 2px;
    }

    .vestir-item-btn {
      min-width: 72px;
      min-height: 70px;
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      padding: 4px 6px;
      cursor: pointer;
      flex-shrink: 0;
      color: var(--color-tinta);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      line-height: 1.15;
      text-align: center;
      transition: transform var(--transition-fast), background-color var(--transition-fast);
    }

    .vestir-item-btn:hover {
      transform: translateY(-1px);
    }

    .vestir-item-btn.selected {
      background-color: var(--color-salvia);
      border: 3px solid var(--color-acento);
    }

    .vestir-item-btn:focus-visible,
    .vestir-tab:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 2px;
    }

    .acomodar-item-thumb.selected {
      border: 3px solid var(--color-acento);
      transform: translateY(-2px);
    }

    .jardin-actions {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-xs);
      margin-top: var(--space-xs);
    }

    .action-btn {
      font-family: var(--font-ui);
      font-size: 12px;
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) 6px;
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-align: center;
      line-height: 1.25;
      white-space: normal;
      overflow-wrap: break-word;
      word-break: break-word;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .action-btn.secondary {
      background-color: var(--color-musgo);
    }

    .action-btn.tertiary {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border-color: var(--color-bosque);
    }

    .action-btn:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .action-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    /* Modal de Regalo y de Nombre */
    .modal-overlay {
      position: absolute;
      inset: 0;
      background-color: rgba(43, 58, 66, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-md);
      z-index: 50;
      backdrop-filter: blur(2px);
    }

    .modal-card {
      background-color: var(--color-crema);
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-lg);
      padding: var(--space-md);
      max-width: 320px;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: var(--space-sm);
      box-shadow: var(--shadow-desktop-frame);
    }

    .modal-title {
      font-family: var(--font-pixel);
      font-size: 0.6875rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.6;
    }

    .modal-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      line-height: 1.4;
      margin: 0;
    }

    /* ── Cartel "¿Qué hay de nuevo?" ── */
    .whats-new-card {
      border-color: var(--color-bosque);
      background: linear-gradient(
        160deg,
        var(--color-menta) 0%,
        var(--color-crema) 60%
      );
      position: relative;
    }

    .whats-new-chip {
      display: inline-block;
      font-family: var(--font-pixel);
      font-size: 0.5rem;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      padding: 3px 8px;
      border-radius: 999px;
      letter-spacing: 0.03em;
    }

    .whats-new-emoji {
      font-size: 2.5rem;
      line-height: 1;
      /* Respeta prefers-reduced-motion: animación desactivada si se prefiere */
      animation: whatsNewBounce 0.6s ease-out both;
    }

    @media (prefers-reduced-motion: reduce) {
      .whats-new-emoji {
        animation: none;
      }
    }

    @keyframes whatsNewBounce {
      0%   { transform: scale(0.5); opacity: 0; }
      70%  { transform: scale(1.15); opacity: 1; }
      100% { transform: scale(1); }
    }

    .whats-new-btn-row {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      width: 100%;
    }

    .name-input {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      padding: var(--space-sm);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      width: 100%;
      box-sizing: border-box;
      text-align: center;
      background-color: var(--color-menta);
      color: var(--color-tinta);
    }

    .name-input:focus {
      outline: 3px solid var(--color-acento);
    }

    .reminder-inapp-banner {
      width: 100%;
      max-width: 320px;
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-xs);
      box-shadow: var(--shadow-sm);
      margin-top: 4px;
    }

    .reminder-banner-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      margin: 0;
      line-height: 1.35;
    }

    .reminder-banner-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 1px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: 6px 10px;
      cursor: pointer;
      flex-shrink: 0;
      min-height: 36px;
      box-sizing: border-box;
    }

    .support-card-section {
      width: 100%;
      max-width: 320px;
      background-color: var(--color-crema);
      border: 2px solid var(--color-salvia);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      margin-top: var(--space-xs);
      box-shadow: var(--shadow-sm);
    }

    .support-card-title {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
    }

    .support-card-msg {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      line-height: 1.45;
      margin: 0;
    }

    .support-actions-row {
      display: flex;
      gap: var(--space-xs);
      margin-top: 4px;
    }

    .support-action-btn {
      flex: 1;
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      padding: var(--space-xs);
      border-radius: var(--border-radius-sm);
      text-align: center;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 38px;
    }

    .support-action-btn.primary {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 1px solid var(--color-bosque);
    }

    .support-action-btn.secondary {
      background-color: transparent;
      color: var(--color-tinta);
      border: 1px solid var(--color-agua-profunda);
    }

    .support-never-link {
      align-self: center;
      font-family: var(--font-ui);
      font-size: 11px;
      color: var(--color-agua-profunda);
      background: none;
      border: none;
      cursor: pointer;
      text-decoration: underline;
      padding: 4px;
    }
  `
  document.head.appendChild(style)

  // ── 1. Barra de Navegación ──
  const nav = document.createElement('nav')
  nav.className = 'jardin-nav'
  nav.setAttribute('aria-label', 'Navegación del jardín')

  const backBtn = document.createElement('button')
  backBtn.className = 'nav-btn nav-btn-icon'
  backBtn.appendChild(createFaIcon('arrowLeft', { size: 15 }))
  backBtn.title = 'Volver al inicio'
  backBtn.setAttribute('aria-label', 'Volver al inicio')
  backBtn.addEventListener('click', () => {
    window.location.hash = '#/'
  })

  const coleccionBtn = document.createElement('button')
  coleccionBtn.className = 'nav-btn nav-btn-icon'
  coleccionBtn.appendChild(createFaIcon('heart', { size: 15 }))
  coleccionBtn.title = copy.jardin.coleccionBtn
  coleccionBtn.setAttribute('aria-label', 'Ver mi colección')
  coleccionBtn.addEventListener('click', () => {
    window.location.hash = '#/micoleccion'
  })

  const acomodarTopBtn = document.createElement('button')
  acomodarTopBtn.className = `nav-btn nav-btn-icon ${isAcomodarMode ? 'active' : ''}`
  acomodarTopBtn.appendChild(createFaIcon('rotate', { size: 15 }))
  acomodarTopBtn.title = copy.jardin.decorarBtn
  acomodarTopBtn.setAttribute('aria-label', 'Acomodar elementos')
  acomodarTopBtn.addEventListener('click', () => {
    isAcomodarMode = !isAcomodarMode
    if (isAcomodarMode) isVestirMode = false
    updateAcomodarUI()
  })

  const vestirTopBtn = document.createElement('button')
  vestirTopBtn.className = 'nav-btn nav-btn-icon'
  vestirTopBtn.appendChild(createFaIcon('shirt', { size: 15 }))
  vestirTopBtn.title = copy.jardin.vestirBtn
  vestirTopBtn.setAttribute('aria-label', 'Vestir al sapo')
  vestirTopBtn.addEventListener('click', () => {
    isVestirMode = !isVestirMode
    if (isVestirMode) isAcomodarMode = false
    updateAcomodarUI()
  })

  const settingsBtn = document.createElement('button')
  settingsBtn.className = 'nav-btn nav-btn-icon'
  settingsBtn.appendChild(createFaIcon('gear', { size: 15 }))
  settingsBtn.title = copy.jardin.ajustesBtn
  settingsBtn.setAttribute('aria-label', 'Ajustes')
  settingsBtn.addEventListener('click', () => {
    window.location.hash = '#/ajustes'
  })

  nav.appendChild(backBtn)
  nav.appendChild(coleccionBtn)
  nav.appendChild(acomodarTopBtn)
  nav.appendChild(vestirTopBtn)

  if (gardenState.showWeekInGarden !== false) {
    const semanaBtn = document.createElement('button')
    semanaBtn.className = 'nav-btn nav-btn-icon'
    semanaBtn.appendChild(createFaIcon('bookOpen', { size: 15 }))
    semanaBtn.title = copy.jardin.semanaBtn
    semanaBtn.setAttribute('aria-label', 'Ver resumen de mi semana')
    semanaBtn.addEventListener('click', () => {
      window.location.hash = '#/semana'
    })
    nav.appendChild(semanaBtn)
  }

  // Botón para alternar vista amplia de PC vs compacta (solo en desarrollo)
  if (import.meta.env.DEV) {
    const pcToggleBtn = document.createElement('button')
    pcToggleBtn.className = 'nav-btn nav-btn-icon'
    const updatePcToggleBtn = () => {
      pcToggleBtn.innerHTML = ''
      pcToggleBtn.appendChild(createFaIcon(isPcView ? 'mobile' : 'desktop', { size: 14 }))
      const tip = isPcView ? 'Cambiar a vista compacta de celular' : 'Cambiar a vista amplia de PC'
      pcToggleBtn.title = tip
      pcToggleBtn.setAttribute('aria-label', tip)
    }
    updatePcToggleBtn()
    pcToggleBtn.addEventListener('click', () => {
      isPcView = !isPcView
      try {
        localStorage.setItem(PC_VIEW_STORAGE_KEY, isPcView ? 'true' : 'false')
      } catch {
        // Ignorado
      }
      applyPcView()
      updatePcToggleBtn()
    })
    nav.appendChild(pcToggleBtn)
  }

  nav.appendChild(settingsBtn)

  // ── 2. Cabecera ──
  const header = document.createElement('header')
  header.className = 'jardin-header'

  const title = document.createElement('h1')
  title.className = 'jardin-title'
  title.textContent = copy.jardin.title

  header.appendChild(title)

  if (gardenState.frogName) {
    const nameBadge = document.createElement('span')
    nameBadge.className = 'frog-name-badge'
    nameBadge.textContent = `Sapo: ${gardenState.frogName}`
    header.appendChild(nameBadge)
  }

  const worldHint = document.createElement('p')
  worldHint.className = 'jardin-world-hint'
  worldHint.textContent = world.label
  header.appendChild(worldHint)

  // ── 3. Escenario Canvas del Jardín ──
  const stageWrapper = document.createElement('div')
  stageWrapper.className = 'stage-wrapper'

  const canvasContainer = document.createElement('div')
  canvasContainer.className = 'canvas-container'

  // Canvas lógico de 160x135 (renderizado a 320x270 para grilla 8x7 nítida)
  const SCENE_W = 160
  const SCENE_H = 135
  const { canvas, ctx } = createPixelCanvas(SCENE_W * 2, SCENE_H * 2)
  canvas.className = 'stage-canvas'
  // Eliminar los estilos inline de tamaño fijo que impone createPixelCanvas
  // para que el CSS (width:100%; height:100%) pueda escalar el canvas libremente.
  canvas.style.width = ''
  canvas.style.height = ''
  canvasContainer.appendChild(canvas)

  // Mensaje flotante al tocar al sapo
  let speechEl: HTMLElement | null = null
  let speechTimer: any = null
  let frogHopOffset = 0
  let frogHopTimer: any = null
  let lastFrogTapTime = 0

  const triggerFrogTap = () => {
    const now = performance.now()
    if (now - lastFrogTapTime < 250) return
    lastFrogTapTime = now

    playChime()
    // Animación de salto chiquito
    frogHopOffset = -10
    if (frogHopTimer) clearTimeout(frogHopTimer)
    frogHopTimer = setTimeout(() => {
      frogHopOffset = 0
    }, 280)

    // Limpiar temporizador previo para evitar que se borre antes de tiempo
    if (speechTimer) {
      clearTimeout(speechTimer)
      speechTimer = null
    }
    if (speechEl) {
      speechEl.remove()
      speechEl = null
    }

    // Mostrar frase corta y mantenerla 6 segundos completos
    const phrase = copy.jardin.frogTap[Math.floor(Math.random() * copy.jardin.frogTap.length)]
    speechEl = document.createElement('div')
    speechEl.className = 'frog-speech-bubble'
    speechEl.textContent = phrase
    speechEl.title = 'Tocá para cerrar'
    const speechCreatedAt = Date.now()

    // Permitir cerrarlo tocando el cartel
    // Guarda de 600ms: evita que el click sintético (mobile) cierre la burbuja al instante
    speechEl.addEventListener('click', (e) => {
      e.stopPropagation()
      if (Date.now() - speechCreatedAt < 600) return
      if (speechTimer) {
        clearTimeout(speechTimer)
        speechTimer = null
      }
      speechEl?.remove()
      speechEl = null
    })

    canvasContainer.appendChild(speechEl)

    speechTimer = setTimeout(() => {
      speechEl?.remove()
      speechEl = null
      speechTimer = null
    }, 6000)
  }

  canvasContainer.addEventListener('click', (e) => {
    if (isAcomodarMode) return
    // Tocar el área central (sapo sentado en el nenúfar)
    const rect = canvasContainer.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const clickY = e.clientY - rect.top
    const scaleX = (SCENE_W * 2) / rect.width
    const scaleY = (SCENE_H * 2) / rect.height
    const canvasClickX = clickX * scaleX
    const canvasClickY = clickY * scaleY

    const frogCenterX = SCENE_W
    const frogCenterY = 155
    if (Math.hypot(canvasClickX - frogCenterX, canvasClickY - frogCenterY) < 55) {
      triggerFrogTap()
    }
  })

  // En PC: cursor dinámico y tooltip interactivo sobre el sapo
  canvasContainer.addEventListener('mousemove', (e) => {
    if (isAcomodarMode) return
    const rect = canvasContainer.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const clickY = e.clientY - rect.top
    const scaleX = (SCENE_W * 2) / rect.width
    const scaleY = (SCENE_H * 2) / rect.height
    const canvasClickX = clickX * scaleX
    const canvasClickY = clickY * scaleY

    const frogCenterX = SCENE_W
    const frogCenterY = 155
    if (Math.hypot(canvasClickX - frogCenterX, canvasClickY - frogCenterY) < 55) {
      canvasContainer.style.cursor = 'pointer'
      canvasContainer.title = gardenState.frogName
        ? `Tu sapo ${gardenState.frogName} (clic o barra espaciadora)`
        : 'Tu sapo (clic o barra espaciadora)'
    } else {
      canvasContainer.style.cursor = 'default'
      canvasContainer.title = ''
    }
  })

  canvasContainer.addEventListener('mouseleave', () => {
    canvasContainer.style.cursor = 'default'
    canvasContainer.title = ''
  })

  // Instancias de sprites
  const frogSpriteDef = MOOD_SPRITES[lastMood] ?? frogIdle
  const instFrog = createSpriteInstance(frogSpriteDef)
  const instPad = createSpriteInstance(lilypad)
  const instMoon = createSpriteInstance(moonCrescent)

  // Cache de instancias de decoraciones colocadas
  const decorationInstances = new Map<string, any>()
  const syncDecorationInstances = () => {
    decorationInstances.clear()
    for (const dec of gardenState.placedDecorations) {
      const item = CATALOG_ITEMS_BY_ID.get(dec.catalogId)
      if (item) {
        decorationInstances.set(dec.id, createSpriteInstance(item.sprite))
      }
    }
  }
  syncDecorationInstances()

  // Loop de dibujo y animación a ~30 fps
  let animFrameId: number | null = null
  let lastFrameTime = 0
  const FPS_INTERVAL = 1000 / 30
  let isTabVisible = true

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canAnimate = gardenState.gardenAnimationsEnabled && !reducedMotion

  const renderScene = (timestamp: number) => {
    const W = SCENE_W * 2 // 320
    const H = SCENE_H * 2 // 270

    // 1. Cielo con degradé pixel art suave
    ctx.fillStyle = world.skyColors.top
    ctx.fillRect(0, 0, W, 38)

    // Franja de dithering entre cielo superior e inferior
    ctx.fillStyle = world.skyColors.bottom
    ctx.fillRect(0, 38, W, 18)
    for (let x = 0; x < W; x += 4) {
      ctx.fillRect(x + (x % 8 === 0 ? 0 : 2), 36, 2, 2)
    }

    // Luna, estrellas y luciérnagas de noche, o nubes y pajaritos de día
    if (world.isNight) {
      drawSprite(ctx, instMoon, 248, 8, 2)
      const t = timestamp * 0.003
      const stars = [
        { x: 26, y: 12, s: 2, phase: 0 },
        { x: 64, y: 22, s: 1, phase: 1.2 },
        { x: 106, y: 14, s: 2, phase: 2.4 },
        { x: 148, y: 9, s: 1, phase: 3.6 },
        { x: 186, y: 24, s: 2, phase: 0.8 },
        { x: 222, y: 16, s: 1, phase: 2.1 },
        { x: 294, y: 18, s: 2, phase: 4.8 },
      ]
      for (const st of stars) {
        const glow = Math.sin(t + st.phase)
        ctx.fillStyle = glow > 0.3 ? palette.crema : palette.azulNiebla
        ctx.fillRect(st.x, st.y, st.s, st.s)
        if (st.s > 1 && glow > 0.7) {
          ctx.fillRect(st.x - 1, st.y, 1, 1)
          ctx.fillRect(st.x + st.s, st.y, 1, 1)
        }
      }
      // Luciérnagas suaves sobre el bosque
      if (canAnimate) {
        ctx.fillStyle = palette.sol
        ctx.fillRect(48 + Math.sin(t * 0.7) * 6, 48 + Math.cos(t) * 3, 2, 2)
        ctx.fillRect(216 + Math.cos(t * 0.6) * 7, 50 + Math.sin(t * 1.1) * 3, 2, 2)
        ctx.fillRect(284 + Math.sin(t * 0.8 + 1) * 5, 44 + Math.cos(t * 0.9) * 3, 2, 2)
      }
    } else {
      // Nubes pixeladas suaves en capas
      ctx.fillStyle = world.skyColors.bottom === palette.azulNiebla ? palette.crema : palette.menta
      ctx.fillRect(28, 16, 22, 6)
      ctx.fillRect(33, 12, 12, 4)
      ctx.fillRect(142, 14, 18, 5)
      ctx.fillRect(146, 11, 10, 3)
      ctx.fillRect(236, 20, 26, 6)
      ctx.fillRect(242, 16, 14, 4)
      // Pajaritos lejanos sutiles
      ctx.fillStyle = palette.bosque
      ctx.fillRect(92, 18, 2, 1)
      ctx.fillRect(94, 19, 2, 1)
      ctx.fillRect(96, 18, 2, 1)
      ctx.fillRect(204, 12, 2, 1)
      ctx.fillRect(206, 13, 2, 1)
      ctx.fillRect(208, 12, 2, 1)
    }

    // 2. Banda de tierra alta / bosque de fondo (fila 1 de la grilla)
    ctx.fillStyle = palette.bosque
    ctx.fillRect(0, 52, W, 4)
    for (let bx = 0; bx < W; bx += 18) {
      ctx.fillRect(bx + 2, 47, 14, 7)
      ctx.fillRect(bx + 4, 44, 10, 4)
    }
    // Luces de musgo sobre los arbustos
    ctx.fillStyle = palette.musgo
    for (let bx = 0; bx < W; bx += 36) {
      ctx.fillRect(bx + 6, 46, 6, 3)
      ctx.fillRect(bx + 24, 48, 5, 2)
    }
    ctx.fillStyle = world.foliageColor
    ctx.fillRect(0, 54, W, 38)

    // Detallitos de flores silvestres en la tierra alta
    ctx.fillStyle = palette.crema
    ctx.fillRect(24, 62, 2, 2)
    ctx.fillRect(96, 68, 2, 2)
    ctx.fillRect(180, 60, 2, 2)
    ctx.fillRect(256, 64, 2, 2)
    ctx.fillRect(298, 60, 2, 2)
    ctx.fillStyle = palette.sol
    ctx.fillRect(58, 66, 2, 2)
    ctx.fillRect(138, 58, 2, 2)
    ctx.fillRect(220, 70, 2, 2)
    ctx.fillStyle = palette.acento
    ctx.fillRect(40, 70, 2, 2)
    ctx.fillRect(274, 68, 2, 2)

    // Piedras pequeñas en el fondo
    ctx.fillStyle = palette.azulNiebla
    ctx.fillRect(42, 76, 6, 3)
    ctx.fillRect(44, 74, 4, 2)
    ctx.fillRect(164, 72, 8, 4)
    ctx.fillRect(166, 70, 5, 2)
    ctx.fillRect(284, 76, 6, 3)
    // Hongitos de fondo sutiles
    ctx.fillStyle = palette.musgo
    ctx.fillRect(74, 78, 4, 6)
    ctx.fillRect(72, 78, 8, 3)
    ctx.fillStyle = palette.crema
    ctx.fillRect(74, 76, 4, 2)
    ctx.fillRect(204, 74, 4, 6)
    ctx.fillRect(202, 74, 8, 3)
    ctx.fillStyle = palette.acento
    ctx.fillRect(204, 72, 4, 2)

    // 3. Estanque de agua (filas 2, 3 y 4)
    ctx.fillStyle = palette.bosque
    ctx.beginPath()
    ctx.ellipse(SCENE_W, 144, 150, 54, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = palette.musgo
    ctx.beginPath()
    ctx.ellipse(SCENE_W, 144, 147, 51, 0, 0, Math.PI * 2)
    ctx.fill()

    // Masa de agua principal
    ctx.fillStyle = world.waterColor
    ctx.beginPath()
    ctx.ellipse(SCENE_W, 144, 143, 48, 0, 0, Math.PI * 2)
    ctx.fill()

    // Suaves reflejos y ondas de agua animadas
    const waveT = timestamp * 0.002
    ctx.fillStyle = palette.turquesa
    ctx.fillRect(42 + Math.sin(waveT) * 4, 122, 24, 2)
    ctx.fillRect(194 + Math.sin(waveT + 1) * 5, 128, 28, 2)
    ctx.fillRect(62 + Math.sin(waveT + 2) * 4, 156, 20, 2)
    ctx.fillRect(216 + Math.sin(waveT + 3) * 5, 162, 26, 2)

    ctx.fillStyle = palette.celesteAgua
    ctx.fillRect(98 + Math.cos(waveT) * 3, 114, 18, 1)
    ctx.fillRect(160 + Math.cos(waveT + 2) * 3, 170, 22, 1)
    ctx.fillRect(116 + Math.sin(waveT + 0.5) * 3, 138, 14, 1)
    ctx.fillRect(242 + Math.cos(waveT + 1.5) * 3, 146, 16, 1)
    // Brillos chiquitos en el agua
    ctx.fillStyle = palette.crema
    ctx.fillRect(80, 126, 2, 1)
    ctx.fillRect(230, 136, 2, 1)

    // Onda concéntrica tenue bajo el nenúfar (centrada en el sapo)
    ctx.strokeStyle = palette.turquesa
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.ellipse(SCENE_W, 178, 38 + Math.sin(waveT * 1.5) * 2, 10, 0, 0, Math.PI * 2)
    ctx.stroke()

    // Juncos y totoras a los costados del estanque
    const junkSwayL = Math.sin(waveT * 0.8) * 1
    ctx.fillStyle = palette.bosque
    ctx.fillRect(26 + junkSwayL, 112, 2, 24)
    ctx.fillRect(38 + junkSwayL, 116, 2, 20)
    ctx.fillRect(280 - junkSwayL, 114, 2, 22)
    ctx.fillRect(294 - junkSwayL, 110, 2, 26)
    ctx.fillStyle = palette.acento
    ctx.fillRect(25 + junkSwayL, 110, 4, 5)
    ctx.fillRect(293 - junkSwayL, 108, 4, 5)
    ctx.fillStyle = palette.salvia
    ctx.fillRect(36 + junkSwayL, 114, 6, 4)
    ctx.fillRect(278 - junkSwayL, 112, 6, 4)

    // 4. Banda de tierra baja / primer plano (filas 5 y 6)
    ctx.fillStyle = world.foliageColor
    ctx.fillRect(0, 194, W, H - 194)

    // Parches suaves de musgo en primer plano
    ctx.fillStyle = palette.musgo
    ctx.fillRect(14, 214, 34, 8)
    ctx.fillRect(18, 212, 24, 4)
    ctx.fillRect(252, 224, 42, 10)
    ctx.fillRect(258, 222, 28, 4)
    ctx.fillRect(128, 244, 46, 8)

    // Briznas de hierba silvestre en el borde inferior del estanque
    ctx.fillStyle = palette.bosque
    for (let gx = 0; gx < W; gx += 8) {
      ctx.fillRect(gx + 2, 192, 3, 4)
      ctx.fillRect(gx + 4, 190, 2, 4)
    }
    ctx.fillStyle = palette.salvia
    for (let gx = 0; gx < W; gx += 12) {
      ctx.fillRect(gx + 1, 193, 2, 3)
    }

    // Margaritas y flores pequeñas en la tierra baja
    const daisies = [
      { x: 56, y: 208 },
      { x: 188, y: 204 },
      { x: 244, y: 248 },
      { x: 88, y: 250 },
    ]
    for (const d of daisies) {
      ctx.fillStyle = palette.crema
      ctx.fillRect(d.x - 1, d.y, 3, 1)
      ctx.fillRect(d.x, d.y - 1, 1, 3)
      ctx.fillStyle = palette.sol
      ctx.fillRect(d.x, d.y, 1, 1)
    }
    ctx.fillStyle = palette.acento
    ctx.fillRect(30, 228, 2, 2)
    ctx.fillRect(146, 218, 2, 2)
    ctx.fillRect(216, 214, 2, 2)
    ctx.fillRect(288, 206, 2, 2)
    ctx.fillRect(172, 256, 2, 2)

    // Piedritas lisas en los rincones
    ctx.fillStyle = palette.azulNiebla
    ctx.fillRect(16, 248, 8, 4)
    ctx.fillRect(18, 246, 5, 2)
    ctx.fillRect(286, 250, 9, 4)
    ctx.fillRect(288, 248, 5, 2)
    ctx.fillRect(106, 232, 6, 3)
    ctx.fillRect(108, 230, 4, 2)
    ctx.fillStyle = palette.tinta
    ctx.fillRect(16, 252, 8, 1)
    ctx.fillRect(286, 254, 9, 1)
    ctx.fillRect(106, 235, 6, 1)

    // 5. Dibujar decoraciones colocadas en la grilla
    const CELL_W = W / GARDEN_GRID_COLS // 40px con 8 cols
    const CELL_H = H / GARDEN_GRID_ROWS // ≈38.57px con 7 filas

    for (const dec of gardenState.placedDecorations) {
      const inst = decorationInstances.get(dec.id)
      if (inst) {
        if (canAnimate) tickSprite(inst, timestamp)
        const posX = Math.round(dec.x * CELL_W + (CELL_W - 32) / 2)
        const posY = Math.round(dec.y * CELL_H + (CELL_H - 32) / 2)
        drawSprite(ctx, inst, posX, posY, 2)
      }
    }

    // 6. Nenúfar y Sapo Protagonista (centrados en el estanque)
    const padX = Math.round(SCENE_W - 28)
    const padY = Math.round(4 * CELL_H + (CELL_H - 24) / 2)
    drawSprite(ctx, instPad, padX, padY, 2)

    if (canAnimate) {
      tickSprite(instFrog, timestamp)
    }
    const frogX = padX - 4
    const frogY = padY - 44 + frogHopOffset
    drawSprite(ctx, instFrog, frogX, frogY, 2)

    // 7. Vestuario equipado sobre el sapo (cuerpo -> ojos -> cabeza)
    const equippedItems = getEquippedItems(gardenState.frogOutfit)
    for (const wItem of equippedItems) {
      drawSprite(ctx, createSpriteInstance(wItem.sprite), frogX, frogY, 2)
    }
  }

  const loop = (timestamp: number) => {
    if (!isTabVisible) return
    const elapsed = timestamp - lastFrameTime
    if (elapsed > FPS_INTERVAL) {
      lastFrameTime = timestamp - (elapsed % FPS_INTERVAL)
      renderScene(timestamp)
    }
    if (canAnimate) {
      animFrameId = requestAnimationFrame(loop)
    }
  }

  // Primer render inmediato
  renderScene(performance.now())
  if (canAnimate) {
    animFrameId = requestAnimationFrame(loop)
  }

  // Pausar en pestaña oculta
  const onVisibilityChange = () => {
    isTabVisible = !document.hidden
    if (isTabVisible && canAnimate) {
      lastFrameTime = performance.now()
      animFrameId = requestAnimationFrame(loop)
    } else if (animFrameId) {
      cancelAnimationFrame(animFrameId)
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange)

  // ── Overlay de Grilla y Selector de Acomodar ──
  const gridOverlay = document.createElement('div')
  gridOverlay.className = 'decor-grid-overlay'
  gridOverlay.style.display = isAcomodarMode ? 'grid' : 'none'

  const acomodarPanel = document.createElement('div')
  acomodarPanel.className = 'acomodar-panel'
  acomodarPanel.style.display = isAcomodarMode ? 'flex' : 'none'

  const updateGridOverlay = () => {
    gridOverlay.innerHTML = ''
    const selectedItem = selectedCatalogItemId ? CATALOG_ITEMS_BY_ID.get(selectedCatalogItemId) : null

    for (let r = 0; r < GARDEN_GRID_ROWS; r++) {
      for (let c = 0; c < GARDEN_GRID_COLS; c++) {
        const cellBtn = document.createElement('button')
        cellBtn.className = 'grid-cell-btn'
        const terrain = getCellTerrain(c, r)
        cellBtn.title = `Fila ${r + 1}, Columna ${c + 1} (${terrain})`

        // Celda central reservada para el sapo y nenúfar (col=3, fila=4 en grilla 8×7)
        if (c === 3 && r === 4) {
          cellBtn.classList.add('center-frog')
          cellBtn.disabled = true
          cellBtn.title = 'Lugar del sapo'
          cellBtn.innerHTML = '<span style="font-size: 14px; opacity: 0.85;" aria-hidden="true">🐸</span>'
          gridOverlay.appendChild(cellBtn)
          continue
        }

        // Buscar si hay objeto colocado
        const placed = gardenState.placedDecorations.find((p) => p.x === c && p.y === r)
        if (placed) {
          const item = CATALOG_ITEMS_BY_ID.get(placed.catalogId)
          cellBtn.title = `${item?.name || 'Objeto'} (tocá para guardar en la colección)`
          cellBtn.innerHTML = `<span class="cell-placed-badge" title="Tocá para guardar">✓</span>`
          cellBtn.addEventListener('click', () => {
            // Quitar el objeto y devolver a la colección
            gardenState = {
              ...gardenState,
              placedDecorations: removeItem(gardenState.placedDecorations, placed.id),
            }
            saveGardenState(gardenState)
            syncDecorationInstances()
            updateGridOverlay()
            updateAcomodarPanel()
            renderScene(performance.now())
          })
        } else {
          // Si hay un objeto seleccionado, indicar compatibilidad visual
          if (selectedItem) {
            if (isTerrainCompatible(selectedItem.terrain, terrain)) {
              cellBtn.classList.add('cell-compatible')
              cellBtn.title = `Colocar ${selectedItem.name} acá (${terrain})`
            } else {
              cellBtn.classList.add('cell-incompatible')
            }
          }

          cellBtn.addEventListener('click', () => {
            if (!selectedCatalogItemId) return
            const item = CATALOG_ITEMS_BY_ID.get(selectedCatalogItemId)
            if (!item) return

            if (!isTerrainCompatible(item.terrain, terrain)) {
              // Aviso calmo sin alert intrusivo
              const rowTitle = acomodarPanel.querySelector<HTMLElement>('.acomodar-hint')
              if (rowTitle) {
                rowTitle.textContent = `🌱 ${item.name} prefiere terreno de ${item.terrain}.`
                rowTitle.style.color = 'var(--color-acento)'
                setTimeout(() => {
                  rowTitle.textContent = `Tocá un casillero compatible para colocar:`
                  rowTitle.style.color = 'var(--color-bosque)'
                }, 2500)
              }
              return
            }

            const updatedPlacements = placeItem(
              gardenState.placedDecorations,
              item,
              c,
              r
            )

            gardenState = {
              ...gardenState,
              placedDecorations: updatedPlacements,
            }
            saveGardenState(gardenState)
            syncDecorationInstances()
            selectedCatalogItemId = null
            updateGridOverlay()
            updateAcomodarPanel()
            renderScene(performance.now())
          })
        }

        gridOverlay.appendChild(cellBtn)
      }
    }
  }

  const updateAcomodarPanel = () => {
    acomodarPanel.innerHTML = ''
    const rowTitle = document.createElement('span')
    rowTitle.className = 'acomodar-hint'
    rowTitle.style.cssText = 'font-family: var(--font-pixel); font-size: 0.5625rem; color: var(--color-bosque); line-height: 1.4;'
    rowTitle.textContent = selectedCatalogItemId
      ? `Tocá un casillero iluminado para colocar:`
      : copy.jardin.gridHint
    acomodarPanel.appendChild(rowTitle)

    const itemsRow = document.createElement('div')
    itemsRow.className = 'acomodar-items-row'

    // Items obtenidos que no estén actualmente colocados
    const placedCatalogIds = new Set(gardenState.placedDecorations.map((p) => p.catalogId))
    const availableItems = gardenState.obtainedItemIds
      .map((id) => CATALOG_ITEMS_BY_ID.get(id))
      .filter((item): item is CatalogItem => !!item && !placedCatalogIds.has(item.id))

    if (availableItems.length === 0) {
      const noneMsg = document.createElement('span')
      noneMsg.style.cssText = 'font-family: var(--font-ui); font-size: var(--font-size-xs); color: var(--color-tinta);'
      noneMsg.textContent = 'No tenés más objetos libres. Tocá uno colocado con ✓ para guardarlo.'
      itemsRow.appendChild(noneMsg)
    } else {
      for (const item of availableItems) {
        const thumb = document.createElement('button')
        thumb.className = `acomodar-item-thumb ${selectedCatalogItemId === item.id ? 'selected' : ''}`
        thumb.title = `${item.name} (${item.terrain})`
        const { canvas: cThumb, ctx: ctxThumb } = createPixelCanvas(32, 32)
        const inst = createSpriteInstance(item.sprite)
        drawSprite(ctxThumb, inst, 0, 0, 2)
        thumb.appendChild(cThumb)

        thumb.addEventListener('click', () => {
          selectedCatalogItemId = selectedCatalogItemId === item.id ? null : item.id
          updateGridOverlay()
          updateAcomodarPanel()
        })
        itemsRow.appendChild(thumb)
      }
    }
    acomodarPanel.appendChild(itemsRow)

    const doneBtn = document.createElement('button')
    doneBtn.className = 'action-btn'
    doneBtn.style.cssText = 'padding: var(--space-xs); min-height: 40px; font-size: var(--font-size-sm);'
    doneBtn.textContent = copy.jardin.gridDoneBtn
    doneBtn.addEventListener('click', () => {
      isAcomodarMode = false
      updateAcomodarUI()
    })
    acomodarPanel.appendChild(doneBtn)
  }

  const vestirPanel = document.createElement('div')
  vestirPanel.className = 'vestir-panel'
  vestirPanel.style.display = 'none'

  const updateVestirPanel = (preserveScroll = true) => {
    const prevRow = vestirPanel.querySelector<HTMLElement>('.vestir-items-row')
    const prevScrollLeft = preserveScroll && prevRow ? prevRow.scrollLeft : 0

    vestirPanel.innerHTML = ''
    const hint = document.createElement('span')
    hint.style.cssText = 'font-family: var(--font-pixel); font-size: 0.5625rem; color: var(--color-bosque); line-height: 1.4;'
    hint.textContent = copy.jardin.wardrobeHint
    vestirPanel.appendChild(hint)

    const tabsRow = document.createElement('div')
    tabsRow.className = 'vestir-tabs'
    for (const { slot, label } of WARDROBE_SLOTS_ORDER) {
      const tabBtn = document.createElement('button')
      tabBtn.type = 'button'
      tabBtn.className = `vestir-tab ${activeWardrobeSlot === slot ? 'active' : ''}`
      const hasEquipped = Boolean(gardenState.frogOutfit?.[slot])
      tabBtn.textContent = hasEquipped ? `${label} ✓` : label
      tabBtn.addEventListener('click', () => {
        activeWardrobeSlot = slot
        updateVestirPanel(false)
      })
      tabsRow.appendChild(tabBtn)
    }
    vestirPanel.appendChild(tabsRow)

    const itemsRow = document.createElement('div')
    itemsRow.className = 'vestir-items-row'

    const equippedInSlot = gardenState.frogOutfit?.[activeWardrobeSlot] ?? null

    // Opción para quitar prenda de la ranura activa
    const clearBtn = document.createElement('button')
    clearBtn.type = 'button'
    clearBtn.className = `vestir-item-btn ${!equippedInSlot ? 'selected' : ''}`
    clearBtn.title = 'Quitar prenda de esta categoría'
    const clearIcon = document.createElement('span')
    clearIcon.style.cssText = 'font-size: 16px; line-height: 32px;'
    clearIcon.textContent = '✕'
    clearIcon.setAttribute('aria-hidden', 'true')
    const clearLabel = document.createElement('span')
    clearLabel.textContent = copy.jardin.wardrobeEmptySlot
    clearBtn.appendChild(clearIcon)
    clearBtn.appendChild(clearLabel)
    clearBtn.addEventListener('click', () => {
      gardenState = {
        ...gardenState,
        frogOutfit: clearWardrobeSlot(gardenState.frogOutfit, activeWardrobeSlot),
      }
      saveGardenState(gardenState)
      updateVestirPanel()
      renderScene(performance.now())
    })
    itemsRow.appendChild(clearBtn)

    // Prendas disponibles en la ranura activa (vista previa sobre el sapo)
    const slotItems = WARDROBE_ITEMS.filter((item) => item.slot === activeWardrobeSlot)
    for (const item of slotItems) {
      const btn = document.createElement('button')
      btn.type = 'button'
      const isSelected = equippedInSlot === item.id
      btn.className = `vestir-item-btn ${isSelected ? 'selected' : ''}`
      btn.title = item.description

      const { canvas: cThumb, ctx: ctxThumb } = createPixelCanvas(32, 32)
      cThumb.style.width = '32px'
      cThumb.style.height = '32px'
      drawSprite(ctxThumb, createSpriteInstance(frogSpriteDef), 0, 0, 1)
      drawSprite(ctxThumb, createSpriteInstance(item.sprite), 0, 0, 1)
      btn.appendChild(cThumb)

      const labelEl = document.createElement('span')
      labelEl.textContent = item.name
      btn.appendChild(labelEl)

      btn.addEventListener('click', () => {
        gardenState = {
          ...gardenState,
          frogOutfit: toggleWardrobeItem(gardenState.frogOutfit, item.id),
        }
        saveGardenState(gardenState)
        updateVestirPanel()
        renderScene(performance.now())
      })
      itemsRow.appendChild(btn)
    }
    vestirPanel.appendChild(itemsRow)
    if (prevScrollLeft > 0) {
      itemsRow.scrollLeft = prevScrollLeft
    }

    const doneBtn = document.createElement('button')
    doneBtn.type = 'button'
    doneBtn.className = 'action-btn'
    doneBtn.style.cssText = 'padding: var(--space-xs); min-height: 40px; font-size: var(--font-size-sm);'
    doneBtn.textContent = copy.jardin.wardrobeDoneBtn
    doneBtn.addEventListener('click', () => {
      isVestirMode = false
      updateAcomodarUI()
    })
    vestirPanel.appendChild(doneBtn)
  }

  const updateAcomodarUI = () => {
    gridOverlay.style.display = isAcomodarMode ? 'grid' : 'none'
    acomodarPanel.style.display = isAcomodarMode ? 'flex' : 'none'
    vestirPanel.style.display = isVestirMode ? 'flex' : 'none'
    actions.style.display = isAcomodarMode || isVestirMode ? 'none' : ''
    acomodarTopBtn.classList.toggle('active', isAcomodarMode)
    vestirTopBtn.classList.toggle('active', isVestirMode)
    if (isAcomodarMode) {
      updateGridOverlay()
      updateAcomodarPanel()
    }
    if (isVestirMode) {
      updateVestirPanel()
    }
  }

  canvasContainer.appendChild(gridOverlay)
  stageWrapper.appendChild(canvasContainer)
  stageWrapper.appendChild(acomodarPanel)
  stageWrapper.appendChild(vestirPanel)

  // ── 4. Botones de Acción de Bienestar ──
  const actions = document.createElement('div')
  actions.className = 'jardin-actions'

  const pausaBtn = document.createElement('button')
  pausaBtn.className = 'action-btn'
  pausaBtn.appendChild(createFaIcon('spa', { size: 15 }))
  pausaBtn.appendChild(document.createTextNode(copy.jardin.pausaBtn))
  pausaBtn.addEventListener('click', () => {
    window.location.hash = '#/pausa'
  })

  const checkinBtn = document.createElement('button')
  checkinBtn.className = 'action-btn secondary'
  checkinBtn.appendChild(createFaIcon('frog', { size: 15 }))
  checkinBtn.appendChild(document.createTextNode(copy.jardin.checkinBtn))
  checkinBtn.addEventListener('click', () => {
    window.location.hash = '#/checkin'
  })

  const diarioBtn = document.createElement('button')
  diarioBtn.className = 'action-btn secondary'
  diarioBtn.appendChild(createFaIcon('moon', { size: 15 }))
  diarioBtn.appendChild(document.createTextNode(copy.jardin.diarioBtn))
  diarioBtn.addEventListener('click', () => {
    window.location.hash = '#/diario'
  })

  const historialBtn = document.createElement('button')
  historialBtn.className = 'action-btn tertiary'
  historialBtn.appendChild(createFaIcon('bookOpen', { size: 15 }))
  historialBtn.appendChild(document.createTextNode(copy.jardin.historialBtn))
  historialBtn.addEventListener('click', () => {
    window.location.hash = '#/historial'
  })

  actions.appendChild(pausaBtn)
  actions.appendChild(checkinBtn)
  actions.appendChild(diarioBtn)
  actions.appendChild(historialBtn)

  // ── 4.5. Banner In-App de Recordatorio (si coincide horario y no está descartado hoy) ──
  const activeReminder = checkInAppReminder(
    gardenState.reminders ?? [],
    new Date(),
    gardenState.dismissedInAppReminders ?? {},
    gardenState.vacationMode,
    today
  )

  let reminderBanner: HTMLElement | null = null
  if (activeReminder) {
    reminderBanner = document.createElement('div')
    reminderBanner.className = 'reminder-inapp-banner'
    reminderBanner.setAttribute('role', 'region')
    reminderBanner.setAttribute('aria-label', 'Recordatorio de pausa')

    const bText = document.createElement('p')
    bText.className = 'reminder-banner-text'
    bText.textContent = `⏰ ${activeReminder.eventText}`

    const bDismiss = document.createElement('button')
    bDismiss.type = 'button'
    bDismiss.className = 'reminder-banner-btn'
    bDismiss.textContent = 'Aflojar'
    bDismiss.addEventListener('click', () => {
      gardenState = {
        ...gardenState,
        dismissedInAppReminders: {
          ...(gardenState.dismissedInAppReminders ?? {}),
          [activeReminder.id]: today,
        },
      }
      saveGardenState(gardenState)
      reminderBanner?.remove()
      window.location.hash = '#/pausa'
    })

    reminderBanner.appendChild(bText)
    reminderBanner.appendChild(bDismiss)
  }

  // ── 4.6. Tarjeta de Apoyo Sensible (si cumple condiciones muy cuidadosas) ──
  let supportCard: HTMLElement | null = null
  const allEntries = entriesRes.success && entriesRes.data ? entriesRes.data : []
  const showSupport = shouldShowSupportNotice({
    entries: allEntries,
    currentDateStr: today,
    lastNoticeDateStr: gardenState.lastSupportNoticeDate,
    supportSuggestionsEnabled: gardenState.supportSuggestionsEnabled,
    vacationMode: gardenState.vacationMode,
  })

  if (showSupport) {
    supportCard = document.createElement('article')
    supportCard.className = 'support-card-section'
    supportCard.setAttribute('role', 'region')
    supportCard.setAttribute('aria-label', copy.apoyo.cardTitle)

    const sTitle = document.createElement('h2')
    sTitle.className = 'support-card-title'
    sTitle.textContent = copy.apoyo.cardTitle

    const sMsg = document.createElement('p')
    sMsg.className = 'support-card-msg'
    sMsg.textContent = copy.apoyo.cardMessage

    const sActions = document.createElement('div')
    sActions.className = 'support-actions-row'

    const sHelpBtn = document.createElement('a')
    sHelpBtn.className = 'support-action-btn primary'
    sHelpBtn.href = '#/ayuda'
    sHelpBtn.textContent = copy.apoyo.cardHelpBtn
    sHelpBtn.addEventListener('click', () => {
      gardenState = {
        ...gardenState,
        lastSupportNoticeDate: today,
      }
      saveGardenState(gardenState)
    })

    const sDismissBtn = document.createElement('button')
    sDismissBtn.type = 'button'
    sDismissBtn.className = 'support-action-btn secondary'
    sDismissBtn.textContent = copy.apoyo.cardDismissBtn
    sDismissBtn.addEventListener('click', () => {
      gardenState = {
        ...gardenState,
        lastSupportNoticeDate: today,
      }
      saveGardenState(gardenState)
      supportCard?.remove()
    })

    const sNeverBtn = document.createElement('button')
    sNeverBtn.type = 'button'
    sNeverBtn.className = 'support-never-link'
    sNeverBtn.textContent = copy.apoyo.cardNeverBtn
    sNeverBtn.addEventListener('click', () => {
      gardenState = {
        ...gardenState,
        supportSuggestionsEnabled: false,
        lastSupportNoticeDate: today,
      }
      saveGardenState(gardenState)
      supportCard?.remove()
    })

    sActions.appendChild(sHelpBtn)
    sActions.appendChild(sDismissBtn)
    supportCard.appendChild(sTitle)
    supportCard.appendChild(sMsg)
    supportCard.appendChild(sActions)
    supportCard.appendChild(sNeverBtn)
  }

  // Pista de teclado para PC
  const pcHint = document.createElement('p')
  pcHint.className = 'pc-keyboard-hint'
  pcHint.textContent = '💡 En PC: Espacio para interactuar con tu sapo · Tecla A para acomodar · Tecla V para vestir · Esc para salir'

  // Ensamblar pantalla
  section.appendChild(nav)
  section.appendChild(header)
  if (reminderBanner) section.appendChild(reminderBanner)
  section.appendChild(stageWrapper)
  if (supportCard) section.appendChild(supportCard)
  section.appendChild(actions)
  section.appendChild(pcHint)
  container.appendChild(section)

  // Atajos de teclado en PC
  const onKeyDown = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null
    const isInputActive =
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable)
    if (isInputActive) return

    if (e.code === 'Space') {
      if (!isAcomodarMode) {
        e.preventDefault()
        triggerFrogTap()
      }
    } else if (e.key === 'a' || e.key === 'A') {
      isAcomodarMode = !isAcomodarMode
      if (isAcomodarMode) isVestirMode = false
      updateAcomodarUI()
    } else if (e.key === 'v' || e.key === 'V') {
      isVestirMode = !isVestirMode
      if (isVestirMode) isAcomodarMode = false
      updateAcomodarUI()
    } else if (e.key === 'Escape') {
      if (speechEl) {
        if (speechTimer) clearTimeout(speechTimer)
        speechEl.remove()
        speechEl = null
      }
      if (isAcomodarMode || isVestirMode) {
        isAcomodarMode = false
        isVestirMode = false
        updateAcomodarUI()
      }
    }
  }
  window.addEventListener('keydown', onKeyDown)

  if (isAcomodarMode) {
    updateAcomodarUI()
  }

  // ── 4b. Modal "¿Qué hay de nuevo?" (primera apertura tras actualización) ──
  // Solo se muestra si no hay regalo diario ni pregunta de nombre pendientes,
  // para no apilar modales. Se guarda en localStorage con markSeen().
  const unseenNews = getUnseen()
  const showWhatsNew = unseenNews !== null && !pendingGift &&
    (gardenState.frogNameAnswered || gardenState.frogName !== null)

  if (showWhatsNew && unseenNews) {
    const newsEntry = unseenNews
    const newsOverlay = document.createElement('div')
    newsOverlay.className = 'modal-overlay'
    newsOverlay.setAttribute('role', 'dialog')
    newsOverlay.setAttribute('aria-modal', 'true')
    newsOverlay.setAttribute('aria-labelledby', 'whats-new-title')

    const newsModal = document.createElement('div')
    newsModal.className = 'modal-card whats-new-card'

    // Chip "Novedad" en la parte superior
    const chip = document.createElement('span')
    chip.className = 'whats-new-chip'
    chip.textContent = '✨ Novedad'
    chip.setAttribute('aria-hidden', 'true')

    // Emoji grande
    const emojiEl = document.createElement('div')
    emojiEl.className = 'whats-new-emoji'
    emojiEl.textContent = newsEntry.emoji
    emojiEl.setAttribute('aria-hidden', 'true')

    // Título
    const newsTitle = document.createElement('h2')
    newsTitle.id = 'whats-new-title'
    newsTitle.className = 'modal-title'
    newsTitle.textContent = newsEntry.title

    // Descripción
    const newsDesc = document.createElement('p')
    newsDesc.className = 'modal-desc'
    newsDesc.textContent = newsEntry.description

    // Fila de botones
    const btnRow = document.createElement('div')
    btnRow.className = 'whats-new-btn-row'

    // Botón de acción opcional (ej: "Ir a vestirlo")
    if (newsEntry.actionLabel && newsEntry.actionRoute) {
      const actionBtn = document.createElement('button')
      actionBtn.type = 'button'
      actionBtn.className = 'btn-primary'
      actionBtn.textContent = newsEntry.actionLabel
      actionBtn.addEventListener('click', () => {
        markSeen(newsEntry.id)
        newsOverlay.remove()
        // Si la ruta es el jardín mismo, simplemente activamos el modo vestir
        if (newsEntry.actionRoute === '#/jardin') {
          document.dispatchEvent(new CustomEvent('openVestirMode'))
        } else {
          window.location.hash = newsEntry.actionRoute!
        }
      })
      btnRow.appendChild(actionBtn)
    }

    // Botón de cerrar
    const dismissNewsBtn = document.createElement('button')
    dismissNewsBtn.type = 'button'
    dismissNewsBtn.className = 'action-btn'
    dismissNewsBtn.textContent = newsEntry.dismissLabel
    dismissNewsBtn.addEventListener('click', () => {
      markSeen(newsEntry.id)
      newsOverlay.remove()
    })
    btnRow.appendChild(dismissNewsBtn)

    newsModal.appendChild(chip)
    newsModal.appendChild(emojiEl)
    newsModal.appendChild(newsTitle)
    newsModal.appendChild(newsDesc)
    newsModal.appendChild(btnRow)
    newsOverlay.appendChild(newsModal)
    section.appendChild(newsOverlay)
    dismissNewsBtn.focus()
  }

  // ── 5. Modal de Regalo Diario (si corresponde) ──
  if (pendingGift) {
    const gift = pendingGift
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'

    const modal = document.createElement('div')
    modal.className = 'modal-card'

    const mTitle = document.createElement('h2')
    mTitle.className = 'modal-title'
    mTitle.textContent = copy.jardin.giftTitle

    // Preview del sprite recibido
    const { canvas: cGift, ctx: ctxGift } = createPixelCanvas(48, 48)
    const instGift = createSpriteInstance(gift.sprite)
    drawSprite(ctxGift, instGift, 0, 0, 3)

    const mName = document.createElement('h3')
    mName.style.cssText = 'font-family: var(--font-pixel); font-size: 0.625rem; color: var(--color-tinta); margin: 0;'
    mName.textContent = gift.name

    const mDesc = document.createElement('p')
    mDesc.className = 'modal-desc'
    mDesc.textContent = gift.description

    const dismissBtn = document.createElement('button')
    dismissBtn.className = 'action-btn'
    dismissBtn.textContent = copy.jardin.giftDismiss
    dismissBtn.addEventListener('click', () => {
      // Guardar regalo en el estado
      gardenState = {
        ...gardenState,
        obtainedItemIds: [...new Set([...gardenState.obtainedItemIds, gift.id])],
        lastGiftDate: today,
      }
      saveGardenState(gardenState)
      overlay.remove()
      playChime()
    })

    modal.appendChild(mTitle)
    modal.appendChild(cGift)
    modal.appendChild(mName)
    modal.appendChild(mDesc)
    modal.appendChild(dismissBtn)
    overlay.appendChild(modal)
    section.appendChild(overlay)
    dismissBtn.focus()
  }

  // ── 6. Pregunta sobre el Nombre del Sapo (una sola vez si no respondió) ──
  if (!pendingGift && !gardenState.frogNameAnswered && gardenState.frogName === null) {
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'

    const modal = document.createElement('div')
    modal.className = 'modal-card'

    const mTitle = document.createElement('h2')
    mTitle.className = 'modal-title'
    mTitle.textContent = copy.jardin.frogNamePrompt

    const input = document.createElement('input')
    input.type = 'text'
    input.maxLength = 20
    input.placeholder = copy.jardin.frogNamePlaceholder
    input.className = 'name-input'

    const btnRow = document.createElement('div')
    btnRow.style.cssText = 'display: flex; gap: var(--space-xs); width: 100%; margin-top: var(--space-xs);'

    const skipBtn = document.createElement('button')
    skipBtn.className = 'action-btn secondary'
    skipBtn.style.flex = '1'
    skipBtn.style.padding = 'var(--space-xs)'
    skipBtn.style.fontSize = 'var(--font-size-sm)'
    skipBtn.textContent = copy.jardin.frogNameSkip
    skipBtn.addEventListener('click', () => {
      gardenState = {
        ...gardenState,
        frogNameAnswered: true,
      }
      saveGardenState(gardenState)
      overlay.remove()
    })

    const saveNameBtn = document.createElement('button')
    saveNameBtn.className = 'action-btn'
    saveNameBtn.style.flex = '1'
    saveNameBtn.style.padding = 'var(--space-xs)'
    saveNameBtn.style.fontSize = 'var(--font-size-sm)'
    saveNameBtn.textContent = copy.jardin.frogNameSave
    saveNameBtn.addEventListener('click', () => {
      const val = input.value.trim()
      gardenState = {
        ...gardenState,
        frogName: val.length > 0 ? val : null,
        frogNameAnswered: true,
      }
      saveGardenState(gardenState)
      overlay.remove()
      if (gardenState.frogName) {
        const badge = document.createElement('span')
        badge.className = 'frog-name-badge'
        badge.textContent = `Sapo: ${gardenState.frogName}`
        header.insertBefore(badge, worldHint)
      }
    })

    btnRow.appendChild(skipBtn)
    btnRow.appendChild(saveNameBtn)

    modal.appendChild(mTitle)
    modal.appendChild(input)
    modal.appendChild(btnRow)
    overlay.appendChild(modal)
    section.appendChild(overlay)
  }

  // Listener para abrir el panel "Vestir" desde el modal de novedades
  const onOpenVestirMode = () => {
    isVestirMode = true
    isAcomodarMode = false
    updateAcomodarUI()
    vestirTopBtn.focus()
  }
  document.addEventListener('openVestirMode', onOpenVestirMode, { once: true })

  // Cleanup
  return () => {
    if (animFrameId) cancelAnimationFrame(animFrameId)
    document.removeEventListener('visibilitychange', onVisibilityChange)
    window.removeEventListener('keydown', onKeyDown)
    document.removeEventListener('openVestirMode', onOpenVestirMode)
    if (frogHopTimer) clearTimeout(frogHopTimer)
    container.classList.remove('container-jardin-pc')
    style.remove()
  }
}
