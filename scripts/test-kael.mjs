// Regressão Kael: números esperados do livro, calculados pelo motor (A5j, D-237).
import { carregarTS } from './lib-ts.mjs';
const M = await carregarTS('src/lib/motor.ts');
const S = {raca:'humano',attrs:{forca:3,vigor:4,destreza:4,raciocinio:3,compostura:2},skills:{esquiva:3,prontidao:3,integridade:0,atletismo:3},skills2:{},centelha:3,willpower:7,arte:{},corpo:{massa:70},equip:{}};
const n=M.numerosPersonagem(S);
const pv=n.pv,defesa=n.esquiva,defM=n.defesaMental,energia=n.energia,mana=n.mana,ini=n.iniciativa.bonus;
const dz=M.deslocamento({forca:3,destreza:4,atletismo:3,centelha:3});
const desl={arr:dz.arranque,cor:dz.corrida,nor:dz.normal,sv:dz.saltoVertical,shp:dz.saltoHorizontalParado,shc:dz.saltoHorizontalCorrendo};
const esperado = { pv: 37, defesa: 20, defM: 10, energia: 14, mana: 13, ini: 6, deslArr: 6, deslCor: 9, deslNor: 4, saltoV: 256, saltoHP: 5, saltoHC: 14 };
const got = { pv, defesa, defM, energia, mana, ini, deslArr: desl.arr, deslCor: desl.cor, deslNor: desl.nor, saltoV: desl.sv, saltoHP: desl.shp, saltoHC: desl.shc };
const erros = Object.keys(esperado).filter((k) => got[k] !== esperado[k]);
if (erros.length) {
  console.error('✘ Regressão Kael FALHOU:');
  for (const k of erros) console.error(`  ${k}: esperado ${esperado[k]}, obtido ${got[k]}`);
  process.exit(1);
}
// O nado (D-124 e D-126, B20): Vel. de Natação = 0,5 + Vigor × 0,15 + (Atletismo + Natação) ÷ 12, em m/s, com UMA casa decimal
// (a pessoa comum nada a 0,8 e o teto humano é 2,4); a armadura tira 40% por ponto de penMov, com piso 0 (Penalidade 2 ou 3 tira
// 40%, 4 ou 5 tira 80%, 6 zera). Os empates de meia casa (1,35; 1,55; 1,45; 1,75) sobem, e não dependem do ponto flutuante.
const nado = (v, a, n) => M.deslocamento({ vigor: v, atletismo: a, natacao: n }).natacao;
const esperadoNado = [
  ['pessoa comum (Vigor 2, 0, 0)', nado(2, 0, 0), 0.8],
  ['teto humano (Vigor 6, Atletismo 6, Natação 6)', nado(6, 6, 6), 2.4],
  ['Kael (Vigor 4, Atletismo 3, Natação 0): empate 1,35 sobe', nado(4, 3, 0), 1.4],
  ['empate 1,55 sobe (Vigor 2, Atletismo 4, Natação 5)', nado(2, 4, 5), 1.6],
  ['empate 1,45 sobe (Vigor 3, Atletismo 1, Natação 5)', nado(3, 1, 5), 1.5],
  ['empate 1,75 sobe (Vigor 5, Atletismo 5, Natação 1)', nado(5, 5, 1), 1.8],
  ['penMov 0 não muda nada', M.natacaoComArmadura(2.4, 0), 2.4],
  ['penMov 1 (Penalidade 2 ou 3) tira 40%', M.natacaoComArmadura(2.4, 1), 1.44],
  ['penMov 2 (Penalidade 4 ou 5) tira 80%', M.natacaoComArmadura(2.4, 2), 0.48],
  ['penMov 3 (Penalidade 6) zera', M.natacaoComArmadura(2.4, 3), 0],
  ['penMov 4 não fica negativo (piso 0)', M.natacaoComArmadura(0.8, 4), 0],
];
const errosNado = esperadoNado.filter(([, got, esp]) => Math.abs(got - esp) > 1e-9);
if (errosNado.length) {
  console.error('✘ Nado FALHOU:');
  for (const [r, got, esp] of errosNado) console.error(`  ${r}: esperado ${esp}, obtido ${got}`);
  process.exit(1);
}
// A frase de sucesso sai do PRÓPRIO esperado: escrita à mão, ela envelhece e passa
// a mentir na tela mesmo com o teste verde, que foi o que aconteceu com o Arranque.
console.log(`✓ Regressão Kael OK · PV ${esperado.pv} · Defesa ${esperado.defesa} · Def. Mental ${esperado.defM}`
  + ` · Energia ${esperado.energia} · Mana ${esperado.mana}`
  + ` · Iniciativa 1d6+${esperado.ini} · Arranque ${esperado.deslArr}/Corrida ${esperado.deslCor} m·s`
  + ` · Livre ${esperado.deslNor} m · Salto V${esperado.saltoV}/HP${esperado.saltoHP}/HC${esperado.saltoHC}`
  + ` · Nado comum ${esperadoNado[0][2]}/teto ${esperadoNado[1][2]} m·s, armadura 40% por ponto.`);
