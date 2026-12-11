// As Artes dentro do tabuleiro: conjurar, desenhar, cobrar a mordida e expirar.
//
// Este arquivo é a cola entre o motor (`artes-grid.ts`, que só calcula), a tela
// (`artes-grid-ui.ts`, que só pergunta) e a aba Grid, que é dona do Supabase e
// dos hexágonos. A aba entrega um contexto e chama quatro funções; tudo o mais
// mora aqui, e é por isso que `grid.astro` quase não muda para ganhar isso.
import type { OpCondicao } from './mesa-escrita';
import { esc, novoId, somarCondicoes, danoContinuoDevido, COND, tierDe, elementosCombate } from './mesa-core';
import { MON, modeloDaPeca } from './mesa-bestiario';
import { uiErro, uiConfirmar, uiEscolher, uiPainel } from './ui-dialog';
import {
  EFEITO, ARTE, CONDICAO, rotuloDaFigura, caminhoDaFigura,
  figuraDoEfeito, hexesDaFigura, recolocarFigura,
  pontoNaFigura, centroEmMetros, encaixeMaisProximo, encaixeNoCentro,
  raioEmMetros, danoNoAlvo, rolar,
  turnosRestantes, venceu, jaMordido, rodadaDoTick, dentroDoEfeito, curaDoEfeito,
  curaPrecisaNivelArte,
  metrosParaSair, metrosParaSairDosHexes, desvioDaArea, desEsqDaDefesa, opcoesDeFicarParado, aguentouFicarParado,
  rotuloDuracao, TICKS_POR_TURNO, LARGURA_LINHA, montando,
  A_SAIR, deveSair, planoDaSaida, SEM_NIVEL_ARTE,
  type EfeitoAtivo, type Forma, type Figura, type Encaixe, type Desvio,
} from './artes-grid';
import { pool, regras, limiteDaMorte } from './motor';
import { levantamentoDaArte } from './motor';
import { alcanceArremesso } from './forca-empurrao';
import {
  abrirConjuracao, abrirNPC, abrirEmpurroes, abrirMudarEfeito, escolherItem, itensDoAlvo,
  npcVazio, type Plano, type Empurrado,
} from './artes-grid-ui';
import {
  centroHex, verticesHex, margemTabuleiro, medidaTabuleiro, larguraHex,
  distanciaHex, nomeHex, vizinhos, type Hex,
} from './hex';
import {
  defsHTML, fxHTML, ehElemental, AJUSTES_PADRAO, LIMITES, type Ajustes,
} from './artes-grid-fx';
import { camadaDeGolpes, baterNoAlvo } from './grid-golpe-fx';

// QUANTAS VEZES UM EFEITO MORDEU (dano ou condição aplicados), desde que a
// página abriu. Existe para quem precisa saber "algo aconteceu sem ninguém
// confirmar nada" — o caso da §5.3, em que a Arte sai e `saidaDaArte` chama
// `morder`/`porCondicao` DIRETO, sem diálogo nenhum (o `verificarEfeitos` da
// ÁREA continuada é diferente: ali `uiEscolher` já pausa, e essa pausa conta
// pelo `contadorDeConsultas` de `ui-dialog.ts`, um contador irmão e
// deliberadamente separado). `morder` e `porCondicao` são os DOIS pontos por
// onde toda aplicação de dano/condição de Efeito passa nesta mesa, contados ou
// não por diálogo — por isso o contador mora aqui, e não em cada chamador.
let MORDIDAS = 0;
/** Ver o comentário de `MORDIDAS`, acima. */
export function contadorDeMordidas(): number {
  return MORDIDAS;
}

/** O que a aba Grid empresta. Tudo o que este módulo não tem como saber sozinho. */
export interface CtxGrid {
  SB: any;
  arena: any;
  enc: any;
  combs: any[];
  tokens: Record<string, { q: number; r: number }>;
  resumo: Record<string, any>;
  fichas: Record<string, any>;
  raio: number;
  mestre: boolean;
  /** Converte um ponto da tela no hexágono debaixo dele. Mora na aba. */
  hexNaTela: (cx: number, cy: number) => Hex | null;
  /**
   * O relógio do tabuleiro, em Ticks.
   *
   * NÃO é `encontros.tick_atual`: essa coluna é avançada pela aba Combate, e a
   * aba Grid nunca a toca. O agora do tabuleiro é o tick de QUEM ESTÁ NA VEZ,
   * que é o mesmo número que a coluna de iniciativa mostra. Lendo a coluna
   * errada, nenhum efeito venceria enquanto a mesa jogasse só pelo Grid.
   */
  tickAgora?: () => number;
  /**
   * A margem e o quadro do tabuleiro, EMPRESTADOS pela aba.
   *
   * Recalcular aqui com `margemTabuleiro(RAIO)` parece inofensivo e não é: a aba
   * abre espaço na moldura para as letras e os números das casas, e some com ela
   * quando os rótulos estão desligados. Copiar a conta deixou as manchas 15 px
   * fora do lugar assim que a moldura entrou. Quem desenha a grade é quem sabe
   * onde ela começa.
   */
  margem?: () => { x: number; y: number };
  medida?: () => { largura: number; altura: number };
  /**
   * Grava a posição de um token, com a mesma conferência de ocupação que
   * `porNoMapa` usa (`grid.astro`, L70): quem sabe se a casa está livre é
   * quem tem a regra, pelo mesmo motivo do `margem`/`medida` acima. Recusa
   * devolve `{ error: { message, ocupada: true } }` para a casa ocupada
   * (distinto de qualquer outro erro, que não tem `ocupada`); sucesso não
   * mexe em `ctx.tokens` sozinho, quem chama grava o cache só depois de
   * conferir que não veio `error`.
   */
  gravarToken: (cid: string, q: number, r: number, em: string) => Promise<{ data: any; error: any }>;
  /**
   * Grava a lista de condições inteira de um combatente, com a mesma
   * campainha que `gravarPeca` toca no sucesso (L87, `grid.astro`, rodada
   * 51): quem sabe se algo mudou é quem escreve, e antes desta função as
   * três escritas de condição daqui (`porCondicao`, `tirarCondicao`,
   * `varrerCondicoesVencidas`) iam direto por `ctx.SB`, sem avisar ninguém
   * além de quem chamasse `ctx.repintar()` depois. Devolve `{ error }`;
   * sucesso não mexe em `c.condicoes` sozinho, quem chama grava por conta
   * própria só depois de conferir que não veio `error` (mesmo desenho do
   * `gravarToken` acima).
   */
  gravarCondicao: (cid: string, condicoes: any[], op?: OpCondicao) => Promise<{ error: any }>;
  /**
   * Migração 43 (correção de segurança): o que a Arte PÔS (`poe`) ou TIROU (`tira`) numa condição, além do
   * vetor inteiro. Em peça alheia o jogador não escreve o vetor: pede UMA condição pelo nome
   * (`jogador_condicao`), e a aba usa esta operação para isso. O mestre ignora e grava o vetor.
   */
  /**
   * O dano de uma Arte numa peça: `liquido` é o que a Arte tirou, `pv` o valor absoluto que ela calculou a
   * partir do que ESTA aba enxerga. O mestre grava o `pv`; o jogador manda o `liquido` (`jogador_dano`,
   * relativo, pelo valor do banco), porque a view dele esconde a Vida do inimigo e o `pv` sairia de `0 - dano`.
   * Opcional: quem não o fornece (os testes) grava o `pv` direto, como sempre.
   */
  gravarDano?: (cid: string, liquido: number, pv: number) => Promise<{ error: any }>;
  /**
   * Cura `cid` em `quanto` PV, sem passar do `pv_max` (o teto mora aqui, do
   * lado da aba, não neste módulo): mesmo formato do `gravarCondicao` acima,
   * mesma campainha (`gravarPeca` toca sozinha no sucesso). L86a, rodada 55:
   * evita replicar a escrita crua de `morder`/`aplicarDano`, que é dívida do
   * L87 e não desta rodada.
   */
  gravarVida: (cid: string, quanto: number) => Promise<{ pv: number | null; error: any }>;
  logar: (c: any, txt: string, extra: Record<string, any>) => Promise<void>;
  recarregar: () => Promise<void>;
  repintar: () => void;
  /**
   * A repintura ESTREITA: só o que as Artes mexem (as manchas, a névoa que o
   * fogo abre e o painel lateral).
   *
   * Existe porque `verificarEfeitos` roda depois de toda peça movida e de toda
   * vez encerrada, e quem a chamou já pintou o que mexeu (a peça que andou, a
   * fila que virou). Terminar em `repintar()` cheio ali era a SEGUNDA repintura
   * completa da ação, e a mais cara: numa arena 40×30 com névoa, 444 KB de HTML
   * e 3.300 nós recriados idênticos aos que já estavam na página.
   *
   * Opcional de propósito: sem ela o módulo cai no `repintar()` de sempre, e
   * quem não a implementa continua funcionando.
   */
  repintarEfeitos?: () => void;
  /**
   * Quanto de Mana a conjuração custou. Aqui só se avisa o número: a reserva
   * mora na linha do combatente, e quem escreve nela é a aba.
   */
  gastarMana?: (cid: string, quanto: number) => Promise<void>;
  /**
   * Os Ticks que a conjuração custou, e a agenda que ela cria.
   *
   * Mesmo desenho do `gastarMana`: aqui só se avisa o número, e quem escreve na
   * linha do combatente é a aba, que sabe se quem está jogando é o mestre (vai
   * direto na tabela) ou o jogador (passa pela `jogador_declara`).
   *
   * `ticks` é a Velocidade da conjuração, a mesma que a caixa mostra e a mesa
   * pode discordar. Zero quer dizer ação livre: não há gesto nem relógio a
   * mexer, e a aba não faz nada.
   */
  declararTempo?: (cid: string, ticks: number) => Promise<void>;
}

let ATIVOS: EfeitoAtivo[] = [];
export const efeitosAtivos = () => ATIVOS;

/**
 * UMA LINHA DO BANCO VIRANDO EFEITO EM MEMÓRIA, num lugar só.
 *
 * O `mordidos` é `jsonb` e chega nulo quando ninguém foi mordido, então ele
 * precisa de um objeto no lugar do nulo. A conversão existia em DOIS lugares e
 * só um estava certo:
 *
 *   `carregarEfeitos`  `mordidos: e.mordidos || {}`   ← preserva o que veio
 *   `gravarEfeito`     `mordidos: {}`                 ← JOGAVA FORA o que veio
 *
 * Enquanto o `mordidos` só guardava quem já tinha sido mordido nesta rodada, os
 * dois davam no mesmo: efeito recém-gravado não mordeu ninguém. Quando a marca
 * de "ainda vai sair" passou a morar ali, a segunda linha virou o defeito que
 * desligou o conserto inteiro: **a marca ia para o banco e não ficava na
 * memória**, então `deveSair()` era falso nos três pontos que a consultam, e
 * cada um deles voltava a resolver na declaração.
 *
 * E o defeito tinha as duas caras ao mesmo tempo, que é o que o torna difícil de
 * ver lendo: sem recarregar a página a Arte saía CEDO (a memória não sabia da
 * marca) e, recarregando, ela saía DE NOVO (o banco sabia). Uma mordida a menos
 * e uma a mais, dependendo de um F5.
 *
 * Por isso a conversão passou a ser uma função só. Duas normalizações do mesmo
 * campo é a forma pela qual elas divergem.
 */
const daLinha = (e: any): EfeitoAtivo => ({ ...e, mordidos: e?.mordidos || {} });

/**
 * Os ajustes dos efeitos visuais, guardados NO APARELHO.
 *
 * No aparelho e não na arena: é preferência de quem está olhando, e o mestre no
 * notebook não tem por que impor a decisão ao jogador no celular, que pode ter
 * uma máquina fraca. Mesma escolha da lista recolhida da coluna lateral.
 */
const FX_KEY = 'centelha:grid:efeitos';
let FX: Ajustes = { ...AJUSTES_PADRAO };
try {
  const g = JSON.parse(localStorage.getItem(FX_KEY) || 'null');
  if (g && typeof g === 'object') FX = { ...AJUSTES_PADRAO, ...g };
} catch { /* aparelho sem localStorage: fica no padrão */ }

export const ajustesFx = (): Ajustes => ({ ...FX });
export function definirFx(novo: Partial<Ajustes>): Ajustes {
  FX = { ...FX, ...novo };
  const trava = (v: number, l: { min: number; max: number }) => Math.max(l.min, Math.min(l.max, v));
  FX.opacidade = trava(FX.opacidade, LIMITES.opacidade);
  FX.particulas = trava(FX.particulas, LIMITES.particulas);
  FX.velocidade = trava(FX.velocidade, LIMITES.velocidade);
  try { localStorage.setItem(FX_KEY, JSON.stringify(FX)); } catch { /* sem guardar */ }
  return { ...FX };
}

const tickAtual = (ctx: CtxGrid) => Number(ctx.tickAgora?.() ?? ctx.enc?.tick_atual ?? 0);
const escalaM = (ctx: CtxGrid) => Number(ctx.arena?.escala_m) || 1;
const combDe = (ctx: CtxGrid, id: string) => ctx.combs.find((c) => c.id === id);

// ==================================================================== carregar
export async function carregarEfeitos(ctx: CtxGrid): Promise<void> {
  ATIVOS = [];
  if (!ctx.arena) return;
  const { data, error } = await ctx.SB
    .from(ctx.mestre ? 'arena_efeitos' : 'efeito_visao')
    .select('*').eq('arena_id', ctx.arena.id);
  // Sem a migração 19 a aba inteira continua funcionando; só não há efeito para
  // desenhar. Avisar aqui atrapalharia quem nem usa Artes.
  if (error) return;
  ATIVOS = (data || []).map(daLinha);
}

// ==================================================================== desenhar
const ELEM_COR: Record<string, string> = {
  fogo: '#d1542a', gelo: '#5aa9c9', raio: '#d8b13a', agua: '#3d7ea6',
  vento: '#9fb3a8', terra: '#8a6a43', luz: '#e0c86a', sombra: '#5b4a72',
};
const corDe = (ef: EfeitoAtivo) => ARTE[ef.arte_id]?.grid?.cor || ELEM_COR[ef.elemento || ''] || '#8a8a8a';

/**
 * As duas camadas novas herdam o quadro do tabuleiro.
 *
 * Fazer isso aqui, e não em `pintarTabuleiro`, mantém a aba Grid sem saber que
 * estas camadas existem: elas se ajustam sozinhas sempre que há o que desenhar.
 */
function ajustarQuadro(ctx: CtxGrid, svg: SVGElement | null): void {
  if (!svg) return;
  // COPIAR o quadro da camada dos hexágonos, e não recalculá-lo.
  //
  // Recalcular já saiu errado duas vezes, e a segunda foi sutil: a aba desenha
  // os hexágonos deslocados pela moldura dos rótulos mas mantém o `viewBox` no
  // tamanho sem moldura. Dois viewBox diferentes sobre a mesma caixa dão escalas
  // diferentes, e o desencontro CRESCE conforme se afasta do canto — que é
  // exatamente a cara de "está um pouco deslocado". Copiando, as camadas passam
  // a ser iguais por construção, qualquer que seja a conta lá.
  const hexes = document.getElementById('gr-hexes');
  const vb = hexes?.getAttribute('viewBox');
  if (vb) { svg.setAttribute('viewBox', vb); return; }
  const med = ctx.medida?.() ?? medidaTabuleiro(ctx.arena.cols, ctx.arena.rows, ctx.raio);
  svg.setAttribute('viewBox', `0 0 ${med.largura} ${med.altura}`);
}

/** Onde o hexágono (0,0) começa dentro do quadro. Vem da aba, ver `CtxGrid`. */
const margemDe = (ctx: CtxGrid) => ctx.margem?.() ?? margemTabuleiro(ctx.raio);

/**
 * Pinta as manchas dos efeitos na camada própria, embaixo dos tokens.
 *
 * Cada efeito vira UM polígono por hexágono, e não um contorno unificado: unir a
 * silhueta exigiria costurar arestas, e o ganho visual não paga o custo quando a
 * mancha já é translúcida. O que separa dois efeitos empilhados no mesmo chão é
 * a cor da Arte e a listra, não a borda.
 */
export function pintarEfeitos(ctx: CtxGrid, svg: SVGElement): void {
  if (!svg || !ctx.arena) return;
  ajustarQuadro(ctx, svg);
  ajustarQuadro(ctx, document.getElementById('gr-previa') as unknown as SVGElement | null);
  const t = tickAtual(ctx);
  // O QUE AINDA ESTÁ SENDO MONTADO É SÓ DO MESTRE, E SAI APAGADO.
  //
  // É a assimetria da §14.7.1 aplicada às Artes: o grupo vê QUE alguém está
  // montando alguma coisa (a fita do conjurador diz isso), e o mestre vê O QUÊ
  // e ONDE. Desenhar a bola de fogo inteira para todos entregaria de graça a
  // informação que se compra prestando atenção na mesa.
  const vivos = ATIVOS.filter((e) => !venceu(e, t) && (ctx.mestre || !montando(e, t)));
  // Os <defs> saem UMA vez, e só dos elementos presentes: dez fogueiras dividem
  // o mesmo gradiente e o mesmo filtro.
  const defs = FX.ligado ? defsHTML(vivos.map((e) => e.elemento || '')) : '';
  svg.innerHTML = defs + vivos.map((ef) => {
    const restam = turnosRestantes(ef, t);
    const vel = Math.max(0.25, FX.velocidade / 100);
    const emMontagem = montando(ef, t);
    return `<g class="gr-ef gr-ef-${esc(ef.forma)}${
      FX.ligado && ehElemental(ef.elemento) ? ' com-fx' : ''}${emMontagem ? ' gr-ef-montando' : ''}" data-ef="${esc(ef.id)}"
      style="--ef-cor:${corDe(ef)};--fx-v:${vel}" opacity="${emMontagem ? 0.3 : restam <= 1 ? 0.55 : 1}">
      <title>${esc(ef.nome)} · ${esc(rotuloDuracao(restam))}</title>${tracoDe(ctx, ef)}</g>`;
  }).join('');
}

/**
 * A figura VIGENTE de um efeito.
 *
 * A aura anda com quem a conjurou: ela é "centralizada no conjurador", e deixá-la
 * onde caiu transformaria um escudo de fogo numa poça de fogo. Por isso a âncora
 * dela é recalculada da posição ATUAL do token a cada desenho, em vez de sair da
 * linha gravada. O resto das figuras fica onde caiu, que é o que se espera de uma
 * muralha e de uma névoa.
 */
function figuraVigente(ctx: CtxGrid, ef: EfeitoAtivo): Figura | null {
  const f = ef.figura;
  if (!f || !f.tipo) return null;
  if (ef.forma !== 'aura' || !ef.conjurador_id) return f;
  const t = ctx.tokens[ef.conjurador_id];
  if (!t) return f;
  const c = centroEmMetros(t, escalaM(ctx));
  return { ...f, ax: c.x, ay: c.y, q: t.q, r: t.r };
}

