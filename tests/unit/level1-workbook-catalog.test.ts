import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import catalogJson from '../../src/content/catalog.json'
import { createCatalogApi, type Catalog } from '../../src/content/catalog'
import { resolve } from '../../src/scan/resolve'

const catalog = catalogJson as unknown as Catalog
const api = createCatalogApi(catalog)
const book = catalog.books.find((b) => b.id === 'level-1-workbook')

const UNITS: [number: string, title: string, from: number, to: number][] = [
  ['0', 'Welcome Unit', 2, 5],
  ['1', 'The Classroom', 6, 9],
  ['2', 'The Family', 10, 13],
  ['3', 'At Home', 14, 17],
  ['4', 'What Are You Doing?', 18, 22],
  ['5', 'My City', 23, 26],
  ['6', 'Downtown', 27, 29],
  ['7', 'Clothing', 30, 34],
  ['8', 'Transportation', 35, 38],
  ['9', 'Daily Life', 39, 40],
  ['10', 'Food', 41, 44],
  ['11', 'Jobs', 45, 48],
  ['12', 'Health', 49, 52],
  ['13', 'Weekend Plans', 53, 56],
]

describe('Level 1 Workbook', () => {
  it('is a live Level 1 workbook with the Spanish title', () => {
    expect(book).toBeDefined()
    expect(book!.type).toBe('workbook')
    expect(book!.levelId).toBe('level-1')
    expect(book!.title).toBe('English in Action 1: Workbook')
    expect(book!.titleTranslations?.es).toBe('English in Action 1: Cuaderno de ejercicios')
  })

  it('has the Welcome Unit and units 1-13 with their titles', () => {
    expect(book!.units.map((u) => [u.id, u.number, u.title])).toEqual(
      UNITS.map(([number, title]) => [`unit-${number}`, number, title]),
    )
  })

  it('maps each unit to its track range', () => {
    expect(book!.units.map((u) => u.tracks.map((t) => Number(t.label)))).toEqual(
      UNITS.map(([, , from, to]) => Array.from({ length: to - from + 1 }, (_, i) => from + i)),
    )
  })

  it('has 55 tracks, each in exactly one unit, never track 1, and no other-tracks unit', () => {
    const labels = book!.units.flatMap((u) => u.tracks.map((t) => t.label))
    expect(labels).toHaveLength(55)
    expect(new Set(labels).size).toBe(55)
    expect(labels).not.toContain('1')
    expect(book!.units.some((u) => u.id === 'other-tracks')).toBe(false)
  })

  it('points every track at an existing level-1/wb file', () => {
    for (const t of book!.units.flatMap((u) => u.tracks)) {
      expect(t.file).toMatch(/^level-1\/wb\/0\d\d\.mp3$/)
      expect(existsSync(`audio-source/${t.file}`), t.file).toBe(true)
    }
  })

  it('resolves for resume', () => {
    expect(api.getTrack('level-1-workbook', 'unit-0', 'track-2')).toBeDefined()
    expect(api.getTrack('level-1-workbook', 'unit-13', 'track-56')).toBeDefined()
    expect(api.getTrack('level-1-workbook', 'unit-0', 'track-1')).toBeUndefined()
    expect(api.getTrack('level-1-workbook', 'unit-13', 'track-57')).toBeUndefined()
  })

  it('resolves for the scanner', () => {
    expect(resolve(book!, '5')).toEqual({ unitId: 'unit-0', trackId: 'track-5' })
    expect(resolve(book!, '6')).toEqual({ unitId: 'unit-1', trackId: 'track-6' })
    expect(resolve(book!, '1')).toBeUndefined()
    expect(resolve(book!, '57')).toBeUndefined()
  })
})
