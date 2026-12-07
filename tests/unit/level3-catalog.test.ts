import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import catalogJson from '../../src/content/catalog.json'
import { createCatalogApi, type Catalog } from '../../src/content/catalog'

const catalog = catalogJson as unknown as Catalog
const api = createCatalogApi(catalog)
const book = catalog.books.find((b) => b.id === 'level-3-student-book')

const RANGES: Record<string, [number, number]> = {
  '1': [2, 5],
  '2': [6, 10],
  '3': [11, 13],
  '4': [14, 21],
  '5': [22, 26],
  '6': [27, 32],
  '7': [33, 36],
  '8': [37, 43],
  '9': [44, 48],
  '10': [49, 54],
  '11': [55, 58],
  '12': [59, 64],
  '13': [65, 69],
  '14': [70, 75],
}

describe('Level 3 Student Book', () => {
  it('is a live textbook with the Spanish title', () => {
    expect(book).toBeDefined()
    expect(book!.type).toBe('textbook')
    expect(book!.title).toBe('English in Action 3: Student Book')
    expect(book!.titleTranslations?.es).toBe('English in Action 3: Libro del estudiante')
  })

  it('has units 1-14', () => {
    expect(book!.units.map((u) => u.number)).toEqual(Object.keys(RANGES))
  })

  it('maps each unit to its track range', () => {
    for (const u of book!.units) {
      const [from, to] = RANGES[u.number]!
      expect(u.tracks.map((t) => Number(t.label))).toEqual(Array.from({ length: to - from + 1 }, (_, i) => from + i))
    }
  })

  it('has 74 tracks, each in exactly one unit, never track 1, and no other-tracks unit', () => {
    const labels = book!.units.flatMap((u) => u.tracks.map((t) => t.label))
    expect(labels).toHaveLength(74)
    expect(new Set(labels).size).toBe(74)
    expect(labels).not.toContain('1')
    expect(book!.units.some((u) => u.id === 'other-tracks')).toBe(false)
  })

  it('points every track at an existing level-3/sb file', () => {
    for (const t of book!.units.flatMap((u) => u.tracks)) {
      expect(t.file).toMatch(/^level-3\/sb\/0\d\d\.mp3$/)
      expect(existsSync(`audio-source/${t.file}`), t.file).toBe(true)
    }
  })

  it('resolves for scanner and resume', () => {
    expect(api.getBook('level-3-student-book')).toBeDefined()
    expect(api.getTrack('level-3-student-book', 'unit-1', 'track-2')).toBeDefined()
    expect(api.getTrack('level-3-student-book', 'unit-14', 'track-75')).toBeDefined()
    expect(api.getTrack('level-3-student-book', 'unit-1', 'track-1')).toBeUndefined()
    expect(api.getTrack('level-3-student-book', 'unit-14', 'track-76')).toBeUndefined()
  })
})