/** O efeito com a figura de AGORA, que é o que a aura muda a cada passo. */
const vigente = (ctx: CtxGrid, ef: EfeitoAtivo): EfeitoAtivo =>
  (ef.forma === 'aura' ? { ...ef, figura: figuraVigente(ctx, ef) } : ef);

/**
 * O traço de um efeito: a FIGURA quando ela existe, as casas quando não.
 *
 * A lista de casas continua sendo lida porque os efeitos gravados antes de a
 * figura existir só têm ela. Efeito novo desenha um `<circle>`, um `<rect>` ou
 * um setor, e não uma colcha de hexágonos aproximando a forma.
 */
function tracoDe(ctx: CtxGrid, ef: EfeitoAtivo): string {
  const f = figuraVigente(ctx, ef);
  if (!f) return casasHTML(ctx, ef.hexes || []);
  if (f.tipo === 'arena') return casasHTML(ctx, hexesDaArenaDe(ctx));
  const q = quadro(ctx);
  const caminho = caminhoDaFigura(f, q);
  // O efeito visual entra POR DENTRO do recorte da própria forma: nada dele
  // vaza, e o desenho continua dizendo a verdade sobre onde a Arte pega.
  const fx = fxHTML({
    id: ef.id, elemento: ef.elemento || '', figura: f, forma: ef.forma,
    caminho, cx: f.ax * q.pxPorM + q.margem.x, cy: f.ay * q.pxPorM + q.margem.y,
    pxPorM: q.pxPorM, ajustes: FX,
  });
  return caminho + fx;
}

const hexesDaArenaDe = (ctx: CtxGrid): Hex[] => {
  const out: Hex[] = [];
  for (let row = 0; row < ctx.arena.rows; row++) {
    for (let col = 0; col < ctx.arena.cols; col++) out.push({ q: col - Math.floor(row / 2), r: row });
  }
  return out;
};

/** Um polígono por casa. Só para a arena inteira e para o que veio de antes. */
function casasHTML(ctx: CtxGrid, hexes: { q: number; r: number }[]): string {
  const mg = margemDe(ctx);
  return hexes.map((h) => {
    const c = centroHex(h.q, h.r, ctx.raio);
    return `<polygon points="${verticesHex(c.x + mg.x, c.y + mg.y, ctx.raio * 0.94)}" />`;
  }).join('');
}

/** O que `caminhoDaFigura` precisa para converter metro em pixel do mundo. */
const quadro = (ctx: CtxGrid) => ({
  raioHexPx: ctx.raio,
  pxPorM: larguraHex(ctx.raio) / (Number(ctx.arena?.escala_m) || 1),
  margem: margemDe(ctx),
});

/**
 * Onde o ponteiro está, EM METROS, no mesmo plano da figura.
 *
 * O caminho é: pixel da tela → pixel do mundo (descontando o zoom e a rolagem)
 * → metro. `hexNaTela` da aba só devolve a casa, e casa não basta desde que a
 * âncora pode cair num vértice.
 */
function ponteiroEmMetros(ctx: CtxGrid, ev: PointerEvent | null): { x: number; y: number } | null {
  const mundo = document.getElementById('gr-mundo');
  if (!ev || !mundo) return null;
  const cai = mundo.getBoundingClientRect();
  // O zoom é um `scale` no mundo, então a caixa medida já vem escalada: a razão
  // entre ela e a largura de layout devolve o fator sem consultar a aba.
  const zoom = (cai.width / (mundo.offsetWidth || cai.width)) || 1;
  const q = quadro(ctx);
  const mg = q.margem;
  return {
    x: ((ev.clientX - cai.left) / zoom - mg.x) / q.pxPorM,
    y: ((ev.clientY - cai.top) / zoom - mg.y) / q.pxPorM,
  };
}

/** O encaixe (centro ou vértice) mais perto do ponteiro. */
function encaixeDoPonteiro(ctx: CtxGrid, ev: PointerEvent | null, casa: Hex): Encaixe {
  const p = ponteiroEmMetros(ctx, ev);
  if (!p) return encaixeNoCentro(casa, escalaM(ctx));
  return encaixeMaisProximo(p, casa, escalaM(ctx));
}

/**
 * A régua do Alcance: do centro de quem conjura até o ponteiro.
 *
 * O Alcance é um número comprado ("4 m"), e até aqui ele só era conferido DEPOIS
 * do clique, num aviso. Isso é tarde: a pessoa escolhe o lugar, descobre que não
 * alcança, e refaz. A régua responde antes, enquanto o ponteiro anda.
 *
 * TRÊS DECISÕES QUE MUDAM O NÚMERO:
 *
 * A distância é do CENTRO do conjurador, e não da borda da peça nem do canto do
 * hexágono: é o ponto que o resto do motor já usa como posição dele, e medir de
 * outro lugar faria a régua discordar da conferência que vem depois do clique.
 *
 * É distância EM LINHA, com casas decimais, e não contagem de casas. Contar
 * casas devolve sempre inteiros e diz que a diagonal custa o mesmo que a reta;
 * quem está a 4,3 m precisa saber que está a 4,3, e não a "5 casas".
 *
 * E o anel do alcance é desenhado junto. Ele é a resposta que a pessoa quer de
 * verdade: não "que distância é essa?", mas "até onde eu chego?".
 */
function reguaDeAlcance(
  ctx: CtxGrid, de: Hex, plano: Plano, ev: PointerEvent | null,
): string {
  return reguaAtePonto(ctx, de, plano, ponteiroEmMetros(ctx, ev));
}

/**
 * A mesma régua, medida até um ponto qualquer, e não até o ponteiro.
 *
 * No dedo não há ponteiro parado sobre o mapa: a prévia se posiciona sozinha e
 * fica lá, e o que a régua tem de medir é a ÂNCORA dela. Separar em duas
 * funções mantém a régua idêntica nos dois caminhos, que é o que importa: se a
 * do toque medisse de outro jeito, ela discordaria da conferência de Alcance
 * que vem depois.
 */
function reguaAtePonto(
  ctx: CtxGrid, de: Hex, plano: Plano, p: { x: number; y: number } | null,
): string {
  // Sem parâmetro de Alcance não há o que medir: o efeito nasce onde nasce.
  if (plano.escolhas['Alcance'] === undefined) return '';
  if (!p) return '';
  const esc_ = escalaM(ctx);
  const o = encaixeNoCentro(de, esc_);
  const dist = Math.hypot(p.x - o.x, p.y - o.y);
  const q = quadro(ctx);
  const px = (m: { x: number; y: number }) =>
    ({ x: m.x * q.pxPorM + q.margem.x, y: m.y * q.pxPorM + q.margem.y });
  const A = px(o), B = px(p);
  const longe = plano.alcanceM > 0 && dist > plano.alcanceM + 1e-9;
  const num = (v: number) => v.toFixed(1).replace('.', ',');
  const anel = plano.alcanceM > 0
    ? `<circle class="pv-alcance" cx="${A.x.toFixed(1)}" cy="${A.y.toFixed(1)}"
        r="${(plano.alcanceM * q.pxPorM).toFixed(1)}" />`
    : '';
  return `<g class="pv-regua${longe ? ' longe' : ''}">
    ${anel}
    <line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}"
      x2="${B.x.toFixed(1)}" y2="${B.y.toFixed(1)}" />
    <circle class="pv-regua-o" cx="${A.x.toFixed(1)}" cy="${A.y.toFixed(1)}" r="3" />
    <text x="${(B.x + 12).toFixed(1)}" y="${(B.y - 10).toFixed(1)}">${num(dist)} m${
      plano.alcanceM > 0 ? ` de ${num(plano.alcanceM)}` : ''}</text>
  </g>`;
}

/** A marca do encaixe, para a pessoa ver onde a figura vai grudar. */
function marcaEncaixe(ctx: CtxGrid, e: Encaixe): string {
  const q = quadro(ctx);
  const x = e.x * q.pxPorM + q.margem.x, y = e.y * q.pxPorM + q.margem.y;
  return `<circle class="pv-enc pv-${e.tipo}" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="4" />`;
}

/**
 * O painel lateral dos efeitos vivos: o que está no ar, o que faz e quanto falta.
 *
 * Sem esta lista o mestre teria de passar o ponteiro em cada mancha para lembrar
 * o que era. Os turnos restantes são o número que a mesa pergunta em voz alta, e
 * por isso são a única coisa em destaque.
 */
