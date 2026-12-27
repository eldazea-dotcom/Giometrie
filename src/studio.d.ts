export function mountStudio(
  scope: ShadowRoot,
  initialLanguage: string,
  syncLanguage: (language: 'uz' | 'ru') => void,
  catalogMode?: boolean
): () => void;
