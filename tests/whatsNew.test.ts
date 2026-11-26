/**
 * tests/whatsNew.test.ts — Tests del módulo de novedades versionadas.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import {
  WHATS_NEW_ENTRIES,
  getUnseen,
  markSeen,
  _resetSeenForTest,
} from '../src/whatsNew'

describe('whatsNew', () => {
  beforeEach(() => {
    // Limpiar estado antes de cada test
    for (const entry of WHATS_NEW_ENTRIES) {
      _resetSeenForTest(entry.id)
    }
  })

  it('getUnseen devuelve la primera novedad si no fue vista', () => {
    const entry = getUnseen()
    expect(entry).not.toBeNull()
    expect(entry?.id).toBe('wardrobe-v1')
  })

  it('getUnseen devuelve null después de markSeen', () => {
    markSeen('wardrobe-v1')
    const entry = getUnseen()
    expect(entry).toBeNull()
  })

  it('markSeen es idempotente: llamarla dos veces no rompe nada', () => {
    markSeen('wardrobe-v1')
    markSeen('wardrobe-v1')
    expect(getUnseen()).toBeNull()
  })

  it('cada entrada tiene id, título, descripción y dismissLabel no vacíos', () => {
    for (const entry of WHATS_NEW_ENTRIES) {
      expect(entry.id.trim().length).toBeGreaterThan(0)
      expect(entry.title.trim().length).toBeGreaterThan(0)
      expect(entry.description.trim().length).toBeGreaterThan(0)
      expect(entry.dismissLabel.trim().length).toBeGreaterThan(0)
    }
  })

  it('si actionLabel existe, actionRoute también debe existir', () => {
    for (const entry of WHATS_NEW_ENTRIES) {
      if (entry.actionLabel !== undefined) {
        expect(entry.actionRoute).toBeDefined()
        expect(entry.actionRoute!.trim().length).toBeGreaterThan(0)
      }
    }
  })
})