export function pintarPainelEfeitos(ctx: CtxGrid, box: HTMLElement, palco?: HTMLElement | null): void {
  if (!box) return;
  const t = tickAtual(ctx);
  // A MESMA REGRA DO DESENHO, e ela faltava aqui. `pintarEfeitos` já escondia do
  // jogador a mancha ainda em montagem (o mestre a vê tracejada); esta lista
  // continuava mostrando a mesma coisa em texto, com nome, condição, alvo e
  // "cai em N Ticks". Duas telas do mesmo dado com dois cortes diferentes é
  // como o vazamento volta: quem conserta um não sabe do outro.
  //
  // O que o grupo vê é a FITA do conjurador, que diz "está montando alguma
  // coisa". O QUÊ e ONDE se compra prestando atenção na mesa (§14.7.1).
  const vivos = ATIVOS.filter((e) => !venceu(e, t) && (ctx.mestre || !montando(e, t)));
  if (!vivos.length) { box.innerHTML = ''; box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = vivos.map((ef) => {
    const restam = turnosRestantes(ef, t);
    // Ainda na mão de quem conjura: o número da direita passa a ser o que falta
    // para ela CAIR, e não o que falta para acabar. Sem isso a Aura que sai no
    // Tick 8 aparecia com a duração inteira já correndo.
    const falta = montando(ef, t) ? (ef.desde_tick ?? 0) - t : 0;
    const dentro = ef.forma === 'alvo' || ef.forma === 'token'
      ? (ef.alvos || []) : dentroDoEfeito(vigente(ctx, ef), ctx.tokens, escalaM(ctx));
    const quem = dentro.map((id) => combDe(ctx, id)?.nome).filter(Boolean);
    const condId = ef.condicao || ef.condicaoAparente;
    const cond = condId && CONDICAO[condId] ? CONDICAO[condId] : null;
    return `<div class="gr-efl" data-ef="${esc(ef.id)}" style="--ef-cor:${corDe(ef)}">
      <span class="gr-efl-b"></span>
      <span class="gr-efl-tx">
        <b>${esc(ef.nome)}</b>
        <small>${[
          ef.dano_dados ? `${ef.dano_dados}d6` : '',
          ef.dano_bonus ? `+${ef.dano_bonus}` : '',
          cond ? `${cond.icone} ${cond.nome}` : '',
          ef.item ? esc(ef.item) : '',
          falta ? `montando · cai em ${falta} Tick${falta > 1 ? 's' : ''}` : '',
          quem.length ? `em ${quem.map(esc).join(', ')}` : '',
        ].filter(Boolean).join(' · ')}</small>
      </span>
      <span class="gr-efl-t" title="${falta ? 'Ticks até a Arte cair' : 'turnos restantes'}">${
        falta ? `+${falta}` : restam > 99 ? '∞' : restam}</span>
      ${ctx.mestre ? `<button class="btn-fant gr-efl-e" data-edt="${esc(ef.id)}"
        title="Corrigir duração, alvo ou lugar · não custa Mana">✎</button>
      <button class="btn-fant gr-efl-x" data-fim="${esc(ef.id)}"
        title="Desfazer este efeito agora">✕</button>` : ''}
    </div>`;
  }).join('');
  if (!ctx.mestre) return;
  box.querySelectorAll<HTMLElement>('[data-fim]').forEach((b) => b.onclick = async () => {
    const ef = ATIVOS.find((e) => e.id === b.dataset.fim);
    if (!ef) return;
    if (!await uiConfirmar(`Desfazer ${ef.nome} agora?`, { titulo: 'Desfazer efeito', ok: 'Desfazer' })) return;
    await encerrarEfeito(ctx, ef, 'desfeito pelo mestre');
  });
  // O ✎ AO LADO DO ✕, e o par é o ponto: o destrutivo era o único controle que um
  // efeito posto tinha, e por isso corrigir custava uma conjuração inteira. O
  // `palco` é opcional só para não quebrar quem já chama com dois argumentos;
  // sem ele, a correção acontece toda menos o reapontar no mapa.
  box.querySelectorAll<HTMLElement>('[data-edt]').forEach((b) => b.onclick = async () => {
    const ef = ATIVOS.find((e) => e.id === b.dataset.edt);
    if (!ef) return;
    await mudarEfeito(ctx, ef, palco || (document.getElementById('gr-palco') as HTMLElement));
  });
}

// ============================================================ escolher no mapa
/**
 * O aparelho responde a dedo, e não a ponteiro que paira?
 *
 * A pergunta é de CAPACIDADE, e não de largura de tela: o que quebra a mira de
 * sempre é a falta de hover, e um tablet de 900 px sofre dela igual a um
 * telefone de 360. `pointer: coarse` é exatamente essa pergunta, e um notebook
 * com tela sensível continua respondendo `fine` para o ponteiro principal, que
 * é o certo: lá o mouse existe e a mira de sempre funciona.
 */
const noDedo = () => {
  try { return matchMedia('(pointer: coarse)').matches; } catch { return false; }
};

/** Onde um ponto do plano (em metros) cai na TELA, em pixels. Inverso de `ponteiroEmMetros`. */
function pontoNaTela(ctx: CtxGrid, p: { x: number; y: number }): { x: number; y: number } | null {
  const mundo = document.getElementById('gr-mundo');
  if (!mundo) return null;
  const cai = mundo.getBoundingClientRect();
  const zoom = (cai.width / (mundo.offsetWidth || cai.width)) || 1;
  const q = quadro(ctx);
  return {
    x: cai.left + (p.x * q.pxPorM + q.margem.x) * zoom,
    y: cai.top + (p.y * q.pxPorM + q.margem.y) * zoom,
  };
}

/**
 * A MIRA NO DEDO: posicionar, girar e confirmar sem hover nenhum.
 *
 * POR QUE ELA EXISTE
 * `escolherNoMapa` desenha a prévia no `pointermove` e confirma no
 * `pointerdown`. Num mouse isso é a coisa certa: o ponteiro passeia, a figura
 * acompanha, e o clique fecha. Num dedo os dois eventos são o MESMO gesto: não
 * há `pointermove` antes de encostar, e o primeiro encostar já confirmava. O
 * resultado era escolher o lugar e o ângulo às cegas, em dois toques, sem ter
 * visto a figura uma única vez.
 *
 * O GESTO
 *   · a prévia já nasce desenhada, colada no conjurador, na casa ao lado;
 *   · um toque solto LONGE dela muda a figura de lugar;
 *   · arrastar gira (ou arrasta a figura junto, quando ela é um círculo e não
 *     tem para onde apontar), e o que estiver na tela ao soltar é o que fica;
 *   · um toque solto EM CIMA da marca confirma. É o "toque de novo no mesmo
 *     lugar": depois de pôr a figura, o dedo já está onde ela está.
 *
 * O toque seco e o arrasto se separam no `pointerup`, pela distância andada, e
 * não no `pointerdown`: no momento em que o dedo encosta ainda não dá para
 * saber qual dos dois é, e adivinhar erraria metade das vezes.
 */
function mirarNoDedo(
  ctx: CtxGrid, palco: HTMLElement, meu: Hex, plano: Plano,
  monta: (ancora: Encaixe, dir: number) => Figura, gira: boolean, nome: string,
): Promise<{ ancora: Encaixe; dir: number } | null> {
  return new Promise((resolve) => {
    const svg = document.getElementById('gr-previa') as unknown as SVGElement | null;
    const esc_ = escalaM(ctx);
    // Colada no conjurador: a casa vizinha do lado leste. Os tokens não guardam
    // para onde a pessoa olha, então qualquer "frente" seria inventada; nascer
    // encostado nunca chuta errado, e o primeiro toque já leva para o lugar.
    let ancora: Encaixe = encaixeNoCentro(vizinhos(meu)[0], esc_);
    let dir = 0;

    const dica = document.createElement('div');
    dica.className = 'mira-aviso mira-dedo';
    dica.innerHTML = `<span>${esc(nome)} · toque para pôr${
      gira ? ', arraste para girar' : ''}, toque na marca para conjurar</span>`
      + '<button type="button" class="mira-x" aria-label="Cancelar a conjuração">✕</button>';
    palco.appendChild(dica);
    palco.classList.add('mirando', 'mirando-dedo');

    const desenhar = () => {
      if (svg) {
        svg.innerHTML = reguaAtePonto(ctx, meu, plano, ancora)
          + caminhoDaFigura(monta(ancora, dir), quadro(ctx)) + marcaEncaixe(ctx, ancora);
      }
    };

    const limpar = () => {
      palco.classList.remove('mirando', 'mirando-dedo');
      dica.remove();
      if (svg) svg.innerHTML = '';
      palco.removeEventListener('pointerdown', desceu, true);
      document.removeEventListener('pointermove', andou, true);
      document.removeEventListener('pointerup', subiu, true);
      document.removeEventListener('pointercancel', subiu, true);
      document.removeEventListener('keydown', tecla);
    };
    const sair = (v: { ancora: Encaixe; dir: number } | null) => { limpar(); resolve(v); };

    /** O toque caiu em cima da marca da âncora? O alvo é do tamanho de um dedo. */
    const naMarca = (ev: PointerEvent) => {
      const a = pontoNaTela(ctx, ancora);
      if (!a) return false;
      return Math.hypot(ev.clientX - a.x, ev.clientY - a.y) <= 32;
    };
    const levarPara = (ev: PointerEvent) => {
      const h = ctx.hexNaTela(ev.clientX, ev.clientY);
      if (!h) return false;
      ancora = encaixeDoPonteiro(ctx, ev, h);
      return true;
    };

    let x0 = 0, y0 = 0, arrastando = false, ativo = false;
    const desceu = (ev: PointerEvent) => {
      // o ✕ do balão é dele, e não do tabuleiro
      if ((ev.target as HTMLElement).closest('.mira-aviso')) return;
      ev.preventDefault(); ev.stopPropagation();
      ativo = true; arrastando = false;
      x0 = ev.clientX; y0 = ev.clientY;
    };
    const andou = (ev: PointerEvent) => {
      if (!ativo) return;
      // 10 px de folga: sem ela todo toque vira arrasto, porque dedo treme
      if (!arrastando && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 10) return;
      ev.preventDefault(); ev.stopPropagation();
      arrastando = true;
      // O círculo é igual para todo lado: nele o arrasto arrasta a figura, que é
      // o único uso que sobra para o gesto.
      if (gira) dir = direcaoAoPonteiro(ctx, ancora, ev);
      else levarPara(ev);
      desenhar();
    };
    const subiu = (ev: PointerEvent) => {
      if (!ativo) return;
      ativo = false;
      if (arrastando) return;              // era arrasto: o que está na tela já ficou
      ev.preventDefault(); ev.stopPropagation();
      if (naMarca(ev)) return sair({ ancora, dir });
      // Fora do tabuleiro é desistir, como na mira de sempre.
      if (!levarPara(ev)) return sair(null);
      desenhar();
    };
    const tecla = (ev: KeyboardEvent) => { if (ev.key === 'Escape') sair(null); };

    palco.addEventListener('pointerdown', desceu, true);
    document.addEventListener('pointermove', andou, true);
    document.addEventListener('pointerup', subiu, true);
    document.addEventListener('pointercancel', subiu, true);
    document.addEventListener('keydown', tecla);
    dica.querySelector('.mira-x')!.addEventListener('click', () => sair(null));
    desenhar();
  });
}

/**
 * Espera um clique num hexágono, com a prévia da mancha seguindo o ponteiro.
 *
 * A fase de captura é a mesma escolha que a mira de ataque faz: sem ela o
 * ponteiro começaria a arrastar a peça que estivesse embaixo do alvo.
 */
function escolherNoMapa(
  ctx: CtxGrid, palco: HTMLElement, previa: (h: Hex, ev: PointerEvent) => string, aviso: string,
): Promise<{ hex: Hex; ev: PointerEvent | null } | null> {
  return new Promise((resolve) => {
    const svg = document.getElementById('gr-previa') as unknown as SVGElement | null;
    const mg = margemDe(ctx);
    const dica = document.createElement('div');
    dica.className = 'mira-aviso'; dica.textContent = aviso;
    palco.appendChild(dica);
    palco.classList.add('mirando');

    const limpar = () => {
      palco.classList.remove('mirando');
      dica.remove();
      if (svg) svg.innerHTML = '';
      palco.removeEventListener('pointerdown', clicou, true);
      document.removeEventListener('pointermove', moveu);
      document.removeEventListener('keydown', tecla);
    };
    const desenhar = (h: Hex, ev: PointerEvent) => {
      if (svg) svg.innerHTML = previa(h, ev);
    };
    const moveu = (ev: PointerEvent) => {
      const h = ctx.hexNaTela(ev.clientX, ev.clientY);
      if (h) desenhar(h, ev);
    };
    const clicou = (ev: PointerEvent) => {
      ev.preventDefault(); ev.stopPropagation();
      const h = ctx.hexNaTela(ev.clientX, ev.clientY);
      limpar();
      resolve(h ? { hex: h, ev } : null);
    };
    const tecla = (ev: KeyboardEvent) => { if (ev.key === 'Escape') { limpar(); resolve(null); } };
    palco.addEventListener('pointerdown', clicou, true);
    document.addEventListener('pointermove', moveu);
    document.addEventListener('keydown', tecla);
  });
}

/**
 * A direção, em radianos, da âncora até o ponto EXATO do ponteiro.
 *
 * Do ponteiro, e não do centro da casa debaixo dele: apontar por casa daria só
 * os seis ângulos do hexágono, e uma faixa nunca sairia a 20°.
 */
function direcaoAoPonteiro(ctx: CtxGrid, de: Encaixe, ev: PointerEvent | null): number {
  const p = ponteiroEmMetros(ctx, ev);
  if (!p) return 0;
  return Math.atan2(p.y - de.y, p.x - de.x);
}

/** Escolhe um combatente clicando no token dele. */
function escolherAlvoNoMapa(ctx: CtxGrid, palco: HTMLElement, excluir: string, aviso: string): Promise<string | null> {
  return new Promise((resolve) => {
    const dica = document.createElement('div');
    dica.className = 'mira-aviso'; dica.textContent = aviso;
    palco.appendChild(dica);
    palco.classList.add('mirando');
    const limpar = () => {
      palco.classList.remove('mirando'); dica.remove();
      palco.removeEventListener('pointerdown', clicou, true);
      document.removeEventListener('keydown', tecla);
    };
    const clicou = (ev: PointerEvent) => {
      ev.preventDefault(); ev.stopPropagation();
      const t = (ev.target as HTMLElement).closest<HTMLElement>('.gr-token');
      limpar();
      resolve(t && t.dataset.c !== excluir ? t.dataset.c! : null);
    };
    const tecla = (ev: KeyboardEvent) => { if (ev.key === 'Escape') { limpar(); resolve(null); } };
    palco.addEventListener('pointerdown', clicou, true);
    document.addEventListener('keydown', tecla);
  });
}

// ==================================================================== conjurar
/**
 * A prévia no tabuleiro ENQUANTO a caixa está aberta.
 *
 * Antes o jogador escolhia tudo no escuro e só via o tamanho depois de fechar a
 * caixa e apontar. Agora a mancha aparece atrás dela e muda a cada clique: subir
 * o Volume, abrir mais uma fatia, trocar quem paga o abrir. É a mesma camada da
 * mira (`#gr-previa`), e ela nasce presa ao conjurador, que é onde a Arte sairia
 * se a pessoa não escolhesse outro lugar depois.
 *
 * Plano nulo apaga: a caixa fechou, com conjuração ou sem.
 */
function previaNaCaixa(ctx: CtxGrid, c: any, plano: Plano | null): void {
  const svg = document.getElementById('gr-previa');
  if (!svg) return;
  const meu = ctx.tokens[c.id];
  if (!plano || !meu) { svg.innerHTML = ''; return; }
  const anc = encaixeNoCentro(meu, escalaM(ctx));
  const grau = plano.efeito
    ? (plano.escolhas['Comprimento'] ?? plano.escolhas['Área'] ?? plano.escolhas['Volume'] ?? 0)
    : 0;
  const fig = figuraDoEfeito({
    efeito: plano.efeito, grau, ancora: anc, dir: 0,
    molde: plano.molde, curvaturaGraus: plano.curvaturaGraus,
    ladoM: plano.ladoBaseM, fatias: plano.fatias,
    aberturaGraus: plano.angulo, abrirCobra: plano.abrirCobra,
  });
  svg.innerHTML = fig && fig.tipo !== 'ponto'
    ? caminhoDaFigura(fig, quadro(ctx)) + marcaEncaixe(ctx, anc) : '';
}

/** De onde saem as Artes e a Centelha de quem conjura. */
function fonteDe(ctx: CtxGrid, c: any): { fonte: any; centelha: number; comprados: Record<string, boolean> | null } {
  if (c.tipo === 'pc') {
    const f = ctx.fichas[c.personagem_id] || {};
    return { fonte: f, centelha: Number(f.centelha || 0), comprados: f.efeito || {} };
  }
  const m = modeloDaPeca(c) || {};
  return { fonte: m, centelha: Number(m.centelha || 0), comprados: null };
}

/** O caminho inteiro: escolher, posicionar, gravar e aplicar. */
export async function conjurar(ctx: CtxGrid, cid: string, palco: HTMLElement): Promise<void> {
  const c = combDe(ctx, cid);
  if (!c) return;
  const { fonte, centelha, comprados } = fonteDe(ctx, c);
  const plano = await abrirConjuracao({
    nome: c.nome, centelha, fonte, comprados,
    aoMudar: (p) => previaNaCaixa(ctx, c, p),
  });
  if (!plano) return;

  const g = plano.efeito?.grid;
  // No improviso quem decide a forma é o Volume: comprou lado da base, é a
  // manifestação em fatias, que ocupa chão; não comprou, é o Dardo, que voa e
  // acerta um alvo. As Artes que não manifestam elemento caem no Dardo também,
  // porque a fatia não quer dizer nada nelas e a geometria delas ainda não existe.
  const forma: Forma = g?.forma || (plano.ladoBaseM ? 'zona' : 'alvo');

  // A cobrança da Mana envolve todos os caminhos, e por isso está num `finally`:
  // cada forma sai por um `return` próprio, e repetir a linha em seis lugares
  // seria esquecê-la no sétimo. Quem recebe o aviso decide se cobra: desistir de
  // posicionar não gastou Mana nenhuma, e é a aba que sabe disso.
  try {
    // O Dissipar vem antes da saída de "sem representação": ele não tem chão nem
    // corpo para escolher, mas tem o que apagar, e isso é bem do tabuleiro.
    // AS TRÊS QUE AINDA RESOLVEM NA DECLARAÇÃO, e isto é decisão anotada e não
    // esquecimento. `dissipar`, `invocar` e `deslocar` são 19 dos 140 Efeitos, e
    // as três precisam de uma coisa que as outras não precisam: uma CAIXA ABERTA
    // no instante em que a Arte sai (o que desfazer, que bloco tem o servo, para
    // onde vai o empurrão). Adiar o efeito delas é adiar a pergunta, e pergunta
    // adiada é a mecânica da folha do golpe adiado, que ainda não serve Arte.
    // Enquanto isso não existir, as três saem na declaração, como sempre.
    if (g?.dissipa) return await dissipar(ctx, c, plano);
    if (forma === 'nenhuma') {
      await ctx.logar(c, `${c.nome} conjurou ${plano.resumo}`, { acao: null });
      return;
    }
    if (forma === 'token') return await invocar(ctx, c, plano);
    if (forma === 'movimento') return await deslocar(ctx, c, plano, palco);
    if (forma === 'cadeia') return await encadear(ctx, c, plano, palco);
    if (forma === 'alvo') return await grudarNoAlvo(ctx, c, plano, palco);
    await marcarNoChao(ctx, c, plano, palco, forma);
  } finally {
    // A Mana e o TEMPO saem juntos, e no `finally` pelo mesmo motivo: os cinco
    // caminhos acima (chão, token, movimento, cadeia, alvo) terminam em lugares
    // diferentes, e a conjuração custou o mesmo em todos.
    await ctx.gastarMana?.(c.id, plano.custo.mana);
    await ctx.declararTempo?.(c.id, plano.velocidadeTicks ?? 0);
  }
}

/**
 * O encaixe escolhido cabe no Alcance comprado? Se não, pergunta antes de seguir.
 *
 * O Alcance é do livro, e vale a pena cobrar: uma zona posta a 50 m com Alcance
 * 1 seria um efeito de graça.
 *
 * A conferência mede do CENTRO do conjurador até o encaixe escolhido, em linha,
 * que é a mesma medida que a régua mostrou na tela. Antes ela contava casas, e
 * casa é inteiro: um efeito de Alcance 4 aceitava um alvo a 4,9 m e recusava
 * outro a 4,1, dependendo de como a contagem caísse. Discordar da régua na tela
 * seria pior ainda, e é por isso que a conta mora aqui, num lugar só: a mira do
 * ponteiro e a do dedo chegam por caminhos diferentes e têm de cobrar igual.
 */
async function dentroDoAlcance(ctx: CtxGrid, meu: Hex, plano: Plano, onde: Encaixe): Promise<boolean> {
  const o = encaixeNoCentro(meu, escalaM(ctx));
  const dist = Math.hypot(onde.x - o.x, onde.y - o.y);
  if (!plano.alcanceM || dist <= plano.alcanceM + 1e-9) return true;
  return uiConfirmar(
    `${plano.nome} tem Alcance de ${plano.alcanceM} m e você apontou a ${dist.toFixed(1)} m. Conjurar assim mesmo?`,
    { titulo: 'Fora de alcance', ok: 'Conjurar' });
}

/**
 * A ARTE DE CURA QUE OCUPA CHÃO E SAI NA HORA.
 *
 * O GÊMEO QUE FALTAVA. Para forma de alvo isto já existia desde sempre (o
 * `morder` logo depois do `gravarEfeito` em `grudarNoAlvo`), e só para dano: a
 * Arte que fere na hora do golpe morde ali mesmo. Não havia o equivalente para
 * CURA, e não havia nenhum para ZONA · uma Arte de cura imediata em área era
 * gravada no banco e não acontecia, em silêncio.
 *
 * POR QUE O NÚMERO SAI DO PLANO E NÃO DA LINHA, e a diferença é real: aqui a
 * conjuração está acontecendo AGORA, com `plano.nivelArte` na mão (o mesmo
 * caminho que o FAH/FAA do `empurrao-elemental` já usava). A coluna `nivel_arte`
 * da migração 38 existe para o outro caso, o do efeito que é relido Ticks ou
 * turnos depois, quando o plano já não existe. Consequência boa e deliberada:
 * esta cura funciona mesmo onde a coluna estiver nula.
 *
 * QUEM DEVE TICKS DE MONTAGEM NÃO CURA AQUI. A Arte resolve no ÚLTIMO Tick do
 * gesto (§5.3 do Arcano), e quem paga esse caso é a `saidaDaArte`, que ganhou o
 * ramo de cura na mesma rodada. Curar nos dois lugares curaria duas vezes.
 */
async function curaImediataNoChao(ctx: CtxGrid, plano: Plano): Promise<void> {
  const g = plano.efeito?.grid;
  if (!g?.cura || g.gatilho !== 'imediato') return;
  const ef = ATIVOS[ATIVOS.length - 1];
  if (!ef || deveSair(ef)) return;
  const quanto = curaDoEfeito(plano.efeito, plano.nivelArte);
  if (quanto == null || quanto <= 0) return;
  await curarQuemEstaDentro(ctx, ef, quanto);
}

/** Aura, zona, muro, cone e linha: tudo o que ocupa chão. */
async function marcarNoChao(ctx: CtxGrid, c: any, plano: Plano, palco: HTMLElement, forma: Forma): Promise<void> {
  const meu = ctx.tokens[c.id];
  if (!meu) return uiErro('Ponha o conjurador no mapa antes: a Arte sai de onde ele está.');
  const esc_ = escalaM(ctx);
  const g = plano.efeito?.grid;

  // Escala de região cobre tudo: não há onde clicar, e perguntar seria teatro.
  if (g?.arenaInteira) {
    const e0 = encaixeNoCentro(meu, esc_);
    await gravarEfeito(ctx, c, plano, {
      forma, figura: { tipo: 'arena', ax: e0.x, ay: e0.y, q: meu.q, r: meu.r }, alvos: [],
    });
    return await curaImediataNoChao(ctx, plano);
  }

  // A figura sai do MOTOR, num lugar só: quem decide o molde é a forma que o
  // Efeito declara, e a régua é a do molde. A caixa só tem voz onde a forma
  // deixa escolher, que hoje é a `zona`. O improviso não tem molde nenhum: ele
  // tem a manifestação em fatias, e ela sempre nasce no conjurador.
  const grauTam = plano.efeito
    ? (plano.escolhas['Comprimento'] ?? plano.escolhas['Área'] ?? plano.escolhas['Volume'] ?? 0)
    : 0;
  const monta = (ancora: Encaixe, dir: number) => figuraDoEfeito({
    efeito: plano.efeito, grau: grauTam, ancora, dir,
    molde: plano.molde,
    // A barreira dobrada. Só a barreira: uma faixa de fogo curva seria uma
    // figura diferente da que foi comprada, e o livro só dá essa licença à
    // parede ("a curvatura máxima de qualquer barreira é um semicírculo").
    curvaturaGraus: forma === 'muro' ? plano.curvaturaGraus : 0,
    ladoM: plano.ladoBaseM, fatias: plano.fatias, aberturaGraus: plano.angulo,
    abrirCobra: plano.abrirCobra,
  }) || { tipo: 'ponto' as const, ax: ancora.x, ay: ancora.y, q: ancora.hex.q, r: ancora.hex.r };

  let ancora: Encaixe = encaixeNoCentro(meu, esc_);
  let dir = 0;

  // TOLERÂNCIA · o código contradiz a §5.4 do Arcano, de propósito e a pedido da
  // mesa (2026-08-19). A regra diz que a manifestação nasce no feiticeiro e nunca
  // é colocada; aqui o improviso pode nascer em qualquer lugar.
  // LEVANTA QUANDO: a mesa fechar se o improviso pode nascer longe do feiticeiro.
  // Fechando que NÃO pode, some o afrouxamento; fechando que pode, some a §5.4 e
  // esta deixa de ser tolerância para virar a regra. Pendência: seção A.
  //
  // O IMPROVISO TAMBÉM ESCOLHE ONDE COMEÇA, por ora.
  //
  // A §5.4 diz que a manifestação nasce no feiticeiro e nunca é colocada, e o
  // tabuleiro obedecia isso à risca: só perguntava para onde. Em 2026-08-19 a
  // mesa pediu para experimentar o contrário, e o arco passou a poder começar em
  // qualquer lugar. É afrouxamento provisório, e o Alcance comprado continua
  // sendo conferido, então a trava não sumiu: ela virou preço.
  //
  // Por isso o improviso caiu no mesmo caminho de todo efeito de chão, logo
  // abaixo, em vez de ter um ramo só dele.

  // Girar só faz sentido em figura que tem frente. O círculo é igual para todo
  // lado, e pedir uma direção a ele seria um clique morto. Quem responde não é o
  // molde, é a FIGURA que ele montou: o Terremoto e a Explosão saem do mesmo
  // ramo do motor e só um dos dois tem para onde apontar.
  const temDirecao = monta(ancora, 0).tipo !== 'circulo';

  if (forma === 'aura') {
    // A aura nasce presa ao conjurador: não há onde clicar.
  } else if (noDedo()) {
    // No dedo os dois passos viram um só: a figura já está na tela desde o
    // primeiro instante, e posicionar e girar acontecem no mesmo gesto.
    const mirou = await mirarNoDedo(ctx, palco, meu, plano, monta, temDirecao, plano.nome);
    if (!mirou) return;
    if (!await dentroDoAlcance(ctx, meu, plano, mirou.ancora)) return;
    ancora = mirou.ancora;
    dir = mirou.dir;
  } else {
    // 1. ONDE COMEÇA. A âncora encaixa no centro da casa OU num vértice dela, o
    // que estiver mais perto do ponteiro. O vértice é o que permite pôr o
    // círculo exatamente entre quatro corpos, ou encostar a ponta da faixa na
    // quina da parede em vez de no meio do corredor.
    const escolha = await escolherNoMapa(ctx, palco, (h, ev) => {
      const e = encaixeDoPonteiro(ctx, ev, h);
      return reguaDeAlcance(ctx, meu, plano, ev)
        + caminhoDaFigura(monta(e, 0), quadro(ctx)) + marcaEncaixe(ctx, e);
    }, `Onde ${plano.nome} começa · centro ou vértice · Esc cancela`);
    if (!escolha) return;
    const alvoEnc = encaixeDoPonteiro(ctx, escolha.ev, escolha.hex);
    if (!await dentroDoAlcance(ctx, meu, plano, alvoEnc)) return;
    ancora = alvoEnc;

    // 2. PARA ONDE APONTA. O círculo não pergunta: ele é igual para todo lado, e
    // pedir uma direção a ele seria um clique morto.
    if (temDirecao) {
      const girou = await escolherNoMapa(ctx, palco, (h, ev) =>
        reguaDeAlcance(ctx, meu, plano, ev)
        + caminhoDaFigura(monta(ancora, direcaoAoPonteiro(ctx, ancora, ev)), quadro(ctx))
        + marcaEncaixe(ctx, ancora),
        `Gire ${plano.nome} e clique · Esc cancela`);
      if (!girou) return;
      dir = direcaoAoPonteiro(ctx, ancora, girou.ev);
    }
  }

  await gravarEfeito(ctx, c, plano, { forma, figura: monta(ancora, dir), alvos: [] });
  await curaImediataNoChao(ctx, plano);
}

/** Melhoria, marca e item: o efeito gruda numa peça e anda com ela. */
async function grudarNoAlvo(ctx: CtxGrid, c: any, plano: Plano, palco: HTMLElement): Promise<void> {
  const g = plano.efeito?.grid;
  const emSi = g?.alvo === 'si' || g?.ancora === 'conjurador';
  let alvoId = c.id;
  if (!emSi) {
    const escolhido = await escolherAlvoNoMapa(ctx, palco, '', `Em quem cai ${plano.nome} · Esc cancela`);
    if (!escolhido) return;
    alvoId = escolhido;
  }
  const alvo = combDe(ctx, alvoId);
  if (!alvo) return;

  // O item, quando o Efeito pega uma peça em vez do corpo.
  let item: string | null = null;
  if (g?.pegaItem) {
    const ficha = alvo.tipo === 'pc' ? ctx.fichas[alvo.personagem_id] : null;
    item = await escolherItem(alvo.nome, itensDoAlvo(ficha), `${plano.nome} · que peça?`);
    if (!item) return;
  }

  await gravarEfeito(ctx, c, plano, { forma: 'alvo', figura: null, alvos: [alvoId], item });

  // O dano de quem fere na hora do golpe (Céu Aberto, Julgamento) sai AQUI só
  // quando a Arte já saiu, que é o caso da ação livre. Devendo a saída, quem
  // morde é a `saidaDaArte`, no Tick em que o gesto termina.
  const ef = ATIVOS[ATIVOS.length - 1];
  if (plano.danoDados && g?.gatilho === 'imediato' && !deveSair(ef)) {
    await morder(ctx, ef, alvo, 'acertou');
  }
}

/**
 * Dissipar: escolhe um efeito que já está no tabuleiro e o apaga.
 *
 * `arcano` manda comparar níveis: apaga de uma vez o que for de nível igual ou
 * menor ao investido. O que está acima aparece na lista mesmo assim, e desabilitado
 * com o motivo escrito, porque saber que não alcança é informação de jogo: o
 * feiticeiro sente o tamanho do que tem pela frente.
 */
async function dissipar(ctx: CtxGrid, c: any, plano: Plano): Promise<void> {
  const t = tickAtual(ctx);
  const vivos = ATIVOS.filter((e) => !venceu(e, t) && e.conjurador_id !== c.id);
  if (!vivos.length) {
    await ctx.logar(c, `${c.nome} conjurou ${plano.nome}, e não havia magia alheia no tabuleiro`, { acao: null });
    return;
  }
  const meu = plano.custo.total;
  const escolha = await uiEscolher(`${plano.nome} · o que desfazer`, vivos.map((e) => {
    const alcanca = (e.nivel || 1) <= meu;
    return {
      valor: alcanca ? e.id : `__alto:${e.id}`,
      rotulo: e.nome,
      nota: alcanca
        ? `nível ${e.nivel} · ${montando(e, t)
            ? `ainda sendo montada, cai em ${(e.desde_tick ?? 0) - t} Tick(s)`
            : `${rotuloDuracao(turnosRestantes(e, t))} restantes`}`
        : `nível ${e.nivel} · acima dos ${meu} pontos investidos`,
      grupo: alcanca ? 'Ao seu alcance' : 'Forte demais',
    };
  }), { msg: `Você investiu ${meu} pontos: apaga o que for de nível ${meu} ou menor.` });
  if (!escolha) return;
  if (escolha.startsWith('__alto:')) {
    const alto = vivos.find((e) => e.id === escolha.slice(7));
    await ctx.logar(c, `${c.nome} tentou desfazer ${alto?.nome} e não alcançou:`
      + ` nível ${alto?.nivel} contra ${meu} pontos investidos`, { acao: null });
    return;
  }
  const alvo = vivos.find((e) => e.id === escolha);
  if (alvo) await encerrarEfeito(ctx, alvo, `desfeito por ${c.nome}`);
}

/**
 * Corrente: o raio salta de um alvo ao seguinte.
 *
 * O salto tem alcance próprio, curto ("desde que estejam a poucos passos um do
 * outro"), e por isso a cadeia é montada a partir do PRIMEIRO alvo, e não do
 * conjurador: cada elo mede do anterior. O número de elos é o parâmetro Alvos.
 * O dano cai um pouco a cada salto, que é a leitura do texto do Efeito.
 */
async function encadear(ctx: CtxGrid, c: any, plano: Plano, palco: HTMLElement): Promise<void> {
  const primeiro = await escolherAlvoNoMapa(ctx, palco, c.id, `Primeiro alvo de ${plano.nome} · Esc cancela`);
  if (!primeiro) return;
  const esc_ = escalaM(ctx);
  const SALTO_M = 3;   // "a poucos passos um do outro"
  const cadeia = [primeiro];
  let atual = ctx.tokens[primeiro];
  const max = Math.max(1, plano.alvos);
  while (cadeia.length < max && atual) {
    const proximo = Object.entries(ctx.tokens)
      .filter(([id]) => !cadeia.includes(id) && id !== c.id)
      .map(([id, t]) => ({ id, d: distanciaHex(atual!, t) * esc_ }))
      .filter((x) => x.d <= SALTO_M)
      .sort((a, b) => a.d - b.d)[0];
    if (!proximo) break;
    cadeia.push(proximo.id);
    atual = ctx.tokens[proximo.id];
  }

  await gravarEfeito(ctx, c, plano, { forma: 'cadeia', figura: null, alvos: cadeia });
  const ef = ATIVOS[ATIVOS.length - 1];
  // A cadeia morde AQUI só quando a Arte já saiu (ação livre). Devendo a saída,
  // quem morde é a `saidaDaArte`, que refaz o desconto por elo a partir da ordem
  // desta mesma lista de alvos.
  if (!deveSair(ef)) {
    for (let i = 0; i < cadeia.length; i++) {
      const alvo = combDe(ctx, cadeia[i]);
      if (!alvo) continue;
      // Cada salto chega mais fraco: o primeiro leva o dado cheio, e daí em
      // diante um dado a menos por elo, com o mínimo de um.
      const dados = Math.max(1, ef.dano_dados - i);
      await morder(ctx, { ...ef, dano_dados: dados, mordidos: {} }, alvo, i ? `saltou em` : 'acertou');
    }
  }
  if (cadeia.length < max) {
    await ctx.logar(c, `${plano.nome} parou no ${cadeia.length}º alvo: não havia mais ninguém a ${SALTO_M} m`,
      { acao: null });
  }
}

/** Invocação: o Efeito vira uma peça de verdade, pelo formulário já preenchido. */
async function invocar(ctx: CtxGrid, c: any, plano: Plano): Promise<void> {
  if (!ctx.enc) return uiErro('Não há encontro ativo: a peça invocada precisa entrar na ordem de Ticks.');
  const nivel = Math.max(1, plano.efeito?.nivel || 1);
  // O bloco sugerido cresce com o nível do Efeito e com a Arte que o conjurou.
  // São palpites, e é por isso que o formulário abre aberto e editável: a mesa
  // corrige antes de confirmar, e não depois de o servo já estar lutando.
  const sugerido = {
    ...npcVazio(),
    nome: `${plano.efeito?.nome || plano.arte.nome} de ${plano.arte.nome}`,
    grupo: 'aliado' as const,
    pv: nivel * 6,
    tick: tickAtual(ctx),
    velocidade: 6,
    defesa: 4 + nivel * 2,
    defesaMental: 4 + nivel * 2,
    soak: { impacto: nivel, corte: nivel, perfuracao: nivel },
    arma: plano.arte.nome.toLowerCase(),
    dano: `${Math.max(1, nivel)}d6`,
    ataque: `${Math.max(1, nivel)}d6`,
    turnos: plano.turnos,
    notas: `Invocado por ${c.nome} · ${plano.resumo}`,
  };
  const d = await abrirNPC(`Invocar · ${plano.nome}`, sugerido, {
    avancado: true, ok: 'Invocar',
    msg: 'Os números vêm do nível do Efeito e são um palpite. Corrija o que a mesa combinou antes de confirmar.',
  });
  if (!d) return;

  const { data, error } = await ctx.SB.from('combatentes').insert({
    encontro_id: ctx.enc.id, tipo: 'custom', nome: d.nome,
    pv_max: d.pv, pv_atual: d.pv, tick: d.tick, iniciativa: 0,
    grupo: d.grupo, oculto: d.oculto, condicoes: [], notas: d.notas,
    monstro_id: d.monstro_id, energia_max: d.energia || null, energia_atual: d.energia || null,
    dados: {
      arma: d.arma, ataque: d.ataque, dano: d.dano,
      defesa: d.defesa, defesaSocial: d.defesaSocial, defesaMental: d.defesaMental,
      soak: d.soak, resistPerf: d.resistPerf, velocidade: d.velocidade,
    },
  }).select('id').limit(1);
  if (error) return uiErro('Não deu para invocar: ' + error.message);

  const novo = (data || [])[0];
  if (novo && d.turnos > 0) {
    await gravarEfeito(ctx, c, plano, {
      forma: 'token', figura: null, alvos: [novo.id], item: null, turnos: d.turnos,
    });
  }
  await ctx.logar(c, `${c.nome} invocou ${d.nome}${d.turnos ? ` por ${d.turnos} turnos` : ''} · ${plano.resumo}`,
    { acao: null });
  await ctx.recarregar();
}

/**
 * DECISÃO DO HUMANO (L70, rodada 50, `docs/pendencias/L-simulacao-simultaneo.md` L83): quando o destino de
 * um empurrão está ocupado, o corpo voa até esbarrar e PARA NO ÚLTIMO
 * HEXÁGONO LIVRE do trajeto (o mesmo princípio do movimento automático do
 * Tick em `grid.astro`, `caminharHex` + `ocupadoPor`). A Arte NÃO FALHA, e não
 * grava por cima de ninguém.
 *
 * O `L83` marca que esta regra volta para revisão depois (é o galho "perdeu"
 * de um modelo maior, ainda sem o teste de Empurrão que o completaria): não
 * é um "talvez" desta rodada, é decisão tomada com aviso de que pode mudar.
 * Continua uma CONSTANTE, e não um valor cravado no meio de `empurrarAteLivre`,
 * exatamente por causa desse aviso: quando a revisão chegar, muda aqui.
 *
 * O QUE ESTE COMENTÁRIO NÃO COBRE MAIS (era `L84`/rodada 51, e deixou de
 * ser): quem SOFRE o empurrão e esbarra também cai (condição `caido`),
 * decisão do humano no mesmo dia que juntou a queda com a separação de fila
 * entre `caido` (age) e `inconsciente` (não age) em `NO_CHAO`
 * (`grid.astro:7118`). As duas entram nesta rodada; aplicar a condição mora
 * em `deslocar`, não nesta constante. `podeDividir` (`grid.astro:7130`) não
 * muda: os dois estados continuam dividindo espaço, só a fila se separa.
 */
export const PARA_NA_ULTIMA_CASA_LIVRE = true;

/**
 * Empurra `cid` de `de` até `passos` hexágonos na direção de `ate` (via
 * `afastar`), gravando pela regra de ocupação de verdade (`ctx.gravarToken`,
 * L70), não mais por geometria pura. Tenta do passo mais longe até o mais
 * curto, e para na primeira casa que `gravarToken` aceitar.
 *
 * A DISTINÇÃO QUE IMPORTA: `error.ocupada` (só a recusa por ocupação tem essa
 * marca) diz se vale tentar uma casa mais perto; qualquer outro erro (rede,
 * permissão) é propagado na hora, porque encurtar a distância não conserta
 * uma queda de rede.
 */
export async function empurrarAteLivre(
  ctx: CtxGrid, cid: string, de: Hex, ate: Hex, passos: number, cols: number, rows: number,
): Promise<{ destino: Hex; passosReais: number; error: any }> {
  const minimo = PARA_NA_ULTIMA_CASA_LIVRE ? 0 : passos;
  let ultimoDestino = ate;
  for (let p = passos; p >= minimo; p--) {
    const destino = afastar(de, ate, p, cols, rows);
    ultimoDestino = destino;
    const { error } = await ctx.gravarToken(cid, destino.q, destino.r, new Date().toISOString());
    if (!error) return { destino, passosReais: p, error: null };
    if (!error.ocupada) return { destino, passosReais: 0, error };
    if (p === minimo) return { destino, passosReais: 0, error };
  }
  return { destino: ultimoDestino, passosReais: 0, error: { message: 'Não deu para empurrar.' } };
}

/**
 * QUEM ESBARRA CAI (L84, decisão do humano em 12/09/2026, junto com a
 * separação de fila do `caido` em `NO_CHAO`, `grid.astro`). Parar antes do
 * previsto (`parouAntes`) é bater em alguém no meio do caminho, e isso
 * derruba por si, além da condição que a própria Arte já declare
 * (`gCondicao`, o `caido` das cinco Artes de `grid.forma: movimento` medidas
 * pelo Arquiteto: Empurrão, Onda, Maremoto, Onde é Embaixo, Tromba).
 *
 * EXPORTADA PARA TESTE, e não inline em `deslocar`, pela mesma razão de
 * sempre neste arquivo: `deslocar` pede `palco: HTMLElement` de verdade
 * (`escolherAlvoNoMapa` espera um clique) e um diálogo (`abrirEmpurroes`),
 * então testar a DECISÃO ("quais condições aplicar") sem arrastar a CAIXA
 * inteira é o que separa "provei a regra" de "precisei simular um clique".
 *
 * Devolve uma LISTA, não chama `porCondicao`: um `Set` por baixo evita
 * aplicar `caido` duas vezes quando `gCondicao` já é `caido` e a peça também
 * esbarrou (`porCondicao` seria idempotente, ela substitui e não soma, mas
 * chamá-la duas vezes duplicaria `MORDIDAS`).
 */
export function condicoesDoEmpurrao(gCondicao: string | undefined | null, parouAntes: boolean): string[] {
  const condicoes = new Set<string>();
  if (gCondicao) condicoes.add(gCondicao);
  if (parouAntes) condicoes.add('caido');
  return [...condicoes];
}

/**
 * O QUE A FORÇA (a Arte no lugar dos músculos) FAZ COM UM PESO (Pendencias.md
 * L85, rodada 54): dois tetos, duas respostas diferentes. Acima do teto de
 * ARREMESSO (um quarto do erguido, embutido em `alcanceArremesso`), ela ainda
 * ERGUE o corpo, só não lança: `metros` fica 0, e é `condicoesDoEmpurrao`
 * (não esta função) quem decide que isso derruba. Acima do teto de ERGUER
 * (`maxKg`, `forca.levantamento[fah]`), ela nem tira o corpo do chão:
 * `pesaDemais` avisa o chamador para não mover nem aplicar condição nenhuma.
 *
 * EXPORTADA PARA TESTE, pela mesma razão de sempre neste arquivo:
 * `deslocar` pede `palco: HTMLElement` de verdade e duas caixas
 * (`abrirConjuracao`, `abrirEmpurroes`), então comparar a distância contra a
 * tabela de `regras.json.forca` em vários pesos, sem abrir as duas caixas,
 * é o que separa "provei a régua" de "precisei simular um clique".
 */
export function resultadoDoEmpurrao(
  faa: number, peso: number, maxKg: number, F: Parameters<typeof alcanceArremesso>[3],
): { metros: number; pesaDemais: boolean } {
  if (peso > maxKg) return { metros: 0, pesaDemais: true };
  return { metros: Math.round(alcanceArremesso(faa, peso, maxKg, F)), pesaDemais: false };
}

/** Empurrar, arrastar, teleportar: calcula, deixa ajustar, e só então move. */
async function deslocar(ctx: CtxGrid, c: any, plano: Plano, palco: HTMLElement): Promise<void> {
  const meu = ctx.tokens[c.id];
  const esc_ = escalaM(ctx);
  const alvoId = await escolherAlvoNoMapa(ctx, palco, '', `Quem ${plano.nome} pega · Esc cancela`);
  if (!alvoId) return;
  const alvo = combDe(ctx, alvoId);
  const pos = ctx.tokens[alvoId];
  if (!alvo || !pos || !meu) return uiErro('As duas peças precisam estar no mapa.');

  // A distância sai do peso: `arcano` diz que a Arte entra no lugar dos músculos,
  // e a régua de Força (`forca-empurrao.ts`, L85) já resolve quanto um corpo
  // daquele peso ergue e arremessa. Sem peso declarado no bestiário
  // (`dimensoes.peso` é texto solto, "70 kg"/"2,7 t", e não um número: ler
  // dele é o conserto do L95, item novo) o palpite é o do porte.
  const peso = pesoDoPorte(alvo) || 70;
  // FAH/FAA saem só do nível investido na Arte (`plano.nivelArte`, já
  // resolvido pela caixa de conjuração), o mesmo princípio aplicado duas
  // vezes: FAH varre 1..6 em 3..40 (× 7 − 2), FAA varre 1..6 em 2..24
  // (× 4). SEM Acerto Arcano: `regras.json` (`arcano.resistencia.rolagem`)
  // reserva essa perícia para efeitos MIRADOS ("o que sai da mão e voa até
  // o alvo"), e o Empurrão é `forma: "movimento"`, `ancora: "alvo"`, nunca
  // foi mirado. A primeira versão desta rodada carregava o Acerto Arcano
  // por analogia com a ficha (onde o FAA da Força leva duas perícias) sem
  // conferir se a analogia valia; não valia, e o dado (`efeitos.json`,
  // parâmetro FAA do `empurrao-elemental`) está corrigido junto.
  const F = (regras as any).forca;
  const faa = plano.nivelArte * 4;
  const maxKg = levantamentoDaArte(plano.nivelArte);
  // DOIS TETOS, e são coisas diferentes (`resultadoDoEmpurrao`, acima).
  // Acima do teto de ARREMESSO a Força ainda ERGUE o corpo, só não o lança
  // (`metros` 0, e quem esbarra cai é o que `condicoesDoEmpurrao` já aplica
  // sozinho, sem código novo aqui). Acima do teto de ERGUER ela nem tira o
  // corpo do chão: NADA acontece, e é `pesaDemais` que avisa isso, porque
  // sem ele uma Arte de nível 1 derrubaria um Colossal de 40 toneladas.
  const { metros } = resultadoDoEmpurrao(faa, peso, maxKg, F);

  const ajustes = await abrirEmpurroes(`${plano.nome} · para onde vai`, [{
    cid: alvoId, nome: alvo.nome, peso, metros, ajustado: metros, dano: 0,
  }]);
  if (!ajustes) return;

  const g = plano.efeito?.grid;
  for (const a of ajustes) {
    // O teto de erguer não é ajustável na caixa: é a Força que decide se o
    // corpo sai do chão, não o mestre corrigindo distância por parede.
    if (resultadoDoEmpurrao(faa, a.peso, maxKg, F).pesaDemais) {
      await ctx.logar(alvo, `${c.nome} tentou usar ${plano.nome} em ${a.nome}, mas ${a.nome} `
        + `pesa demais (${a.peso} kg, a Força ergue até ${Math.round(maxKg)} kg): nada aconteceu`,
      { acao: null });
      continue;
    }
    const passos = Math.max(0, Math.round(a.ajustado / esc_));
    let destino = pos;
    let metrosReais = 0;
    if (passos > 0) {
      const r = await empurrarAteLivre(ctx, a.cid, meu, pos, passos, ctx.arena.cols, ctx.arena.rows);
      if (r.error) {
        // Erro de verdade (não é o caso comum, que é ocupação e já foi
        // resolvido dentro de `empurrarAteLivre`): nem registra "moveu", nem
        // aplica dano, porque a peça não saiu do lugar.
        uiErro(`Não deu para empurrar ${alvo.nome}: ${r.error.message}`);
        continue;
      }
      // Só grava o cache DEPOIS de confirmar que a escrita deu certo: antes
      // disso, `ctx.tokens[a.cid]` era atualizado sem checar o resultado do
      // `upsert`, e uma recusa por ocupação (que não existia antes do L70)
      // teria feito a tela mostrar a peça movida com a gravação recusada.
      destino = r.destino;
      ctx.tokens[a.cid] = { q: destino.q, r: destino.r };
      metrosReais = r.passosReais * esc_;
    }
    const parouAntes = passos > 0 && metrosReais < a.ajustado;
    await ctx.logar(alvo, `${c.nome} usou ${plano.nome}: ${a.nome} foi de ${nomeHex(pos.q, pos.r)} `
      + `para ${nomeHex(destino.q, destino.r)} · ${parouAntes ? metrosReais : a.ajustado} m`
      + (parouAntes ? ' (parou antes do previsto: o caminho estava ocupado)' : ''), { acao: null });
    const alvoA = combDe(ctx, a.cid);
    if (a.dano > 0) await aplicarDano(ctx, alvoA, a.dano, plano, 'colisão');
    for (const id of condicoesDoEmpurrao(g?.condicao, parouAntes)) {
      await porCondicao(ctx, alvoA, id, plano.turnos);
    }
  }
  ctx.repintar();
}

/** Peso estimado pelo porte, quando o bloco não declara quilos. */
export function pesoDoPorte(c: any): number {
  const P: Record<string, number> = {
    'Minúsculo': 3, 'Miúdo': 3, 'Pequeno': 20, 'Médio': 70, 'Grande': 250,
    'Enorme': 1200, 'Imenso': 8000, 'Colossal': 40000,
  };
  return P[modeloDaPeca(c)?.tamanho] || 0;
}

/** O hexágono a `passos` de distância, na reta que sai de `de` passando por `ate`. */
function afastar(de: Hex, ate: Hex, passos: number, cols: number, rows: number): Hex {
  if (passos <= 0) return ate;
  const d = distanciaHex(de, ate) || 1;
  const dq = (ate.q - de.q) / d, dr = (ate.r - de.r) / d;
  let melhor = ate;
  for (let i = 1; i <= passos; i++) {
    const h = { q: Math.round(ate.q + dq * i), r: Math.round(ate.r + dr * i) };
    const { col, row } = { col: h.q + Math.floor(h.r / 2), row: h.r };
    if (row < 0 || row >= rows || col < 0 || col >= cols) break;
    melhor = h;
  }
  return melhor;
}

// ============================================================== a Arte que sai
/**
 * O QUE ACONTECE NO INSTANTE EM QUE A ARTE DEIXA DE SER GESTO.
 *
 * A §5.3 do Arcano (`arcano.tempoDaArte.ultimoTick` no `regras.json`) diz que a
 * Arte resolve no ÚLTIMO Tick da montagem, e o porquê dela não é cronometragem:
 * é o que dá aos outros a janela para sair de perto, e o que obriga o feiticeiro
 * a acertar onde o inimigo VAI ESTAR.
 *
 * O tabuleiro já cumpria isso pela metade. O `desde_tick` sempre foi gravado no
 * último Tick, `montando()` sempre existiu, e a mancha de chão só passou a
 * queimar quando o relógio chegou. **Mas as três resoluções que tocam um CORPO
 * aconteciam na declaração**, ignorando o `desde_tick` que a própria função
 * acabara de escrever duas linhas acima:
 *
 *   `grudarNoAlvo`  · o dano do Dardo saía na hora
 *   `gravarEfeito`  · a condição entrava em quem foi marcado, na hora
 *   `encadear`      · a Corrente mordia a cadeia inteira, na hora
 *
 * SÃO 27 DOS 140 EFEITOS, e não 44. O 44 foi publicado no commit deste conserto
 * e estava errado: ele somou os Efeitos que PODERIAM cair em cada caminho, sem
 * aplicar a guarda que cada um tinha. As três guardas de verdade são
 * `g?.gatilho === 'imediato'` (5 Efeitos), `g?.condicao` com alvos marcados (24)
 * e a forma `cadeia` (1), com 3 aparecendo em dois caminhos. Doze dos 27 são de
 * nível 1 ou 2, que é a faixa de quem tem Centelha e não gastou XP em nada.
 *
 * E O IMPROVISO NUNCA ESTEVE NA LISTA, que é o contrário do que o tamanho
 * sugere. Uma conjuração sem Efeito comprado não tem bloco `grid`, então
 * `g?.gatilho` é indefinido e a guarda do dano imediato nunca abriu: o Dardo
 * improvisado, que é a conjuração mais comum que existe, sempre saiu no Tick
 * certo, pela varredura.
 *
 * Das duas metades da regra sobrava a que não custa nada: o alvo via o gesto se
 * montando por cinco Ticks depois de já ter levado.
 *
 * Roda UMA VEZ por efeito, e quem garante isso é a marca, apagada antes desta
 * função ser chamada: falha no meio deixa o efeito no chão sem repetir a
 * mordida, que é o erro menos ruim dos dois.
 *
 * QUEM DECIDE O QUE ACONTECE É O `planoDaSaida`, no `artes-grid.ts`, e ele é
 * puro. Aqui só se executa. A separação existe porque a §5.3 é sobre QUANDO, e
 * provar um "quando" exige comparar a decisão com o Tick em que ela é pedida:
 * isso cabe em teste de Node, e morder, escrever condição e gravar não cabem.
 */
/**
 * QUEM ESTÁ DENTRO RECEBE, E CADA UM RECEBE O VALOR CHEIO.
 *
 * A regra de mesa é essa e está decidida: cura em área NÃO divide. O valor não
 * é repartido entre os alvos, e por isso não há divisão nenhuma nesta função ·
 * ela só descobre quem está dentro e chama a cura uma vez por peça.
 *
 * A LISTA SAI DO MESMO LUGAR QUE A DA VARREDURA POR TURNO, de propósito: forma
 * de alvo usa a lista que a mira montou, qualquer forma que ocupe chão pergunta
 * ao `dentroDoEfeito`. Duas maneiras diferentes de responder "quem está dentro"
 * no mesmo motor divergiriam no primeiro caso de borda.
 *
 * O `curarAlvo` marca a mordida, então a peça curada aqui não é curada de novo
 * pela varredura na mesma rodada: o relógio é um só.
 */
async function curarQuemEstaDentro(ctx: CtxGrid, ef: EfeitoAtivo, quanto: number): Promise<void> {
  const dentro = ef.forma === 'alvo' || ef.forma === 'token'
    ? (ef.alvos || []) : dentroDoEfeito(vigente(ctx, ef), ctx.tokens, escalaM(ctx));
  for (const cid of dentro) {
    const alvo = combDe(ctx, cid);
    if (alvo) await curarAlvo(ctx, ef, alvo, quanto, 'curou');
  }
}

async function saidaDaArte(ctx: CtxGrid, ef: EfeitoAtivo): Promise<void> {
  const t = tickAtual(ctx);
  // O QUANTO VEM DO CATÁLOGO E DA LINHA, e é aqui que `nivel_arte` (migração 38)
  // é lido: a saída adiada acontece Ticks depois da conjuração, e o plano que a
  // originou já não existe. É a mesma razão pela qual a coluna foi criada.
  const catalogo = ef.efeito_id ? EFEITO[ef.efeito_id] || null : null;
  const plano = planoDaSaida(ef, curaDoEfeito(catalogo, ef.nivel_arte));
  if (plano.tipo === 'cadeia') {
    for (const elo of plano.alvos) {
      const alvo = combDe(ctx, elo.id);
      if (!alvo) continue;
      await morder(ctx, { ...ef, dano_dados: elo.dados, mordidos: {} }, alvo,
        elo === plano.alvos[0] ? 'acertou' : 'saltou em');
    }
    return;
  }
  if (plano.tipo === 'dano') {
    for (const id of plano.alvos) {
      const alvo = combDe(ctx, id);
      if (alvo) await morder(ctx, ef, alvo, 'acertou');
    }
    return;
  }
  if (plano.tipo === 'condicao') {
    for (const id of plano.alvos) {
      await porCondicao(ctx, combDe(ctx, id), plano.condicao, turnosRestantes(ef, t));
    }
    return;
  }
  if (plano.tipo === 'cura') {
    await curarQuemEstaDentro(ctx, ef, plano.quanto);
  }
}

// ==================================================================== gravar
/**
 * EXPORTADA PARA TESTE, e a razão é a que a rodada de 04/09 provou.
 *
 * O conserto da §5.3 foi commitado DESLIGADO e nada acusou: o
 * `test-artes-grid.mjs` empacota só o `artes-grid.ts`, e reverter este arquivo
 * inteiro deixava o `validate` verde. O caminho que resolve uma Arte na mesa
 * (gravar a linha, pendurar a saída, pagá-la no Tick certo) não tinha um único
 * teste que falhasse se ele fosse removido.
 *
 * Este é o ponto de entrada mais alto que cabe em Node: o `conjurar` acima dele
 * abre o assistente e precisa de DOM; daqui para baixo é dado e relógio. O
 * `test-arte-na-mesa.mjs` entra por aqui.
 */
export async function gravarEfeito(ctx: CtxGrid, c: any, plano: Plano, extra: {
  forma: Forma; figura?: Figura | null; alvos: string[];
  item?: string | null; turnos?: number;
}): Promise<void> {
  const g = plano.efeito?.grid;
  const agora = tickAtual(ctx);
  // A ARTE SAI NO ÚLTIMO TICK DA MONTAGEM (§5.3 do Arcano), e não no primeiro
  // como a ação comum. Com Velocidade 6, quem conjura no Tick 3 vê o efeito
  // nascer no 8: cinco Ticks de gesto à vista, e é essa janela que dá o que
  // interromper. Ação livre (Velocidade 0) sai agora, que é o que ela é.
  const t = agora + Math.max(0, (plano.velocidadeTicks ?? 0) - 1);
  const turnos = extra.turnos ?? plano.turnos;
  const fig = extra.figura || null;
  // A lista de casas continua sendo gravada, mas como CONSEQUÊNCIA da figura, e
  // não como fonte: serve ao registro e a quem só sabe ler casas. Quem desenha e
  // quem decide o que está dentro leem a figura.
  const hexes = fig
    ? hexesDaFigura(fig, escalaM(ctx), ctx.arena.cols, ctx.arena.rows).map((h) => ({ q: h.q, r: h.r }))
    : [];
  const linha = {
    arena_id: ctx.arena.id,
    arte_id: plano.arte.id,
    efeito_id: plano.efeito?.id || null,
    conjurador_id: c.id,
    nome: plano.nome,
    // O nível efetivo: o do Efeito comprado, ou o maior parâmetro investido no
    // improviso, que é a mesma regra de gating de `arcano.composta`.
    nivel: plano.efeito?.nivel
      ?? Math.max(1, ...Object.values(plano.escolhas).map((n) => Number(n) || 0)),
    // Migração 38: o nível da ARTE de quem conjurou, e não o do Efeito (linha
    // acima). Existe para a cura por-seis-ticks que escala com ele (`acelerar-a-
    // cura`), e para qualquer Arte futura na mesma família.
    nivel_arte: plano.nivelArte,
    // Migração 39: quantos PV uma CURA PRESA carrega. Só Efeito de cura com
    // gatilho de armadilha escreve isto; para todo o resto fica nulo, que é o
    // estado da quase totalidade das linhas.
    //
    // O NÚMERO É GRAVADO AGORA PORQUE ELE NÃO SOBREVIVE. A regra é "1 PV por
    // ponto de Mana gasto" (decisão de 13/09/2026), e a Mana gasta sai de
    // `max(0, total - centelha)`: depende da Centelha de quem conjurou, que a
    // linha não guarda e que muda com o tempo. Recalcular depois daria outro
    // número, e duas conjurações iguais de feiticeiros diferentes guardam
    // quantidades diferentes de propósito.
    cura_pontos: (g?.cura && g?.gatilho === 'armadilha') ? plano.custo.mana : null,
    forma: extra.forma,
    molde: plano.molde,
    angulo: plano.angulo,
    figura: fig,
    hexes,
    centro: fig ? { q: fig.q, r: fig.r } : null,
    raio_m: fig?.raioM ?? null,
    dano_dados: plano.danoDados,
    dano_bonus: plano.danoBonus,
    condicao: g?.condicao || null,
    elemento: plano.arte.grid.elemento,
    materia: g?.materia || null,
    gatilho: g?.gatilho || 'imediato',
    alvos: extra.alvos,
    item: extra.item || null,
    desde_tick: t,
    // Sem Duração o efeito acontece e acaba: um turno é o mínimo para ele ser
    // visto no tabuleiro antes de sumir.
    ate_tick: t + Math.max(1, turnos) * TICKS_POR_TURNO,
    // A ARTE QUE AINDA VAI SAIR NASCE DEVENDO A SAÍDA. Com Velocidade 0 ou 1 o
    // `t` é o próprio agora: ela sai neste instante, e não há o que pendurar.
    mordidos: t > agora ? { [A_SAIR]: 1 } : {},
    oculto: !!c.oculto,
  };
  // AS COLUNAS DE MELHORIA, e a lista é o que generaliza o conserto que a
  // migração 38 fez para uma só. Cada uma nasce numa migração diferente, e a
  // gravação do efeito NÃO pode falhar inteira porque uma delas ainda não
  // existe: é o mesmo princípio do `carimbarSeFaltar` (migração 29,
  // `grid.astro`). O PostgREST recusa coluna inexistente com `PGRST204` (ou a
  // mensagem cita a coluna e "schema cache"/"does not exist").
  //
  // CADA UMA SAI SOZINHA, E SÓ QUANDO O ERRO A NOMEIA. Tirar todas de uma vez
  // seria mais curto e perderia dado à toa: com a 38 rodada e a 39 não, o
  // `nivel_arte` é gravável e não há motivo para abrir mão dele. O laço tenta
  // no máximo uma vez por coluna opcional, então ele termina sempre.
  //
  // Qualquer outro erro cai no `uiErro` de sempre: a gravação não engole erro
  // de verdade calada só porque sabe degradar.
  const OPCIONAIS = ['nivel_arte', 'cura_pontos'] as const;
  let enviada: Record<string, unknown> = linha;
  let { data, error } = await ctx.SB.from('arena_efeitos').insert(enviada).select('*').limit(1);
  for (let i = 0; i < OPCIONAIS.length && error; i += 1) {
    const msg = error.message || '';
    const semColuna = error.code === 'PGRST204'
      || /schema cache|does not exist|column/i.test(msg);
    const falta = OPCIONAIS.find((col) => col in enviada && semColuna && new RegExp(col, 'i').test(msg));
    if (!falta) break;
    const { [falta]: _fora, ...resto } = enviada;
    enviada = resto;
    ({ data, error } = await ctx.SB.from('arena_efeitos').insert(enviada).select('*').limit(1));
  }
  if (error) {
    return uiErro(/arena_efeitos|figura/i.test(error.message)
      ? 'A tabela das Artes está desatualizada. Rode supabase/migracao-19.sql no SQL Editor.'
      : 'Erro ao gravar o efeito: ' + error.message);
  }
  // O `|| enviada` é a rede: se o cliente não devolver a linha inserida, o
  // efeito em memória sai do que se tentou gravar, marca inclusive, em vez de
  // sair de `undefined`. Sem ele a falta de retorno reproduziria em silêncio o
  // mesmo defeito que esta função acabou de consertar. É `enviada`, NÃO
  // `linha`: quando a gravação degrada (a coluna não existe), o que foi de
  // fato enviado ao banco é `semNivelArte`, sem o campo, e é ESSE objeto que
  // tem de cair aqui se o banco não devolver nada. Usar `linha` (que sempre
  // carrega o `nivel_arte` calculado, gravação tendo degradado ou não) faria a
  // linha em memória "lembrar" um número que a coluna recusou: uma Arte que
  // cura durante a sessão corrente e para de curar sozinha no primeiro F5,
  // sem ninguém ter mudado nada (o mesmo formato de inconsistência que o
  // `carimbarSeFaltar`, migração 29, evita ao não atualizar `ENC.perfil`
  // quando o carimbo falha). CORRIGE da rodada 56 (veredito `b82ae80`): a
  // rede usava `linha` e desfazia esta garantia sempre que o insert
  // degradado não devolvia `data`.
  ATIVOS.push(daLinha((data || [])[0] || enviada));

  // A condição entra em quem foi marcado (melhoria e marca) NO TICK EM QUE A
  // ARTE SAI. Enquanto ela está sendo montada não há prisão nem escudo: o gesto
  // está à vista e é só isso. Quem a põe depois é a `saidaDaArte`.
  const novo = ATIVOS[ATIVOS.length - 1];
  if (g?.condicao && !deveSair(novo)) {
    for (const id of extra.alvos) await porCondicao(ctx, combDe(ctx, id), g.condicao, turnos);
  }

  await ctx.logar(c, `${c.nome} conjurou ${plano.resumo}`
    + (fig && fig.tipo !== 'arena' ? ` a partir de ${nomeHex(fig.q, fig.r)}` : '')
    + (extra.item ? ` · ${extra.item}` : ''), { acao: null });
  ctx.repintar();
}

// =================================================================== condições
/**
 * Escreve a condição no combatente, com validade.
 *
 * O `ate` viaja junto da condição porque quem a tira é o relógio, e não quem a
 * pôs: o rastreador já soma condições sem saber de onde vieram, e assim a
 * penalidade do Sopro do Norte vale na aba Combate sem nenhuma linha nova lá.
 *
 * L87 (rodada 51): grava por `ctx.gravarCondicao`, não mais por `ctx.SB`
 * direto. A campainha mora lá agora, e não em quem chama `ctx.repintar()`
 * depois (que continua existindo, para a repintura LOCAL, mas não é mais
 * quem avisa a mesa).
 */
async function porCondicao(ctx: CtxGrid, c: any, id: string, turnos: number): Promise<void> {
  if (!c || !id) return;
  const agora = tickAtual(ctx);
  const ate = agora + Math.max(1, turnos) * TICKS_POR_TURNO;
  const atuais = (c.condicoes || []).filter((k: any) => k.id !== id);
  // `desde`/`pago`: o relógio do dano contínuo, contado da ferida (`M-04`).
  const nova = { id, ate, porArte: true, desde: agora, pago: agora };
  const novas = [...atuais, nova];
  const { error } = await ctx.gravarCondicao(c.id, novas, { poe: nova });
  if (error) return;
  c.condicoes = novas;
  MORDIDAS += 1;
}

async function tirarCondicao(ctx: CtxGrid, c: any, id: string): Promise<void> {
  if (!c || !id) return;
  const restam = (c.condicoes || []).filter((k: any) => k.id !== id);
  if (restam.length === (c.condicoes || []).length) return;
  const { error } = await ctx.gravarCondicao(c.id, restam, { tira: id });
  if (error) return;
  c.condicoes = restam;
}

// ============================================================ sair da área
//
// A área não se esquiva nem se bloqueia: ela se abandona. Contra um efeito que
// ocupa chão não há número de Defesa a opor, e o tabuleiro já fazia essa parte
// sozinho (a mordida nunca rolou acerto). O que faltava era a saída, e ela é a
// única coisa do sistema que se faz FORA da própria vez: custa 1 Tick por metro
// que falte para o corpo ficar fora, e esses Ticks empurram para frente a
// próxima ação de quem se desvia.
//
// O tabuleiro é justamente onde essa regra deixa de ser conversa: os metros até
// a borda são MEDIDOS na figura, e não estimados de olho, e a Dificuldade sai
// deles. Quem está na borda paga 1 m; quem está no núcleo de uma Explosão de
// 8 m paga 4, e aí a própria tabela já diz que a jogada certa é ficar quieto.

/** As formas que ocupam chão: só delas se sai andando. */
const OCUPA_CHAO = new Set<Forma>(['zona', 'aura', 'muro', 'cone', 'linha']);

/** Quantos metros faltam para este alvo sair deste efeito. */
function metrosDeSaida(ctx: CtxGrid, ef: EfeitoAtivo, alvo: any): number {
  const t = ctx.tokens[alvo.id];
  if (!t) return Infinity;
  const esc = escalaM(ctx);
  const f = vigente(ctx, ef).figura;
  if (f && f.tipo) return metrosParaSair(f, centroEmMetros(t, esc));
  return metrosParaSairDosHexes(ef.hexes || [], t, esc);
}

/** Destreza + Esquiva de quem tenta sair: da ficha no PC, da Defesa na criatura. */
function desEsqDe(ctx: CtxGrid, alvo: any): { soma: number; nota: string } {
  if (alvo.tipo === 'pc') {
    const f = ctx.fichas[alvo.personagem_id] || {};
    const des = Number(f.attrs?.destreza || 0), esq = Number(f.skills?.esquiva || 0);
    return { soma: des + esq, nota: `Destreza ${des} + Esquiva ${esq}` };
  }
  const m = modeloDaPeca(alvo) || {};
  const soma = desEsqDaDefesa(Number(m.combate?.defesa || 0), Number(m.centelha || 0));
  return { soma, nota: `Destreza + Esquiva ${soma}, tirados da Defesa ${m.combate?.defesa ?? 0}` };
}

/** A Virtude sozinha de quem escolhe ficar parado: da ficha no PC, do bloco na criatura. */
function paresDeCoragem(ctx: CtxGrid, alvo: any): { chave: string; rotulo: string; soma: number }[] {
  const f = alvo.tipo === 'pc' ? (ctx.fichas[alvo.personagem_id] || {}) : null;
  const m = f ? null : (modeloDaPeca(alvo) || {});
  return opcoesDeFicarParado({ virtudes: (f?.virtues || m?.virtudes || {}) as Record<string, number> });
}

/**
 * Rola um pool do sistema e devolve o total já com o +2 do ímpar e o bônus.
 *
 * `pool` recebe Atributo e Habilidade separados; aqui a soma já chega pronta,
 * então o segundo vai zerado. É a mesma conta da ficha, e é de propósito: o
 * tabuleiro não tem régua própria de dados.
 */
function rolarPool(soma: number, bonus = 0): { total: number; nota: string } {
  const p = pool(soma, 0);
  const r = rolar(p.dados);
  const total = r.total + p.bonus + bonus;
  return {
    total,
    nota: `[${r.dados.join('+') || '0'}]${p.bonus ? ` +${p.bonus}` : ''}${bonus ? ` +${bonus}` : ''} = ${total}`,
  };
}

/** Os Ticks do desvio empurram para frente a próxima ação de quem se moveu. */
async function pagarTicks(ctx: CtxGrid, alvo: any, quantos: number): Promise<void> {
  if (!quantos) return;
  const antes = Number(alvo.tick ?? 0);
  const novo = antes + quantos;
  alvo.tick = novo;
  await ctx.SB.from('combatentes').update({ tick: novo }).eq('id', alvo.id);
}

/**
 * A caixa da saída, aberta antes de cada mordida de efeito que ocupa chão.
 *
 * Devolve o FATOR do dano: 1 inteiro, 0,5 metade, 0 nada. O mestre pode fechar a
 * caixa, e fechar é comer inteiro, que é o que acontece com quem não reage.
 */
async function oferecerSaida(ctx: CtxGrid, ef: EfeitoAtivo, alvo: any): Promise<number> {
  const crus = metrosDeSaida(ctx, ef, alvo);
  if (!isFinite(crus)) {
    await ctx.logar(alvo, `${alvo.nome} não tem para onde sair de ${ef.nome}: come inteiro`, { acao: null });
    return 1;
  }
  const d: Desvio = desvioDaArea(crus);
  const { soma, nota } = desEsqDe(ctx, alvo);
  const p = pool(soma, 0);
  const coragem = paresDeCoragem(ctx, alvo);
  const dado = (s: number, b = 0) => `${Math.floor(s / 2)}d6${s % 2 ? '+2' : ''}${b ? ` +${b}` : ''}`;

  const escolha = await uiEscolher(`Sair da área · ${alvo.nome}`, [
    { valor: 'sair', rotulo: `Tentar sair · ${dado(soma)}`, nota, grupo: 'Tentar sair' },
    { valor: 'sair2', rotulo: `Tentar sair, identificou o efeito · ${dado(soma, 2)}`, nota: '+2 por ter lido o sinal', grupo: 'Tentar sair' },
    { valor: 'sair4', rotulo: `Tentar sair, identificou com Margem · ${dado(soma, 4)}`, nota: '+4 por ter lido o sinal com folga', grupo: 'Tentar sair' },
    ...coragem.map((c) => ({
      valor: `parado:${c.chave}`,
      rotulo: `Ficar parado · ${c.rotulo} · ${dado(c.soma)}`,
      nota: `Dif ${d.difParado}. Passando, aguenta no lugar e come inteiro sem gastar Tick; falhando, o corpo sai sozinho`,
      grupo: 'Ficar parado',
    })),
    { valor: 'inteiro', rotulo: 'Não reage: come o dano inteiro', grupo: 'Nem uma coisa nem outra' },
  ], {
    msg: `${ef.nome} pega ${alvo.nome}. A borda mais próxima está a ${crus.toFixed(1)} m, `
      + `então sair custa ${d.ticks} Tick${d.ticks > 1 ? 's' : ''}, que empurram a próxima ação dele.\n`
      + `Uma jogada só, lida contra os dois patamares: ${d.difMetade} para metade do dano, `
      + `${d.difNada} para dano nenhum. Os Ticks são gastos passando ou falhando.`,
  });

  if (!escolha || escolha === 'inteiro') return 1;

  // Ficar parado: a Virtude sozinha contra metade da Dificuldade da linha
  // "metade", para cima. Passando, aguenta no lugar e ainda come inteiro, porque
  // ficar parado nunca reduz o que a área faz: só evita o risco e o custo de sair.
  if (escolha.startsWith('parado:')) {
    const c = coragem.find((x) => x.chave === escolha.slice(7))!;
    const r = rolarPool(c.soma);
    if (aguentouFicarParado(r.total, d)) {
      await ctx.logar(alvo, `${alvo.nome} ficou parado em ${ef.nome} e aguentou · ${c.rotulo} ${r.nota} vs ${d.difParado}`
        + ' · sofre o dano inteiro, sem gastar Tick', { acao: null });
      return 1;
    }
    await ctx.logar(alvo, `${alvo.nome} não aguentou ficar parado em ${ef.nome} · ${c.rotulo} ${r.nota} vs ${d.difParado}`
      + ' · o corpo sai sozinho, e vira desvio', { acao: null });
  }

  const bonus = escolha === 'sair2' ? 2 : escolha === 'sair4' ? 4 : 0;
  const r = rolarPool(soma, bonus);
  await pagarTicks(ctx, alvo, d.ticks);
  const fator = r.total > d.difNada ? 0 : r.total > d.difMetade ? 0.5 : 1;
  const veredito = fator === 0 ? 'saiu inteiro, sem sofrer nada'
    : fator === 0.5 ? 'saiu pela metade, e sofre metade' : 'não conseguiu sair, e come inteiro';
  await ctx.logar(alvo, `${alvo.nome} tentou sair de ${ef.nome} (${d.metros} m, ${d.ticks} Ticks)`
    + ` · ${r.nota} vs ${d.difMetade}/${d.difNada} · ${veredito}`, { acao: null });
  if (fator === 0) {
    // Ninguém sofreu, mas a mordida ACONTECEU: sem a marca, o mesmo efeito
    // tentaria pegar o alvo de novo na mesma rodada, e a saída viraria um teste
    // que se repete até passar.
    await marcarMordido(ctx, ef, alvo.id, rodadaDoTick(tickAtual(ctx)));
  }
  return fator;
}

/** A mordida de um efeito de chão, com a saída oferecida antes. */
async function morderComSaida(ctx: CtxGrid, ef: EfeitoAtivo, alvo: any, verbo: string): Promise<void> {
  if (!OCUPA_CHAO.has(ef.forma as Forma)) return morder(ctx, ef, alvo, verbo);
  const fator = await oferecerSaida(ctx, ef, alvo);
  if (fator <= 0) return;
  await morder(ctx, ef, alvo, verbo, fator);
}

// ==================================================================== a mordida
/** A absorção do alvo, no tipo que o efeito usa. */
function soakDe(ctx: CtxGrid, c: any, materia: string | null) {
  const r = ctx.resumo[c.id];
  const cd = somarCondicoes((c.condicoes || []).map((k: any) => ({ ...((COND as any)[k.id] || {}), ...k })));
  const chave = materia === 'perfuracao' ? 'perfuracao' : materia === 'corte' ? 'corte' : 'impacto';
  const armadura = materia ? (r?.soak?.[chave] ?? 0) + (cd.soak || 0) : 0;
  return { armadura, natural: 0 };
}

/** Rola o dano do efeito num alvo, desconta o que tem de descontar e grava. */
/**
 * A marca elemental no alvo de um Efeito.
 *
 * A direção sai do CONJURADOR para o alvo quando os dois estão no mapa. Quando
 * não estão (efeito sem dono no tabuleiro, ou dano de zona em quem entrou
 * sozinho), fica em zero: o estouro elemental é radial e não depende de eixo, ao
 * contrário do corte e da lança, então zero não mente sobre nada.
 */
function marcarGolpeElemental(ctx: CtxGrid, ef: EfeitoAtivo, alvo: any): void {
  if (!ehElemental(ef.elemento)) return;
  const t = ctx.tokens[alvo?.id];
  if (!t) return;
  const mg = margemDe(ctx);
  const c = centroHex(t.q, t.r, ctx.raio);
  const p = { x: c.x + mg.x, y: c.y + mg.y };
  const dono = ctx.tokens[ef.conjurador_id || ''];
  let dir = 0;
  if (dono) {
    const d = centroHex(dono.q, dono.r, ctx.raio);
    dir = Math.atan2(p.y - (d.y + mg.y), p.x - (d.x + mg.x));
  }
  baterNoAlvo(camadaDeGolpes(), p, ef.elemento, dir, ctx.raio);
}

async function morder(ctx: CtxGrid, ef: EfeitoAtivo, alvo: any, verbo: string, fator = 1): Promise<void> {
  if (!ef || !alvo) return;
  const rolagem = rolar(ef.dano_dados);
  // A metade do desvio incide no BRUTO, antes da Absorção: quem se jogou para
  // fora pegou menos fogo, e a armadura continua fazendo o serviço dela sobre o
  // que chegou. Arredonda para cima, como o livro manda.
  //
  // +1 POR PONTO DE CENTELHA DO CONJURADOR, SEM LIMITE, em CADA PULSO da Arte
  // (Reforma da Centelha, 28/09/2026, item 3 da Fase 1).
  const centelhaConjurador = ef.conjurador_id ? (ctx.resumo[ef.conjurador_id]?.centelha ?? 0) : 0;
  const bruto = Math.ceil((rolagem.total + (ef.dano_bonus || 0) + centelhaConjurador) * fator);
  const m = modeloDaPeca(alvo) || {};
  const s = soakDe(ctx, alvo, ef.materia);
  const golpe = danoNoAlvo({
    bruto, elemento: ef.elemento, materia: ef.materia,
    soakArmadura: s.armadura, soakNatural: s.natural,
    ...elementosCombate(m),
  });
  // VIDA NEGATIVA ATÉ O LIMITE DA MORTE (item 4, M-21): antes travava em zero.
  const limite = limiteDaMorte(alvo.pv_max, ctx.resumo[alvo.id]?.centelha ?? null) ?? -Infinity;
  const pv = Math.max(limite, (alvo.pv_atual ?? 0) - golpe.liquido);
  const { error } = ctx.gravarDano
    ? await ctx.gravarDano(alvo.id, golpe.liquido, pv)
    : await ctx.SB.from('combatentes').update({ pv_atual: pv }).eq('id', alvo.id);
  if (error) return uiErro('Erro ao aplicar o dano: ' + error.message);
  alvo.pv_atual = pv;
  MORDIDAS += 1;

  await marcarMordido(ctx, ef, alvo.id, rodadaDoTick(tickAtual(ctx)));

  // O estouro na cor do elemento, no corpo de quem levou.
  //
  // Ele sai do MESMO lugar de onde saiu a mordida, e não da conjuração: uma zona
  // de fogo que morde três pessoas em turnos diferentes tem de acender três
  // vezes, cada uma no seu instante. É o que separa "a poça existe" de "a poça
  // pegou você".
  marcarGolpeElemental(ctx, ef, alvo);

  if (ef.condicao) await porCondicao(ctx, alvo, ef.condicao, turnosRestantes(ef, tickAtual(ctx)));
  const est = alvo.pv_max ? ` · ${pv}/${alvo.pv_max} (${tierDe(pv, alvo.pv_max).estado})` : '';
  await ctx.logar(alvo, `${ef.nome} ${verbo} ${alvo.nome}: ${golpe.liquido} de dano`
    + ` [${rolagem.dados.join('+')}${ef.dano_bonus ? `+${ef.dano_bonus}` : ''} · ${golpe.nota}]`
    + (golpe.agravado ? ' · AGRAVADO' : '') + est, { acao: null });
}

/** Dano avulso (colisão do empurrão), pelas mesmas contas. */
async function aplicarDano(ctx: CtxGrid, alvo: any, bruto: number, plano: Plano, motivo: string): Promise<void> {
  if (!alvo) return;
  const g = plano.efeito?.grid;
  const m = modeloDaPeca(alvo) || {};
  const s = soakDe(ctx, alvo, g?.materia || 'impacto');
  const golpe = danoNoAlvo({
    bruto, elemento: plano.arte.grid.elemento, materia: g?.materia || 'impacto',
    soakArmadura: s.armadura, soakNatural: s.natural,
    ...elementosCombate(m),
  });
  // VIDA NEGATIVA ATÉ O LIMITE DA MORTE (item 4, M-21): antes travava em zero.
  const limite = limiteDaMorte(alvo.pv_max, ctx.resumo[alvo.id]?.centelha ?? null) ?? -Infinity;
  const pv = Math.max(limite, (alvo.pv_atual ?? 0) - golpe.liquido);
  if (ctx.gravarDano) await ctx.gravarDano(alvo.id, golpe.liquido, pv);
  else await ctx.SB.from('combatentes').update({ pv_atual: pv }).eq('id', alvo.id);
  alvo.pv_atual = pv;
  await ctx.logar(alvo, `${alvo.nome} sofreu ${golpe.liquido} de dano por ${motivo} [${golpe.nota}]`, { acao: null });
}

/**
 * Cura o alvo de um Efeito, pelo caminho novo (L86a, rodada 55).
 *
 * Ao contrário de `morder`/`aplicarDano`, não escreve cru por `ctx.SB`: chama
 * `ctx.gravarVida`, que já tem o teto de `pv_max` e a campainha. Não herda o
 * bypass do L87 porque não precisa herdar nada, o caminho certo já existe.
 */
async function curarAlvo(ctx: CtxGrid, ef: EfeitoAtivo, alvo: any, quanto: number, verbo: string): Promise<void> {
  if (!ef || !alvo || quanto <= 0) return;
  const { pv, error } = await ctx.gravarVida(alvo.id, quanto);
  if (error) return uiErro('Erro ao curar: ' + error.message);
  alvo.pv_atual = pv;
  await marcarMordido(ctx, ef, alvo.id, rodadaDoTick(tickAtual(ctx)));
  const est = alvo.pv_max ? ` · ${pv}/${alvo.pv_max}` : '';
  await ctx.logar(alvo, `${ef.nome} ${verbo} ${alvo.nome}: ${quanto} PV curado${quanto > 1 ? 's' : ''}${est}`,
    { acao: null });
}

// ======================================================= a marca da mordida
/**
 * PÕE (ou TIRA) UMA CHAVE DO `mordidos` SEM ATROPELAR AS OUTRAS.
 *
 * O `mordidos` é um mapa `{ combatente: rodada }` mais a marca `__a_sair`, e
 * quatro pontos o escrevem. Todos faziam a mesma coisa: `{ ...ef.mordidos,
 * [alvo]: rodada }` a partir da cópia em memória, e mandavam o objeto INTEIRO.
 * É a forma nomeada no L41 · leitura-modificação-escrita de coleção inteira a
 * partir de foto local, em que quem perde não perde a própria escrita, perde a
 * de uma terceira coisa que não estava na foto.
 *
 * E DUAS ABAS ESCREVEM ESTE CAMPO, com um DIÁLOGO HUMANO no meio: a caixa
 * "Efeitos pegando alguém" e a de "Sair da área" esperam a escolha de uma
 * pessoa entre a leitura e a escrita, e a `jogador_muda_efeito` existe desde a
 * migração 22 exatamente para o jogador resolver na aba dele.
 *
 * A CONSEQUÊNCIA, quando a marca se perde, está escrita no `sairDaArea`: o
 * mesmo efeito tenta pegar o alvo de novo na mesma rodada, e a saída vira um
 * teste que se repete até passar. O jogador rola a fuga duas vezes sem entender
 * por quê.
 *
 * O CONSERTO É POR CHAVE E NÃO POR OBJETO, e é o que o torna simples: a
 * intenção de cada um dos quatro pontos é sempre "põe esta chave" ou "tira esta
 * chave", nunca "o mapa passa a ser este". Relendo o valor do banco e aplicando
 * a chave sobre ELE, duas abas que mordem gente diferente se somam em vez de se
 * apagarem · e não é preciso lápide nenhuma, como foi preciso no registro,
 * porque a operação já vem expressa como delta.
 *
 * MAS O DELTA TEM DUAS DIREÇÕES, E SÓ SOBREVIVE AO CANAL QUE ENTENDE AS DUAS.
 * Isto aqui grava DIRETO NA TABELA, e a tabela entende as duas: o cliente monta
 * o objeto e o PostgREST o substitui, então chave que sumiu do objeto sumiu do
 * banco. É por isso que `valor == null` pode ser um `delete` e pronto · e a
 * `A_SAIR` é tirada exatamente assim, uma vez por efeito que sai.
 *
 * O `||` DA MIGRAÇÃO 35 NÃO ENTENDIA "TIRE": ele funde, e chave ausente da carga
 * sobrevivia em vez de sumir. **E o cliente já passava por lá**, o que ninguém
 * viu na hora: na aba do jogador o `ctx.SB` não é o Supabase, é o
 * `sbDoJogador()`, que redireciona toda escrita para as funções do banco. O
 * resultado foi SAÍDA DUPLA em produção · a `A_SAIR` ficava gravada, a aba do
 * mestre lia a marca e resolvia a Arte de novo, com dano recobrado, condição
 * reaplicada e um segundo "saiu" no registro.
 *
 * A MIGRAÇÃO 36 DEU O VOCABULÁRIO DE REMOÇÃO (`tirar_mordidos`), e o portão que
 * guarda isso vive no `validate-data.mjs`, perto do cliente e não do `.sql`:
 * quem for escrever a chamada não vai abrir a migração para conferir se pode.
 *
 * A LIÇÃO, QUE É MAIOR QUE O CASO: ler o ponto de escrita não diz por onde a
 * escrita SAI, quando alguém trocou o cliente por baixo. Ao ver um `SB` que
 * chegou por parâmetro em vez de importado, a pergunta é quem ele é NESTA aba.
 *
 * O LADO DO JOGADOR NÃO TEM CONSERTO DAQUI, e a linha do `else` é o que sobra.
 * Ele carrega os efeitos da `efeito_visao`, e essa view NÃO TRAZ `mordidos`
 * (conferido no esquema de produção: `42703`). Então `ef.mordidos` é `{}` na aba
 * dele SEMPRE, e não há o que reler. O conserto do lado dele é do banco, e está
 * proposto no L43.
 */
async function marcarMordido(ctx: CtxGrid, ef: EfeitoAtivo, chave: string,
                             valor: number | null): Promise<void> {
  let base: Record<string, any> = { ...(ef.mordidos || {}) };
  if (ctx.mestre) {
    const { data } = await ctx.SB.from('arena_efeitos')
      .select('mordidos').eq('id', ef.id).maybeSingle();
    if (data && data.mordidos && typeof data.mordidos === 'object') base = { ...data.mordidos };
  }
  if (valor == null) delete base[chave];
  else base[chave] = valor;
  ef.mordidos = base;
  // O QUE VIAJA DEPENDE DE POR ONDE VIAJA, e foi ler isto errado que custou a
  // saída dupla. Para o MESTRE esta linha é escrita direta na tabela, e o objeto
  // inteiro é o valor da coluna: chave que sumiu do objeto some do banco. Para o
  // JOGADOR o `ctx.SB` NÃO é o Supabase · é o `sbDoJogador()` (grid.astro), que
  // troca este `update` por `jogador_muda_efeito`. Lá o mapa FUNDE, então tirar
  // chave precisa ser DITO. O `tirar_mordidos` não é coluna: é palavra da RPC
  // (migração 36), e por isso só entra no ramo do jogador · mandá-la ao mestre
  // seria coluna inexistente e erro na hora.
  const patch: Record<string, any> = { mordidos: base };
  if (!ctx.mestre && valor == null) patch.tirar_mordidos = [chave];
  await ctx.SB.from('arena_efeitos').update(patch).eq('id', ef.id);
}

// ==================================================== a condição com prazo
/**
 * A CONDIÇÃO COM PRAZO VENCE SOZINHA, E A POSTA À MÃO NÃO VENCE NUNCA.
 *
 * A regra é da mesa (05/09/2026, L38 no `docs/pendencias/L-simulacao-simultaneo.md`), e as duas metades
 * dizem a mesma coisa por lados opostos: a duração é da FICÇÃO, então o motor é
 * dono dela e a derruba quando o prazo chega; a condição que o mestre pôs com a
 * própria mão é DELE, e a régua não calcula por cima do mestre. Ele a pôs, ele
 * a tira. É o mesmo princípio da ficha do lance e do −4 da Investida podendo
 * ser tirado à mão.
 *
 * A PENEIRA É UMA PERGUNTA SÓ: TEM `ate`? Não são dois mecanismos, é um, e o
 * que o torna um é uma propriedade do dado que já existia sem ninguém ter
 * projetado: nada que o mestre põe à mão grava `ate` (o chip do catálogo grava
 * `{ id }`, o formulário caseiro grava nome e números), e nada que grava `ate`
 * foi posto à mão (`porCondicao` aqui, `marcarInvestida` no `grid.astro`). Por
 * isso `porArte` e `auto` não entram na conta: eles dizem QUEM pôs, e quem tira
 * só precisa saber se há prazo.
 *
 * ISSO É FRÁGIL DE UM JEITO ESPECÍFICO, E TEM TRAVA. No dia em que o diálogo do
 * mestre ganhar campo de duração, ele passa a gravar `ate` e esta peneira muda
 * de significado sem que ninguém encoste nela. Duas asserções seguram a porta,
 * e as duas falam no dia em que a feature chegar: o `validate` recusa `ate` no
 * `mesa-condicoes.ts`, e a bancada varre as condições de todas as peças
 * conferindo que nenhuma sem `porArte` e sem `auto` tem `ate`.
 *
 * ELA RODA ANTES DO CORTE DO CHÃO LIMPO, e isso não é descuido. Quem fica
 * grudado é justamente quem põe condição SEM DEIXAR EFEITO PARA TRÁS: o
 * `deslocar` das Artes de empurrão resolve na declaração e sai antes do
 * `gravarEfeito`, então não há linha em `arena_efeitos` para vencer nem
 * `encerrarEfeito` para chamar. Se a varredura ficasse depois do corte, ela não
 * rodaria em nenhuma mesa sem Arte no chão, que é exatamente a mesa em que o
 * empurrão deixa a condição presa.
 *
 * E ELA DIZ O QUE CAIU, uma linha por condição. O conserto é certo e ainda
 * assim é surpresa: cena em andamento vai perder condição que hoje penaliza, e
 * alguém vai ver um número mudar sem ter feito nada. O registro é o que
 * transforma isso em explicação em vez de fantasma.
 */
async function varrerCondicoesVencidas(ctx: CtxGrid, t: number): Promise<void> {
  // Só o mestre escreve em `combatentes`; a tela do jogador leria o mesmo
  // vencimento e apanharia da RLS.
  if (!ctx.mestre) return;
  for (const c of ctx.combs || []) {
    const atuais: any[] = Array.isArray(c.condicoes) ? c.condicoes : [];
    const venceram = atuais.filter((k: any) => k?.ate != null && Number(k.ate) <= t);
    if (!venceram.length) continue;
    const restam = atuais.filter((k: any) => !venceram.includes(k));
    // L87: por `ctx.gravarCondicao`, que avisa sozinho. Antes, esta escrita
    // só chegava a avisar a mesa se `verificarEfeitos` alcançasse um
    // `ctx.repintar()` depois dela, e o `if (!ATIVOS.length) return` logo
    // acima dela na chamadora fazia isso NUNCA acontecer sem Arte ativa no
    // tabuleiro (o caso comum): condição vencia, saía, e nenhum assinante
    // de `combatentes` ficava sabendo. Agora o aviso sai daqui, e não
    // depende mais de quem chamou continuar até o repaint.
    const { error } = await ctx.gravarCondicao(c.id, restam);
    if (error) continue;
    c.condicoes = restam;
    for (const k of venceram) {
      const nome = (COND as any)[k.id]?.nome || k.nome || k.id;
      await ctx.logar(c, `${c.nome}: ${nome} venceu o prazo e saiu (Tick ${k.ate}).`, { acao: null });
    }
  }
}

/**
 * O dano contínuo cobra o que venceu, a cada 6 Ticks contados DA FERIDA.
 *
 * Irmã de `varrerCondicoesVencidas`, e pelo mesmo motivo: o relógio anda, e
 * alguma coisa tem de acontecer sem ninguém clicar. A diferença é que esta
 * tira Vida, então ela é a única varredura do arquivo que mexe em dano, e por
 * isso a conta NÃO mora aqui: ela mora em `danoContinuoDevido`
 * (`mesa-core.ts`), que é pura, é a mesma das duas telas e tem portão próprio.
 *
 * O `pago` é o que a torna idempotente sem depender de quem chama: com a aba
 * Combate e o Grid abertos, as duas varrem o mesmo Tick e a segunda cobra zero.
 *
 * E ELA DIZ O QUE TIROU. Vida que some sozinha é exatamente o que a mesa não
 * consegue explicar depois, e o registro é o que transforma isso em regra
 * visível em vez de fantasma.
 */
async function varrerDanoContinuo(ctx: CtxGrid, t: number): Promise<void> {
  // Só o mestre escreve em `combatentes`; a tela do jogador apanharia da RLS.
  if (!ctx.mestre) return;
  for (const p of danoContinuoDevido(ctx.combs || [], t)) {
    const c = (ctx.combs || []).find((x: any) => x.id === p.cid);
    if (!c) continue;
    // O carimbo primeiro: se a rede cair entre as duas escritas, o pior que
    // acontece é o tique ser cobrado de novo na próxima passada, e não o
    // contrário (cobrar e esquecer que cobrou, que dobraria o dano).
    const { error } = await ctx.gravarCondicao(c.id, p.condicoes);
    if (error) continue;
    c.condicoes = p.condicoes;
    if (p.total <= 0) continue;
    const { pv, error: e2 } = await ctx.gravarVida(c.id, -p.total);
    if (e2) continue;
    c.pv_atual = pv;
    const est = c.pv_max ? ` · ${pv}/${c.pv_max}` : '';
    await ctx.logar(c, `${c.nome} perdeu ${p.total} por condição contínua (Tick ${t})${est}.`, { acao: null });
  }
}

// ============================================================ o relógio anda
/**
 * Passou o tempo: cobra quem está dentro, e tira o que venceu.
 *
 * Chamada depois de qualquer coisa que mexa no relógio ou nas posições. A
 * mordida NÃO é automática: a caixa lista quem está pego e o mestre confirma,
 * que é o mesmo contrato do resto da aba (o acerto e o dano também passam por
 * ele). O que o tabuleiro faz sozinho é lembrar, contar e propor.
 */
export async function verificarEfeitos(ctx: CtxGrid, palco?: HTMLElement): Promise<void> {
  const t = tickAtual(ctx);

  // A repintura ESTREITA, com o `repintar()` cheio como rede: só as camadas que
  // as Artes mexem. Ver o comentário de `repintarEfeitos` em `CtxGrid`.
  const repintarSoEfeitos = () => (ctx.repintarEfeitos ? ctx.repintarEfeitos() : ctx.repintar());

  // 1. o que venceu sai de cena, e leva a condição junto
  for (const ef of ATIVOS.filter((e) => venceu(e, t))) await encerrarEfeito(ctx, ef, 'venceu o prazo');

  // 1.2 · e a condição com prazo vence sozinha, tenha efeito atrás dela ou não.
  // ANTES do corte do chão limpo, de propósito: ver o cabeçalho da função.
  await varrerCondicoesVencidas(ctx, t);

  // 1.3 · e o dano contínuo cobra o que venceu, no relógio de cada ferido.
  // DEPOIS do vencimento, de propósito: a condição que acabou de expirar neste
  // mesmo Tick não cobra mais um tique de saída.
  await varrerDanoContinuo(ctx, t);

  // Chão limpo: não há aura para reposicionar, prazo para contar nem mordida
  // para conferir, e quem chamou já pintou o que mexeu. (Se alguma coisa acabou
  // de vencer, `encerrarEfeito` já passou por `ctx.recarregar()`, que redesenha
  // a tela inteira.) Esta linha é a que corta pela metade o custo de mover uma
  // peça numa mesa sem Arte no chão, que é a mesa da maior parte do tempo.
  if (!ATIVOS.length) return;

  // 1.5 · AS ARTES QUE ACABARAM DE SAIR. O gesto terminou, e o que era promessa
  // vira efeito: o Dardo fere, a Corrente salta, a prisão fecha.
  //
  // A marca sai ANTES da resolução, e de propósito: se a rede cair no meio, o
  // efeito fica no chão sem a mordida, e não morde duas vezes na próxima
  // passada. Entre perder uma mordida e cobrá-la em dobro, a primeira é a que a
  // mesa consegue consertar.
  //
  // E ESTA ESCOLHA É O QUE O `||` DA MIGRAÇÃO 35 DISSOLVE, se algum dia este
  // ponto passar pela `jogador_muda_efeito` antes de ela saber dizer TIRE. A
  // metade barata do par (a mordida perdida) some, sobra só a cara (a cobrada
  // em dobro), e PERMANENTE em vez de transitória: a marca nunca sai, então o
  // efeito ressai a cada passada. **Não é conserto imperfeito: é inverter uma
  // decisão de robustez sem ninguém ter decidido invertê-la.** Por isso o
  // vocabulário de remoção vem ANTES do cliente, e não depois (L42, L43).
  for (const ef of ATIVOS) {
    if (!deveSair(ef) || montando(ef, t)) continue;
    await marcarMordido(ctx, ef, A_SAIR, null);
    // A linha no registro é o que faz a saída ser um acontecimento da mesa, e
    // não uma mudança silenciosa de estado: quem estava vendo o gesto se montar
    // precisa ler que ele terminou.
    await ctx.logar(ef.conjurador_id ? combDe(ctx, ef.conjurador_id) : null,
      `${ef.nome} saiu`, { acao: null });
    await saidaDaArte(ctx, ef);
  }

  // 2. quem está pego e ainda não sofreu a mordida (ou a cura) nesta rodada
  const pendentes: { ef: EfeitoAtivo; alvo: any; cura: number | null }[] = [];
  for (const ef of ATIVOS) {
    // `curaDoEfeito` devolve `null` pro improviso (sem `efeito_id`), pra todo
    // Efeito de cura sem `pontos`/`porNivel` estruturado, e pro que pede
    // `porNivel` sem ter `nivel_arte` na linha (linha velha, cliente velho,
    // ou migração 38 não rodada, tanto faz qual): esta linha não abre a
    // guarda além do que a régua sabe responder.
    const efeitoCatalogo = ef.efeito_id ? EFEITO[ef.efeito_id] || null : null;
    const cura = curaDoEfeito(efeitoCatalogo, ef.nivel_arte);
    if (!ef.dano_dados && !ef.condicao && cura == null) {
      // AVISA, NO MÁXIMO UMA VEZ POR TURNO, quando o Efeito DEVERIA curar por
      // nível e a linha não tem o dado: `SEM_NIVEL_ARTE` reusa o mesmo mapa
      // de `mordidos`/`jaMordido` que já throttla mordida e cura de verdade,
      // não é mordida nenhuma, só o mesmo relógio. Fora da montagem: Arte
      // ainda no gesto não é Arte que falhou em curar, é Arte que ainda não
      // saiu, e avisar aqui seria alarme falso.
      if (!montando(ef, t) && curaPrecisaNivelArte(efeitoCatalogo) && ef.nivel_arte == null
          && !jaMordido(ef, SEM_NIVEL_ARTE, t)) {
        await marcarMordido(ctx, ef, SEM_NIVEL_ARTE, rodadaDoTick(t));
        // O FATO mais a CONFERÊNCIA, nunca o diagnóstico: nulo tem mais de
        // uma causa (linha velha, cliente velho, migração não rodada), e
        // apontar uma aponta a errada para quem já rodou. A linha diz o que
        // sabe (não guarda o nível) e oferece o que conferir, sem afirmar
        // qual das causas foi.
        await ctx.logar(ef.conjurador_id ? combDe(ctx, ef.conjurador_id) : null,
          `${ef.nome} não cura: esta linha não guarda o nível da Arte (confira se a migração 38 rodou)`,
          { acao: null });
      }
      continue;
    }
    // Ainda na mão do conjurador: não queima ninguém. O muro de fogo que sai no
    // Tick 8 não é obstáculo no 5, e cobrar a mordida antes da hora seria dar de
    // graça os Ticks de montagem que a regra existe para cobrar.
    if (montando(ef, t)) continue;
    // OS TRÊS PULADOS NÃO SÃO O MESMO CASO, e a diferença é onde a rodada 59b vai mexer.
    // `ao-tocar` são armas: quem cobra o dano delas é o golpe, não o relógio. `passivo` é
    // pego pelo ramo de condição do `planoDaSaida`, no Tick em que a Arte sai. `armadilha`
    // é o único que ninguém mais pega, e é por isso que os quatro dormem.
    //
    // O QUE JÁ ESTÁ DECIDIDO PARA QUANDO ELE FOR LIGADO (14/09/2026, decisões do humano; o
    // registro em `docs/simulacao/caixa/59-fila-de-aterrissagem.md`):
    //   · vencer sem disparar é SUMIR. Detonar ao fim da Duração é exceção, e só a declaram
    //     `brasa-retardada` e `semente-adormecida`, pelo texto delas. Não há parâmetro de
    //     "tempo combinado" para criar: ele É a Duração comprada.
    //   · "passa" e "tocar" são a MESMA porta. Não há verbo de tocar para construir.
    if (ef.gatilho === 'armadilha' || ef.gatilho === 'passivo' || ef.gatilho === 'ao-tocar') continue;
    const dentro = ef.forma === 'alvo' || ef.forma === 'token'
      ? (ef.alvos || []) : dentroDoEfeito(vigente(ctx, ef), ctx.tokens, escalaM(ctx));
    for (const cid of dentro) {
      if (cid === ef.conjurador_id && ef.forma === 'aura') continue;   // a própria aura não queima o dono
      if (jaMordido(ef, cid, t)) continue;
      const alvo = combDe(ctx, cid);
      if (alvo) pendentes.push({ ef, alvo, cura });
    }
  }
  // Há efeito no chão, mas ninguém novo foi pego. Ainda assim é preciso
  // redesenhar: a aura anda com quem a conjurou, e o fogo e a luz abrem a névoa
  // por onde passam. O que NÃO é preciso é refazer as peças, a fila e o
  // registro, que ninguém tocou.
  if (!pendentes.length) { repintarSoEfeitos(); return; }

  const escolha = await uiEscolher('Efeitos pegando alguém', [
    ...pendentes.map((p, i) => ({
      valor: String(i),
      rotulo: `${p.alvo.nome} · ${p.ef.nome}`,
      nota: [p.ef.dano_dados ? `${p.ef.dano_dados}d6` : '',
        p.cura != null ? `+${p.cura} PV` : '',
        (() => {
          const condId = p.ef.condicao || p.ef.condicaoAparente;
          return condId && CONDICAO[condId] ? CONDICAO[condId].nome : '';
        })(),
        `${turnosRestantes(p.ef, t)} turnos`].filter(Boolean).join(' · '),
      // A cura sob "Confirmar a mordida" leria ao contrário do que é (L86a,
      // rodada 55): o rótulo do grupo segue o tipo do item, não um rótulo só.
      // A ORDEM AQUI TEM DE SER A MESMA da resolução, dois blocos abaixo
      // (`dano_dados` primeiro, `condicao` depois, `cura` por último): um
      // Efeito com dano E cura ao mesmo tempo (o `dreno`, L86b, "1 PV a cada
      // 2 de dano que passar") resolve como dano, e o rótulo tem de prometer
      // a mesma coisa que a resolução faz, não a outra.
      grupo: p.ef.dano_dados || p.ef.condicao ? 'Confirmar a mordida' : 'Confirmar a cura',
    })),
    // Sem `grupo`: sai numa linha própria, antes do catálogo (`ui-dialog.ts`,
    // `opcoesHTML`), porque "resolver todos" é ação sobre a lista inteira, e a
    // lista pode ser só mordida, só cura, ou as duas ao mesmo tempo.
    { valor: '__todos', rotulo: 'Resolver todos de uma vez' },
  ], { msg: 'Cada criatura recebe um mesmo efeito no máximo uma vez por turno.' });

  // Fechou a caixa sem cobrar nada: mesma história do caso acima.
  if (!escolha) { repintarSoEfeitos(); return; }
  const alvos = escolha === '__todos' ? pendentes : [pendentes[Number(escolha)]];
  for (const p of alvos) {
    if (p.ef.dano_dados) await morderComSaida(ctx, p.ef, p.alvo, 'pegou');
    else if (p.ef.condicao) {
      await porCondicao(ctx, p.alvo, p.ef.condicao, turnosRestantes(p.ef, t));
      await marcarMordido(ctx, p.ef, p.alvo.id, rodadaDoTick(t));
      await ctx.logar(p.alvo, `${p.ef.nome} pegou ${p.alvo.nome}: ${CONDICAO[p.ef.condicao]?.nome || p.ef.condicao}`,
        { acao: null });
    } else if (p.cura != null) {
      await curarAlvo(ctx, p.ef, p.alvo, p.cura, 'curou');
    }
  }
  ctx.repintar();
}

/**
 * CORRIGIR UM EFEITO JÁ POSTO: duração, alvos, posição, nome, nota e oculto.
 *
 * O SEGUNDO CONTROLE, e por que ele faltava. Até aqui um efeito no chão tinha
 * exatamente UM, o `✕` destrutivo. Mudar qualquer coisa era apagar e conjurar de
 * novo, e conjurar de novo debita Mana (`gastarMana`, no `finally` da
 * `conjurar`): o cone que saiu 15° torto cobrava do personagem uma SEGUNDA
 * conjuração que ele nunca fez. Isso não era preço decidido, era o troco de não
 * haver como corrigir.
 *
 * A LINHA QUE ESTA FUNÇÃO NÃO ATRAVESSA, e ela é a regra e não a implementação:
 *
 *   ONDE A MESA CORRIGE O PRÓPRIO REGISTRO, NÃO COBRA.
 *   ONDE A MESA MUDA O QUE ACONTECEU NA FICÇÃO, COBRA.
 *
 * Corrigir é de graça porque **não é ficção**: é a mesa arrumando o que ela
 * mesma escreveu. Mudar o que a ficção fez custa reconjurar, que é o preço que
 * a régua já tem para o ato. E não há terceira coisa · reapontar uma Arte posta
 * por menos do que custa conjurá-la seria regra nova, com número, e a régua não
 * a tem. A frase está escrita aqui de propósito: sem ela, "a correção é de
 * graça" fica sem chão e o terceiro preço volta como pedido daqui a um mês.
 *
 * Por isso aqui NÃO se chama `gastarMana` nem `declararTempo`, e o registro
 * diz "corrigiu", nunca "conjurou": a mesa lê a diferença na linha do log.
 *
 * E POR ISSO TAMBÉM NÃO SE MEXE EM TAMANHO. `recolocarFigura` move e gira, e
 * preserva raio, comprimento, largura, abertura e curvatura, que saíram do plano
 * comprado. O plano não sobrevive à gravação (o banco guarda a figura pronta),
 * então redimensionar aqui seria inventar uma conjuração diferente da que foi
 * paga.
 *
 * Só o mestre, como o `✕`: a RLS de `arena_efeitos` dá escrita a `eh_mestre`, e
 * o RPC do jogador (`jogador_muda_efeito`, migração 22) aceita duas chaves só,
 * `mordidos` e `ate_tick`.
 */
export async function mudarEfeito(ctx: CtxGrid, ef: EfeitoAtivo, palco: HTMLElement): Promise<void> {
  if (!ctx.mestre) return;
  const t = tickAtual(ctx);
  // A ÂNCORA DA CONTAGEM é a mesma que a lista mostra: quem já caiu conta de
  // agora, quem ainda está sendo montado conta de quando cair. Sem isso,
  // corrigir a duração de uma Arte em montagem comeria os Ticks do gesto.
  const base = Math.max(t, ef.desde_tick ?? 0);
  const grudaEmPeca = ef.forma === 'alvo' || ef.forma === 'token';
  const fig = ef.figura || null;
  const podeRecolocar = !!fig && fig.tipo !== 'arena' && fig.tipo !== 'ponto' && ef.forma !== 'aura';

  const d = await abrirMudarEfeito(`Corrigir ${ef.nome}`, {
    nome: ef.nome,
    turnos: Math.max(1, Math.ceil((ef.ate_tick - base) / TICKS_POR_TURNO)),
    oculto: !!ef.oculto,
    nota: ef.nota || '',
    alvos: ef.alvos || [],
    recolocar: false,
  }, {
    podeRecolocar,
    // A peça invocada anda com o efeito que a trouxe: trocar o alvo de um
    // `token` desligaria a invocação da linha que a sustenta. Só `alvo` escolhe.
    pecas: ef.forma === 'alvo'
      ? ctx.combs.filter((c: any) => ctx.tokens[c.id]).map((c: any) => ({ id: c.id, nome: c.nome }))
      : undefined,
    montando: montando(ef, t) ? (ef.desde_tick ?? 0) - t : 0,
  });
  if (!d) return;

  const mudou: string[] = [];
  const patch: Record<string, any> = {};
  if (d.nome !== ef.nome) { patch.nome = d.nome; mudou.push(`nome para "${d.nome}"`); }
  if (d.oculto !== !!ef.oculto) { patch.oculto = d.oculto; mudou.push(d.oculto ? 'escondido' : 'revelado'); }
  if ((d.nota || '') !== (ef.nota || '')) patch.nota = d.nota || null;
  const ateNovo = base + Math.max(1, d.turnos) * TICKS_POR_TURNO;
  if (ateNovo !== ef.ate_tick) {
    patch.ate_tick = ateNovo;
    mudou.push(`duração para ${rotuloDuracao(d.turnos)}`);
  }
  const alvosAntes = ef.alvos || [];
  const trocouAlvo = ef.forma === 'alvo'
    && (d.alvos.length !== alvosAntes.length || d.alvos.some((id) => !alvosAntes.includes(id)));
  if (trocouAlvo) {
    patch.alvos = d.alvos;
    mudou.push(`agora em ${d.alvos.map((id) => combDe(ctx, id)?.nome).filter(Boolean).join(', ') || 'ninguém'}`);
  }

  // A MIRA VEM DEPOIS DA CAIXA, e não dentro dela: o mapa está atrás do diálogo,
  // e só há o que apontar com a caixa fechada. Cancelar a mira mantém o resto.
  if (d.recolocar && fig) {
    const temDirecao = fig.tipo !== 'circulo';
    const onde = await escolherNoMapa(ctx, palco, (h, ev) => {
      const e = encaixeDoPonteiro(ctx, ev, h);
      return caminhoDaFigura(recolocarFigura(fig, e, fig.dir), quadro(ctx)) + marcaEncaixe(ctx, e);
    }, `Onde ${d.nome} fica · centro ou vértice · Esc mantém onde está`);
    if (onde) {
      const anc = encaixeDoPonteiro(ctx, onde.ev, onde.hex);
      let dir = fig.dir;
      if (temDirecao) {
        const girou = await escolherNoMapa(ctx, palco, (h, ev) =>
          caminhoDaFigura(recolocarFigura(fig, anc, direcaoAoPonteiro(ctx, anc, ev)), quadro(ctx))
          + marcaEncaixe(ctx, anc),
          `Gire ${d.nome} e clique · Esc mantém a direção`);
        if (girou) dir = direcaoAoPonteiro(ctx, anc, girou.ev);
      }
      const nova = recolocarFigura(fig, anc, dir);
      patch.figura = nova;
      patch.hexes = hexesDaFigura(nova, escalaM(ctx), ctx.arena.cols, ctx.arena.rows)
        .map((h) => ({ q: h.q, r: h.r }));
      patch.centro = { q: nova.q, r: nova.r };
      mudou.push(`movido para ${nomeHex(nova.q, nova.r)}`);
    }
  }

  if (!Object.keys(patch).length) return;
  const { error } = await ctx.SB.from('arena_efeitos').update(patch).eq('id', ef.id);
  if (error) return uiErro('Não deu para corrigir o efeito: ' + error.message);
  Object.assign(ef, patch);

  // A CONDIÇÃO SEGUE OS ALVOS. Sem isto, tirar alguém de uma Marca deixaria nele
  // a condição que a Marca pôs, e ela só sairia quando o efeito acabasse: o
  // mesmo buraco que a `encerrarEfeito` fecha do outro lado.
  if (trocouAlvo && ef.condicao) {
    for (const id of alvosAntes) {
      if (!d.alvos.includes(id)) await tirarCondicao(ctx, combDe(ctx, id), ef.condicao);
    }
    if (!deveSair(ef)) {
      for (const id of d.alvos) {
        if (!alvosAntes.includes(id)) await porCondicao(ctx, combDe(ctx, id), ef.condicao, d.turnos);
      }
    }
  }

  const c = ef.conjurador_id ? combDe(ctx, ef.conjurador_id) : null;
  // "CORRIGIU", e a palavra é a regra: quem lê o log tem de conseguir separar a
  // correção do registro de uma conjuração nova, que é o que custa Mana.
  await ctx.logar(c, `${ef.nome}: corrigiu ${mudou.join(' · ') || 'a ficha do efeito'} (sem custo)`,
    { acao: null });
  await ctx.recarregar();
}

/** Tira o efeito do tabuleiro: a linha, a condição que ele pôs e a peça invocada. */
export async function encerrarEfeito(ctx: CtxGrid, ef: EfeitoAtivo, motivo: string): Promise<void> {
  if (ef.condicao) {
    const quem = ef.forma === 'alvo' || ef.forma === 'token'
      ? (ef.alvos || []) : dentroDoEfeito(vigente(ctx, ef), ctx.tokens, escalaM(ctx));
    for (const cid of quem) await tirarCondicao(ctx, combDe(ctx, cid), ef.condicao);
  }
  // A peça invocada some com o efeito que a trouxe.
  if (ef.forma === 'token') {
    for (const cid of ef.alvos || []) {
      await ctx.SB.from('combatentes').update({ ativo: false }).eq('id', cid);
    }
  }
  await ctx.SB.from('arena_efeitos').delete().eq('id', ef.id);
  ATIVOS = ATIVOS.filter((e) => e.id !== ef.id);
  const c = ef.conjurador_id ? combDe(ctx, ef.conjurador_id) : null;
  await ctx.logar(c, `${ef.nome} acabou (${motivo})`, { acao: null });
  await ctx.recarregar();
}

// ============================================================ o botão e o dial
/**
 * Liga o botão dos efeitos e o painel de ajuste.
 *
 * O botão troca de ícone (✦ ligado, ✧ desligado) porque é o estado que a pessoa
 * procura de relance. O ⚙ abre um painel pequeno com o que dá para regular; cada
 * mexida repinta na hora, senão ajustar opacidade viraria adivinhação.
 */
export function ligarBotaoFx(ctx: () => CtxGrid, botao: HTMLElement, engrenagem: HTMLElement): void {
  // O botão é ícone + palavra em spans separados (a barra da arena precisa poder
  // esconder a palavra e ficar só com o ícone). Escrever o `textContent` do
  // botão apagaria os dois; só a estrela muda de estado. O caminho de baixo é
  // para quem ainda chamar isto com um botão de texto corrido.
  const pinta = () => {
    const estrela = FX.ligado ? '✦' : '✧';
    const icone = botao.querySelector('.gb-i');
    if (icone) icone.textContent = estrela;
    else botao.textContent = `${estrela} efeitos`;
    botao.classList.toggle('desligado', !FX.ligado);
    botao.title = FX.ligado
      ? 'Efeitos elementais ligados · clique para desligar'
      : 'Efeitos elementais desligados · clique para ligar';
    engrenagem.hidden = !FX.ligado;
  };
  pinta();
  botao.onclick = () => { definirFx({ ligado: !FX.ligado }); pinta(); ctx().repintar(); };
  engrenagem.onclick = () => abrirAjustesFx(() => { pinta(); ctx().repintar(); });
}

function abrirAjustesFx(mudou: () => void): void {
  const { corpo, fechar } = uiPainel('Efeitos elementais', { classe: 'ui-dlg-arte' });
  const barra = (chave: keyof Ajustes, rotulo: string, nota: string, passo = 1) => {
    const l = (LIMITES as any)[chave];
    return `<label class="ag-f ag-f-full"><span>${rotulo} <b data-v="${chave}">${FX[chave]}</b>${
      chave === 'particulas' ? '' : chave === 'velocidade' ? '%' : '%'}</span>
      <input type="range" data-fx="${chave}" min="${l.min}" max="${l.max}" step="${passo}"
        value="${FX[chave]}" />
      <small class="ag-nota">${nota}</small></label>`;
  };
  corpo.innerHTML = `
    <p class="ag-nota">Só as oito Artes elementais têm efeito. As universais ficam com a figura
      lisa: não há um "como isso é" acordado para elas, e inventar seria pior do que não ter.</p>
    ${barra('opacidade', 'Opacidade do miolo', 'Quanto o elemento cobre o mapa por baixo dele.')}
    ${barra('particulas', 'Partículas', 'Brasas, faíscas, bolhas. Zero deixa só a textura e a borda.')}
    ${barra('velocidade', 'Ritmo', 'A velocidade do laço. 100% é o desenhado.', 5)}
    <div class="ag-acoes">
      <button type="button" class="btn" id="fx-padrao">Voltar ao padrão</button>
      <button type="button" class="btn primary" id="fx-ok">Pronto</button>
    </div>`;
  const sincroniza = () => {
    corpo.querySelectorAll<HTMLElement>('[data-v]').forEach((b) => {
      b.textContent = String(FX[b.dataset.v as keyof Ajustes]);
    });
    corpo.querySelectorAll<HTMLInputElement>('[data-fx]').forEach((i) => {
      i.value = String(FX[i.dataset.fx as keyof Ajustes]);
    });
  };
  corpo.querySelectorAll<HTMLInputElement>('[data-fx]').forEach((i) => {
    i.oninput = () => {
      definirFx({ [i.dataset.fx!]: Number(i.value) } as Partial<Ajustes>);
      sincroniza(); mudou();
    };
  });
  (corpo.querySelector('#fx-padrao') as HTMLElement).onclick = () => {
    definirFx({ ...AJUSTES_PADRAO, ligado: FX.ligado }); sincroniza(); mudou();
  };
  (corpo.querySelector('#fx-ok') as HTMLElement).onclick = fechar;
}

// ==================================================================== o + NPC
/** O botão + NPC, agora com ficha avançada. */
export async function novoNPC(ctx: CtxGrid): Promise<void> {
  if (!ctx.enc) return uiErro('Não há combate em andamento. O tabuleiro puxa quem está no encontro ativo.');
  // QUEM CHEGA ENTRA NO RELÓGIO DA CENA, e não no Tick 0. O molde vazio nasce
  // com zero, e no meio de uma luta isso é pior do que parece: o relógio da cena
  // é o MENOR Tick de quem está de pé, então o recém-chegado puxava a cena
  // inteira de volta para o Tick 0 e agia antes de todo mundo. É o mesmo que a
  // invocação já faz, e pelo mesmo motivo.
  const d = await abrirNPC('NPC da cena', { tick: tickAtual(ctx) }, {
    msg: 'Vale só para este combate: não entra no compêndio nem no bestiário.',
  });
  if (!d) return;
  const { error } = await ctx.SB.from('combatentes').insert({
    encontro_id: ctx.enc.id, tipo: 'custom', nome: d.nome,
    pv_max: d.pv, pv_atual: d.pv, tick: d.tick, iniciativa: 0,
    grupo: d.grupo, oculto: d.oculto, condicoes: [], notas: d.notas,
    monstro_id: d.monstro_id, energia_max: d.energia || null, energia_atual: d.energia || null,
    dados: {
      arma: d.arma, ataque: d.ataque, dano: d.dano,
      defesa: d.defesa, defesaSocial: d.defesaSocial, defesaMental: d.defesaMental,
      soak: d.soak, resistPerf: d.resistPerf, velocidade: d.velocidade,
    },
  });
  if (error) return uiErro('Erro: ' + error.message);
  await ctx.recarregar();
}
