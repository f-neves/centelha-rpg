// Formatação compartilhada dos Efeitos Especiais, usada pelo capítulo XV e pelas
// suas sub-páginas. A ficha tem a sua própria versão compacta em ficha-engine.ts.

/** Uma referência do content collection resolve para objeto; aqui só interessa o id. */
export const idDe = (x: any) => (typeof x === 'string' ? x : x?.id);

/** Rótulos que abrem o cartão de formas ao passar o mouse (ver FormasPop.astro). */
export const formaDe = (nome: string) => {
  const n = nome.toLowerCase();
  if (n.startsWith('volume')) return 'volume';
  if (n.startsWith('área') || n.startsWith('area')) return 'area';
  return undefined;
};

// Os parâmetros saem sempre na mesma ordem: Alcance, Alvos, Área (e as medidas que a
// acompanham ou substituem), Dano, Duração, a jogada (de quem ataca ou de quem sofre)
// e a Dificuldade dela.
const RANK: Record<string, number> = {
  alcance: 0, alvos: 1,
  área: 2, area: 2, volume: 2, comprimento: 2, altura: 2, raio: 2, profundidade: 2,
  // magnitudes do efeito, todas na casa do Dano
  dano: 3, cura: 3, bônus: 3, absorção: 3, absorve: 3, resistência: 3, quantidade: 3,
  ganho: 3, voo: 3, visão: 3, força: 3, efeito: 3, fah: 3, faa: 3,
  duração: 4, duracao: 4, ataque: 5, conjurar: 5, jogada: 5, dificuldade: 6, penalidade: 7,
};
export const rank = (p: any) => RANK[p.nome.toLowerCase().split(' ')[0]] ?? RANK[(p.substitui || '').toLowerCase()] ?? 9;
/** Até a Duração o parâmetro diz a FORMA do efeito; daí para frente é a execução (jogada, dificuldade). */
export const PAR_FORMA = 4;
export const ordemPar = (ps: any[]) =>
  ps.map((p, i) => [p, i] as [any, number]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([p]) => p);

/** O valor curto de cada parâmetro: o fixo, a régua da duração, a nota de quem substitui outro. `artes` são as
 * Artes em que o Efeito aparece ali: sob a Terra, o Dano diz que o dado dobra (RT-062, "Terra dobra o dado"). */
export const valorPar = (p: any, artes: string[] = []) => {
  if (p.tipo === 'fixo') return p.valor;
  // o Efeito que usa um MOLDE (T57, T58) diz qual e a régua dele; o Grid segue lendo o parâmetro como `padrao`
  if (p.molde && p.nota) return p.nota;
  if (p.tipo === 'substitui') return p.nota || `${p.escala.join(' · ')}${p.unidade ? ` (${p.unidade})` : ''}`;
  if (p.regua) return p.regua === 'longa' ? 'Longa' : 'Breve';
  // a Cura tem régua e preço próprios (2 de Mana por nível), então não segue o dano
  if (p.nome.toLowerCase().startsWith('cura')) return '2 · 1d6 · 1d6+2 · 2d6 · 2d6+2 · 3d6 (2 de Mana por nível)';
  if (p.nome.toLowerCase().startsWith('dano')) return artes.includes('terra') ? '1d6 por nível (Terra: 2d6 por nível)' : '1d6 por nível';
  return 'normal';
};
