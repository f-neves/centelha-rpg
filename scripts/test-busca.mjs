// test-busca.mjs · a regra de casamento da busca do site, sem navegador e sem índice.
//
// O que está sob teste é `src/lib/busca.ts`: o MESMO módulo que o `Busca.astro` importa. O que
// depende do índice do pagefind (a busca em si e o `result.data()`) não está aqui, porque o
// índice só existe depois do build; essa parte foi provada no navegador, sobre o build, e a prova
// está na mensagem dos commits da Busca.
//
// Cada afirmação "não casa" tem o seu par: o controle negativo mostra que a mesma entrada CASA
// quando a regra é afrouxada (sem a caixa exata, sem o início de palavra), para que um teste que
// passasse por a função devolver sempre falso não passe aqui.
//
// Empacota com o esbuild pelo mesmo motivo do test-seta: o módulo é TS, e depender de como esta
// versão do Node trata TS é depender do ambiente.
import { build } from 'esbuild';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const saida = path.join(os.tmpdir(), `busca-${process.pid}.mjs`);
await build({
  entryPoints: [path.join(ROOT, 'src/lib/busca.ts')],
  outfile: saida, bundle: true, format: 'esm', platform: 'node', logLevel: 'error',
});
const M = await import(pathToFileURL(saida).href);
fs.rmSync(saida, { force: true });

