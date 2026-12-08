import { pvJogador } from './lib-criatura-motor.mjs';
// cost-examples.mjs · recusteia os quatro personagens-exemplo do capítulo de
// criação pela régua de verdade, e compara linha a linha com o que a tabela
// publica.
//
// USO: node scripts/cost-examples.mjs
//
// POR QUE ELE EXISTE, E POR QUE ELE ESTAVA QUEBRADO. Este é o conferidor da
// tabela de XP do capítulo XVIII: cada linha daquelas tabelas é uma conta, e
// conta escrita à mão envelhece. Ele passou a devolver `NaN` em TODAS as linhas
// de XP quando a tabela `regras.json → xp` trocou de forma: as entradas tinham
// um campo `valor`, passaram a ter `{tipo, base, mult, piso}`, e o script
// continuou multiplicando por `s.valor`, que virou `undefined`. Ninguém o rodou
// entre uma coisa e outra, então o único conferidor automático das quatro
// tabelas parou de conferir em silêncio, e as linhas puderam derivar sem nada
// apitar. É por isso que ele volta ANTES dos consertos de número que ele confere.
//
// E ELE DEIXOU DE TER RÉGUA PRÓPRIA. A versão antiga reimplementava o preço do
// nível aqui dentro, o que a fazia uma SEGUNDA CÓPIA da regra: quando a fonte
// mudasse, as duas divergiriam em silêncio, que foi exatamente o que aconteceu.
// Agora ele empacota `src/lib/motor.ts` com o esbuild e chama as MESMAS funções
// que a ficha usa. Se a régua mudar, este script muda junto ou quebra alto.
//
// É PORTÃO DESDE A D-524 (T157, 08/12/2026). Antes ele saía com 0 mesmo achando divergência, porque as quatro linhas do
// Bram (C-12) esperavam uma decisão. As quatro fichas foram refeitas e fecham linha a linha, então ele sai com 1 se
// qualquer linha divergir da régua, e entra no `validate`. Ele supõe o que a ficha não diz (marcado na saída); não ajuste
// a ENTRADA para o número bater.
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const saida = path.join(os.tmpdir(), `cost-examples-${process.pid}.mjs`);
await build({
  stdin: {
    contents: "export { custoPontos, custoArte, custoEspecialidade, defesa, defesaMental, defesaSocial } from './src/lib/motor';",
    resolveDir: ROOT,
    loader: 'ts',
  },
  outfile: saida, bundle: true, format: 'esm', platform: 'node',
  loader: { '.json': 'json' }, logLevel: 'error',
});
const C = await import(pathToFileURL(saida).href);
fs.rmSync(saida, { force: true });

const r = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/regras.json'), 'utf8'));
const TEC = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tecnicas.json'), 'utf8'));
const TEC_POR_ID = Object.fromEntries(TEC.map((t) => [t.id, t]));
/** As Técnicas de uma ficha: todas as das Proezas dela até o nível, menos as que pedem uma Técnica de fora (D-047, D-059). */
function tecnicasDaFicha(proezas, nivel) {
  const lista = TEC.filter((t) => proezas.includes(t.caminho) && t.nivel <= nivel);
  const ficam = lista.filter((t) => t.prereq.every((p) => proezas.includes(TEC_POR_ID[p].caminho)));
  return { n: ficam.length, xp: ficam.reduce((s, t) => s + r.xp.tecnica.base + r.xp.tecnica.mult * t.nivel, 0) };
}
const D = r.derivados;
const soma = (a) => a.reduce((s, x) => s + x, 0);

/** `{ nivel: quantos }` para o custo total daquele monte de traços. */
const monte = (chave, mapa) => soma(Object.entries(mapa || {})
  .map(([nivel, quantos]) => quantos * C.custoPontos(chave, undefined, Number(nivel))));

/**
 * OS QUATRO EXEMPLOS, TRANSCRITOS DAS FICHAS DO CAPÍTULO XVIII
 * (`src/content/chapters/criacao-de-personagem.md`), e não de memória.
 *
 * `pub` é o que a tabela do capítulo PUBLICA em cada linha. Ele não entra em
 * conta nenhuma: existe só para ser comparado com o que a régua devolve, que é
 * o serviço deste arquivo. Linha sem `pub` é linha que o capítulo não publica.
 *
 * CUIDADO AO MEXER: os níveis abaixo são a ENTRADA (o que o personagem comprou)
 * e o `pub` é a SAÍDA publicada. Ajustar a entrada para o número bater seria
 * desligar o conferidor mantendo a aparência dele.
 */
