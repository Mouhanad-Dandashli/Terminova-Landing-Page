/** Glyph sets for anime.js scrambleText, per script. */
export const SCRAMBLE_CHARS_LATIN = "a-zA-Z0-9!%#_<>";
export const SCRAMBLE_CHARS_ARABIC = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي";

export function scrambleCharsFor(locale: string) {
  return locale === "ar" ? SCRAMBLE_CHARS_ARABIC : SCRAMBLE_CHARS_LATIN;
}
