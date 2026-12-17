import Vue from 'vue'
import { messages } from '@/assets/localization'
import store from '@/store'

type Locale = keyof typeof messages
const fallbackLocale: Locale = 'en'

function isLocale(locale: unknown): locale is Locale {
  return (
    typeof locale === 'string' &&
    Object.prototype.hasOwnProperty.call(messages, locale)
  )
}

function getNavigatorLanguage(): Locale {
  const saved = (store as any).state.AppStore.language
  if (isLocale(saved)) {
    return saved
  }
  const language = (navigator.languages && navigator.languages.length
    ? navigator.languages[0]
    : (navigator as any).userLanguage ||
      navigator.language ||
      (navigator as any).browserLanguage ||
      'en'
  )
    .substr(0, 2)
    .toLowerCase()
  return isLocale(language) ? language : fallbackLocale
}

// Reactive, so every template that calls $t re-renders when the locale changes
const state = Vue.observable({ locale: getNavigatorLanguage() })

export const i18n = {
  get locale(): string {
    return state.locale
  },
  set locale(locale: string) {
    state.locale = isLocale(locale) ? locale : fallbackLocale
  },
  // Returns the message as stored (a string, or an array/object such as `rules`), or the key if missing
  t(key: string): any {
    const current = messages[state.locale] as Record<string, any>
    const fallback = messages[fallbackLocale] as Record<string, any>
    if (Object.prototype.hasOwnProperty.call(current, key)) return current[key]
    if (Object.prototype.hasOwnProperty.call(fallback, key)) return fallback[key]
    return key
  },
}

Vue.prototype.$t = (key: string) => i18n.t(key)

declare module 'vue/types/vue' {
  interface Vue {
    $t: (key: string) => any
  }
}