const EXEMPLOS = {
  'Kael, o Batedor': {
    orcamento: r.iniciante,
    atributos: { percepcao: 6, destreza: 4, vigor: 4, forca: 3, raciocinio: 3, inteligencia: 2, influencia: 2, perspicacia: 2, compostura: 2 },
    // A linha "Habilidades" do capítulo inclui uma secundária (Cura 1), então
    // ela soma as duas escadas. A linha "Secundárias" é outra, logo abaixo.
    habPrim: { 5: 1, 3: 5, 2: 2 }, habSec: { 1: 1 },
    secundarias: { 2: 4 },
    espPrim: 3,
    virtudes: { valor: 4, conviccao: 3, temperanca: 2, compaixao: 2 },
    vontade: 7,
    aparencia: 4,
    centelha: 3,
    artes: [],
    proezas: ['olho-de-aguia', 'sombra', 'vento'], nivelTec: 3,
    integridade: 0, raciocinio: 3, compostura: 2, sociabilidade: 0, esquiva: 3,
  },
  'Sora, a Capitã': {
    orcamento: r.veterano,
    atributos: { destreza: 6, forca: 4, vigor: 4, influencia: 4, percepcao: 3, raciocinio: 3, perspicacia: 3, compostura: 3, inteligencia: 2 },
    habPrim: { 5: 1, 3: 8, 2: 2, 1: 1 }, habSec: {},
    secundarias: { 3: 2, 2: 5 },
    espPrim: 5,
    virtudes: { valor: 4, conviccao: 4, temperanca: 3, compaixao: 3 },
    vontade: 8,
    aparencia: 5,
    centelha: 3,
    artes: [],
    proezas: ['comando', 'pele-de-pedra', 'danca-da-lamina'], nivelTec: 3,
    integridade: 3, raciocinio: 3, compostura: 3, sociabilidade: 3, esquiva: 3,
  },
  'Veil, o Feiticeiro-guerreiro': {
    orcamento: r.especialista,
    atributos: { inteligencia: 6, forca: 4, destreza: 4, vigor: 4, percepcao: 3, raciocinio: 3, influencia: 3, perspicacia: 3, compostura: 3 },
    habPrim: { 5: 1, 3: 8, 2: 3 }, habSec: {},
    secundarias: { 3: 3, 2: 3 },
    espPrim: 5,
    virtudes: { conviccao: 4, temperanca: 4, valor: 3, compaixao: 3 },
    vontade: 8,
    aparencia: 4,
    centelha: 4,
    artes: [4, 4, 3, 3, 3, 3],
    proezas: ['mente-afiada', 'reflexo-mental', 'punho-de-ferro'], nivelTec: 4,
    // A ficha do Veil nomeia a Sociabilidade entre as oito Habilidades de nível 3 (N1, D-524): a Defesa Social é conferível.
    integridade: 3, raciocinio: 3, compostura: 3, sociabilidade: 3, esquiva: 3,
  },
  'Bram, o Erudito-tocado': {
    orcamento: r.veterano,
    atributos: { inteligencia: 6, influencia: 4, percepcao: 4, raciocinio: 3, vigor: 3, destreza: 3, perspicacia: 3, forca: 2, compostura: 2 },
    // Cura e Ciências 2 são secundárias (C20a): entram na linha de Habilidades, como a Cura 1 de Kael.
    habPrim: { 5: 1, 3: 4, 2: 3, 1: 1 }, habSec: { 2: 2 },
    // Duas em 3 (Acerto Arcano e Alquimia) e seis em 2: 24 + 42 = 66, e a ficha o diz.
    secundarias: { 3: 2, 2: 6 },
    // Seis Especialidades de nível 1, duas primárias e quatro secundárias: 24 + 24 = 48 (a única composição de seis que dá 48).
    espPrim: 2, espSec: 4,
    virtudes: { conviccao: 4, temperanca: 3, compaixao: 3, valor: 2 },
    vontade: 9,
    aparencia: 4,
    centelha: 2,
    // T158 e T161: Centelha 2 (teto de Arte 4); cinco Artes no 4 e duas no 3 (Fascinação e Conjuração).
    artes: [4, 4, 4, 4, 4, 3, 3],
    proezas: ['mente-afiada', 'erudito'], nivelTec: 1,
    integridade: 0, raciocinio: 3, compostura: 2, sociabilidade: 2, esquiva: 3,
  },
};

