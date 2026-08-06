export interface Greeting {
  text: string
  /**
   * BCP-47 tag, set as `lang` on the element.
   *
   * This is not decoration. The self-hosted Geist subset is latin-only, so
   * every non-Latin greeting falls through to a system font — and without a
   * language tag the browser cannot tell Japanese from Chinese from Korean
   * when picking one, which produces subtly wrong glyph shapes for readers
   * who would notice immediately.
   */
  lang: string
}

/**
 * Greetings shown while the page loads, in order.
 *
 * Arabic is right-to-left; the element carries `dir="auto"` so the browser
 * resolves direction from the characters themselves rather than needing a
 * flag maintained here by hand.
 */
export const greetings: readonly Greeting[] = [
  { text: 'Hello', lang: 'en' },
  { text: 'Namaste', lang: 'hi-Latn' },
  { text: 'Hola', lang: 'es' },
  { text: 'Bonjour', lang: 'fr' },
  { text: 'Ciao', lang: 'it' },
  { text: 'こんにちは', lang: 'ja' },
  { text: '안녕하세요', lang: 'ko' },
  { text: '你好', lang: 'zh-Hans' },
  { text: 'مرحبا', lang: 'ar' },
  { text: 'Olá', lang: 'pt' },
  { text: 'Hallo', lang: 'de' },
  { text: 'Hej', lang: 'sv' },
  { text: 'Sawubona', lang: 'zu' },
  { text: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', lang: 'pa-Guru' },
  { text: 'Vanakkam', lang: 'ta-Latn' },
  { text: 'Kem Cho', lang: 'gu-Latn' },
  { text: 'Nomoshkar', lang: 'bn-Latn' },
  { text: 'As-salamu Alaikum', lang: 'ar-Latn' },
  { text: 'Welcome', lang: 'en' },
]
