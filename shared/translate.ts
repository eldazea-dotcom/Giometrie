// Normalize only display text. Stored data, links, codes and Russian translations
// stay in their original form. Accept typographic and keyboard apostrophes.
const keepToken = /(?:https?:\/\/|www\.|mailto:|tel:|data:|\/|@)\S+|[\w.+-]+@[\w.-]+|<[^>]+>|\b[\w.-]+\.(?:uz|com|org|net|me|pdf|webp|png|jpg|svg)\b\S*|\b(?:Hettich|Bosch|Schock|Schüco|Schneider|Schmidt|Push|Touch|Chrome|Cashmere|Champagne|Chocolate|Chester|Chesterfield|Sheffield|Ash|English|SketchUp|Photoshop|Chipboard|Tech|Kitchen|KitchenAid)\b|\b[A-Z]+[-_]?\d[\w-]*\b/gi;

function convertWords(value: string): string {
  return value
    .replace(/[og](?:[‘ʻ`´ʹ]|['’ʼ](?=[a-zöğşç]))/gi, pair =>
      ({ o: 'ö', O: 'Ö', g: 'ğ', G: 'Ğ' }[pair[0]] ?? pair))
    .replace(/(bog|yog|tog|dog|sog|chog|urug|ulug|bug|tig)['’ʼ](?=$|[\s.,;:!?])/gi,
      (_, word) => word.slice(0, -1) + (word.endsWith('G') ? 'Ğ' : 'ğ'))
    .replace(/sh/gi, pair => pair[0] === 'S' ? 'Ş' : 'ş')
    .replace(/ch/gi, pair => pair[0] === 'C' ? 'Ç' : 'ç')
    .replace(/([a-zöğşç])['‘’ʻ`´ʹ](?=[a-zöğşç])/gi, '$1ʼ');
}

export function uzText(text: string, language = 'uz'): string {
  if (language !== 'uz' || !text || typeof text !== 'string') return text;
  let result = '';
  let cursor = 0;
  for (const match of text.matchAll(keepToken)) {
    const index = match.index!;
    result += convertWords(text.slice(cursor, index)) + match[0];
    cursor = index + match[0].length;
  }
  return result + convertWords(text.slice(cursor));
}

// A common key lets customers type either alphabet, including a plain keyboard.
export function uzSearchKey(text: string): string {
  return text.normalize('NFC').toLowerCase()
    .replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch')
    .replace(/['‘’ʻʼ`´ʹ]/g, '');
}

// Reads a field out of a catalog row's dynamic `translations` JSON blob
// (shape: `{ [languageCode]: { [field]: string } }`), falling back to the
// legacy nameUz/nameRu-style column when a language has no translation yet
// (e.g. rows saved before a language was added, or a language that was
// added but not yet filled in for this row).
export function getTranslated(
  translations: unknown,
  lang: string,
  field: string,
  fallback: string,
  localizeText = true
): string {
  if (translations && typeof translations === 'object') {
    const forLang = (translations as Record<string, unknown>)[lang];
    if (forLang && typeof forLang === 'object') {
      const value = (forLang as Record<string, unknown>)[field];
      if (typeof value === 'string' && value.length > 0) return localizeText ? uzText(value, lang) : value;
    }
  }
  return localizeText ? uzText(fallback, lang) : fallback;
}

// Admin-form helpers for records with several localized fields (e.g. a
// Product's name/description/metaTitle/metaDescription). The DB stores
// `translations` grouped by language first ({ uz: { name, metaTitle } }),
// but a form with one LocalizedField per field is easiest to wire against a
// value grouped by field first ({ name: { uz, ru }, metaTitle: { uz, ru } }).

export function pivotToFieldFirst(
  translations: unknown,
  fields: string[]
): Record<string, Record<string, string>> {
  const result: Record<string, Record<string, string>> = {};
  for (const f of fields) result[f] = {};
  if (translations && typeof translations === 'object') {
    for (const [lang, byField] of Object.entries(translations as Record<string, unknown>)) {
      if (!byField || typeof byField !== 'object') continue;
      for (const f of fields) {
        const value = (byField as Record<string, unknown>)[f];
        if (typeof value === 'string') result[f][lang] = value;
      }
    }
  }
  return result;
}

export function pivotToLangFirst(
  byField: Record<string, Record<string, string>>
): Record<string, Record<string, string>> {
  const result: Record<string, Record<string, string>> = {};
  for (const [field, byLang] of Object.entries(byField)) {
    for (const [lang, value] of Object.entries(byLang ?? {})) {
      if (!value?.trim()) continue;
      result[lang] = result[lang] || {};
      result[lang][field] = value.trim();
    }
  }
  return result;
}