/**
 * O QUE O CAPÍTULO PUBLICA é LIDO DO CAPÍTULO (D-524, controle negativo da Revisora em c5a08e83), e não copiado para cá:
 * a coluna de XP de cada linha, o Total e a linha de Derivados. Os números "publicados" que viviam dentro deste script
 * deixavam trocar um número no capítulo (415 por 420, com o Total acertado) e o portão continuar verde, porque comparava
 * a régua com a cópia. Agora a régua é comparada com o que o leitor vê.
 */
const CAPITULO = fs.readFileSync(path.join(ROOT, 'src/content/chapters/criacao-de-personagem.md'), 'utf8').split('\n');
const PUB = {};
{
  let atual = null;
  for (const l of CAPITULO) {
    if (l.startsWith('### ')) { const n = l.slice(4).split(' · ')[0].trim(); atual = EXEMPLOS[n] ? n : null; if (atual) PUB[atual] = { linhas: {}, derivados: null }; continue; }
    if (!atual) continue;
    const m = /^\|\s*(\*\*Total\*\*|[^|]+?)\s*\|[^|]*\|\s*(?:\*\*)?(\d+|grátis)(?:\*\*)?\s*\|\s*$/.exec(l);
    if (m && m[1] !== 'Compra') { PUB[atual].linhas[m[1].replace(/\*\*/g, '')] = m[2] === 'grátis' ? 'grátis' : Number(m[2]); continue; }
    const d = /Derivados: PV (\d+) · Defesa (\d+) · Def\. Mental (\d+) · Def\. Social (\d+) · Energia (\d+) · Mana (\d+)/.exec(l.replace(/<[^>]+>/g, ''));
    if (d) PUB[atual].derivados = { pv: +d[1], defesa: +d[2], defM: +d[3], defS: +d[4], energia: +d[5], mana: +d[6] };
  }
  for (const nome of Object.keys(EXEMPLOS)) {
    if (!PUB[nome]) throw new Error(`o capítulo não traz a ficha "${nome}"`);
    for (const rot of ['Atributos', 'Habilidades', 'Secundárias', 'Especialidades', 'Virtudes', 'Força de Vontade', 'Aparência', 'Técnicas', 'Total']) {
      if (typeof PUB[nome].linhas[rot] !== 'number') throw new Error(`${nome}: o capítulo não traz a linha "${rot}" com um número na coluna de XP`);
    }
    if (!PUB[nome].derivados) throw new Error(`${nome}: o capítulo não traz a linha de Derivados no formato esperado`);
  }
}

let DIVERGENCIAS = 0;
const NAO_CONFERIVEL = [];

/** Uma linha da tabela: o que a régua dá, o que o capítulo publica, e o veredito. */
function linha(rotulo, calculado, publicado, nota = '') {
  if (publicado == null) return `  ${rotulo.padEnd(16)} ${String(calculado).padStart(5)}`;
  const bate = calculado === publicado;
  if (!bate) DIVERGENCIAS += 1;
  const marca = bate ? '✓' : '✗';
  const contra = bate ? '' : `  (o capítulo publica ${publicado})`;
  return `  ${marca} ${rotulo.padEnd(14)} ${String(calculado).padStart(5)}${contra}${nota}`;
}

