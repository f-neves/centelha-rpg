// test-galeria-bestiario.mjs · prova no navegador (Edge headless, sem banco) do carrossel de imagens do bestiário (prompt 056-imagens).
//
//   node scripts/test-galeria-bestiario.mjs
//   node scripts/test-galeria-bestiario.mjs --b37  (um cartão a cada 5 do catálogo inteiro, até o fim da lista; Esc após rolar ao topo)
//
// Copia a fixture (scripts/fixtures/bestiario-galeria: aasimar com 3 imagens, ninfa com 10) pelo próprio
// sync-bestiario-imagens.mjs para uma pasta e um índice DE TESTE (`public/bestiario-galeria-teste/` e um arquivo em
// os.tmpdir()), que o site lê pelos ganchos BESTIARIO_GALERIA_DIR e BESTIARIO_GALERIA_INDICE (src/lib/bestiario-galeria.ts).
// Assim o teste roda igual com o conjunto real presente em `public/bestiario-galeria/`, que ele nunca toca. Sobe o site,
// confere o carrossel no computador (1280 px) e no celular (375 px) e APAGA o que criou (mesmo se falhar). Recusa rodar só
// se a própria pasta de teste já existir. Obs.: se já houver um dev server do Astro de outra sessão, subirDev o reaproveita
// sem estes ganchos; pare-o antes.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { subirDev } from './dev-server.mjs';
import { navegadorOuSair, abrirNavegador } from './navegador.mjs';

const RAIZ = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
// Acha o navegador pela política de `scripts/navegador.mjs`: sem navegador, pula com código 0 (no CI, `SMOKE_EXIGE_NAVEGADOR=1` o torna falha).
const EDGE = navegadorOuSair('carrossel de imagens do bestiário');
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// B37 usa o catálogo real. A fixture do teste de galeria tem só dois cartões com visor.
async function testarRetornoDaLupa() {
  let dev, br;
  try {
    dev = await subirDev();
    br = await abrirNavegador(puppeteer, { executablePath: EDGE, headless: 'new', args: ['--no-sandbox'] });
    const p = await br.newPage();
    await p.setViewport({ width: 1280, height: 900 });
    await p.setCacheEnabled(false);
    await p.goto(dev.url + '/bestiario', { waitUntil: 'networkidle2', timeout: 90000 });
    // espera a lista inteira: os cartões do fim entram depois dos primeiros (`template.besta-adiada`)
    await p.waitForFunction(() => !document.querySelector('template.besta-adiada') && document.querySelectorAll('.besta .arte-lupa').length >= 25, { timeout: 120000 });
    const alvos = await p.evaluate(() => [...document.querySelectorAll('.besta')]
      .filter((c) => c.querySelector('.arte img[data-galeria]')).filter((_, i) => i % 5 === 4)
      .map((c) => ({ id: c.id, nome: c.dataset.nome })));
    // um a cada 5 até o fim da lista: o defeito original apareceu em posições fundas da página
    if (alvos.length < 20) throw new Error('B37 precisa de pelo menos 20 cartões com galeria no catálogo.');

    const medirLupa = (id) => {
      const lupa = document.getElementById(id).querySelector('.arte-lupa');
      const r = lupa.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      return {
        x, y, topo: r.top, base: r.bottom, posicaoNaPagina: r.top + window.scrollY,
        alturaPagina: document.documentElement.scrollHeight, alturaJanela: window.innerHeight,
        visivel: r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= window.innerHeight
          && r.left >= 0 && r.right <= window.innerWidth,
        clicavel: lupa.contains(document.elementFromPoint(x, y)),
        foco: document.activeElement === lupa,
        visorAberto: !document.getElementById('galeria').hidden,
      };
    };

    let abriram = 0;
    let focos = 0;
    for (const { id, nome } of alvos) {
      await p.evaluate((id) => {
        const lupa = document.getElementById(id).querySelector('.arte-lupa');
        lupa.scrollIntoView({ behavior: 'instant', block: 'center' });
      }, id);
      await esperar(250);
      await p.evaluate((id) => document.getElementById(id).querySelector('.arte-lupa').click(), id);
      await p.waitForFunction(() => !document.getElementById('galeria').hidden);
      const antes = await p.evaluate(medirLupa, id);

      await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await esperar(250);
      const rolagemAoEsc = await p.evaluate(() => window.scrollY);
      await p.keyboard.press('Escape');
      await esperar(400);
      const depois = await p.evaluate(medirLupa, id);

      let reabriu = null;
      if (rolagemAoEsc === 0 && !depois.visorAberto && depois.visivel && depois.clicavel) {
        await p.mouse.click(depois.x, depois.y);
        reabriu = await p.evaluate(() => document.getElementById('galeria').hidden
          ? null
          : document.getElementById('gal-nome').textContent);
      }
      if (reabriu === nome) abriram++;
      if (depois.foco) focos++;
      if (reabriu !== nome || !depois.foco) {
        console.log('  ! B37 ' + id + ' ' + JSON.stringify({ antes, rolagemAoEsc, depois, reabriu }));
      }
      if (reabriu !== null || depois.visorAberto) await p.keyboard.press('Escape');
    }
    console.log('B37: ' + abriram + '/' + alvos.length + ' lupas visíveis, clicáveis e reabrindo a criatura correta; '
      + focos + '/' + alvos.length + ' receberam foco.');
    return abriram === alvos.length && focos === alvos.length ? 0 : 1;
  } finally {
    try { await br?.close(); } finally { await dev?.parar?.(); }
  }
}

