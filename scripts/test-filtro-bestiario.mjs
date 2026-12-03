// test-filtro-bestiario.mjs · prova no navegador (Edge headless, sem banco) do filtro de terreno e clima do bestiário (prompt 159-regras).
//
//   node scripts/test-filtro-bestiario.mjs
//
// O defeito: terreno e clima eram juntados e separados por espaço (`data-terreno`, `data-clima`), e um valor com espaço
// (o texto livre "qualquer; pântano e imundície" do hezrou) se partia e nunca casava com o checkbox. Aqui, com os dados reais:
//   1. nenhum checkbox de terreno ou clima tem ";" nem espaço, e cada um é um valor do vocabulário fechado;
//   2. filtrar por "pântano" e por "qualquer" acha o hezrou;
//   3. a contagem de cada terreno e de cada clima na TELA é a contagem dos JSON de `src/data/bestiario` (nada some, nada sobra);
//   4. um valor com espaço, plantado no cartão, casa inteiro com o próprio checkbox (o separador não é o espaço).
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { subirDev } from './dev-server.mjs';
import { navegadorOuSair, abrirNavegador } from './navegador.mjs';

const RAIZ = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const EDGE = navegadorOuSair('filtro de terreno e clima do bestiário');
const fail = [];
const check = (cond, msg) => { console.log((cond ? '  ✓ ' : '  ✘ ') + msg); if (!cond) fail.push(msg); };
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// a contagem esperada, direto da fonte
const PASTA = path.join(RAIZ, 'src', 'data', 'bestiario');
const esperado = { terreno: {}, clima: {} };
for (const f of fs.readdirSync(PASTA).filter((x) => x.endsWith('.json'))) {
  const e = JSON.parse(fs.readFileSync(path.join(PASTA, f), 'utf8')).ecologia || {};
  for (const g of ['terreno', 'clima']) for (const v of new Set(e[g] || [])) esperado[g][v] = (esperado[g][v] || 0) + 1;
}

let dev = null, br = null;
try {
  dev = await subirDev();
  br = await abrirNavegador(puppeteer, { executablePath: EDGE, headless: 'new', args: ['--no-sandbox'] });
  const p = await br.newPage();
  await p.setViewport({ width: 1280, height: 1000 });
  await p.goto(dev.url + '/bestiario', { waitUntil: 'networkidle0', timeout: 180000 });
  await p.waitForFunction(() => !document.querySelector('template.besta-adiada') && document.querySelector('.bf-count'), { timeout: 120000 });
  const clica = (g, v) => p.evaluate((g, v) => { [...document.querySelectorAll(`[data-bf="${g}"]`)].find((x) => x.value === v).click(); }, g, v);
  const contagem = () => p.evaluate(() => Number(document.querySelector('.bf-count').textContent.replace(/\D+.*/, '')));
  const visivel = (id) => p.evaluate((id) => { const e = document.getElementById(id); return !!e && e.style.display !== 'none'; }, id);

  console.log('\n· os checkboxes');
  for (const g of ['terreno', 'clima']) {
    const vals = await p.evaluate((g) => [...document.querySelectorAll(`[data-bf="${g}"]`)].map((i) => i.value), g);
    check(vals.length > 0 && vals.every((v) => !/[;\s]/.test(v)), `${g}: nenhum checkbox tem ";" nem espaço (${vals.length} valores)`);
    check(JSON.stringify([...vals].sort()) === JSON.stringify(Object.keys(esperado[g]).sort()), `${g}: os checkboxes são os valores da fonte, nem mais nem menos`);
  }

  console.log('\n· o hezrou');
  for (const v of ['pântano', 'qualquer']) {
    await clica('terreno', v); await esperar(400);
    check(await visivel('hezrou'), `filtrar por terreno "${v}" acha o hezrou`);
    await clica('terreno', v); await esperar(200);
  }

  console.log('\n· a contagem na tela é a da fonte');
  for (const g of ['terreno', 'clima']) {
    for (const [v, n] of Object.entries(esperado[g])) {
      await clica(g, v); await esperar(350);
      const c = await contagem();
      check(c === n, `${g} "${v}": ${c} na tela, ${n} na fonte`);
      await clica(g, v); await esperar(150);
    }
  }

  console.log('\n· um valor com espaço não se parte');
  await p.evaluate(() => { document.getElementById('hezrou').dataset.terreno = 'qualquer|ermo com espaço'; });
  const antes = await p.evaluate(() => { const i = document.createElement('input'); i.type = 'checkbox'; i.dataset.bf = 'terreno'; i.value = 'ermo com espaço'; i.id = 'chk-teste'; document.body.appendChild(i); return true; });
  // o `apply` lê todo `[data-bf="terreno"]:checked`; marca o checkbox plantado e liga o filtro pelo "qualquer" (liga e desliga)
  await p.evaluate(() => { document.getElementById('chk-teste').checked = true; });
  await clica('terreno', 'qualquer'); await esperar(300); await clica('terreno', 'qualquer'); await esperar(400);
  check(antes && (await contagem()) === 1 && (await visivel('hezrou')), 'o separador é "|": o valor "ermo com espaço" casa inteiro com o próprio checkbox');
} catch (e) { console.error(e); fail.push('exceção: ' + (e.message || e)); }
finally { if (br) await br.close(); if (dev) await dev.parar(); }
if (fail.length) { console.error(`\n✘ ${fail.length} falha(s)`); process.exit(1); }
console.log('\n✓ Filtro de terreno e clima do bestiário OK');
