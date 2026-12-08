// test-fichas-exemplo-tecnicas.mjs · a linha de Técnicas das quatro fichas de exemplo (Kael, Sora, Veil, Bram) sai do catálogo.
//
// POR QUE EXISTE (D-524, T157): a linha de Técnicas dizia "29, de Olho de Águia, Sombra e Vento" e o catálogo dava 19 ou 20:
// contagem solta que ninguém conferia, e que fazia o total das quatro fichas "não se conferir" (A-03, M-02, D17). Agora a
// linha é uma REGRA lida pelo teste: "N, todas as de A, B e C até o nível K, menos a Tal (pede a Outra, de Outra Proeza)".
// O teste recalcula, pelo `tecnicas.json`, quantas Técnicas são e quanto custam (5 + 5 × nível, regras.json → xp.tecnica),
// e confere a contagem, o preço da coluna de XP, que a Técnica que sai de fato pede uma de fora da ficha, e que nenhuma
// das que ficam pede uma de fora. Se o catálogo ganhar ou perder uma Técnica dessas Proezas, o teste fica vermelho e a
// ficha tem de ser refeita: é para isso.
//
// O QUE NÃO COBRE: não confere as outras linhas das fichas (isso é o `cost-examples.mjs`), nem se o Total soma a coluna
// (isso é o `test-exemplos-criacao.mjs`).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const ler = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const cap = fs.readFileSync(path.join(ROOT, 'src/content/chapters/criacao-de-personagem.md'), 'utf8').split('\n');
const T = ler('src/data/tecnicas.json');
const CAM = ler('src/data/caminhos.json');
const { base, mult } = ler('src/data/regras.json').xp.tecnica;
const porId = Object.fromEntries(T.map((t) => [t.id, t]));
const camPorNome = Object.fromEntries(CAM.map((c) => [c.nome, c.id]));
const nomeCam = Object.fromEntries(CAM.map((c) => [c.id, c.nome]));
const preco = (t) => base + mult * t.nivel;

const falhas = [];
const ok = (c, m) => { if (!c) falhas.push(m); };
const eq = (a, b, m) => ok(a === b, `${m} · esperado ${b}, veio ${a}`);

let ficha = null; let achadas = 0;
for (const l of cap) {
  if (l.startsWith('### ')) ficha = l.slice(4).split(',')[0].trim();
  const m = /^\| Técnicas \| (\d+), todas as de (.+?) até o nível (\d)(?:, menos (?:o|a) (.+?) \(pede (?:o|a) (.+?), de (.+?)\))? \| (\d+) \|$/.exec(l);
  if (!m) continue;
  achadas++;
  const [, n, listaCam, nivel, fora, pede, deOnde, xpTab] = m;
  const nomes = listaCam.split(/, | e /).map((x) => x.trim());
  const ids = nomes.map((x) => camPorNome[x]);
  ok(ids.every(Boolean), `${ficha}: Proeza que não existe em caminhos.json: ${nomes.filter((x, i) => !ids[i]).join(', ')}`);
  if (!ids.every(Boolean)) continue;
  let lista = T.filter((t) => ids.includes(t.caminho) && t.nivel <= Number(nivel));
  const saem = lista.filter((t) => t.prereq.some((p) => !ids.includes(porId[p].caminho)));
  if (fora) {
    eq(saem.length, 1, `${ficha}: quantas Técnicas pedem pré-requisito de fora da ficha (a linha diz que só "${fora}")`);
    const t = saem[0];
    if (t) {
      eq(t.nome, fora, `${ficha}: a Técnica que sai`);
      const pre = t.prereq.map((p) => porId[p]).find((p) => !ids.includes(p.caminho));
      eq(pre.nome, pede, `${ficha}: o pré-requisito de fora que ${t.nome} pede`);
      eq(nomeCam[pre.caminho], deOnde, `${ficha}: a Proeza desse pré-requisito`);
    }
  } else {
    eq(saem.length, 0, `${ficha}: Técnica pede pré-requisito de fora da ficha e a linha não diz qual sai: ${saem.map((t) => t.nome).join(', ')}`);
  }
  lista = lista.filter((t) => !saem.includes(t));
  eq(lista.length, Number(n), `${ficha}: quantas Técnicas a ficha tem (a linha diz ${n})`);
  eq(lista.reduce((s, t) => s + preco(t), 0), Number(xpTab), `${ficha}: XP das Técnicas (a coluna diz ${xpTab})`);
}
eq(achadas, 4, 'o capítulo tem de trazer a linha de Técnicas das QUATRO fichas, no formato "N, todas as de ... até o nível K"');

if (falhas.length) {
  console.error(`\n✘ fichas-exemplo-tecnicas: ${falhas.length} falha(s)\n` + falhas.map((f) => '  · ' + f).join('\n'));
  process.exit(1);
}
console.log('✓ fichas-exemplo-tecnicas · a linha de Técnicas das quatro fichas de exemplo (contagem e XP) sai do catálogo');
