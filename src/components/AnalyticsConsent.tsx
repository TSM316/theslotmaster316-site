import { SiteLink } from './SiteLink'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  analyticsConfigured, analyticsKey, applyChoice, privacyRequested, savedChoice, type Choice,
} from '../lib/analytics'

const openSettings = 'tsm316:open-analytics'
const buttonStyle = 'min-h-11 cursor-pointer rounded-full border border-gold/55 px-4 py-2 font-semibold text-gold-bright hover:bg-gold/10'

export function AnalyticsSettingsButton() {
  if (!analyticsConfigured) return null
  return (
    <button
      type="button"
      className="cursor-pointer text-gold-bright underline underline-offset-4"
      onClick={() => window.dispatchEvent(new Event(openSettings))}
    >
      Analytics settings
    </button>
  )
}

const subscribeToHydration = () => () => {}
export function AnalyticsConsent() {
  // Consent, saved choices and privacy signals are specific to the visiting browser.
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false)
  return analyticsConfigured && ready ? <ConsentPanel /> : null
}

function ConsentPanel() {
  const [choice, setChoice] = useState(savedChoice)
  const [settings, setSettings] = useState(false)
  const [blocked, setBlocked] = useState(privacyRequested)
  const heading = useRef<HTMLHeadingElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    function open() {
      previousFocus.current = document.activeElement as HTMLElement | null
      setBlocked(privacyRequested())
      setSettings(true)
    }
    function sync() {
      const value = savedChoice()
      applyChoice(value)
      setChoice(value)
      setBlocked(privacyRequested())
    }
    function storage(event: StorageEvent) {
      if (event.key === analyticsKey || event.key === null) sync()
    }
    sync()
    window.addEventListener(openSettings, open)
    window.addEventListener('storage', storage)
    window.addEventListener('pageshow', sync)
    return () => {
      window.removeEventListener(openSettings, open)
      window.removeEventListener('storage', storage)
      window.removeEventListener('pageshow', sync)
    }
  }, [])

  useEffect(() => {
    if (settings) heading.current?.focus()
  }, [settings])

  function close() {
    setSettings(false)
    previousFocus.current?.focus()
    previousFocus.current = null
  }

  function choose(value: Choice) {
    try {
      localStorage.setItem(analyticsKey, value)
    } catch {
      // Honor the choice on this page even without persistent storage.
    }
    applyChoice(value)
    setChoice(value)
    close()
  }

  if (!settings && (choice || blocked)) return null
  return (
    <aside
      aria-labelledby="analytics-title"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-h-[80dvh] max-w-xl overflow-y-auto rounded-2xl border border-gold/40 bg-panel p-4 text-sm leading-5 text-white shadow-2xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:p-5"
      onKeyDown={event => { if (settings && event.key === 'Escape') close() }}
    >
      <h2 id="analytics-title" ref={heading} tabIndex={-1} className="font-semibold text-gold-bright">
        {settings ? 'Analytics settings' : 'Allow analytics cookies?'}
      </h2>
      {blocked ? (
        <>
          <p className="my-2">Your browser’s privacy signal keeps Google Analytics off.</p>
          <button type="button" className={buttonStyle} onClick={close}>Done</button>
        </>
      ) : (
        <>
          <div data-nosnippet="" className="mt-1 text-white/85">
            {settings && <strong>Analytics is {choice === 'allow' ? 'on' : 'off'}. </strong>}
            With your permission, Google Analytics uses cookies to count visits and see which links,
            videos and shirt colors people choose. Change your choice anytime in the footer.{' '}
            <SiteLink href="/privacy/" className="text-gold-bright underline underline-offset-4">Privacy policy</SiteLink>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={buttonStyle} onClick={() => choose('decline')}>
              {choice === 'allow' ? 'Turn off analytics' : 'Decline'}
            </button>
            <button type="button" className={buttonStyle} onClick={() => choose('allow')}>
              {choice === 'allow' ? 'Keep analytics on' : 'Allow analytics'}
            </button>
          </div>
        </>
      )}
    </aside>
  )
}
