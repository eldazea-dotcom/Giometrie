export function mountStudio(
  scope: ShadowRoot,
  initialLanguage: string,
  syncLanguage: (language: 'uz' | 'ru') => void,
  totalItems: number
): () => void;
