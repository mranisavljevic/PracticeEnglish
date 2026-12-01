import { useEffect, useState, type KeyboardEvent } from 'react'
import { dictionaries, getLocales } from '../i18n'
import { useLocale } from '../i18n/LocaleProvider'
import { safeStorage } from '../storage/safeStorage'

const DISMISSED_KEY = 'pe.langTip.dismissed'
const LANG_KEY = 'pe.lang'
export const ROTATION_MS = 5000

const locales = getLocales()

export function LanguageTooltip() {
  const { lang, t } = useLocale()
  const [visible, setVisible] = useState(
    () => safeStorage.getItem(DISMISSED_KEY) !== '1' && safeStorage.getItem(LANG_KEY) === null,
  )
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, locales.findIndex((l) => l.code === lang)))

  const dismiss = () => {
    safeStorage.setItem(DISMISSED_KEY, '1')
    setVisible(false)
  }

  // Any change inside the language selector (including re-selecting the current language) dismisses.
  useEffect(() => {
    if (!visible) return
    const onChange = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('.lang-switcher')) {
        safeStorage.setItem(DISMISSED_KEY, '1')
        setVisible(false)
      }
    }
    document.addEventListener('change', onChange)
    return () => document.removeEventListener('change', onChange)
  }, [visible])

  useEffect(() => {
    if (!visible) return
    const id = setInterval(() => setActiveIndex((i) => (i + 1) % locales.length), ROTATION_MS)
    return () => clearInterval(id)
  }, [visible])

  if (!visible) return null

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') dismiss()
  }

  return (
    <div className="lang-tip" role="note" data-testid="lang-tip" onKeyDown={onKeyDown}>
      {locales.map((l, i) => (
        <p
          key={l.code}
          lang={l.code}
          className={`lang-tip__msg${i === activeIndex ? ' is-active' : ''}`}
          aria-hidden={i === activeIndex ? undefined : true}
        >
          {dictionaries[l.code]?.['langTip.message']}
        </p>
      ))}
      <button type="button" className="lang-tip__close" aria-label={t('langTip.dismiss')} onClick={dismiss}>
        ×
      </button>
    </div>
  )
}
