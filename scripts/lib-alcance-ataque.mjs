// lib-alcance-ataque.mjs · o alcance do corpo a corpo de um ataque de criatura, em metros (D-554; T166, T167, T176).
//
// A fórmula é a de `src/data/regras.json`, `combate.alcance.corpoACorpo` (D-551): o alcance do corpo (bípede 0,4 × altura;
// quadrúpede 0,25 × comprimento, ou 0,4 × altura se falta o comprimento; outras formas 0,3 × comprimento) mais o que a ponta da
// arma passa da mão (leve 0,4 m, média 0,8, pesada 1,1, haste média 1,6, haste de Guerra 2,5) × 1,26 por categoria de Tamanho
// da arma acima de Médio (e ÷ 1,26 por categoria abaixo), de borda a borda. Sem arma, só o corpo. A Haste de Guerra é a haste de
// Velocidade 7 (`arma.ticks`), porque `armas.json` não a separa em classe.
//
// O ataque natural leva o corpo e mais nada: a fórmula é só o padrão (T167), e a ficha pode escrever outro número no próprio ataque.
// Arma de distância e de arremesso não têm alcance de corpo a corpo (o alcance delas é a Efetiva). Sem a altura ou o comprimento que
// a forma pede, não há padrão a calcular.
//
// Usado pelo teste `test-alcance-ataques.mjs`; o gerador da alteração em lote (tmp) importa daqui para que os dois contem igual.
export const arredondar2 = (v) => Math.round(v * 100) / 100;

/** As partes de um ataque natural em que o corpo não diz o alcance (a cauda, a língua, o pseudópode, o tentáculo, o ramo e o ferrão
 *  de cauda): o padrão da fórmula entra, e fica marcado "padrão da fórmula, a revisar pelo autor" (T167). */
export const PARTES_DE_MEMBRO_LONGO = ['cauda', 'cauda-de-ferrao', 'ramo-ou-membro-natural', 'pseudopode', 'lingua', 'tentaculo'];

export function alcanceDoCorpo(corpo, regras) {
  const F = regras.combate.alcance.corpoACorpo.corpo;
  const alt = corpo?.altura, comp = corpo?.comprimento;
  if (corpo?.apoio === 'bipede') return alt ? F.bipede.fator * alt : null;
  if (corpo?.apoio === 'quadrupede') return comp ? F.quadrupede.fator * comp : (alt ? 0.4 * alt : null);
  return comp ? F.outro.fator * comp : null;
}

/** { valor } com o alcance em metros (2 casas), ou { valor: null, motivo: 'distancia' | 'sem-medida' }. */
export function alcanceDoAtaque({ ataque, corpo, armas, regras }) {
  const A = regras.combate.alcance.corpoACorpo.arma, ordem = regras.porteAcerto.ordem;
  let arma = 0;
  if (ataque.arma) {
    const a = armas.get(ataque.arma)?.arma;
    if (!a) return { valor: null, motivo: 'arma-desconhecida' };
    if (a.classe === 'distancia' || a.classe === 'arremesso') return { valor: null, motivo: 'distancia' };
    if (ataque.arma !== 'desarmado') {
      const chave = a.classe === 'haste' ? (a.ticks === 7 ? 'hasteGuerra' : 'haste') : a.classe;
      const base = A.passaDaMao[chave];
      if (typeof base !== 'number') return { valor: null, motivo: 'arma-desconhecida' };
      const cat = ordem.indexOf(ataque.tamanho || 'medio') - ordem.indexOf('medio');
      arma = base * Math.pow(A.porCategoriaAcimaDeMedio, cat);
    }
  } else if (ataque.classe === 'distancia' || ataque.classe === 'arremesso') {
    return { valor: null, motivo: 'distancia' };
  }
  const c = alcanceDoCorpo(corpo, regras);
  if (c === null) return { valor: null, motivo: 'sem-medida' };
  return { valor: arredondar2(c + arma) };
}

/** Todo ataque da criatura e das formas dela, com o caminho no JSON e o corpo que vale (o da forma, se ela tem). */
export function ataquesDaCriatura(d) {
  const lista = [];
  (d.ataques || []).forEach((ataque, i) => lista.push({ ataque, caminho: ['ataques', i], corpo: d.corpo }));
  (d.formas || []).forEach((fo, fi) => (fo.ataques || []).forEach((ataque, j) =>
    lista.push({ ataque, caminho: ['formas', fi, 'ataques', j], corpo: fo.corpo || d.corpo })));
  return lista;
}
