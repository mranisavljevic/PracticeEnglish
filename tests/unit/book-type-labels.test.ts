import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'src/locales'
const files = readdirSync(dir).filter((f) => f.endsWith('.json'))
const locales: Record<string, Record<string, string>> = Object.fromEntries(
  files.map((f) => [f.replace('.json', ''), JSON.parse(readFileSync(join(dir, f), 'utf8'))]),
)

describe('book type labels', () => {
  it.each([
    ['en', 'Student Book'],
    ['es', 'Libro del estudiante'],
    ['fr', "Livre de l'élève"],
  ])('%s names the student book as its cover does', (code, label) => {
    expect(locales[code]?.['book.type.textbook']).toBe(label)
  })

  it.each([
    ['en', 'Workbook'],
    ['es', 'Cuaderno de ejercicios'],
    ['fr', "Cahier d'exercices"],
  ])('%s keeps the workbook label', (code, label) => {
    expect(locales[code]?.['book.type.workbook']).toBe(label)
  })

  it('no locale string calls the book a textbook', () => {
    // Whole words only: French "manuellement" is not a name for the book.
    const old = /\btextbooks?\b|\blibros? de texto\b|\bmanuels?\b/i
    const offenders = Object.entries(locales).flatMap(([code, dict]) =>
      Object.entries(dict).filter(([, v]) => old.test(v)).map(([k]) => `${code}:${k}`),
    )
    expect(offenders).toEqual([])
  })
})