for (const [nome, e] of Object.entries(EXEMPLOS)) {
  const xAtr = soma(Object.values(e.atributos).map((v) => C.custoPontos('atributo', undefined, v)));
  const xHab = monte('habilidadePrimaria', e.habPrim) + monte('habilidadeSecundaria', e.habSec);
  const xSec = monte('habilidadeSecundaria', e.secundarias);
  const xEsp = e.espPrim * C.custoEspecialidade(1) + (e.espSec || 0) * C.custoEspecialidade(1, true);
  const xVirt = soma(Object.values(e.virtudes).map((v) => C.custoPontos('virtude', undefined, v)));
  const xVont = C.custoPontos('vontade', undefined, e.vontade);
  const xApar = C.custoPontos('aparencia', undefined, e.aparencia);
  const xCent = C.custoPontos('centelha', undefined, e.centelha);
  const xArtes = soma(e.artes.map((n) => C.custoArte(n)));
  const pub = PUB[nome];

  // AS TÉCNICAS SAEM DO CATÁLOGO (D-524, T157). Antes a linha era uma contagem solta ("29, de Olho de Águia, Sombra e
  // Vento") que o catálogo não sustentava, e o total não era conferível. Agora é uma regra ("todas as de ... até o nível K,
  // menos a que pede uma de fora"), e `tecnicasDaFicha` a aplica sobre `tecnicas.json`; o `test-fichas-exemplo-tecnicas.mjs`
  // confere o texto do capítulo contra a mesma regra.
  const tec = tecnicasDaFicha(e.proezas, e.nivelTec);
  const conferivel = xAtr + xHab + xSec + xEsp + xVirt + xVont + xApar + xCent + xArtes + tec.xp;

  console.log(`\n${nome} · orçamento ${e.orcamento}`);
  console.log(linha('Atributos', xAtr, pub.linhas['Atributos']));
  console.log(linha('Habilidades', xHab, pub.linhas['Habilidades']));
  console.log(linha('Secundárias', xSec, pub.linhas['Secundárias'],
    e.secundariasSuposta ? '  [níveis supostos: o capítulo dá só a contagem]' : ''));
  console.log(linha('Especialidades', xEsp, pub.linhas['Especialidades'], '  [supõe todas de nível 1]'));
  console.log(linha('Virtudes', xVirt, pub.linhas['Virtudes']));
  console.log(linha('Vontade', xVont, pub.linhas['Força de Vontade']));
  console.log(linha('Aparência', xApar, pub.linhas['Aparência']));
  console.log(`  · Centelha       ${String(xCent).padStart(5)}  (grátis por regra, e a régua concorda)`);
  // a linha de Artes existe só para quem tem Arte: o capítulo e a ficha têm de concordar em ter ou não ter
  console.log(linha('Artes', xArtes, e.artes.length ? pub.linhas['Artes'] : (pub.linhas['Artes'] === undefined ? 0 : pub.linhas['Artes'])));
  console.log(linha('Técnicas', tec.xp, pub.linhas['Técnicas'], `  [${tec.n} Técnicas pelo catálogo]`));

  const totalPub = pub.linhas['Total'];
  console.log(linha('TOTAL', conferivel, totalPub));

  // Os derivados saem das MESMAS funções de `calc.ts` que a ficha usa (desde a correção da
  // Reforma, 02/10/2026: antes este trecho somava a Centelha flat, pelo `centelhaMult`, e
  // conferia os quatro exemplos pela regra de antes da Reforma). A Defesa física entrou na
  // conferência com a Esquiva que o capítulo lista (3 nos quatro).
  const a = e.atributos;
  const pv = pvJogador(a.vigor || 0, e.raca || 'humano');
  const defF = C.defesa({ destreza: a.destreza || 0, habilidade: e.esquiva, centelha: e.centelha });
  const defM = C.defesaMental({ raciocinio: a.raciocinio || 0, integridade: e.integridade, vontade: e.vontade, centelha: e.centelha });
  const defS = e.sociabilidade == null ? null
    : C.defesaSocial({ compostura: a.compostura || 0, sociabilidade: e.sociabilidade, centelha: e.centelha });
  const energia = Math.floor(((a.vigor || 0) + (a.compostura || 0) + (a.raciocinio || 0) + e.vontade) / D.energia.divisor)
    + e.centelha * D.energia.centelhaMult;
  const mana = e.centelha * D.mana.centelhaMult + e.vontade;
  const p = pub.derivados;
  const cmp = (v, pub) => (v == null ? `? (publica ${pub}, sem dado para conferir)` : v === pub ? `${v}` : `${v} (publica ${pub})`);
  const fora = [pv !== p.pv, defF !== p.defesa, defM !== p.defM, defS != null && defS !== p.defS,
    energia !== p.energia, mana !== p.mana].filter(Boolean).length;
  DIVERGENCIAS += fora;
  if (defS == null) NAO_CONFERIVEL.push(`${nome}: Defesa Social (a ficha não publica a Sociabilidade)`);
  console.log(`  Derivados: PV ${cmp(pv, p.pv)} · Defesa ${cmp(defF, p.defesa)} · Def.Mental ${cmp(defM, p.defM)}`
    + ` · Def.Social ${cmp(defS, p.defS)} · Energia ${cmp(energia, p.energia)} · Mana ${cmp(mana, p.mana)}`);
}

console.log(`\n${DIVERGENCIAS} linha(s) divergem entre a régua e o capítulo.`);
console.log(`${NAO_CONFERIVEL.length} linha(s) não são conferíveis por falta de dado:`);
for (const x of NAO_CONFERIVEL) console.log(`  · ${x}`);
console.log(DIVERGENCIAS ? '\n✘ cost-examples: as fichas de exemplo divergem da régua.' : '\n✓ cost-examples: as quatro fichas de exemplo fecham com a régua, linha a linha');
process.exit(DIVERGENCIAS ? 1 : 0);