if (process.argv.includes('--b37')) {
  process.exit(await testarRetornoDaLupa());
}

const SHOTS = path.join(RAIZ, '_shots');
const NOME_TESTE = 'bestiario-galeria-teste';
const DEST_WEBP = path.join(RAIZ, 'public', NOME_TESTE);
const DEST_INDICE = path.join(os.tmpdir(), `test-galeria-bestiario-indice-${process.pid}.json`);
process.env.BESTIARIO_GALERIA_DIR = NOME_TESTE;
process.env.BESTIARIO_GALERIA_INDICE = DEST_INDICE;
const MANIFESTO = path.join(os.tmpdir(), `test-galeria-bestiario-${process.pid}.json`);
if (fs.existsSync(DEST_WEBP)) {
  console.error('✘ public/bestiario-galeria-teste já existe (sobra de um teste interrompido): apague-a e rode de novo.');
  process.exit(2);
}
fs.mkdirSync(SHOTS, { recursive: true });
const fail = [];
const check = (cond, msg) => { console.log((cond ? '  ✓ ' : '  ✘ ') + msg); if (!cond) fail.push(msg); };
let dev = null, br = null;

function limpar() {
  fs.rmSync(DEST_WEBP, { recursive: true, force: true });
  fs.rmSync(DEST_INDICE, { force: true });
  fs.rmSync(MANIFESTO, { force: true });
}
process.on('exit', limpar);