const falhas = [];
const ok = (cond, msg) => { if (!cond) falhas.push(msg); };
const igual = (a, b, msg) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg} (veio ${JSON.stringify(a)}, esperava ${JSON.stringify(b)})`);

// ------------------------------------------------------------ o que se digita
igual(M.tokensDe('  armadura  '), ['armadura'], 'espaços em volta saem');
igual(M.tokensDe('arma armadura'), ['arma', 'armadura'], 'duas palavras');
igual(M.tokensDe('"'), [], 'só uma aspa: nenhuma palavra');
igual(M.tokensDe('"" ""'), [], 'só aspas: nenhuma palavra');
igual(M.tokensDe('!!! ???'), [], 'só pontuação: nenhuma palavra');
igual(M.tokensDe(''), [], 'termo vazio: nenhuma palavra');
igual(M.tokensDe('   '), [], 'só espaços: nenhuma palavra');
igual(M.tokensDe('"defesa contra projéteis"'), ['defesa', 'contra', 'projéteis'], 'as aspas digitadas saem');
igual(M.tokensDe('pedra-papel'), ['pedra', 'papel'], 'hífen separa');

// ------------------------------------------------------- o termo que vai ao pagefind
igual(M.termoPagefind(['arma', 'armadura'], 'palavras'), 'arma armadura', 'Palavras: o termo sem aspas');
igual(M.termoPagefind(['arma', 'armadura'], 'frase'), '"arma armadura"', 'Frase exata: o termo entre aspas');
igual(M.termoPagefind(M.tokensDe('"arma armadura"'), 'frase'), '"arma armadura"', 'aspas digitadas não duplicam');

// ------------------------------------------------------------------ o Aa
// O Aa não busca: ele confere a CAIXA das palavras que o pagefind já casou (por radical). Os
// vetores abaixo têm a forma do que `result.data()` devolve de verdade: `palavras` é o texto em
// `content.split(' ')` e `locais` são os `locations` (posições nelas). As palavras casadas são
// as que o pagefind mostrou na sonda de 08/10/2026 ("luta", "lutando.", "lutador;", "mágicos"...).
const v = (palavras, locais, digitado, modo = 'palavras') => M.filtrarCaixa(palavras, locais, M.tokensDe(digitado), modo);
// o controle negativo: a MESMA entrada com a caixa desligada à força (tudo em minúsculas)
const frouxo = (palavras, locais, digitado, modo = 'palavras') =>
  M.filtrarCaixa(palavras.map((x) => x.toLowerCase()), locais, M.tokensDe(digitado.toLowerCase()), modo);

// kael e uldun: o livro só os tem com inicial maiúscula
const k = ['O', 'Kael', 'luta', 'contra', 'o', 'Uldun.'];
ok(v(k, [1], 'Kael').ok, '"Kael" fica: a palavra casada é "Kael"');
ok(!v(k, [1], 'kael').ok, '"kael" SAI com Aa: a palavra casada tem outra caixa');
ok(frouxo(k, [1], 'kael').ok, 'controle negativo: "kael" ficaria sem a caixa exata');
ok(!v(k, [1], 'KAEL').ok, '"KAEL" SAI com Aa');
ok(v(k, [5], 'Uldun').ok && !v(k, [5], 'uldun').ok && frouxo(k, [5], 'uldun').ok, '"Uldun" fica, "uldun" sai, e ficaria sem a caixa');
igual(v(k, [1], 'Kael').aceitos, [1], 'a palavra de caixa certa é a que se destaca');
igual(v(k, [1], 'kael').aceitos, [], 'e nenhuma se destaca quando a caixa não bate');
// camelCase: o pagefind separa "exemploKael" e casa "Kael" nele
ok(v(['veja', 'exemploKael', 'abaixo'], [1], 'Kael').ok, 'camelCase: "Kael" casa dentro de "exemploKael"');
ok(!v(['veja', 'exemploKael', 'abaixo'], [1], 'kael').ok, 'camelCase: "kael" continua saindo');
// acento ignorado, caixa não
ok(v(['A', 'absorção', 'do', 'alvo'], [1], 'absorcao').ok, '"absorcao" casa com "absorção" (acento ignorado)');
ok(v(['A', 'absorção', 'do', 'alvo'], [1], 'absorção').ok, '"absorção" casa com "absorção"');
ok(!v(['A', 'Absorção', 'do', 'alvo'], [1], 'absorcao').ok, '"absorcao" SAI quando o texto só tem "Absorção"');
ok(v(['A', 'Absorção', 'do', 'alvo'], [1], 'Absorcao').ok, '"Absorcao" fica quando o texto tem "Absorção"');
ok(frouxo(['A', 'Absorção'], [1], 'absorcao').ok, 'controle negativo: "absorcao" ficaria sem a caixa exata');

// O ponto do veredito 143: o Aa NÃO pode derrubar o que o pagefind acha por radical.
// "lutando" acha "luta", "lutar", "lutador" e a caixa bate: tem de ficar (a regra antiga dava 22 -> 4).
const lut = ['A', 'luta', 'luta.', 'lutar', 'lutador;', 'lutando.', 'fim'];
const rl = v(lut, [1, 2, 3, 4, 5], 'lutando');
ok(rl.ok, '"lutando" fica quando o texto traz "luta", "lutar", "lutador" e "lutando" em minúsculas');
igual(rl.aceitos, [1, 2, 3, 4, 5], 'e todas as variações casadas se destacam');
ok(!v(['A', 'Luta', 'Luta', 'fim'], [1, 2], 'lutando').ok, '"lutando" sai quando as palavras casadas só têm inicial maiúscula');
ok(v(['A', 'Luta', 'Luta', 'fim'], [1, 2], 'Lutando').ok, '"Lutando" fica nesse mesmo texto');
ok(v(['A', 'Luta', 'e', 'luta', 'fim'], [1, 3], 'lutando').ok, 'basta UMA variação de caixa certa ("luta" depois de "Luta")');
ok(v(['ele', 'ataca', 'com', 'ataque', 'e', 'atacar'], [1, 3, 5], 'atacar').ok, '"atacar" acha "ataca", "ataque", "atacar"');
ok(v(['um', 'animal', 'e', 'dois', 'animais'], [1, 4], 'animais').ok, '"animais" acha "animal" e "animais"');
ok(v(['a', 'mágica,', 'os', 'mágicos', 'e', 'a', 'magia'], [1, 3, 6], 'magia').ok, '"magia" acha "mágica", "mágicos", "magia" (acento e radical)');
ok(!v(['a', 'Magia', 'e', 'Magnitude'], [1, 3], 'magia').ok, '"magia" sai quando só há "Magia" e "Magnitude"');
ok(v(['a', 'Magia', 'e', 'Magnitude'], [1, 3], 'Magia').ok, '"Magia" fica nesse texto');
// plural digitado e flexão: a caixa só se compara onde as duas palavras começam iguais
ok(v(['A', 'armadura', 'pesada'], [1], 'armaduras').ok, 'plural digitado acha o singular do texto');
ok(!v(['A', 'Armadura', 'pesada'], [1], 'armaduras').ok, 'plural digitado em minúsculas sai se o texto tem "Armadura"');
// várias palavras: cada uma precisa da sua
ok(v(k, [1, 5], 'Kael Uldun').ok, 'duas palavras de caixa certa ficam');
ok(!v(k, [1, 5], 'Kael uldun').ok, 'uma das duas com a caixa errada derruba o resultado');
// o que não dá para conferir passa (a regra é só "menos os de outra caixa")
const nv = v(['xyz', 'abc'], [0], 'kael');
ok(nv.ok && nv.neutros === 1 && nv.aceitos.length === 0, 'palavra casada sem parentesco com o digitado: não há o que conferir, passa e é contada');
// pontuação em volta da palavra casada: aspas curvas e parênteses NÃO a tornam "estranha" (o que a
// faria passar como neutra com a caixa errada); são separados e a palavra é reconhecida
ok(!v(['veja', '“Kael”', 'agora'], [1], 'kael').ok, '"“Kael”" (aspas curvas) com "kael": a palavra é Kael, caixa errada, SAI');
ok(!v(['veja', '(Kael)', 'agora'], [1], 'kael').ok, '"(Kael)" com "kael": SAI');
ok(!v(['veja', 'Kael,', 'agora'], [1], 'kael').ok, '"Kael," com "kael": SAI');
ok(frouxo(['veja', '“Kael”', 'agora'], [1], 'kael').ok, 'controle negativo: ficaria sem a caixa exata');
ok(v(['veja', '“Kael”', 'agora'], [1], 'Kael').ok && v(['veja', '(Kael)'], [1], 'Kael').ok, '"“Kael”" e "(Kael)" com "Kael": ficam');
igual(v(['veja', '“Kael”', 'agora'], [1], 'Kael').aceitos, [1], 'e a palavra com a pontuação é a que se destaca');
// o mínimo de 3 letras do parentesco: duas letras iguais não fazem parentesco
const tl = v(['x', 'kaxyz'], [1], 'Kael');
ok(tl.ok && tl.neutros === 1, '"Kael" e "kaxyz" só têm 2 letras iniciais iguais: sem parentesco, a palavra é neutra e o resultado passa');
ok(v(['x', 'kaelzinho'], [1], 'Kael').ok === false, 'com 3 letras ou mais iguais há parentesco, e a caixa passa a valer ("Kael" sai de "kaelzinho")');
ok(!v(['Ka'], [0], 'ka').ok && v(['Ka'], [0], 'Ka').ok, 'palavra mais curta que 3 letras: ela inteira faz parentesco e a caixa vale');
ok(v(k, [], 'kael').ok, 'sem posições nenhuma, passa');
// A premissa do pagefind (locations indexa content.split(' ')) pode quebrar numa versão nova: o
// filtro então degrada para NEUTRO, sem quebrar e sem derrubar o resultado.
ok(!v(k, [1], 'kael').ok, 'base: com a posição certa, "kael" sai');
const fora = v(k, [1, 99], 'kael');
ok(fora.ok && fora.neutros === 1 && fora.aceitos.length === 0, 'uma posição fora do texto torna o resultado inteiro neutro: passa, sem destaque, contado');
ok(v(k, [-1], 'kael').ok && v(k, [1.5], 'kael').ok && v(k, [Number.NaN], 'kael').ok, 'posição negativa, fracionária ou NaN: neutro, sem exceção');
ok(v(k, undefined, 'kael').ok && v(k, null, 'kael').ok, 'locations ausente: neutro, sem exceção');
// locations AUSENTE no resultado é premissa quebrada (dispara o aviso); a lista vazia, não
for (const [nome, ausente] of [['undefined', undefined], ['null', null], ['string', '1,2'], ['objeto', { 0: 1 }]]) {
  const r = v(k, ausente, 'kael');
  ok(r.ok && r.premissaQuebrada === true && r.neutros === 1, `locations ${nome}: neutro E premissaQuebrada (o aviso dispara)`);
}
const vazia = v(k, [], 'kael');
ok(vazia.ok && vazia.premissaQuebrada === false && vazia.neutros === 1, 'locations [] (lista vazia): neutro, mas NÃO é premissa quebrada (escolha deliberada)');
igual(M.locaisSeguros(undefined), [], 'nas seções o campo é opcional: ausente não é quebra (locaisSeguros dá lista vazia)');
ok(M.filtrarCaixa(k, [1], ['kael'], 'palavras', k.length).ok === false, 'word_count igual ao número de palavras: o filtro age normalmente ("kael" sai)');
// "diferente" vale nas DUAS direções: word_count maior (o texto perdeu palavras) e menor (ganhou)
const wc = M.filtrarCaixa(k, [1], ['kael'], 'palavras', k.length + 1);
ok(wc.ok && wc.neutros === 1 && wc.aceitos.length === 0, 'word_count MAIOR que o número de palavras: resultado neutro, passa');
const wcm = M.filtrarCaixa(k, [1], ['kael'], 'palavras', k.length - 1);
ok(wcm.ok && wcm.neutros === 1 && wcm.aceitos.length === 0, 'word_count MENOR que o número de palavras: resultado neutro, passa');
ok(M.filtrarCaixa(k, [1], ['kael'], 'palavras', 0).ok && M.filtrarCaixa(k, [1], ['kael'], 'palavras', 0).neutros === 1, 'word_count zero: neutro');
const wcf = M.filtrarCaixa(['na', 'Defesa', 'contra', 'projéteis.'], [1, 2, 3], ['defesa', 'contra', 'projéteis'], 'frase', 999);
ok(wcf.ok && wcf.neutros === 3, 'o mesmo na frase exata: neutro');
const wcfm = M.filtrarCaixa(['na', 'Defesa', 'contra', 'projéteis.'], [1, 2, 3], ['defesa', 'contra', 'projéteis'], 'frase', 3);
ok(wcfm.ok && wcfm.neutros === 3, 'o mesmo na frase exata com word_count menor: neutro');
ok(v(k, [1], '').ok && v(k, [1], '"').ok, 'sem palavras digitadas (vazio, só aspas), o filtro não derruba nada');
// o aviso de que a premissa quebrou (o componente dá um console.warn por sessão quando vê isto)
ok(v(k, [1, 99], 'kael').premissaQuebrada === true, 'posição fora do texto: premissaQuebrada');
ok(M.filtrarCaixa(k, [1], ['kael'], 'palavras', k.length + 1).premissaQuebrada === true, 'word_count diferente: premissaQuebrada');
ok(v(k, [1], 'kael').premissaQuebrada === false && v(k, [1], 'Kael').premissaQuebrada === false, 'caso normal (saia ou fique): premissa de pé');
ok(v(['xyz', 'abc'], [0], 'kael').premissaQuebrada === false, 'palavra neutra por falta de parentesco NÃO é premissa quebrada');
// seções (sub_results[].locations): campo ausente ou de outro tipo não lança, dá lista vazia
igual(M.locaisSeguros(undefined), [], 'locations ausente: lista vazia');
igual(M.locaisSeguros(null), [], 'locations nulo: lista vazia');
igual(M.locaisSeguros('1,2'), [], 'locations de outro tipo: lista vazia');
igual(M.locaisSeguros([3, 'x', 4.5, 7, NaN]), [3, 7], 'só inteiros ficam');
const secoes = [{ locations: [1, 2] }, {}, { locations: null }];
ok(secoes.map((s) => M.locaisSeguros(s.locations).some((i) => [1].includes(i))).join() === 'true,false,false', 'seção sem o campo cai fora do filtro, sem TypeError');

// frase exata: sequência de palavras consecutivas, cada uma com a caixa certa
const fr = ['+3', 'na', 'Defesa', 'contra', 'projéteis.', 'A', 'Interação'];
ok(v(fr, [2, 3, 4], 'Defesa contra projéteis', 'frase').ok, 'frase com a caixa do texto fica');
ok(v(fr, [2, 3, 4], 'Defesa contra projeteis', 'frase').ok, 'frase sem acento fica');
ok(!v(fr, [2, 3, 4], 'defesa contra projéteis', 'frase').ok, 'frase com a caixa trocada SAI com Aa');
ok(frouxo(fr, [2, 3, 4], 'defesa contra projéteis', 'frase').ok, 'controle negativo: ficaria sem a caixa exata');
igual(v(fr, [2, 3, 4], 'Defesa contra projéteis', 'frase').aceitos, [2, 3, 4], 'a frase inteira se destaca');
ok(v(['x', 'Defesa', 'a', 'Defesa', 'contra', 'projéteis'], [1, 3, 4, 5], 'defesa contra projéteis', 'frase').ok === false, 'frase: a sequência é que conta, e uma "Defesa" solta antes não salva a de caixa errada');
ok(v(['x', 'Defesa', 'a', 'defesa', 'contra', 'projéteis'], [1, 3, 4, 5], 'defesa contra projéteis', 'frase').ok, 'frase: uma das ocorrências com a caixa certa basta');
ok(v(fr, [2, 4], 'Defesa contra projéteis', 'frase').ok, 'frase sem sequência completa nas posições: não há o que conferir, passa');

// ------------------------------------------------------------- o destaque
const pal = ['A', 'luta <b>', 'do', 'Kael', '&', 'fim'];
igual(M.trechoDe(pal, [3], 3, 10, 10), 'A luta &lt;b&gt; do <mark>Kael</mark> &amp; fim', 'destaque só nas palavras marcadas, com o HTML escapado');
const longa = Array.from({ length: 100 }, (_, i) => (i === 50 ? 'Kael' : 'p' + i));
const jan = M.trechoDe(longa, [50], 50, 5, 5);
ok(jan.startsWith('… ') && jan.endsWith(' …') && jan.includes('<mark>Kael</mark>') && jan.split(' ').length < 20, 'a janela recorta ao redor do achado, com reticências');
ok(M.trechoDe(['só', 'isto'], [], 0, 5, 5) === 'só isto', 'sem marcação nem corte, o texto sai como está');

// ------------------------------------------------- o índice do pagefind (J17, segunda metade)
// A premissa de `filtrarCaixa` é que o `word_count` de cada página indexada é o número de palavras de `content.split(' ')`
// (é por ela que os `locations` apontam para a palavra certa). Se uma versão nova do pagefind a quebrar, o Aa degrada
// para neutro sem avisar. Aqui a premissa é conferida no ÍNDICE REAL, em cada fragmento de `dist/pagefind/fragment`,
// e o `build` roda este arquivo de novo depois do `pagefind --site dist`. Sem `dist/pagefind` (o `validate`, antes do
// build), só o controle negativo roda.
import zlib from 'node:zlib';
/** As URLs cujo `word_count` não é o número de palavras do `content` separado por espaço. */
const foraDoLugar = (frags) => frags.filter((f) => f.word_count !== String(f.content).split(' ').length).map((f) => f.url);
// o controle negativo: a mesma conferência acusa o fragmento adulterado, nas duas direções, e deixa passar o certo
const sintetico = { url: '/x/', content: 'a b c d', word_count: 4 };
ok(foraDoLugar([sintetico]).length === 0, 'indice: fragmento com word_count igual às palavras passa');
ok(foraDoLugar([{ ...sintetico, word_count: 5 }]).join() === '/x/', 'indice (controle negativo): word_count MAIOR que as palavras é acusado');
ok(foraDoLugar([{ ...sintetico, word_count: 3 }]).join() === '/x/', 'indice (controle negativo): word_count MENOR que as palavras é acusado');
const FRAG = path.join(ROOT, 'dist', 'pagefind', 'fragment');
let indiceLido = '';
if (fs.existsSync(FRAG)) {
  const frags = [];
  for (const f of fs.readdirSync(FRAG).filter((x) => x.endsWith('.pf_fragment'))) {
    try {
      // o fragmento é gzip e, dentro, o prefixo `pagefind_dcd` (12 bytes) e o JSON da página
      frags.push(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(FRAG, f))).subarray(12).toString('utf8')));
    } catch (e) { falhas.push(`indice: o fragmento ${f} não abre como gzip + prefixo de 12 bytes + JSON (o formato do pagefind mudou?): ${e.message}`); }
  }
  ok(frags.length > 0, 'indice: há fragmentos em dist/pagefind/fragment');
  ok(frags.every((f) => typeof f.content === 'string' && Number.isInteger(f.word_count)), 'indice: todo fragmento traz content (texto) e word_count (inteiro)');
  const ruins = foraDoLugar(frags);
  ok(ruins.length === 0, `indice: word_count != content.split(' ').length em ${ruins.length} de ${frags.length} páginas: ${ruins.slice(0, 5).join(', ')}`);
  // o mesmo índice real, com um fragmento adulterado, tem de ser acusado (o controle negativo sobre dado de verdade)
  if (frags.length) ok(foraDoLugar([{ ...frags[0], word_count: frags[0].word_count + 1 }, ...frags.slice(1)]).length === 1, 'indice (controle negativo): um fragmento real adulterado é acusado');
  indiceLido = ` · índice real conferido (${frags.length} páginas, word_count = content.split(' '))`;
}

if (falhas.length) {
  console.error(`✘ test-busca: ${falhas.length} falha(s)`);
  for (const f of falhas) console.error('  · ' + f);
  process.exit(1);
}
console.log('✓ test-busca · a regra da busca (palavras, frase exata, Aa por caixa sobre o que o pagefind casou, radical, acento, camelCase, termo vazio, só aspas, destaque)' + indiceLido);
