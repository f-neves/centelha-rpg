// test-alcance-ataques.mjs · D-554 (T167, T176): o campo `ataques[].alcance` do bestiário, em metros.
//
// O autor (T176, "recomendado"): o alcance do corpo a corpo é físico e a fórmula mora em `regras.json`, `combate.alcance.corpoACorpo`
// (D-551). O campo novo grava o resultado em cada ataque de corpo a corpo, para quem lê o bestiário (o Grid, o Rust) não recalcular.
// Aqui se prova que:
//   - todo ataque de corpo a corpo cujo corpo tem a medida que a forma pede traz `alcance`, e ele é o da fórmula (2 casas);
//   - a EXCEÇÃO declarada: o ataque natural em membro longo (cauda, língua, pseudópode, tentáculo, ramo, ferrão de cauda) entra com o
//     padrão da fórmula, "a revisar pelo autor" (T167), e pode ter outro número escrito à mão, desde que seja um número;
//   - ataque de distância e de arremesso não tem o campo (o alcance dele é a Efetiva);
//   - o esquema aceita o campo (número, não negativo) nos dois formatos de ataque e recusa texto e número negativo;
//   - controle negativo: o conferidor acusa um alcance adulterado e um ausente, e aceita o número à mão no membro longo.
//   node scripts/test-alcance-ataques.mjs
import fs from 'node:fs';
import path from 'node:path';
import { criaturaParaLeituraSchema } from './criatura-schema.mjs';
import { alcanceDoAtaque, ataquesDaCriatura, PARTES_DE_MEMBRO_LONGO } from './lib-alcance-ataque.mjs';

const REGRAS = JSON.parse(fs.readFileSync('src/data/regras.json', 'utf8'));
const ARMAS = new Map(JSON.parse(fs.readFileSync('src/data/armas.json', 'utf8')).map((a) => [a.id, a]));
const PASTA = 'src/data/bestiario';
const falhas = [];
const ok = (c, m) => { if (!c) falhas.push(m); console.log((c ? '  ✓ ' : '  ✘ ') + m); };

/** Os problemas de uma criatura: lista de textos (vazia = em ordem). */
function conferir(d) {
  const problemas = [];
  for (const { ataque, corpo, caminho } of ataquesDaCriatura(d)) {
    const rot = `${d.id} ${caminho.join('.')} (${ataque.nome})`;
    const r = alcanceDoAtaque({ ataque, corpo, armas: ARMAS, regras: REGRAS });
    const tem = typeof ataque.alcance === 'number';
    if (r.motivo === 'distancia') { if ('alcance' in ataque) problemas.push(`${rot}: ataque de distância ou arremesso não leva alcance`); continue; }
    if (r.valor === null) continue; // sem a medida do corpo: o autor escreve, ou fica sem
    const aRevisar = !ataque.arma && PARTES_DE_MEMBRO_LONGO.includes(ataque.parte);
    if (!tem) { problemas.push(`${rot}: falta o alcance (${r.valor} m pela fórmula)`); continue; }
    if (ataque.alcance < 0) problemas.push(`${rot}: alcance negativo`);
    else if (!aRevisar && ataque.alcance !== r.valor) problemas.push(`${rot}: alcance ${ataque.alcance} m, a fórmula dá ${r.valor} m`);
  }
  return problemas;
}

const arquivos = fs.readdirSync(PASTA).filter((f) => f.endsWith('.json')).sort();
const fichas = arquivos.map((f) => JSON.parse(fs.readFileSync(path.join(PASTA, f), 'utf8')));
let conferidos = 0, aRevisar = 0, semCampo = 0;
const problemas = [];
for (const d of fichas) {
  problemas.push(...conferir(d));
  for (const { ataque, corpo } of ataquesDaCriatura(d)) {
    const r = alcanceDoAtaque({ ataque, corpo, armas: ARMAS, regras: REGRAS });
    if (r.valor !== null) { conferidos++; if (!ataque.arma && PARTES_DE_MEMBRO_LONGO.includes(ataque.parte)) aRevisar++; } else semCampo++;
  }
}
ok(conferidos > 450, `${conferidos} ataques de corpo a corpo com a medida do corpo conferidos contra a fórmula`);
ok(problemas.length === 0, `todos trazem o alcance da fórmula${problemas.length ? ': ' + problemas.slice(0, 4).join(' | ') : ''}`);
ok(aRevisar > 0, `${aRevisar} ataques naturais em membro longo (${PARTES_DE_MEMBRO_LONGO.join(', ')}): padrão da fórmula, a revisar pelo autor`);
console.log(`  · ${semCampo} ataques ficam sem o campo (distância, arremesso, ou corpo sem altura nem comprimento)`);

