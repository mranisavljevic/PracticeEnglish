import { describe, it, expect, afterEach, vi, beforeEach } from 'vitest'
import { screen, act, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../helpers/renderApp'
import { dictionaries, getLocales } from '../../src/i18n'

const KEY = 'pe.langTip.dismissed'
const msg = (c: string) => dictionaries[c]!['langTip.message']!

beforeEach(() => {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['en-US'])
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('LanguageTooltip — visibility and dismissal (US1)', () => {
  it('shows on / with empty storage in the active language, as a note without aria-live', () => {
    renderApp('/')
    const tip = screen.getByTestId('lang-tip')
    expect(tip).toHaveAttribute('role', 'note')
    expect(tip.querySelector('[aria-live]')).toBeNull()
    expect(tip).not.toHaveAttribute('aria-live')
    expect(within(tip).getByText(msg('en'))).not.toHaveAttribute('aria-hidden')
  })

  it.each(['/b/book-a', '/b/book-a/u/unit-1', '/b/book-a/u/unit-1/t/t-1', '/nope'])('is not rendered on %s', (p) => {
    renderApp(p)
    expect(screen.queryByTestId('lang-tip')).toBeNull()
  })

  it('close button has a label and hides the tooltip', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.click(screen.getByRole('button', { name: dictionaries.en!['langTip.dismiss']! }))
    expect(screen.queryByTestId('lang-tip')).toBeNull()
  })

  it('Escape inside the tooltip hides it', async () => {
    const user = userEvent.setup()
    renderApp('/')
    screen.getByRole('button', { name: dictionaries.en!['langTip.dismiss']! }).focus()
    await user.keyboard('{Escape}')
    expect(screen.queryByTestId('lang-tip')).toBeNull()
  })

  it('changing language hides it', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.selectOptions(screen.getByRole('combobox'), 'es')
    expect(screen.queryByTestId('lang-tip')).toBeNull()
  })

  it('choosing the already-active language also hides it and writes the flag', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.selectOptions(screen.getByRole('combobox'), 'en')
    expect(screen.queryByTestId('lang-tip')).toBeNull()
    expect(localStorage.getItem(KEY)).toBe('1')
  })
})

describe('LanguageTooltip — persistence (US2)', () => {
  it('dismiss writes the flag', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.click(screen.getByRole('button', { name: dictionaries.en!['langTip.dismiss']! }))
    expect(localStorage.getItem(KEY)).toBe('1')
  })

  it('language change writes the flag', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.selectOptions(screen.getByRole('combobox'), 'fr')
    expect(localStorage.getItem(KEY)).toBe('1')
  })

  it('not rendered when flag is set', () => {
    localStorage.setItem(KEY, '1')
    renderApp('/')
    expect(screen.queryByTestId('lang-tip')).toBeNull()
  })

  it('not rendered when pe.lang is already saved', () => {
    localStorage.setItem('pe.lang', 'es')
    renderApp('/')
    expect(screen.queryByTestId('lang-tip')).toBeNull()
  })

  it('works without throwing when storage is unavailable', async () => {
    const user = userEvent.setup()
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    renderApp('/')
    expect(screen.getByTestId('lang-tip')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: dictionaries.en!['langTip.dismiss']! }))
    expect(screen.queryByTestId('lang-tip')).toBeNull()
  })
})

describe('LanguageTooltip — rotation (US3)', () => {
  const codes = getLocales().map((l) => l.code)
  const activeOf = (tip: HTMLElement) =>
    Array.from(tip.querySelectorAll<HTMLElement>('p.lang-tip__msg')).filter((p) => !p.hasAttribute('aria-hidden'))

  it('renders one message per locale with its own lang, exactly one active', () => {
    renderApp('/')
    const ps = Array.from(screen.getByTestId('lang-tip').querySelectorAll('p.lang-tip__msg'))
    expect(ps.map((p) => p.getAttribute('lang'))).toEqual(codes)
    expect(ps.filter((p) => p.classList.contains('is-active'))).toHaveLength(1)
    expect(ps.filter((p) => p.getAttribute('aria-hidden') === 'true')).toHaveLength(codes.length - 1)
  })

  it('rotates every 5000 ms, wraps, and accessible content has exactly one message', () => {
    vi.useFakeTimers()
    renderApp('/')
    const tip = screen.getByTestId('lang-tip')
    const lang0 = activeOf(tip)
    expect(lang0).toHaveLength(1)
    expect(lang0[0]!.getAttribute('lang')).toBe('en')
    for (let i = 1; i <= codes.length; i++) {
      act(() => {
        vi.advanceTimersByTime(5000)
      })
      const a = activeOf(tip)
      expect(a).toHaveLength(1)
      expect(a[0]!.getAttribute('lang')).toBe(codes[i % codes.length])
      expect(a[0]!.textContent).toBe(msg(codes[i % codes.length]!))
    }
  })

  it('does not advance before 5000 ms', () => {
    vi.useFakeTimers()
    renderApp('/')
    act(() => {
      vi.advanceTimersByTime(4999)
    })
    expect(activeOf(screen.getByTestId('lang-tip'))[0]!.getAttribute('lang')).toBe('en')
  })

  it('starts at the active interface language', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['fr-FR'])
    renderApp('/')
    expect(activeOf(screen.getByTestId('lang-tip'))[0]!.getAttribute('lang')).toBe('fr')
  })

  it('clears the interval on dismiss and unmount; rotation never changes interface language', async () => {
    vi.useFakeTimers()
    const clear = vi.spyOn(globalThis, 'clearInterval')
    const { unmount } = renderApp('/')
    act(() => {
      vi.advanceTimersByTime(10000)
    })
    expect(document.documentElement.lang).toBe('en')
    unmount()
    expect(clear).toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('stops the timer after dismiss', () => {
    vi.useFakeTimers()
    const clear = vi.spyOn(globalThis, 'clearInterval')
    renderApp('/')
    clear.mockClear()
    act(() => {
      screen.getByRole('button', { name: dictionaries.en!['langTip.dismiss']! }).click()
    })
    expect(clear).toHaveBeenCalled()
  })
})
