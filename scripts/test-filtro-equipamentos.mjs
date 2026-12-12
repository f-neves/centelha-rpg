// test-filtro-equipamentos.mjs · prova no navegador (Edge headless, sem banco) do filtro de Tag do catálogo de armas (J19).
//
//   node scripts/test-filtro-equipamentos.mjs
//
// O defeito: as tags de cada arma eram juntadas e separadas por espaço (`data-tags`), e uma tag com espaço ("projétil rápido")
// se partia em duas palavras e nunca casava com o próprio checkbox. Aqui, com os dados reais de `src/data/armas.json`:
//   1. cada checkbox de Tag filtra e deixa na tela exatamente as armas que têm a tag no JSON (nada some, nada sobra);
//   2. isso vale para as tags de uma palavra e para as de duas ("projétil rápido");
//   3. "projétil rápido" lista armas (a contagem é a do JSON e é maior que zero).
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { subirDev } from './dev-server.mjs';
import { navegadorOuSair, abrirNavegador } from './navegador.mjs';

const RAIZ = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const EDGE = navegadorOuSair('filtro de Tag do catálogo de armas');
const fail = [];
const check = (cond, msg) => { console.log((cond ? '  ✓ ' : '  ✘ ') + msg); if (!cond) fail.push(msg); };
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// a contagem esperada, direto da fonte: tag -> nomes das armas (a página não lista as soCriatura, como a Rocha arremessada)
const armas = [];
(function achar(x) {
  if (Array.isArray(x)) x.forEach(achar);
  else if (x && typeof x === 'object') { if (typeof x.nome === 'string' && Array.isArray(x.tags)) { if (!x.soCriatura) armas.push(x); } else Object.values(x).forEach(achar); }
})(JSON.parse(fs.readFileSync(path.join(RAIZ, 'src', 'data', 'armas.json'), 'utf8')));
const esperado = {};
for (const a of armas) for (const t of new Set(a.tags)) (esperado[t] ||= []).push(a.nome);

let dev = null, br = null;
try {
  dev = await subirDev();
  br = await abrirNavegador(puppeteer, { executablePath: EDGE, headless: 'new', args: ['--no-sandbox'] });
  const p = await br.newPage();
  await p.setViewport({ width: 1280, height: 1000 });
  await p.goto(dev.url + '/equipamentos', { waitUntil: 'networkidle0', timeout: 180000 });
  await p.waitForSelector('[data-ef="tag"]', { timeout: 120000 });
  const clica = (v) => p.evaluate((v) => { [...document.querySelectorAll('[data-ef="tag"]')].find((x) => x.value === v).click(); }, v);
  const nomesVisiveis = () => p.evaluate(() => [...document.querySelectorAll('tr[data-arma]')].filter((r) => r.style.display !== 'none').map((r) => r.querySelector('th').textContent.trim()));

  console.log('\n· os checkboxes de Tag');
  const vals = await p.evaluate(() => [...document.querySelectorAll('[data-ef="tag"]')].map((i) => i.value));
  check(JSON.stringify([...vals].sort()) === JSON.stringify(Object.keys(esperado).sort()), `os checkboxes são as tags do JSON, nem mais nem menos (${vals.length})`);
  check(vals.some((v) => /\s/.test(v)), 'há ao menos uma tag com espaço ("projétil rápido"), que é o caso que quebrava');

  console.log('\n· cada tag mostra as armas que a têm');
  for (const [tag, nomes] of Object.entries(esperado)) {
    await clica(tag); await esperar(200);
    const vis = (await nomesVisiveis()).sort();
    const exp = [...nomes].sort();
    check(JSON.stringify(vis) === JSON.stringify(exp), `tag "${tag}": ${vis.length} na tela, ${exp.length} no JSON`);
    await clica(tag); await esperar(100);
  }

  console.log('\n· o caso do defeito');
  await clica('projétil rápido'); await esperar(250);
  const rap = await nomesVisiveis();
  check(rap.length > 0 && rap.length === esperado['projétil rápido'].length, `"projétil rápido" lista ${rap.length} armas (o JSON tem ${esperado['projétil rápido'].length})`);
} catch (e) { console.error(e); fail.push('exceção: ' + (e.message || e)); }
finally { if (br) await br.close(); if (dev) await dev.parar(); }
if (fail.length) { console.error(`\n✘ ${fail.length} falha(s)`); process.exit(1); }
console.log('\n✓ Filtro de Tag do catálogo de armas OK');