// O esquema.
const exemplo = fichas.find((d) => d.id === 'aasimar');
const clone = () => structuredClone(exemplo);
ok((() => { try { criaturaParaLeituraSchema.parse(clone()); return true; } catch { return false; } })(), 'o esquema aceita a ficha com o alcance (aasimar)');
const neg = clone(); neg.ataques[0].alcance = -1;
ok((() => { try { criaturaParaLeituraSchema.parse(neg); return false; } catch { return true; } })(), 'o esquema recusa alcance negativo');
const txt = clone(); txt.ataques[0].alcance = '1,5 m';
ok((() => { try { criaturaParaLeituraSchema.parse(txt); return false; } catch { return true; } })(), 'o esquema recusa alcance em texto');

// Controle negativo do conferidor.
const adulterada = clone(); adulterada.ataques[0].alcance += 0.01;
ok(conferir(adulterada).length === 1, 'controle negativo: um alcance adulterado em 0,01 m é acusado');
const ausente = clone(); delete ausente.ataques[0].alcance;
ok(conferir(ausente).length === 1, 'controle negativo: um alcance ausente é acusado');
const cauda = fichas.find((d) => (d.ataques || []).some((a) => !a.arma && a.parte === 'cauda'));
const comMao = structuredClone(cauda); comMao.ataques.find((a) => !a.arma && a.parte === 'cauda').alcance = 6;
ok(conferir(comMao).length === 0, `a exceção: a cauda de ${cauda.id} com 6 m escritos à mão é aceita (padrão da fórmula, a revisar pelo autor)`);
const dist = fichas.find((d) => (d.ataques || []).some((a) => a.classe === 'distancia'));
const distComCampo = structuredClone(dist); distComCampo.ataques.find((a) => a.classe === 'distancia').alcance = 10;
ok(conferir(distComCampo).length === 1, `controle negativo: ataque de distância de ${dist.id} com alcance é acusado`);

// D-559 (T181, pergunta 138): o natural cuja parte é arma soma a arma ao corpo, e a forma sem corpo próprio herda o da criatura.
const campeao = fichas.find((d) => d.id === 'campeao'), duasMaos = campeao.ataques.find((a) => a.parte === 'espada-longa-duas-maos');
ok(duasMaos.alcance === 1.56 && conferir(campeao).length === 0, 'o campeão: a Espada longa a duas mãos (ataque natural que é arma) = corpo 0,76 + espada 0,8 = 1,56 m');
const volta = structuredClone(campeao); volta.ataques.find((a) => a.parte === 'espada-longa-duas-maos').alcance = 0.76;
ok(conferir(volta).length === 1, 'controle negativo: o campeão com o 0,76 m de antes (só o corpo) é acusado');
const lobisomem = fichas.find((d) => d.id === 'lobisomem'), humana = lobisomem.formas.find((f) => f.id === 'humana');
ok(humana.ataques[0].alcance === 1.12 && conferir(lobisomem).length === 0, 'o lobisomem em forma humana herda o corpo bípede e a altura de 1,8 m: 0,72 + espada curta 0,4 = 1,12 m');
const semForma = structuredClone(lobisomem); delete semForma.formas.find((f) => f.id === 'humana').ataques[0].alcance;
ok(conferir(semForma).length === 1, 'controle negativo: a forma humana do lobisomem sem o campo é acusada');

if (falhas.length) { console.log(`\n✘ alcance-ataques: ${falhas.length} falha(s)`); for (const f of falhas) console.log('  · ' + f); process.exit(1); }
console.log('\n✓ alcance-ataques OK');
