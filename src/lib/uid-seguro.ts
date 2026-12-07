/**
 * O `uid` de uma peça ou de um Antecedente Nomeado vem da ficha guardada, e a ficha pode chegar de fora (link
 * compartilhável, arquivo importado). Ele vira chave de elemento no HTML: por isso só entra com o formato que a
 * própria ficha gera (letras, números, `_` e `-`); qualquer outra coisa ganha um uid novo ao carregar.
 */
export const UID_VALIDO = /^[A-Za-z0-9_-]{1,40}$/;
export const uidSeguro = (u: unknown, novo: () => string): string => (typeof u === 'string' && UID_VALIDO.test(u) ? u : novo());
/** O valor de um atributo HTML entre aspas: `&`, `<`, `>`, `"` e `'` viram entidade. */
export const escaparAtributo = (s: unknown): string =>
  String(s).replace(/[&<>"']/g, (c) => (({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' } as Record<string, string>)[c]));