try {
  const s = spawnSync('node', ['scripts/sync-bestiario-imagens.mjs', '--origem', 'scripts/fixtures/bestiario-galeria', '--webp', DEST_WEBP, '--indice', DEST_INDICE, '--manifesto', MANIFESTO, '--gravar'], { cwd: RAIZ, encoding: 'utf8' });
  if (s.status !== 0) { console.error(s.stdout + s.stderr); throw new Error('o sync da fixture falhou'); }
  console.log('• fixture copiada pelo sync; subindo o site…');
  dev = await subirDev();
  br = await abrirNavegador(puppeteer, { executablePath: EDGE, headless: 'new', args: ['--no-sandbox'] });

  for (const [rotulo, largura, altura, celular] of [['desktop', 1280, 1000, false], ['celular', 375, 800, true]]) {
    console.log(`\n== ${rotulo} (${largura} px) ==`);
    const p = await br.newPage();
    await p.setViewport({ width: largura, height: altura, isMobile: celular, hasTouch: celular });
    const pedidos = [];
    p.on('pageerror', (e) => { console.log('  ! erro na página: ' + e.message); });
    p.on('response', (r) => { if (r.status() >= 400) console.log('  ! ' + r.status() + ' ' + r.url()); });
    p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) console.log('  ! console.error: ' + m.text().slice(0, 200)); });
    p.on('request', (r) => { if (/bestiario-galeria-teste\//.test(r.url())) pedidos.push(r.url().split('/').pop()); });
    await p.goto(dev.url + '/bestiario', { waitUntil: 'networkidle0', timeout: 90000 });

    // a lista: a imagem principal de hoje, o selo e a lupa; a criatura fora do índice segue sem carrossel
    const lista = await p.evaluate(() => {
      const c = document.getElementById('aasimar');
      const im = c?.querySelector('.arte img');
      return { temGaleria: !!im?.dataset.galeria, src: im?.getAttribute('src') || '', srcset: im?.getAttribute('srcset') || '', sizes: im?.getAttribute('sizes') || '', largura: im ? im.getBoundingClientRect().width : 0, atual: im?.currentSrc || '', selo: c?.querySelector('.arte-selo')?.textContent, lupa: !!c?.querySelector('.arte-lupa'),
        abolethGaleria: !!document.querySelector('#aboleth .arte img[data-galeria]'), abolethLupa: !!document.querySelector('#aboleth .arte-lupa'),
        abolethSrc: document.querySelector('#aboleth .arte img')?.getAttribute('src') || '', abolethSrcset: document.querySelector('#aboleth .arte img')?.hasAttribute('srcset') || false,
        alceSrc: document.querySelector('#alce .arte img')?.getAttribute('src') || '', alceSrcset: document.querySelector('#alce .arte img')?.getAttribute('srcset') || '',
        alceSelo: !!document.querySelector('#alce .arte-selo'), alceLupa: !!document.querySelector('#alce .arte-lupa'), alceGal: !!document.querySelector('#alce .arte img[data-galeria]'), alceTroca: !!document.querySelector('#alce .arte img[data-imagens]') };
    });
    check(lista.temGaleria && /bestiario-galeria-teste\/aasimar_01\.webp$/.test(lista.src), 'a lista mostra a _01 do índice como principal (bestiario-galeria-teste/aasimar_01.webp), com os dados da galeria no card');
    check(/aasimar_01_mini\.webp 384w, .*aasimar_01\.webp 1200w$/.test(lista.srcset) && /max-width: 700px/.test(lista.sizes) && /28rem/.test(lista.sizes), 'a imagem da lista traz srcset com a mini (384w) e a grande (1200w) e um sizes de card');
    console.log(`  · card com ${Math.round(lista.largura)} px de largura (sizes diz 28rem no computador e 100vw - 2rem no celular; a grade faz o card medir de 320 a uns 640 px); o navegador escolheu ${lista.atual.split('/').pop() || '(ainda sem escolha)'}`);
    check(!/aasimar_criatura/.test(lista.src + lista.srcset), 'a imagem antiga (aasimar_criatura.webp) não aparece mais na lista');
    check(lista.alceSrc.endsWith('bestiario-galeria-teste/alce_01.webp') && /alce_01_mini\.webp 384w/.test(lista.alceSrcset), 'criatura com UMA imagem no índice (alce): a lista mostra a _01, com srcset');
    check(!lista.alceSelo && !lista.alceLupa && !lista.alceGal && !lista.alceTroca, 'e sem selo, sem lupa, sem carrossel e sem a troca da D-179 (uma imagem só)');
    check(lista.selo === '3 imagens' && lista.lupa, 'o card tem o selo "3 imagens" e a lupa');
    check(!lista.abolethGaleria && !lista.abolethLupa && /bestiario\/aboleth_criatura\.webp$/.test(lista.abolethSrc) && !lista.abolethSrcset, 'criatura fora do índice (aboleth) fica como era: a imagem antiga, sem srcset, sem carrossel nem lupa');
    check(!pedidos.some((f) => /^(aasimar|ninfa)_(0[2-9]|1\d)/.test(f)), 'ao carregar a lista, só a principal (_01) de cada criatura é pedida, nenhuma das outras do carrossel');

    // abrir o carrossel pelo clique na arte
    await p.evaluate(() => document.getElementById('aasimar').scrollIntoView({ block: 'center' }));
    // o card sobe um pouco no :hover; espera a transição acabar para o clique cair na imagem, como com a mão parada
    await p.hover('#aasimar .arte img'); await esperar(600);
    await p.click('#aasimar .arte img');
    try { await p.waitForSelector('#galeria:not([hidden])', { timeout: 5000 }); } catch (e) {
      console.log('  ! diagnóstico:', JSON.stringify(await p.evaluate(() => ({ existe: !!document.getElementById('galeria'), topo: (() => { const im = document.querySelector('#aasimar .arte img'); const r = im.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e ? e.tagName + '.' + e.className : null; })(), caixa: (() => { const im = document.querySelector('#aasimar .arte img'); const r = im.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), im.complete, im.naturalWidth]; })(), hidden: document.getElementById('galeria')?.hidden, ds: document.querySelector('#aasimar .arte img')?.dataset.galeria?.slice(0, 80), tag: document.querySelector('#aasimar .arte img')?.outerHTML.slice(0, 200) }))));
      throw e;
    }
    await esperar(400);
    const abre = await p.evaluate(() => {
      const q = document.getElementById('gal-quadro').getBoundingClientRect();
      const m = document.getElementById('gal-minis').getBoundingClientRect();
      const minis = [...document.querySelectorAll('#gal-minis .gal-mini')];
      return { src: document.getElementById('gal-img').getAttribute('src'), alt: document.getElementById('gal-img').alt, nome: document.getElementById('gal-nome').textContent,
        proporcao: q.width / q.height, minis: minis.length, atual: minis.findIndex((b) => b.classList.contains('atual')), legEl: !!document.getElementById('gal-leg'), visivel: document.getElementById('galeria').innerText, cont: document.getElementById('gal-cont').textContent,
        minisAoLado: m.left >= q.right - 1, minisEmbaixo: m.top >= q.bottom - 1, rolagemLateral: document.getElementById('gal-minis').scrollWidth > document.getElementById('gal-minis').clientWidth,
        todasVisivel: !document.getElementById('gal-todas').hidden, overflowBody: document.body.style.overflow };
    });
    check(/aasimar_01\.webp$/.test(abre.src) && abre.alt === 'Aasimar, mulher' && abre.nome === 'Aasimar', 'abre na primeira imagem, com o alt (a legenda do índice, não vazio)');
    check(!abre.legEl && !abre.visivel.includes('Aasimar, mulher'), 'a legenda não aparece escrita no carrossel (D-400): sem o elemento e sem o texto visível');
    check(Math.abs(abre.proporcao - 1.5) < 0.03, `o quadro é 3:2 (${abre.proporcao.toFixed(3)})`);
    check(abre.minis === 3 && abre.atual === 0 && abre.cont === '1 de 3', 'três miniaturas, a atual destacada, contador "1 de 3"');
    check(celular ? abre.minisEmbaixo : abre.minisAoLado, celular ? 'no celular as miniaturas ficam embaixo do quadro' : 'no computador as miniaturas ficam ao lado do quadro');
    check(!abre.todasVisivel, 'com 3 imagens não há "Ver todas"');
    check(abre.overflowBody === 'hidden', 'a página atrás trava a rolagem');
    check(pedidos.includes('aasimar_01.webp') && pedidos.includes('aasimar_03_mini.webp') && !pedidos.includes('aasimar_02.webp') && !pedidos.includes('aasimar_03.webp'),
      'ao abrir: só a grande atual e as miniaturas foram pedidas (as outras grandes, não)');

    // navegar: seta da tela, teclado, miniatura
    await p.click('#gal-prox'); await esperar(150);
    let st = await p.evaluate(() => ({ src: document.getElementById('gal-img').getAttribute('src'), cont: document.getElementById('gal-cont').textContent, alt: document.getElementById('gal-img').alt, visivel: document.getElementById('galeria').innerText }));
    check(/aasimar_02\.webp$/.test(st.src) && st.cont === '2 de 3' && st.alt === 'Aasimar, homem' && !st.visivel.includes('Aasimar, homem'), 'a seta "próxima" vai para a 2 (o alt e o contador mudam; a legenda segue sem aparecer escrita)');
    check(pedidos.includes('aasimar_02.webp') && !pedidos.includes('aasimar_03.webp'), 'a 2 só foi pedida agora; a 3 ainda não');
    await p.keyboard.press('ArrowRight'); await esperar(150);
    st = await p.evaluate(() => document.getElementById('gal-img').getAttribute('src'));
    check(/aasimar_03\.webp$/.test(st), 'a tecla direita vai para a 3');
    await p.keyboard.press('ArrowRight'); await esperar(150);
    st = await p.evaluate(() => document.getElementById('gal-img').getAttribute('src'));
    check(/aasimar_01\.webp$/.test(st), 'a tecla direita na última volta à primeira');
    await p.keyboard.press('ArrowLeft'); await esperar(150);
    st = await p.evaluate(() => document.getElementById('gal-img').getAttribute('src'));
    check(/aasimar_03\.webp$/.test(st), 'a tecla esquerda na primeira vai à última');
    await p.click('#gal-minis .gal-mini:nth-child(2)'); await esperar(150);
    st = await p.evaluate(() => ({ src: document.getElementById('gal-img').getAttribute('src'), atual: [...document.querySelectorAll('#gal-minis .gal-mini')].findIndex((b) => b.classList.contains('atual')) }));
    check(/aasimar_02\.webp$/.test(st.src) && st.atual === 1, 'clicar na miniatura 2 leva à imagem 2 e a destaca');

    if (celular) {
      // arrastar o dedo no quadro (eventos de toque), como no aparelho
      const troca = async (dx) => p.evaluate((dx) => {
        const q = document.getElementById('gal-quadro');
        const r = q.getBoundingClientRect(); const y = r.top + r.height / 2; const x0 = r.left + r.width / 2;
        const t = (x) => new Touch({ identifier: 1, target: q, clientX: x, clientY: y });
        q.dispatchEvent(new TouchEvent('touchstart', { touches: [t(x0)], changedTouches: [t(x0)], bubbles: true }));
        q.dispatchEvent(new TouchEvent('touchend', { touches: [], changedTouches: [t(x0 + dx)], bubbles: true }));
        return document.getElementById('gal-img').getAttribute('src');
      }, dx);
      let s2 = await troca(-120); check(/aasimar_03\.webp$/.test(s2), 'arrastar o dedo para a esquerda traz a próxima (2 para 3)');
      s2 = await troca(120); check(/aasimar_02\.webp$/.test(s2), 'arrastar para a direita volta (3 para 2)');
    }

    // a tela cheia aberta pela LISTA (criatura com uma só imagem no índice): a legenda do índice (data-legenda) é só o alt, não aparece escrita
    const capLista = await p.evaluate(() => { document.querySelector('#alce .arte img').click(); const c = { cap: document.getElementById('lb-cap').textContent, alt: document.getElementById('lb-img').alt }; document.querySelector('.lb-fechar').click(); return c; });
    check(capLista.alt === 'Alce, imagem única de teste' && !capLista.cap.includes('imagem única'), 'a tela cheia aberta pela lista tem a legenda do índice no alt e não a escreve (legenda escrita: "' + capLista.cap + '")');
    // tela cheia pelo clique na imagem grande (o #lightbox que já existia), e o Esc
    await esperar(500); // passada a janela em que o clique logo após um arrasto é ignorado
    await p.click('#gal-img'); await esperar(200);
    const tc = await p.evaluate(() => ({ lb: !document.getElementById('lightbox').hidden, src: document.getElementById('lb-img').getAttribute('src'), cap: document.getElementById('lb-cap').textContent, alt: document.getElementById('lb-img').alt }));
    check(tc.lb && /aasimar_02\.webp$/.test(tc.src), 'clicar na imagem grande abre a tela cheia (#lightbox) com a imagem atual');
    check(tc.alt === 'Aasimar, homem' && !tc.cap.includes('homem'), 'a tela cheia tem a legenda do índice no alt, a mesma do carrossel, e não a escreve (legenda escrita: "' + tc.cap + '")');
    await p.keyboard.press('Escape'); await esperar(150);
    const aposEsc = await p.evaluate(() => ({ lb: !document.getElementById('lightbox').hidden, gal: !document.getElementById('galeria').hidden, ov: document.body.style.overflow }));
    check(!aposEsc.lb && aposEsc.gal && aposEsc.ov === 'hidden', 'o primeiro Esc fecha só a tela cheia: o carrossel continua aberto e a página, travada');
    await p.screenshot({ path: path.join(SHOTS, `galeria-${rotulo}-carrossel.png`) });
    await p.keyboard.press('Escape'); await esperar(150);
    const fim = await p.evaluate(() => ({ gal: !document.getElementById('galeria').hidden, ov: document.body.style.overflow }));
    check(!fim.gal && fim.ov === '', 'o segundo Esc fecha o carrossel e destrava a página');

    // a série grande: 10 imagens, só 8 no carrossel, "Ver todas as 10 imagens" e a grade
    let achou = false;
    for (let k = 0; k < 25 && !achou; k++) { achou = await p.evaluate(() => !!document.getElementById('ninfa')); if (!achou) { await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await esperar(300); } }
    check(achou, 'a ninfa (10 imagens) está na página');
    await p.evaluate(() => document.getElementById('ninfa').scrollIntoView({ block: 'center' })); await esperar(300);
    await p.evaluate(() => document.querySelector('#ninfa .arte .arte-lupa').click()); // a lupa da ninfa
    await p.waitForSelector('#galeria:not([hidden])', { timeout: 5000 });
    await esperar(300);
    const serie = await p.evaluate(() => ({ minis: document.querySelectorAll('#gal-minis .gal-mini').length, cont: document.getElementById('gal-cont').textContent,
      todas: document.getElementById('gal-todas').hidden ? '' : document.getElementById('gal-todas').textContent, rolagem: document.getElementById('gal-minis').scrollWidth > document.getElementById('gal-minis').clientWidth || document.getElementById('gal-minis').scrollHeight > document.getElementById('gal-minis').clientHeight }));
    check(serie.minis === 8 && serie.cont === '1 de 8', 'a ninfa mostra só as 8 primeiras no carrossel');
    check(serie.todas === 'Ver todas as 10 imagens', 'o botão diz "Ver todas as 10 imagens"');
    if (celular) check(serie.rolagem, 'no celular a fileira de miniaturas rola para o lado');
    await p.click('#gal-todas'); await esperar(300);
    const grade = await p.evaluate(() => ({ celulas: document.querySelectorAll('#gal-grade .gal-celula').length, gradeVisivel: !document.getElementById('gal-grade').hidden, carrosselOculto: document.getElementById('gal-corpo').hidden, voltar: !document.getElementById('gal-voltar').hidden }));
    check(grade.celulas === 10 && grade.gradeVisivel && grade.carrosselOculto && grade.voltar, 'a galeria mostra as 10 miniaturas em grade, com "Voltar ao carrossel"');
    const textoGrade = await p.evaluate(() => document.getElementById('gal-grade').innerText.trim());
    check(textoGrade === '', 'a grade "Ver todas" não escreve legenda nenhuma (texto visível vazio)');
    await p.screenshot({ path: path.join(SHOTS, `galeria-${rotulo}-grade.png`) });
    await p.click('#gal-grade .gal-celula:nth-child(10)'); await esperar(200);
    const g10 = await p.evaluate(() => ({ lb: !document.getElementById('lightbox').hidden, src: document.getElementById('lb-img').getAttribute('src') }));
    check(g10.lb && /ninfa_10\.webp$/.test(g10.src), 'clicar numa miniatura da grade abre a tela cheia daquela imagem (a 10)');
    await p.keyboard.press('Escape'); await esperar(150);
    await p.click('#gal-voltar'); await esperar(150);
    const volta = await p.evaluate(() => ({ corpo: !document.getElementById('gal-corpo').hidden, grade: document.getElementById('gal-grade').hidden }));
    check(volta.corpo && volta.grade, '"Voltar ao carrossel" volta ao carrossel');
    await p.close();

    // ---- navegar entre criaturas dentro do visor (pedido do autor, 01/12/2026): Criatura anterior / Próxima criatura
    // Os passos rodam dentro da página (os cliques são síncronos), contra a lista que a página mostra naquele momento.
    const pn = await br.newPage();
    await pn.setViewport({ width: largura, height: altura, isMobile: celular, hasTouch: celular });
    pn.on('pageerror', (e) => { console.log('  ! erro na página (navegar): ' + e.message); fail.push('erro de página ao navegar: ' + e.message); });
    await pn.goto(dev.url + '/bestiario', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await pn.waitForSelector('.besta .arte img[data-full]', { timeout: 30000 });
    const PRELUDIO = () => {
      window.__vis = () => [...document.querySelectorAll('.besta')].filter((c) => c.style.display !== 'none' && c.querySelector('.arte img[data-full]'));
      window.__tit = () => {
        if (!document.getElementById('galeria').hidden) return { t: document.getElementById('gal-nome').textContent, d: 'gal' };
        if (!document.getElementById('lightbox').hidden) return { t: document.getElementById('lb-cap').textContent, d: 'lb' };
        return { t: null, d: null };
      };
      window.__btn = (n) => document.getElementById((window.__tit().d === 'gal' ? 'gal' : 'lb') + '-crt-' + n);
      window.__abrirPrimeira = () => { const c = window.__vis()[0]; (c.querySelector('.arte-lupa') || c.querySelector('.arte img[data-full]')).click(); };
      window.__andar = () => {
        window.__abrirPrimeira();
        const vistos = new Set(); const seq = []; let t = window.__tit();
        seq.push(t.t); vistos.add(t.d);
        const antDesabNaPrimeira = window.__btn('ant').disabled;
        let ida = 0;
        while (!window.__btn('prox').disabled && ida < 2000) { window.__btn('prox').click(); ida++; t = window.__tit(); seq.push(t.t); vistos.add(t.d); }
        const proxDesabNaUltima = window.__btn('prox').disabled;
        const esperado = window.__vis().map((c) => c.dataset.nome);
        const ultimaTitulo = window.__tit().t;
        let volta = 0; const seqVolta = [t.t];
        while (!window.__btn('ant').disabled && volta < 2000) { window.__btn('ant').click(); volta++; seqVolta.push(window.__tit().t); }
        return { total: esperado.length, ida, volta, antDesabNaPrimeira, proxDesabNaUltima, vistos: [...vistos].sort(), seq, seqVolta, esperado, ultimaTitulo, tituloFinal: window.__tit().t };
      };
    };
    await pn.evaluate(PRELUDIO);

    // 1) a lista toda, sem filtro, abrindo a primeira ficha logo na carga (a maior parte ainda está no <template>)
    const todas = await pn.evaluate(() => window.__andar());
    check(todas.total > 100, `a lista sem filtro tem ${todas.total} fichas com imagem`);
    check(todas.ida === todas.total - 1, `da primeira à última: ${todas.ida} passos, o número de fichas visíveis menos 1 (${todas.total - 1})`);
    check(JSON.stringify(todas.seq) === JSON.stringify(todas.esperado), 'o título do visor, a cada passo, é o nome da ficha na ordem da lista');
    check(todas.antDesabNaPrimeira && todas.proxDesabNaUltima, 'na primeira o "Criatura anterior" está desabilitado, e na última o "Próxima criatura"');
    check(todas.volta === todas.total - 1 && JSON.stringify(todas.seqVolta) === JSON.stringify([...todas.esperado].reverse()), `de volta até a primeira: ${todas.volta} passos, na ordem inversa`);
    check(todas.vistos.join() === 'gal,lb', 'a navegação passou pelos dois visores: o carrossel (várias imagens) e a tela cheia (imagem única ou arte antiga)');

    // 2) o botão certo em cada visor: rótulo acessível, alvo de toque, dentro da janela
    await pn.evaluate(() => { window.scrollTo(0, 0); window.__abrirPrimeira(); });
    const nav1 = await pn.evaluate(() => {
      const t = window.__tit();
      const r = (id) => { const b = document.getElementById(id); const q = b.getBoundingClientRect(); return { w: q.width, h: q.height, dentro: q.left >= 0 && q.right <= window.innerWidth && q.top >= 0 && q.bottom <= window.innerHeight, rot: b.getAttribute('aria-label'), dis: b.disabled, atalho: b.getAttribute('aria-keyshortcuts') }; };
      const pref = t.d === 'gal' ? 'gal' : 'lb';
      return { d: t.d, ant: r(pref + '-crt-ant'), prox: r(pref + '-crt-prox'), titulo: t.t };
    });
    check(nav1.ant.dis && !nav1.prox.dis, 'aberta a primeira ficha: "anterior" desabilitado e "próxima" aceso');
    check(/^Próxima criatura: .+/.test(nav1.prox.rot) && nav1.ant.rot === 'Criatura anterior', `rótulos acessíveis em português ("${nav1.prox.rot}")`);
    check(nav1.prox.h >= 43.5 && nav1.ant.h >= 43.5 && nav1.prox.dentro && nav1.ant.dentro, `os dois botões cabem na janela e têm alvo de toque de 44 px (${Math.round(nav1.prox.h)} px)`);
    await pn.screenshot({ path: path.join(SHOTS, `navegar-${rotulo}-primeira.png`) });

    // 3) o atalho: Shift + seta troca de criatura; a seta sozinha continua sendo da imagem
    const t0 = nav1.titulo;
    await pn.keyboard.down('Shift'); await pn.keyboard.press('ArrowRight'); await pn.keyboard.up('Shift'); await esperar(150);
    const t1 = await pn.evaluate(() => window.__tit().t);
    await pn.keyboard.down('Shift'); await pn.keyboard.press('ArrowLeft'); await pn.keyboard.up('Shift'); await esperar(150);
    const t2 = await pn.evaluate(() => window.__tit().t);
    check(t1 && t1 !== t0 && t2 === t0, 'Shift + seta direita vai à próxima criatura e Shift + seta esquerda volta');

    // 4) Esc fecha e o foco volta ao cartão da criatura em que se fechou
    await pn.keyboard.press('Escape'); await esperar(200);
    const fechado = await pn.evaluate(() => ({ gal: document.getElementById('galeria').hidden, lb: document.getElementById('lightbox').hidden, ov: document.body.style.overflow }));
    check(fechado.gal && fechado.lb && fechado.ov === '', 'Esc fecha o visor e destrava a página');

    // 5) criatura com carrossel: ao chegar nela o visor mostra a primeira imagem com o contador; a de imagem única mostra a tela cheia simples
    const ida5 = await pn.evaluate(() => {
      window.__abrirPrimeira();
      let ach = {};
      let n = 0;
      while (!window.__btn('prox').disabled && n++ < 2000) {
        window.__btn('prox').click();
        const t = window.__tit();
        if (t.d === 'gal' && !ach.gal) ach.gal = { nome: t.t, cont: document.getElementById('gal-cont').textContent, minis: document.querySelectorAll('#gal-minis .gal-mini').length, src: document.getElementById('gal-img').getAttribute('src'), lbOculta: document.getElementById('lightbox').hidden };
        if (t.d === 'lb' && !ach.lb) ach.lb = { nome: t.t, galOculta: document.getElementById('galeria').hidden, temSrc: !!document.getElementById('lb-img').getAttribute('src') };
        if (ach.gal && ach.lb) break;
      }
      return ach;
    });
    check(ida5.gal && /^1 de \d+$/.test(ida5.gal.cont) && ida5.gal.minis >= 2 && /_01\.webp$/.test(ida5.gal.src || ''), `a ficha com carrossel abre na primeira imagem (${ida5.gal?.nome}: ${ida5.gal?.cont}, ${ida5.gal?.minis} miniaturas)`);
    check(ida5.lb && ida5.lb.galOculta && ida5.lb.temSrc, `a ficha de imagem única abre a tela cheia simples, sem o carrossel (${ida5.lb?.nome})`);
    await pn.keyboard.press('Escape'); await esperar(150);

    // 6) com um filtro ativo: a ordem é a da lista filtrada, e a ficha escondida pelo filtro não entra
    await pn.evaluate(() => { const q = document.querySelector('[data-bf="q"]'); q.value = 'drag'; q.dispatchEvent(new Event('input', { bubbles: true })); });
    await esperar(150);
    const filtrada = await pn.evaluate(() => window.__andar());
    check(filtrada.total >= 3 && filtrada.total < todas.total, `com a busca "drag" a lista tem ${filtrada.total} fichas`);
    check(filtrada.ida === filtrada.total - 1 && JSON.stringify(filtrada.seq) === JSON.stringify(filtrada.esperado), 'com o filtro ativo, a navegação anda só pelas fichas que a lista mostra, na ordem dela');
    check(filtrada.antDesabNaPrimeira && filtrada.proxDesabNaUltima && filtrada.volta === filtrada.total - 1, 'com o filtro, o primeiro e o último da lista filtrada travam os botões, e dá para voltar');
    await pn.screenshot({ path: path.join(SHOTS, `navegar-${rotulo}-filtrada.png`) });
    await pn.keyboard.press('Escape'); await esperar(150);

    // 7) fechar o visor NÃO rola a página de forma suave. O `html` tem scroll-behavior: smooth, e o foco devolvido à lupa da
    // criatura em que se fechou rolava a página, por centenas ou milhares de pixels, sob o ponteiro: o clique seguinte caía em
    // outro lugar. Aqui o visor é aberto longe e navegado até uma ficha com carrossel (a rolagem de volta é grande), fecha-se
    // com Esc e clica-se na lupa dessa ficha 0 ms e 250 ms depois: tem de abrir ESSA criatura, e a rolagem já tem de estar no
    // lugar final logo depois do Esc.
    await pn.evaluate(() => { const q = document.querySelector('[data-bf="q"]'); q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); });
    await esperar(200);
    let ciclos = 0, abriuCerta = 0, abriuOutra = 0, naoAbriu = 0, rolouDepoisDoEsc = 0, distanciaMax = 0;
    for (let n = 0; n < 8; n++) {
      const atraso = n % 2 === 0 ? 0 : 250;
      const dir = n % 4 < 2 ? 'ant' : 'prox';              // para trás até a primeira ficha com carrossel, ou para a frente até a seguinte
      const k = dir === 'ant' ? 70 + n * 9 : 60 + n * 9;
      await pn.evaluate((k) => { document.documentElement.style.scrollBehavior = 'auto'; const c = window.__vis()[k]; c.scrollIntoView({ block: 'center' }); document.documentElement.style.scrollBehavior = ''; window.__k = k; }, k);
      await esperar(150);
      await pn.evaluate(() => { const c = window.__vis()[window.__k]; (c.querySelector('.arte-lupa') || c.querySelector('.arte img[data-full]')).click(); });  // abrir não é o que se testa
      await esperar(250);
      const comecou = await pn.evaluate(() => window.__tit().d !== null);
      if (!comecou) continue;                               // ficha de duas imagens antigas: o clique troca a imagem em vez de abrir o visor
      const yAbertura = await pn.evaluate(() => window.scrollY);
      const chegou = await pn.evaluate((dir) => { let i = 0; while (window.__tit().d !== 'gal' && !window.__btn(dir).disabled && i++ < 400) window.__btn(dir).click(); return { d: window.__tit().d, t: window.__tit().t }; }, dir);
      if (chegou.d !== 'gal') { await pn.keyboard.press('Escape'); await esperar(300); continue; }
      await pn.keyboard.press('Escape');
      const y0 = await pn.evaluate(() => window.scrollY);
      const alvo = await pn.evaluate((nome) => {
        const c = [...document.querySelectorAll('.besta')].find((x) => x.dataset.nome === nome);
        const l = c?.querySelector('.arte-lupa'); if (!l) return null;
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, dentro: r.top >= -2 && r.bottom <= window.innerHeight + 2 && r.left >= 0 && r.right <= window.innerWidth };  // a lupa fica rente à borda ('nearest'): 2 px de folga para a fração
      }, chegou.t);
      if (!alvo || !alvo.dentro) { naoAbriu++; ciclos++; await esperar(300); continue; }
      if (atraso) await esperar(atraso);
      const y1 = await pn.evaluate(() => window.scrollY);
      distanciaMax = Math.max(distanciaMax, Math.abs(y0 - yAbertura));
      if (Math.abs(y1 - y0) > 1) rolouDepoisDoEsc++;
      await pn.mouse.click(alvo.x, alvo.y); await esperar(450);
      const r = await pn.evaluate(() => (document.getElementById('galeria').hidden ? null : document.getElementById('gal-nome').textContent));
      ciclos++;
      if (!r) naoAbriu++; else if (r === chegou.t) abriuCerta++; else abriuOutra++;
      await pn.keyboard.press('Escape'); await esperar(200);
    }
    check(ciclos >= 4, `o roteiro do Esc rodou ${ciclos} ciclos válidos (a página voltou a andar até ${distanciaMax} px entre a abertura e o Esc)`);
    check(rolouDepoisDoEsc === 0, `a rolagem já estava no lugar final logo depois do Esc, sem rolagem suave (${rolouDepoisDoEsc} de ${ciclos} andaram depois)`);
    check(abriuOutra === 0 && naoAbriu === 0 && abriuCerta === ciclos, `o clique logo depois do Esc (0 ms e 250 ms) abriu a criatura clicada em ${abriuCerta} de ${ciclos}, nunca outra (${abriuOutra}) nem nenhuma (${naoAbriu})`);
    await pn.close();
  }
} catch (e) {
  console.error('✘ ' + (e?.stack || e));
  fail.push('erro: ' + (e?.message || e));
} finally {
  try { await br?.close(); } catch { /* o navegador já fechou */ }
  try { await dev?.parar?.(); } catch { /* idem */ }
  limpar();
}
console.log('\nScreenshots em _shots/galeria-*.png · ' + (fail.length ? `✘ ${fail.length} falha(s)` : '✓ all checks passed'));
process.exit(fail.length ? 1 : 0);
