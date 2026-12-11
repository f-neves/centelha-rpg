// Um Supabase de mentira, para a mesa poder ser testada.
//
// O PROBLEMA
// As nove abas da mesa exigem conta, mesa e permissão antes de desenharem uma
// linha, e é por isso que a aba mais complexa do projeto (o Grid, com 4.700
// linhas) não tinha um único teste automatizado. O smoke do navegador cobria
// o livro e a ficha; o tabuleiro, ninguém.
//
// A SAÍDA
// `astro.bancada.mjs` troca `@supabase/supabase-js` por este arquivo. O cliente
// devolvido tem a mesma cara do de verdade, responde com uma cena montada na
// hora, e ANOTA toda consulta em `window.__SB.log`. Com isso dá para:
//
//   · abrir /mesa/grid sem login e sem tocar no banco de produção;
//   · montar cenas do tamanho que se quiser (?bench=30&cols=40&rows=30&nevoa=1);
//   · contar as idas ao banco por ação, que é como se enxerga um N+1.
//
// O que ele NÃO é: uma imitação fiel do Postgres. Não há RLS, não há view, não
// há erro. Ele serve para provar que a TELA funciona; o que o banco decide se
// prova no banco.
//
// Toda consulta desconhecida devolve lista vazia, e não erro, de propósito: assim
// a página segue o caminho normal em vez do caminho de "rode a migração".

// Os Efeitos do jogo, para a ficha de mentira poder comprar todos.
import EFEITOS_D from '../src/data/efeitos.json';
// O ELENCO DO ESPELHO DE MOTOR. As peças da cena de espelho saem da MESMA
// linha de código que as do harness (`scripts/sim/elenco.mjs`), porque comparar
// duas cenas montadas de dois lugares não prova nada sobre o laço: prova que eu
// montei duas cenas diferentes. A régua entra por parâmetro, e é por isso que o
// mesmo arquivo roda no Node e aqui.
import { montarArquetipo, iniciativaDaPeca, tabuleiroDe } from './sim/elenco.mjs';
import { resumoCombatePC } from '../src/lib/combate-resumo';
import { numerosPersonagem } from '../src/lib/motor';
// A NÉVOA DO MOCK USA AS FUNÇÕES DE VERDADE. Reimplementá-las aqui faria a
// bancada concordar consigo mesma, que é a falha que este arquivo existe para
// não ter: `token_visao` era cópia da escrita e o jogador recebia tudo.
import { distanciaHex, vizinhos, dentro } from '../src/lib/hex';
import { montando, venceu } from '../src/lib/artes-grid';
import { armaDoCatalogo, classeDeTempo, velocidadeDaArma, ticksDeEntrada } from '../src/lib/combate-tempo';
import { resumoFicha, resumoParaBanco } from '../src/lib/mesa-ficha';
// A `combate_visao` da migração 27, traduzida uma vez só e conferida contra a
// migração pelo `test-visao.mjs`. Ver o cabeçalho daquele arquivo.
import { combateParaJogador } from './visao-combate.mjs';
import { MESA_BANCADA } from './bancada.mjs';
// A FICHA DE FIXAÇÃO, para a cena de bandeiras montar um PC com Adaga: é a
// mesma base do `dano-por-tipo.mjs`, e não uma ficha nova — duas fichas de PC
// de mentira, cada uma com seus próprios números, é a mesma forma do defeito
// que a régua duplicada em `folhaDaAcao` documenta (`CATALOGO.md`).
import KAEL from './fixtures/kael.json';

const P = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
const N_COMB = parseInt(P.get('bench') || '12', 10);

// A CENA DO ESPELHO DE MOTOR: `?cena=espelho&arqa=&arqb=&n=&dist=`.
//
// A bancada padrão monta doze peças em posições fixas, e o espelho não pode
// usá-la: ele compara o laço headless com esta página Tick a Tick, e para isso
// os dois têm de rodar A MESMA CENA. Aqui as peças, o mapa e a distância
// inicial vêm de uma célula da bateria, montada pelo mesmo `elenco.mjs`.
//
// O lado `a` entra como PC e o lado `b` como criatura porque é assim que a mesa
// sabe quem é inimigo de quem (`inimigosDe` compara `tipo`, e não grupo). Os
// números dos dois saem do mesmo arquétipo, então o rótulo não muda jogo nenhum.
const ESPELHO = P.get('cena') === 'espelho'
  ? (() => {
    const n = Math.max(1, parseInt(P.get('n') || '1', 10));
    const dist = Math.max(1, parseInt(P.get('dist') || '18', 10));
    // O TABULEIRO SAI DA MESMA FUNÇÃO do harness: o eixo E12 tem dois níveis, e
    // uma cena de espelho montada com outro mapa compararia dois tabuleiros.
    const tab = tabuleiroDe(P.get('mapa') || 'apertado', n, dist);
    // A SEMENTE DA BATALHA entra na iniciativa, e o espelho já a manda na URL
    // (`&semente=`). Sem ela os dois lados continuariam concordando, mas
    // concordando no valor errado: o mesmo desempate em toda batalha.
    const sem = parseInt(P.get('semente') || '0', 10) || 0;
    return { arq: [P.get('arqa') || 'escudeiro', P.get('arqb') || 'montanteiro'], n, dist, tab, sem };
  })()
  : null;

// A CENA DO GOLPE NO CAÍDO: `?cena=caido[&longe=1]`.
//
// Três peças e uma agenda montada à mão, para o caminho HUMANO da regra do
// golpe no caído (`regras.json`, `combate.simultaneo.golpeNoCaido`) ter teste.
// O robô redireciona sozinho e o espelho cobre esse lado; a caixa de escolha do
// mestre não tinha um único clique de teste, e ela foi para produção junto com
// a regra.
//
//   `a0` · quem golpeia, PC e NÃO automático (é o mestre que escolhe)
//   `b0` · o alvo declarado, com Vida ZERO desde antes do Tick
//   `b1` · o outro inimigo, de pé, ao alcance (ou longe, com `?longe=1`)
const CAIDO = P.get('cena') === 'caido';
const CAIDO_LONGE = P.get('longe') === '1';

// A CENA DAS BANDEIRAS: `?cena=bandeiras`.
//
// Ver o bloco `if (BANDEIRAS)` mais abaixo para o porquê de cada peça.
const BANDEIRAS = P.get('cena') === 'bandeiras';

// A CENA DO CORPO A CORPO DE BORDA: `?cena=corpoacorpo` (docs/pendencias/L-simulacao-simultaneo.md L67,
// decidido em 10/09/2026). Ver o bloco `if (CORPOACORPO)` mais abaixo.
const CORPOACORPO = P.get('cena') === 'corpoacorpo';

// A CENA DO FORA DA VEZ: `?cena=foradavez` (docs/pendencias/L-simulacao-simultaneo.md L68, decidido em
// 10/09/2026). Ver o bloco `if (FORADAVEZ)` mais abaixo.
const FORADAVEZ = P.get('cena') === 'foradavez';

// A CENA DA OCUPAÇÃO: `?cena=ocupacao` (L70, rodada 49). Ver o bloco
// `if (OCUPACAO)` mais abaixo.
const OCUPACAO = P.get('cena') === 'ocupacao';

// A CENA DO CAÍDO NA FILA: `?cena=caidofila` (L84, rodada 50). Ver o bloco
// `if (CAIDOFILA)` mais abaixo.
const CAIDOFILA = P.get('cena') === 'caidofila';

// A CENA DO LEVANTAR: `?cena=levantar` (L84, rodada 50). Ver o bloco
// `if (LEVANTAR)` mais abaixo.
const LEVANTAR = P.get('cena') === 'levantar';

// A CENA DO DETECTOR DE OCUPAÇÃO: `?cena=ocupacaodetector` (L88, rodada 52).
// Ver o bloco `if (OCUPACAODETECTOR)` mais abaixo.
const OCUPACAODETECTOR = P.get('cena') === 'ocupacaodetector';

// A CENA DO PASSO AUTOMÁTICO CERCADO: `?cena=passocolossal` (L93, rodada
// 53). Ver o bloco `if (PASSOCOLOSSAL)` mais abaixo.
const PASSOCOLOSSAL = P.get('cena') === 'passocolossal';

// A CENA DO INTERPOR: `?cena=interpor[&fase=preparo|recuperacao]` (L34 §6,
// rodada 15/16/17).
//
// Ver o bloco `if (INTERPOR)` mais abaixo para o porquê de cada peça.
const INTERPOR = P.get('cena') === 'interpor';
/**
 * QUAL PORTA o interpositor testa: `preparo` (padrão, `✋ Abortar`) ou
 * `recuperacao` (`⏱ Agir fora da vez`). Muda só o `interp`: `atk` e `alvo`
 * são os mesmos nos dois casos, porque o que muda entre as portas é QUEM
 * declara e QUANDO, não o golpe que cai nem quem ele mira.
 */
const INTERPOR_FASE = P.get('fase') === 'recuperacao' ? 'recuperacao' : 'preparo';

const COLS = ESPELHO ? ESPELHO.tab.cols : CAIDO ? 14 : BANDEIRAS ? 12 : CORPOACORPO ? 20
  : FORADAVEZ ? 16 : OCUPACAO ? 16 : CAIDOFILA ? 12 : LEVANTAR ? 16 : OCUPACAODETECTOR ? 16
  : PASSOCOLOSSAL ? 20
  : INTERPOR ? 10 : parseInt(P.get('cols') || '24', 10);
const ROWS = ESPELHO ? ESPELHO.tab.rows : CAIDO ? 8 : BANDEIRAS ? 16 : CORPOACORPO ? 18
  : FORADAVEZ ? 12 : OCUPACAO ? 12 : CAIDOFILA ? 8 : LEVANTAR ? 10 : OCUPACAODETECTOR ? 10
  : PASSOCOLOSSAL ? 18
  : INTERPOR ? 8 : parseInt(P.get('rows') || '16', 10);
const NEVOA = P.get('nevoa') === '1';
/**
 * `?sombra=1`: DUAS zonas que não acendem o chão, para a névoa poder escondê-las.
 *
 * A brasa não serve para provar o corte de CASA da migração 32: ela é de fogo, e
 * fogo abre o escuro em volta de si pela `casa_clara`. Uma zona que se ilumina
 * sozinha nunca está no escuro, e um teste feito com ela mediria a luz do fogo
 * achando que mediu a parede.
 *
 * Então duas de `sombra`, que não acende nada:
 *   · `ef-sombra-meia`  · um hexágono em cima do primeiro PC (claro) e outro
 *     longe (escuro). O jogador tem de recebê-la com UM hexágono, e não dois.
 *   · `ef-sombra-toda`  · os dois longe. Não pode chegar ao navegador dele.
 * A segunda é a asserção negativa, e a primeira é a gêmea que a faz valer: sem
 * ela, "não chegou nada" passaria com a cena não montada.
 */
const SOMBRA = P.get('sombra') === '1';
/**
 * A BRASA DA BANCADA: um efeito de fogo numa casa escura, a N Ticks de cair.
 *
 * `?brasa=5` põe a Arte em montagem (cai daqui a cinco Ticks); `?brasa=0` põe a
 * mesma Arte já caída. É o par que prova a regra do vazamento de 04/09: fogo
 * agendado não abre o escuro, fogo caído abre. Sem parâmetro, não há brasa.
 *
 * Um parâmetro e não uma escrita pela página: assim a cena sai do MOCK, que é a
 * fonte de verdade da bancada, e o teste só compara o que a tela desenhou.
 */
const BRASA = P.has('brasa') ? Math.max(0, parseInt(P.get('brasa') || '0', 10) || 0) : null;
/**
 * O TICK EM QUE A CENA ESTÁ. Zero por padrão, que é onde ela sempre esteve.
 *
 * Ele existe porque a cena parada no Tick 0 não distingue duas coisas: uma Arte
 * com `desde_tick` 0 (já caída) e um relógio que **não chegou** ao jogador.
 * Enquanto a bancada só sabia abrir cenas no Tick 0, "o jogador vê o fogo que
 * caiu" passava mesmo com o relógio dele quebrado, porque zero era a resposta
 * certa por acaso.
 *
 * Com `?tick=5&brasa=3` a Arte caiu dois Ticks atrás e a névoa do jogador tem
 * de estar aberta: se o relógio dele não chegar, ele lê Tick 0, acha que a Arte
 * ainda está sendo montada e mantém o escuro. É a asserção que falsifica o
 * conserto do `encontro_visao` na migração 31.
 */
const TICK_CENA = Math.max(0, parseInt(P.get('tick') || '0', 10) || 0);
const POSTOS = parseInt(P.get('postos') || String(N_COMB), 10);
// O sistema de tempo da mesa de bancada. `pgr` de propósito: é o caminho novo,
// e o que o smoke precisa exercitar. `?tempo=normal` volta ao de sempre.
const TEMPO = P.get('tempo') === 'normal' ? 'normal'
  : P.get('tempo') === 'simultaneo' ? 'simultaneo' : 'pgr';
// O GOLPE ADIADO, que na mesa de verdade nasce desligado. Aqui ele é um knob:
// `?adiado=1` liga a chave, e é assim que o smoke consegue exercitar o caminho
// novo sem que a bancada padrão deixe de medir o caminho de sempre.
const ADIADO = P.get('adiado') === '1';
/**
 * O QUANTO A FILA DO NORMAL/P-G-R JÁ ANDOU, em Ticks.
 *
 * Por padrão a bancada nasce com o relógio da fila em zero (`tickDaVez`,
 * `golpeMaisCedo`), e zero é o mesmo número que um relógio quebrado
 * devolveria por engano (`c.tick ?? 0`, `?? 0` de novo em `golpeMaisCedo`):
 * uma cena presa no Tick 0 não separa "chegou certo" de "não chegou". No
 * Simultâneo já existe `?tick=`, que anda a ARENA (`encontros.tick_atual`);
 * este é o irmão para os outros dois sistemas, e anda a FILA (o `tick` e os
 * `golpes`/`livre` de cada peça), deliberadamente por um parâmetro
 * separado: os dois relógios não são o mesmo número em sistema nenhum, e
 * misturá-los quebraria a prova do Simultâneo (`combate.astro`) que já usa
 * `?tick=` sozinho com a fila parada de propósito.
 */
const DESLOCA_FILA = Math.max(0, parseInt(P.get('deslocafila') || '0', 10) || 0);
/**
 * `?lembranca=1` SIMULA a migração 33, que NÃO RODOU em produção: liga uma
 * criatura extra (`c-lembr`), sem token corrente (já não está visível), com
 * uma entrada em `nevoa.vistos` presa no instante em que foi vista pela
 * última vez (Vida 15/20 congelada) enquanto a Vida ATUAL dela já é outra
 * (3/20), para a tela ter o que separar: o que ela desenha (a lembrança) do
 * que é agora (a linha crua, que só o mestre vê).
 *
 * DESLIGADO POR PADRÃO, DE PROPÓSITO: sem o knob, `ARENAS[0].nevoa` continua
 * sem a chave `vistos`, e `token_visao`/`combate_visao` continuam byte a
 * byte como antes desta rodada: é o que mantém `test-visao.mjs` (pinado na
 * migração 27, a que está em produção) verde sem mudar nada nele.
 */
const LEMBRANCA = P.get('lembranca') === '1';
// DE QUE CADEIRA SE OLHA. `?papel=jogador` tira o mestre do lugar e devolve a
// mesa como ela chega para quem só tem um personagem: sem os botões do relógio,
// sem o menu que mexe na cena, e com a `acao` alheia MASCARADA como a
// `combate_visao` da migração 27 a mascara (o tempo é público, a intenção não).
// Sem isto não havia como olhar a tela do jogador: a bancada sempre foi mestre,
// e metade do desenho novo do tempo é justamente o que ele vê.
const PAPEL = P.get('papel') === 'jogador' ? 'jogador' : 'mestre';
// EXTRAS DA COLETA, em TRES EIXOS INDEPENDENTES.
//
// `?extras=vida`, `?extras=cond`, `?extras=arm`, ou os tres separados por
// virgula. `?extras=1` continua ligando os tres, para nao quebrar quem ja o usa.
//
// A primeira versao era uma chave so, e isso era um defeito de metodo e nao de
// codigo: os tres eixos variavam JUNTOS, entao nao havia um unico lance com
// armadura e sem condicao. A `defesaEfetiva` soma quatro termos, tres deles
// tipicamente negativos, e dois termos que sempre entram juntos escondem uma
// troca de sinal entre eles, porque ela se cancela. Separados, cada eixo tem
// lance sozinho e a soma pode ser conferida termo a termo.
//
// O que cada um liga:
//   vida · a Vida desce ate o Critico. A bancada padrao para nos 55%, e a
//          penalidade de DEFESA por ferimento so comeca nos 50%: sem isto o
//          termo `ferimento` e zero em todo lance.
//   cond · condicao que mexe em DADOS e nao em fixo (`desgaste-2` tira dois,
//          `inspirado` da um), que e o termo `ajusteDados`.
//   arm  · armadura por ajuste de instancia, que e o que faz as duas metades do
//          Quase-Acerto que vem do couro deixarem de ser zero.
const EX = (P.get('extras') || '').split(',').map((x) => x.trim()).filter(Boolean);
const EX_TUDO = EX.includes('1') || EX.includes('tudo');
const EX_VIDA = EX_TUDO || EX.includes('vida');
const EX_COND = EX_TUDO || EX.includes('cond');
const EX_ARM = EX_TUDO || EX.includes('arm');
// Dois eixos a mais, achados pela auditoria de cobertura da 07 §9.2:
//   pvmax · o ferimento nao sai da Vida, sai da FRACAO (tierDe divide por pvMax).
//           Com um denominador so, as cinco faixas rodam todas no mesmo divisor
//           e a divisao nunca e exercitada.
//   haste · a classe de arma que a bancada nao tem. Ela importa pelo TETO da
//           rajada, que e 2 em haste e pesada e 3 em leve e media.
const EX_PVMAX = EX_TUDO || EX.includes('pvmax');
const EX_HASTE = EX_TUDO || EX.includes('haste');
// presa · A CONDICAO COM PRAZO JA VENCIDO, do jeito que o `deslocar` das Artes
//   de empurrao a deixa: com `ate` e `porArte`, e sem efeito nenhum atras dela
//   para o `encerrarEfeito` levar embora. E a mesa de antes da L38, e e o unico
//   jeito de a bancada ver a varredura TIRANDO alguma coisa.
//   FORA do `extras=1` de proposito: `imobilizado` e Defesa -4, e ligar isso
//   junto com os outros eixos mudaria numero de lance em cena que ja mede
//   outra coisa.
const EX_PRESA = EX.includes('presa');
const PVMAX = [40, 25, 60, 33];

const UID = '00000000-0000-4000-8000-000000000001';
/** Quem manda na mesa quando quem olha é jogador. */
const OUTRO_UID = '00000000-0000-4000-8000-0000000000ff';
const MESA = P.get('id') || MESA_BANCADA;
const ARENA = '00000000-0000-4000-8000-0000000000bb';
const ENC = '00000000-0000-4000-8000-0000000000cc';

// Ids reais do bestiário: o porte deles decide o tamanho da peça no tabuleiro, e
// uma cena só de médios não exercitaria o empilhamento nem a regra de ocupação.
const MONS = P.get('formas')==='1' ? ['lobisomem'] : ['aasimar', 'aguia-gigante', 'aboleth'];

const offsetParaAxial = (col, row) => ({ q: col - Math.floor(row / 2), r: row });

// Uma ficha de mentira, só com o que as Artes precisam: de onde saem as Artes,
// a Centelha e os Efeitos comprados. Sem ela NINGUÉM na bancada conjura (nenhum
// dos 309 blocos do bestiário declara `arte`), e a conjuração era a única parte
// grande do Grid que não dava para exercitar aqui.
//
// `efeito` era nulo, com a intenção de dizer "alcança o que a Arte comporta".
// Não era o que acontecia: `fonteDe`, no artes-grid-mesa, lê `f.efeito || {}`, e
// nulo virava mapa vazio, ou seja NENHUM Efeito Especial comprado. A bancada
// passou meses conjurando só o improviso, e a metade grande do painel (139
// Efeitos, com parâmetros e formas próprios) nunca era desenhada aqui.
//
// A regra do PC é essa mesmo: quem não comprou não tem. Então a ficha de
// mentira COMPRA TUDO, que é o que uma bancada quer: id por id, tirado do mesmo
// `efeitos.json` que o site lê, para a lista não envelhecer separada dele.
const FICHA_PC = {
  centelha: 3,
  // A ARMADURA VESTIDA so com os extras: ela e o que faz as duas metades do
  // Quase-Acerto que vem do couro (`armaduraBonus` e `armaduraReducao`)
  // deixarem de ser zero, e muda a Absorcao junto.
  ...((P.get('extras') || '').split(',').some((x) => ['1', 'tudo', 'arm'].includes(x.trim()))
    ? { equip: { armaduras: [{ base: 'malha', vestida: true }] } }
    : {}),
  arte: { fogo: 5, terra: 4, vento: 5, protecao: 3, cura: 2 },
  efeito: Object.fromEntries(EFEITOS_D.map((e) => [e.id, true])),
  // A FORÇA DOS PCs, só com `?forca=N`: a ficha da bancada não tem atributo nenhum, e a Força a mais da
  // Investida (D-269) sairia zero, que é o número que não prova nada.
  ...(P.get('forca') ? { attrs: { forca: parseInt(P.get('forca'), 10) || 0 } } : {}),
};

/**
 * Uma ação no ar a cada três peças, e as três fases representadas: uma ainda
 * montando o gesto, uma golpeando agora, uma se recompondo. Sem isso a fita e o
 * anel de Golpe nunca seriam desenhados na bancada.
 *
 * `desde` é o Tick da declaração, e o abortar precisa dele para dizer quantos
 * Ticks foram para o lixo.
 *
 * PROPRIEDADE DA BANCADA, E NÃO DA CENA: só `i % 3 === 0` nasce LIVRE
 * (`acao: {}`), duas em cada três já têm golpe em andamento no Tick 0. Uma
 * cena que precisa de uma peça livre para declarar deslocamento SOLTO (arrastar
 * para um hexágono vazio abre `mov-dlg` só quando `faseEm(acaoNo(c), T) ===
 * 'livre'`, `grid.astro:5887`) tem de escolher `c000`, `c003`, `c006` ou `c009`
 * — as demais caem direto em `porNoMapa`, sem diálogo nenhum, e o teste que
 * espera `mov-dlg` falha com "caixa: null" sem dizer por quê. Achado ao
 * depurar `cenaTetoForcado` em `test-grid-simultaneo.mjs` (06/09/2026).
 */
const ACAO = Array.from({ length: N_COMB }, (_, i) => (
  i % 3 === 0 ? {}
    : i % 3 === 1
      ? { golpes: [(i % 4) + 2 + DESLOCA_FILA], livre: (i % 4) + 6 + DESLOCA_FILA, desde: 0, tipo: 'simples', arma: 'Espada Longa', pressao: i % 2 }
      : { golpes: [(i % 4) + DESLOCA_FILA], livre: (i % 4) + 4 + DESLOCA_FILA, desde: 0, tipo: 'dupla', arma: 'Adaga', pressao: 0 }
));

const COMBS = [];
for (let i = 0; i < N_COMB; i++) {
  const ehPC = i < Math.min(4, N_COMB);
  COMBS.push({
    id: `c${String(i).padStart(3, '0')}`,
    encontro_id: ENC,
    nome: ehPC ? `Herói ${i + 1}` : `Criatura ${i + 1}`,
    tipo: ehPC ? 'pc' : 'criatura',
    grupo: ehPC ? 'aliado' : 'inimigo',
    monstro_id: ehPC ? null : MONS[i % MONS.length],
    personagem_id: ehPC ? `p${String(i).padStart(3, '0')}` : null,
    pv_max: EX_PVMAX ? PVMAX[i % PVMAX.length] : 40,
    // A escada de Vida vai ate o Critico com `?extras=1`: 40, 34, 28, 22, 16,
    // 10 e 4 sobre 40 cobrem Saudavel, Machucado, Ferido, Grave e Critico, que
    // sao as cinco faixas com penalidade diferente.
    // A Vida corrente segue o maximo da peca, senao um pvMax de 25 com Vida 40
    // daria fracao acima de 100 e a faixa sairia do fim da escada.
    pv_atual: (() => {
      const mx = EX_PVMAX ? PVMAX[i % PVMAX.length] : 40;
      const frac = EX_VIDA ? 1 - (i % 7) * 0.15 : 1 - (i % 7) * 0.075;
      return Math.max(1, Math.round(mx * frac));
    })(),
    mana_max: ehPC ? 8 : null, mana_atual: ehPC ? 8 - (i % 3) : null,
    tick: ACAO[i].livre ?? (i % 4 + DESLOCA_FILA), iniciativa: 20 - i,
    // O tick de quem tem ação no ar É o fim do ciclo dela: é a invariante que o
    // rastreador mantém (`avancarTick` grava os dois juntos), e a bancada tem de
    // respeitá-la, senão abortar não muda número nenhum e o teste mente.
    acao: ACAO[i],
    // UM ARQUEIRO NA CENA. A ficha da bancada não tem equipamento, então todo
    // mundo cai no punho, e o ramo de DISTÂNCIA da folha da ação (as quatro
    // faixas de alcance) nunca era desenhado. `dados` é o mesmo campo que o
    // mestre usa para dar números próprios a uma peça.
    // Besta pequena e não arco: o alcance livre dela é 40 m, e o tabuleiro da
    // bancada tem 40 hexágonos de largura. Com o arco (livre 83 m) nenhuma
    // distância do mapa sairia do livre, e a faixa nunca seria desenhada.
    // E UMA ARMA DE PREPARO. Sem ela toda a cena cai no punho, que é `leve` e
    // tem Preparo 0: o golpe adiado não teria o que adiar, e o caminho novo
    // nunca seria desenhado. A espada longa é `media`, Preparo 1, o caso mais
    // comum da mesa e o mais barato de ler num teste.
    dados: i === 1
      ? { arma: 'besta-pequena', ataque: '3d6 +2', dano: '1d6 +1 (P)' }
      : i === 2
        ? { arma: 'espada-longa', ataque: '4d6 +1', dano: '1d6 +2 (C)' }
        // ARMADURA VESTIDA, pelo caminho que a mesa de verdade usa: o ajuste
        // por instancia (`combatentes.dados.armaduras`), que e como o cavaleiro
        // de placa construido como criatura se conserta. Sem uma peca com
        // armadura, as duas metades do Quase-Acerto que vem do couro
        // (`armaduraBonus` e `armaduraReducao`) sao zero em todo lance da
        // fixture, e o `quaseAcertoDoEncontro` fica sem execucao.
        : EX_ARM && i % 3 === 2
          ? { armaduras: [{ classe: i % 6 === 2 ? 'media' : 'pesada' }] }
          // A classe de tempo por ajuste de instancia, que e o caminho que a
          // mesa ja usa para consertar o bicho construido errado.
          : EX_HASTE && i % 4 === 3 ? { classe: 'haste', velocidade: 6 }
            : undefined,
    // Com os extras, uma em cada tres leva uma condicao que mexe em DADOS
    // (`desgaste-2` tira dois, `inspirado` da um), que e o termo `ajusteDados`
    // do lance e o unico que a bancada padrao deixa sempre em zero.
    // O `cego` e os dois do `extras=cond` sao postos SEM `ate`, que e como o
    // dialogo do mestre poe: eles sao os SOBREVIVENTES da varredura da L38.
    condicoes: (i % 3 === 0 ? [{ id: 'cego' }]
      : EX_COND && i % 3 === 1 ? [{ id: 'desgaste-2' }]
        : EX_COND ? [{ id: 'inspirado' }] : [])
      // `imobilizado` e nao `caido`: a varredura nao olha qual e a condicao,
      // e o que ela mede aqui e o prazo vencendo, nao a fila (`caido` nao tira
      // mais a peca da fila desde o L84; quem mede isso e `?cena=caidofila`).
      .concat(EX_PRESA && i === 1 ? [{ id: 'imobilizado', ate: 1, porArte: true }] : []),
    ativo: true, oculto: false, imagem: null, retrato: null,
  });
}

// A CRIATURA LEMBRADA (`?lembranca=1`): clonada de uma criatura de verdade
// para não faltar campo nenhum que o resto do código espera, sem token
// nenhum (ela já não está visível: é isso que a torna elegível à
// lembrança), e com a Vida ATUAL diferente da que `vistos` vai congelar,
// abaixo.
if (LEMBRANCA) {
  const base = COMBS.find((c) => c.tipo !== 'pc') || COMBS[COMBS.length - 1];
  COMBS.push({
    ...base, id: 'c-lembr', nome: 'Sombra Lembrada', personagem_id: null,
    pv_max: 20, pv_atual: 3, acao: {}, condicoes: [], dados: {},
  });
}

const TOKENS = [];
for (let i = 0; i < Math.min(POSTOS, COMBS.length); i++) {
  // No teste simultaneo, os corpos grandes da segunda fileira nao cercam c003.
  // A nova medida da aguia ocupa mais espaco que a ficha anterior.
  const afastar = P.get('espalhar') === '1' && (i === 10 || i === 11);
  const col = afastar ? (i === 10 ? 18 : 21) : (i * 3) % COLS;
  const row = afastar ? 7 : Math.floor((i * 3) / COLS) % ROWS;
  const h = offsetParaAxial(col, row);
  TOKENS.push({
    arena_id: ARENA, combatente_id: COMBS[i].id, q: h.q, r: h.r,
    // Data fixa: o carimbo ordena a pilha de quem divide a casa, e um
    // `new Date()` aqui faria a cena mudar de desenho a cada volta do teste.
    movido_em: new Date(1700000000000 + i * 1000).toISOString(),
  });
}

/**
 * A CENA DO ESPELHO substitui as peças e os postos da bancada.
 *
 * Substitui, e não convive: as doze peças da bancada padrão têm condições,
 * armas trocadas e Vida em escada, tudo de propósito, e nada disso existe na
 * célula da bateria. Uma cena misturada não seria nem uma nem outra.
 *
 * Os NÚMEROS DE COMBATE entram por `dados` (o ajuste por instância, que é o
 * caminho que a mesa já usa para o bicho construído errado) em vez de virem de
 * uma ficha: assim os dois lados recebem exatamente o mesmo objeto do
 * `montarArquetipo`, sem passar por dois caminhos de resolução diferentes.
 */
if (ESPELHO) {
  const REGUA = { resumoCombatePC, numerosPersonagem, armaDoCatalogo, classeDeTempo, velocidadeDaArma };
  COMBS.length = 0; TOKENS.length = 0;
  let ordinal = 0;
  for (const [i, lado] of ['a', 'b'].entries()) {
    const arq = montarArquetipo(ESPELHO.arq[i], REGUA);
    for (let k = 0; k < ESPELHO.n; k++) {
      const id = `${lado}${k}`;
      COMBS.push({
        id, encontro_id: ENC, nome: `${arq.nome} ${lado}${k}`,
        tipo: lado === 'a' ? 'pc' : 'criatura',
        grupo: lado === 'a' ? 'aliado' : 'inimigo',
        monstro_id: null, personagem_id: null,
        pv_max: arq.pvMax, pv_atual: arq.pvMax,
        mana_max: null, mana_atual: null,
        // A INICIATIVA ROLADA, pela mesma função do harness: é ela que
        // desempata a fila, e os dois lados do espelho precisam da mesma.
        // `tick` e `acao` ficam de trabalho aqui: `ticksDeEntrada`, logo
        // abaixo do laço, sobrescreve os dois com a entrada escalonada.
        tick: 0, iniciativa: iniciativaDaPeca(arq, ordinal, ESPELHO.sem),
        acao: {},
        dados: {
          // O robô ligado: sem isto ninguém declara sozinho e o Tick não anda.
          auto: true,
          arma: arq.arma, ataque: arq.ataque, dano: arq.dano,
          defesa: arq.defesa, soak: arq.soak,
          velocidade: arq.velocidade, classe: arq.classe,
          passo: arq.passo, qa: arq.qa, centelha: arq.centelha,
        },
        condicoes: [],
        ativo: true, oculto: false, imagem: null, retrato: null,
      });
      TOKENS.push({
        arena_id: ARENA, combatente_id: id,
        // Axial direto, e não pela conversão de offset: é assim que o harness
        // põe as peças, e o tabuleiro guarda axial de qualquer forma.
        q: lado === 'a' ? ESPELHO.tab.qa : ESPELHO.tab.qa + ESPELHO.dist,
        r: ESPELHO.tab.r0 + k,
        movido_em: new Date(1700000000000 + (ordinal++) * 1000).toISOString(),
      });
    }
  }
  // A ENTRADA ESCALONADA, do mesmo jeito que `cena.mjs` (o harness) monta a
  // dela: `ticksDeEntrada` sobre a MESMA lista de iniciativas, na MESMA ordem.
  // Sem isto o mock começava toda peça já pronta no Tick 0 — simplificação que
  // só era inofensiva enquanto NENHUM dos dois lados escalonava a entrada. Ligar
  // no harness (06/09/2026, o balde C do L48) e não aqui teria feito o espelho
  // comparar um laço que rola iniciativa com um que não rola.
  const entradas = ticksDeEntrada(COMBS.map((c) => c.iniciativa));
  for (let i = 0; i < COMBS.length; i++) {
    const e = entradas[i];
    COMBS[i].tick = e.tick;
    COMBS[i].acao = e.penDados
      ? { golpes: [], livre: e.tick, contrape: e.penDados, contrapeDesde: e.tick }
      : {};
  }
}

/**
 * A CENA DO CAÍDO, montada à mão porque o que ela precisa não é uma batalha: é
 * um estado exato no instante em que o golpe vence.
 *
 * A agenda de `a0` tem o golpe no Tick 2 e o encontro está no Tick 1, então o
 * teste avança UM Tick antes de resolver. Isso é de propósito: `CAIDOS_AO_ABRIR`
 * é preenchido na abertura do Tick, e é ele que separa "caiu antes" (dá para
 * cancelar) de "caiu agora" (só redirecionar).
 */
if (CAIDO) {
  const REGUA = { resumoCombatePC, numerosPersonagem, armaDoCatalogo, classeDeTempo, velocidadeDaArma };
  const arq = montarArquetipo('escudeiro', REGUA);
  const numeros = {
    arma: arq.arma, ataque: arq.ataque, dano: arq.dano,
    defesa: arq.defesa, soak: arq.soak,
    velocidade: arq.velocidade, classe: arq.classe, passo: arq.passo, qa: arq.qa,
  };
  COMBS.length = 0; TOKENS.length = 0;
  const por = [
    // `auto` FALSO: é o caminho do mestre que se quer exercitar.
    { id: 'a0', tipo: 'pc', q: 2, r: 2, pv: arq.pvMax, auto: false,
      acao: { golpes: [2], livre: 7, desde: 0, tipo: 'simples', arma: arq.arma, alvo: 'b0', aResolver: [2] } },
    { id: 'b0', tipo: 'criatura', q: 3, r: 2, pv: 0, auto: false, acao: {} },
    { id: 'b1', tipo: 'criatura', q: CAIDO_LONGE ? 9 : 2, r: CAIDO_LONGE ? 6 : 3, pv: arq.pvMax, auto: false, acao: {} },
  ];
  let k = 0;
  for (const p of por) {
    COMBS.push({
      id: p.id, encontro_id: ENC, nome: `Peça ${p.id}`,
      tipo: p.tipo, grupo: p.tipo === 'pc' ? 'aliado' : 'inimigo',
      monstro_id: null, personagem_id: null,
      pv_max: arq.pvMax, pv_atual: p.pv,
      mana_max: null, mana_atual: null,
      tick: 0, iniciativa: 20 - k,
      acao: p.acao,
      dados: { ...numeros, ...(p.auto ? { auto: true } : {}) },
      condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
    });
    TOKENS.push({
      arena_id: ARENA, combatente_id: p.id, q: p.q, r: p.r,
      movido_em: new Date(1700000000000 + (k++) * 1000).toISOString(),
    });
  }
}

/**
 * A CENA DAS BANDEIRAS `porte` e `gate`: `?cena=bandeiras`.
 *
 * A pergunta que faltava responder depois de ligar as duas (06/09/2026): elas
 * mexem em `folhaDaAcao`, mas nenhum teste automatizado deste repositório
 * criava um combatente `tipo: 'criatura'` para exercitá-las de ponta a ponta —
 * só a matemática pura (`modificadorPorte`/`gatePerfuracaoAbre`, em
 * `test-bandeiras.mjs`) tinha prova. Este é o teste que mede na Vida, e não só
 * no log.
 *
 * `a0` empunha a ADAGA (Perfuração 0, o modo principal dela desde a correção
 * do tipo de dano), contra três criaturas REAIS do bestiário — o porte tem de
 * vir de `MON[monstro_id].porte`, que uma ficha de mentira sem `monstro_id`
 * não tem como fornecer (`porteRotuloDe`, `grid.astro`):
 *
 *   `b0` · `aguia-gigante`, porte GRANDE, resistPerf 0 · porte BÔNUS
 *          (alvo maior) e gate ABRE (Perf. 0 ≥ resistPerf 0): a dupla que
 *          prova que ligar as bandeiras não impede o caminho comum.
 *   `b1` · `cachorro`, porte PEQUENO, resistPerf 0 · porte PENALIDADE (alvo
 *          menor), o sinal invertido do par com `b0`.
 *   `b2` · `guarda-da-cidade`, porte Médio, resistPerf 1, Absorção de
 *          Perfuração só 2 · gate RESVALA (Perf. 0 < resistPerf 1): a Vida
 *          NÃO pode descer, e não basta o registro dizer que resvalou. NÃO
 *          é `aboleth` (Absorção de Perfuração 13): contra ele a Vida
 *          também não desceria com o gate DESLIGADO, porque a Adaga (1d6+1)
 *          nunca fura 13 de Absorção sozinha — o teste provaria a Absorção,
 *          não o gate. Achado no ensaio dos três sentidos desta rodada.
 *
 * `a0` não é automático (o mestre decide), porque só assim a folha abre para
 * o teste ler o total do acerto ANTES do veredito.
 */
if (BANDEIRAS) {
  const fichaAdaga = {
    ...KAEL,
    conjuntos: [{ ativo: true, habil: { ref: 'a:adaga' }, inabil: { ref: 'nada' } }],
    equip: { armaduras: [] },
  };
  const r = resumoCombatePC(fichaAdaga);
  // `perfArma` E `resistPerf` TÊM DE VIR JUNTO: sem eles a peça de PC (sem
  // ficha de verdade, `personagem_id: null`) cai no `base?.perfArma ?? null`
  // do merge de `resumoDe`, e o gate nunca acha o Nível de Perfuração do
  // atacante — resvala vira sempre falso, e as duas metades do teste (b0
  // abre, b2 resvala) passam ou falham juntas por acidente, e não porque o
  // gate rodou. Achado rodando este próprio teste antes de publicá-lo.
  const numeros = {
    arma: r.arma, ataque: r.ataque, dano: r.dano,
    defesa: r.defesa, soak: r.soak, resistPerf: r.resistPerf, perfArma: r.perfArma,
    velocidade: 5, classe: 'leve', passo: r.passo, qa: r.qa,
  };
  COMBS.length = 0; TOKENS.length = 0;
  // TRÊS ATACANTES, e não um só reaproveitado três vezes: cada `acao` só tem
  // UM `alvo`, e pré-semear o golpe agendado (como a cena `caido` já faz) é
  // bem mais simples do que fazer o teste declarar ao vivo pela tela. Os três
  // têm os MESMOS números (a mesma Adaga), só o alvo muda.
  const golpe = (alvo) => ({
    golpes: [2], livre: 7, desde: 0, tipo: 'simples', arma: numeros.arma, alvo, aResolver: [2],
  });
  const por = [
    { id: 'a0', tipo: 'pc', monstro_id: null, q: 2, r: 4, alvo: 'b0' },
    { id: 'a1', tipo: 'pc', monstro_id: null, q: 3, r: 5, alvo: 'b1' },
    { id: 'a2', tipo: 'pc', monstro_id: null, q: 3, r: 6, alvo: 'b2' },
    { id: 'b0', tipo: 'criatura', monstro_id: 'aguia-gigante', q: 4, r: 4 },
    { id: 'b1', tipo: 'criatura', monstro_id: 'cachorro', q: 5, r: 5 },
    { id: 'b2', tipo: 'criatura', monstro_id: 'guarda-da-cidade', q: 5, r: 6 },
  ];
  let k = 0;
  for (const p of por) {
    COMBS.push({
      id: p.id, encontro_id: ENC, nome: `Peça ${p.id}`,
      tipo: p.tipo, grupo: p.tipo === 'pc' ? 'aliado' : 'inimigo',
      monstro_id: p.monstro_id, personagem_id: null,
      // O PV É 999: a Absorção/o gate zeram o BRUTO antes da Vida descontar,
      // e um PV alto sobra folga para o teste distinguir "desceu N" de
      // "desceu zero" sem se preocupar com Vida negativa.
      pv_max: 999, pv_atual: 999,
      mana_max: null, mana_atual: null,
      tick: 0, iniciativa: 20 - k,
      // Os atacantes já entram com o golpe agendado pro Tick 2, como a cena
      // `caido` faz; as criaturas ficam livres, porque só levam o golpe.
      acao: p.alvo ? golpe(p.alvo) : {},
      dados: p.tipo === 'pc' ? { ...numeros } : {},
      condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
    });
    TOKENS.push({
      arena_id: ARENA, combatente_id: p.id, q: p.q, r: p.r,
      movido_em: new Date(1700000000000 + (k++) * 1000).toISOString(),
    });
  }
}

/**
 * A CENA DO CORPO A CORPO DE BORDA `?cena=corpoacorpo` (docs/pendencias/L-simulacao-simultaneo.md L67,
 * decidido em 10/09/2026): o alcance corpo a corpo passou a medir de BORDA A
 * BORDA, somando o raio do alvo, e o critério de aceitação é uma PROIBIÇÃO
 * (não remover a segunda passada de `caminharHex` que afrouxa o veto, porque
 * ela serve outro caso). Esta cena prova as duas coisas com a mesma peça
 * parada: um Aboleth (Enorme, `aboleth`, diâmetro 4 m) em `q:4,r:4`,
 * numa arena de `escala_m: 1` (a folga até o canto é só para o zigue-zague
 * lateral das duas passadas não cruzar q ou r negativo).
 *
 *   `at` · em `q:4,r:10` (6 hexágonos em linha reta do Aboleth), perseguição
 *     automática (`mov.alvo`) contra ele. Antes do L67 a perseguição parava a
 *     distância 1 (dentro do corpo do Aboleth). O raio somado é
 *     `HEX_CORPO_A_CORPO(1) + raioExtraHex(2)` = 3, e não 1 + 1,5: em 2 os
 *     dois círculos ainda se cruzam (2 m de centro a centro contra 2,5 m de
 *     raios somados), achado testando ao vivo nesta própria rodada, então
 *     `raioExtraHex` ARREDONDA PARA CIMA. Com o 3 a primeira caminhada
 *     estrita já chega direto à borda, sem precisar da segunda passada, o
 *     que bate com a previsão do Arquiteto no L67 ("a primeira caminhada
 *     consegue chegar lá").
 *
 *   `vz` · NASCE em `q:5,r:4`, um vizinho do Aboleth, já dentro do círculo
 *     bloqueado dele (o comentário do código admite isso: "a peça pode até já
 *     ter nascido dentro dessa zona"). Um deslocamento PURO (`mov.destino`,
 *     sem `mov.alvo`: `paraEm` fica 0, o L67 não entra aqui) para `q:9,r:4`
 *     não tem passo nenhum livre no primeiro pente (todo vizinho mais perto
 *     do destino também está dentro do círculo do Aboleth): sem a segunda
 *     passada, `vz` fica PRESO em `q:5,r:4` para sempre. É o caso do "Enorme
 *     parado ao lado prendendo os seis vizinhos de quem encosta nele" que a
 *     proibição do L67 protege, e não depende do raio do alvo em ponto
 *     nenhum: prova que consertar `at` não reabriu o defeito de `vz`.
 *
 *   `en` ataca `md` (docs/pendencias/L-simulacao-simultaneo.md L77, decidido em 11/09/2026): a metade que
 *     faltava no L67, o raio do PRÓPRIO ATACANTE. `md` é Médio, em `q:4,r:9`,
 *     5 hexágonos de `en`. O alcance NOVO do Aboleth atacando é 4
 *     (`HEX_CORPO_A_CORPO(1) + alcanceCentroExtraHex(en)(3) +
 *     raioExtraHex(md)(0)`); o de sempre, sem o L77, seria 1. A 5 hexágonos
 *     ele continua FORA: a borda prova que o termo novo soma e tem teto, não
 *     que passou a alcançar qualquer distância.
 */
if (CORPOACORPO) {
  const r = resumoCombatePC(KAEL);
  const numeros = {
    arma: r.arma, ataque: r.ataque, dano: r.dano,
    defesa: r.defesa, soak: r.soak, resistPerf: r.resistPerf, perfArma: r.perfArma,
    velocidade: 5, classe: 'leve', passo: r.passo, qa: r.qa,
  };
  COMBS.length = 0; TOKENS.length = 0;
  // As coordenadas nascem com folga de `q:4,r:4` do canto: as duas passadas de
  // `caminharHex` andam de lado ao redor do Aboleth (o "passo lateral" do
  // comentário do código), e sem a folga esse zigue-zague cruzaria q ou r
  // negativo, fora do tabuleiro.
  const por = [
    // `en` ganha um golpe JÁ AGENDADO contra `md` (docs/pendencias/L-simulacao-simultaneo.md L77, decidido
    // em 11/09/2026): o raio do PRÓPRIO ATACANTE, que faltava. `dados` escrito
    // à mão (`classe: 'leve'`) é o mesmo caminho que `resumoDe` usa para uma
    // peça sem ficha (o ajuste por instância vence a base do bestiário), só
    // para não depender do ataque natural real do Aboleth ter Velocidade 5.
    {
      id: 'en', tipo: 'criatura', monstro_id: 'aboleth', q: 4, r: 4,
      acao: {
        golpes: [2], livre: 7, desde: 0, tipo: 'simples', arma: null,
        alvo: 'md', aResolver: [2],
      },
      dados: { arma: null, velocidade: 5, classe: 'leve' },
    },
    // `md`: o alvo Médio do golpe de `en`, a distância 5 (o alcance NOVO do
    // Aboleth é 4: `HEX_CORPO_A_CORPO(1) + alcanceCentroExtraHex(en)(3) +
    // raioExtraHex(md)(0)`; o de sempre, sem o L77, seria 1). A 5 ele continua
    // fora, e é essa borda que prova que o termo novo soma e tem teto, não
    // "sempre alcança agora".
    { id: 'md', tipo: 'pc', monstro_id: null, q: 4, r: 9, acao: { golpes: [], livre: 0, desde: 0 } },
    {
      id: 'at', tipo: 'pc', monstro_id: null, q: 4, r: 10,
      acao: {
        golpes: [], livre: 0, desde: 0,
        mov: { alvo: 'en', destino: null, modo: 'batalha', porTick: 12, auto: true },
      },
    },
    {
      id: 'vz', tipo: 'pc', monstro_id: null, q: 5, r: 4,
      acao: {
        golpes: [], livre: 0, desde: 0,
        mov: { alvo: null, destino: { q: 9, r: 4 }, modo: 'batalha', porTick: 12, auto: true },
      },
    },
    // `pv`: golpe JÁ AGENDADO contra `en` (como a cena `bandeiras` faz), para o
    // teste abrir a folha direto por `window.__ESPELHO.abrir('pv', 2)` e ler o
    // NONO e o DÉCIMO lugar do L67 (`valoresDoLance`/`avisoAlcance`, rodada 40):
    // a distância 4 (hexágonos) até `en` é maior que o alcance de sempre (1) mas
    // menor que o alcance com o raio do Aboleth somado (1 + 2 = 3 não cobre 4
    // de qualquer forma; o que este par prova é que os DOIS lugares mostram o
    // MESMO número "3", e não o "1" de antes, tenha ou não aviso).
    {
      id: 'pv', tipo: 'pc', monstro_id: null, q: 4, r: 0,
      acao: {
        golpes: [2], livre: 7, desde: 0, tipo: 'simples', arma: numeros.arma,
        alvo: 'en', aResolver: [2],
      },
    },
  ];
  let k = 0;
  for (const p of por) {
    COMBS.push({
      id: p.id, encontro_id: ENC, nome: `Peça ${p.id}`,
      tipo: p.tipo, grupo: p.tipo === 'pc' ? 'aliado' : 'inimigo',
      monstro_id: p.monstro_id, personagem_id: null,
      pv_max: 999, pv_atual: 999,
      mana_max: null, mana_atual: null,
      tick: 0, iniciativa: 20 - k,
      acao: p.acao,
      dados: p.dados ?? (p.tipo === 'pc' ? { ...numeros } : {}),
      condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
    });
    TOKENS.push({
      arena_id: ARENA, combatente_id: p.id, q: p.q, r: p.r,
      movido_em: new Date(1700000000000 + (k++) * 1000).toISOString(),
    });
  }
}

/**
 * A CENA DO FORA DA VEZ `?cena=foradavez` (docs/pendencias/L-simulacao-simultaneo.md L68, decidido em
 * 10/09/2026): arrastar uma peça que não está na vez dela pergunta CORRIGIR
 * POSIÇÃO ou AGIR FORA DO TURNO, e a segunda resposta se comporta diferente
 * em cada fase (`foraDeHora`, `combate-tempo.ts`). `encontros.tick_atual` é
 * fixado em 10, e cinco peças, cada uma provando uma resposta:
 *
 *   `ok` · `tick:9` (≤ 10, ESTÁ na vez), `acao:{}` (livre). Regressão: o
 *     arrasto dela continua silencioso, como sempre foi.
 *   `lv` · `tick:12` (fora da vez), `acao:{}` (livre). AGIR FORA DO TURNO
 *     aparece e não cobra nada (`foraDeHora` já diz isso com todas as letras).
 *   `pp` · `tick:35`, golpe agendado no Tick 30 (`preparo`, T=10 < 30).
 *     AGIR FORA DO TURNO não é oferecido: o motor manda abortar.
 *   `gp` · `tick:15`, golpe agendado EXATAMENTE no Tick 10 (`golpe`).
 *     AGIR FORA DO TURNO não é oferecido: "não se interrompe".
 *   `rc` · `tick:15`, golpe caído no Tick 5, livre só no 15 (`recuperação`,
 *     T=10 entre os dois). AGIR FORA DO TURNO roteia para `agirForaDeHora`
 *     de verdade, com a dívida.
 *
 * NENHUMA delas tem `aResolver` (só `golpes`, para `faseEm`): é
 * `golpesNoAr`/`aResolver` que decide "há golpe caindo agora" para
 * `grupoDaVez` (`golpeMaisCedo`, `grid.astro`), e com ele setado em
 * qualquer peça TODO MUNDO deixaria de estar na vez, inclusive `ok` — a cena
 * provaria menos do que promete.
 */
if (FORADAVEZ) {
  const r = resumoCombatePC(KAEL);
  const numeros = {
    arma: r.arma, ataque: r.ataque, dano: r.dano,
    defesa: r.defesa, soak: r.soak, resistPerf: r.resistPerf, perfArma: r.perfArma,
    velocidade: 5, classe: 'leve', passo: r.passo, qa: r.qa,
  };
  COMBS.length = 0; TOKENS.length = 0;
  const por = [
    // `ok` PRECISA estar fora de `livre`: uma peça livre no simultâneo, mesmo
    // na vez, ainda abre o `mov-dlg` de sempre (pergunta modo/velocidade,
    // rodada de 06/09/2026, nada a ver com o L68). Recuperação (golpe caído
    // no 5, livre só no 20) é a fase em que `moverSimultaneo` já cai direto
    // em `porNoMapa` sem perguntar nada, e é ESSE silêncio que a regressão
    // prova continuar de pé para quem está na vez.
    {
      id: 'ok', q: 2, r: 5, tick: 9,
      acao: { golpes: [5], livre: 20, desde: 0, tipo: 'simples', arma: numeros.arma },
    },
    { id: 'lv', q: 6, r: 5, tick: 12, acao: {} },
    {
      id: 'pp', q: 10, r: 5, tick: 35,
      acao: { golpes: [30], livre: 35, desde: 0, tipo: 'simples', arma: numeros.arma },
    },
    {
      id: 'gp', q: 2, r: 9, tick: 15,
      acao: { golpes: [10], livre: 15, desde: 0, tipo: 'simples', arma: numeros.arma },
    },
    {
      id: 'rc', q: 6, r: 9, tick: 15,
      acao: { golpes: [5], livre: 15, desde: 0, tipo: 'simples', arma: numeros.arma },
    },
  ];
  let k = 0;
  for (const p of por) {
    COMBS.push({
      id: p.id, encontro_id: ENC, nome: `Peça ${p.id}`,
      tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
      pv_max: 999, pv_atual: 999,
      mana_max: null, mana_atual: null,
      tick: p.tick, iniciativa: 20 - k,
      acao: p.acao,
      dados: { ...numeros },
      condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
    });
    TOKENS.push({
      arena_id: ARENA, combatente_id: p.id, q: p.q, r: p.r,
      movido_em: new Date(1700000000000 + (k++) * 1000).toISOString(),
    });
  }
}

/**
 * A CENA DA OCUPAÇÃO `?cena=ocupacao` (docs/pendencias/L-simulacao-simultaneo.md L70, rodada 49): arrastar
 * uma peça para uma casa ocupada tem de recusar, e a recusa tem de dizer o
 * porquê (`gravarToken`, `grid.astro:2660`, é quem confere `ocupadoPor` agora,
 * não mais `porNoMapa` calado).
 *
 * O ARRASTO VEM DA LISTA, E NÃO DO MAPA, de propósito: soltar um token que JÁ
 * ESTÁ no mapa em cima de outro é lido como ATAQUE (`grid.astro:6761`, "soltar
 * em cima de alguém é atacar" — o `if (outro && eu && TOKENS[id])` exige a
 * peça arrastada JÁ estar em `TOKENS`), então esse drop nunca chegaria a
 * `porNoMapa`. Uma peça que ENTRA no mapa pela lista não passa por ali
 * (`deOnde === 'lista'`, e o bloco do ataque exige `'mapa'`), e cai direto em
 * `porNoMapa` — o mesmo caminho de sempre para "pôr uma peça nova em cena".
 *
 *   `mv` · só em `COMBS`, sem entrada em `TOKENS`: nasce na LISTA lateral
 *     (`.gr-ficha[data-c="mv"]`), fora do mapa.
 *   `bq` · em `q:6,r:5`, de pé (`pv_atual: 999`, sem condição), porte Médio
 *     (padrão de PC/NPC de cena, `diametroM`, `grid.astro:3358`): dois Médios
 *     não dividem casa (`podeDividir`, `grid.astro:7130`), então `mv` solta em
 *     `q:6,r:5` tem de ser recusada.
 *   `q:9,r:5` fica livre de propósito: é o destino do controle positivo (o
 *     mesmo arrasto, para uma casa vazia, tem de continuar funcionando).
 */
if (OCUPACAO) {
  COMBS.length = 0; TOKENS.length = 0;
  COMBS.push({
    id: 'mv', encontro_id: ENC, nome: 'Peça mv',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 999, pv_atual: 999, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 20, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  COMBS.push({
    id: 'bq', encontro_id: ENC, nome: 'Peça bq',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 999, pv_atual: 999, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 19, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'bq', q: 6, r: 5, movido_em: '2026-01-01T00:00:00Z' });
}

/**
 * A CENA DO CAÍDO NA FILA `?cena=caidofila` (docs/pendencias/L-simulacao-simultaneo.md L84, rodada 50):
 * prova que `caido`, posto à mão pelo diálogo de condições do mestre, NÃO
 * tira mais a peça da fila (`foraDaFila`, `grid.astro`, logo depois de
 * `podeDividir`) nem cobra o atraso de "voltar" (`DELAY_AO_LEVANTAR`,
 * `conferirFila`): o achado do Arquiteto de que Empurrão e as outras quatro
 * Artes de `grid.forma: movimento` que aplicam `caido` (`src/data/
 * efeitos.json`) estavam, sem ninguém desenhar isso, atordoando por 5 Ticks.
 *
 *   `x0` · quem leva `caido` no teste (o positivo): continua na fila.
 *   `x1` · o CONTROLE NEGATIVO, quem leva `inconsciente`: essa SIM sai da
 *     fila, para provar que a peneira ainda discrimina (e não que parou de
 *     tirar qualquer um).
 *
 * As duas nascem com `iniciativa` diferente para a ordem da fila não empatar
 * (`naOrdem`/`ordemDaFila`), e ambas com token no mapa: `naFila()` exige
 * `TOKENS[c.id]` (`grid.astro:4569`).
 */
if (CAIDOFILA) {
  COMBS.length = 0; TOKENS.length = 0;
  COMBS.push({
    id: 'x0', encontro_id: ENC, nome: 'Peça x0',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 20, pv_atual: 20, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 20, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  COMBS.push({
    id: 'x1', encontro_id: ENC, nome: 'Peça x1',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 20, pv_atual: 20, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 19, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'x0', q: 3, r: 3, movido_em: '2026-01-01T00:00:00Z' });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'x1', q: 5, r: 3, movido_em: '2026-01-01T00:00:00Z' });
}

/**
 * A CENA DO LEVANTAR `?cena=levantar` (docs/pendencias/L-simulacao-simultaneo.md L84, rodada 50):
 * `levantarDoChao` (`grid.astro`), a peça `caido` que decide ficar de pé.
 *
 *   `pe`               · caído SOZINHO no hexágono: levanta no lugar, sem
 *     deslocamento nenhum.
 *   `pa` (caído) + `pb` · DIVIDEM um hexágono, com UM vizinho livre (os
 *     outros cinco tomados por `pf1..pf5`, gerados por `vizinhos()`, a mesma
 *     função que `levantarDoChao` usa): levanta INDO para o vizinho livre.
 *   `pc` (caído) + `pd` · DIVIDEM outro hexágono, com os SEIS vizinhos
 *     tomados (`pg1..pg6`): levanta RECUSA, sem hexágono para ir.
 *
 * Todo mundo sem gesto nenhum (`acao: {}`, fase `livre`): `cobrarDeslocamento`
 * só cobra Ticks na Recuperação (`grid.astro:7212`), então o deslocamento de
 * `pa` sai de graça aqui, do mesmo jeito que qualquer passo em fase livre já
 * sai. A cobrança em Recuperação é contrato de `porNoMapa`/`cobrarDeslocamento`,
 * já provado em `test-l68-foradavez-mesa.mjs` ("andou … na Recuperação: +N
 * Ticks"); este arquivo não reconstrói aquele número, só prova que
 * `levantarDoChao` usa a MESMA porta.
 */
if (LEVANTAR) {
  COMBS.length = 0; TOKENS.length = 0;
  const pv = { pv_max: 20, pv_atual: 20, mana_max: null, mana_atual: null };
  const base = (id, nome, extra = {}) => ({
    id, encontro_id: ENC, nome, tipo: 'pc', grupo: 'aliado',
    monstro_id: null, personagem_id: null, ...pv,
    tick: 0, iniciativa: 10, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null, ...extra,
  });
  const caidoCond = { condicoes: [{ id: 'caido' }] };

  // ---- pe: caído sozinho ----
  const posSozinho = offsetParaAxial(2, 2);
  COMBS.push(base('pe', 'Peça pe', caidoCond));
  TOKENS.push({ arena_id: ARENA, combatente_id: 'pe', ...posSozinho, movido_em: '2026-01-01T00:00:00Z' });

  // ---- pa + pb: dividem, um vizinho livre ----
  const posA = offsetParaAxial(8, 6);
  COMBS.push(base('pa', 'Peça pa', caidoCond));
  COMBS.push(base('pb', 'Peça pb'));
  TOKENS.push({ arena_id: ARENA, combatente_id: 'pa', ...posA, movido_em: '2026-01-01T00:00:00Z' });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'pb', ...posA, movido_em: '2026-01-01T00:00:00Z' });
  const vizA = vizinhos(posA).filter((h) => dentro(h, COLS, ROWS));
  // O PRIMEIRO fica livre de propósito (é o destino esperado do teste); os
  // demais tomam um filler cada.
  vizA.slice(1).forEach((h, i) => {
    const id = `pf${i + 1}`;
    COMBS.push(base(id, `Peça ${id}`));
    TOKENS.push({ arena_id: ARENA, combatente_id: id, ...h, movido_em: '2026-01-01T00:00:00Z' });
  });

  // ---- pc + pd: dividem, SEM vizinho livre ----
  const posC = offsetParaAxial(8, 2);
  COMBS.push(base('pc', 'Peça pc', caidoCond));
  COMBS.push(base('pd', 'Peça pd'));
  TOKENS.push({ arena_id: ARENA, combatente_id: 'pc', ...posC, movido_em: '2026-01-01T00:00:00Z' });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'pd', ...posC, movido_em: '2026-01-01T00:00:00Z' });
  vizinhos(posC).filter((h) => dentro(h, COLS, ROWS)).forEach((h, i) => {
    const id = `pg${i + 1}`;
    COMBS.push(base(id, `Peça ${id}`));
    TOKENS.push({ arena_id: ARENA, combatente_id: id, ...h, movido_em: '2026-01-01T00:00:00Z' });
  });
}

/**
 * A CENA DO DETECTOR DE OCUPAÇÃO `?cena=ocupacaodetector` (Pendencias.md
 * L88, rodada 52): `conferirOcupacao` (`grid.astro`), o mestre conferindo o
 * RESULTADO a cada repintura em vez de confiar só na escrita.
 *
 *   `pa` (PV 0, `noChao` pela Vida, sem condição) + `pb` (de pé) dividem um
 *     hexágono: LEGAL hoje (`podeDividir` perdoa por `pa` estar no chão). O
 *     positivo do L88: curar `pa` fecha a desculpa e ninguém desloca nada
 *     (o retorno PASSIVO do L84), e o detector tem de gritar.
 *   `mv` (só na lista, fora do mapa) + `bq` (de pé em `q:6,r:5`): o negativo
 *     do "caso que treme" (`ATRASO_CONFERENCIA_OCUPACAO`, `grid.astro`)
 *     arrastar `mv` para cima de `bq` é recusado por `gravarToken` (L70), mas
 *     passa por um instante otimista em que `TOKENS` tem os dois no mesmo
 *     lugar. O detector NÃO pode gritar por causa disso.
 */
if (OCUPACAODETECTOR) {
  COMBS.length = 0; TOKENS.length = 0;
  const posAB = offsetParaAxial(3, 3);
  COMBS.push({
    id: 'pa', encontro_id: ENC, nome: 'Peça pa',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 20, pv_atual: 0, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 20, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  COMBS.push({
    id: 'pb', encontro_id: ENC, nome: 'Peça pb',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 20, pv_atual: 20, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 19, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'pa', ...posAB, movido_em: '2026-01-01T00:00:00Z' });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'pb', ...posAB, movido_em: '2026-01-01T00:00:00Z' });

  COMBS.push({
    id: 'mv', encontro_id: ENC, nome: 'Peça mv',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 999, pv_atual: 999, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 10, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  COMBS.push({
    id: 'bq', encontro_id: ENC, nome: 'Peça bq',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 999, pv_atual: 999, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 9, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'bq', q: 6, r: 5, movido_em: '2026-01-01T00:00:00Z' });
}

/**
 * A CENA DO PASSO CERCADO `?cena=passocolossal` (docs/pendencias/L-simulacao-simultaneo.md L93, rodada
 * 53): `md` (Médio) nasce colado num Colossal (`tarrasque`, raio 8 m) e
 * declara um deslocamento puro de 1 hexágono. O passo estrito
 * (`ocupadoPor`) não avança nenhum passo (tudo ao redor está no raio do
 * Colossal), então o traçado cai na segunda passada (`casaExata`), que só
 * veta a casa exata do Colossal e "acha" livre um destino que ainda está
 * bem dentro do raio de verdade. `gravarToken` recusa esse destino, e é
 * exatamente aí que os três problemas do `L93` se encontram: sem o
 * conserto, `TOKENS` fica com a posição ilegal para sempre e o registro
 * afirma um avanço que nunca aconteceu.
 */
if (PASSOCOLOSSAL) {
  COMBS.length = 0; TOKENS.length = 0;
  const posColossal = offsetParaAxial(9, 9);
  const posMd = offsetParaAxial(10, 9);
  COMBS.push({
    id: 'co', encontro_id: ENC, nome: 'Peça co',
    tipo: 'criatura', grupo: 'inimigo', monstro_id: 'tarrasque', personagem_id: null,
    pv_max: 999, pv_atual: 999, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 20, acao: {}, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  COMBS.push({
    id: 'md', encontro_id: ENC, nome: 'Peça md',
    tipo: 'pc', grupo: 'aliado', monstro_id: null, personagem_id: null,
    pv_max: 20, pv_atual: 20, mana_max: null, mana_atual: null,
    tick: 0, iniciativa: 10, acao: {
      golpes: [], livre: 0, desde: 0,
      mov: { alvo: null, destino: offsetParaAxial(11, 9), modo: 'batalha', porTick: 1, auto: true },
    }, dados: {},
    condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
  });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'co', ...posColossal, movido_em: '2026-01-01T00:00:00Z' });
  TOKENS.push({ arena_id: ARENA, combatente_id: 'md', ...posMd, movido_em: '2026-01-01T00:00:00Z' });
}

/**
 * A CENA DO INTERPOR `?cena=interpor[&fase=preparo|recuperacao]`: o golpe
 * adiado que fica no ar, e um terceiro token pronto para cobri-lo (L34 §6,
 * decidido em 07/09/2026, implementado nas rodadas 15/16/17: a régua, a
 * porta do Preparo, a prova e2e da porta do Preparo e por fim a prova e2e da
 * porta da Recuperação).
 *
 * TRÊS PEÇAS, TRÊS PAPÉIS, e nenhuma decoração:
 *
 *   `atk` · o agressor. Espada Longa (corpo a corpo), com o golpe JÁ
 *     AGENDADO contra `alvo` (`aResolver: [3]`, como a cena `bandeiras` já
 *     faz para não depender de o teste declarar ao vivo pela tela), com
 *     `ataque: '0d6+50'` (sem dado, bônus grande demais para qualquer Defesa
 *     razoável errar por acaso: o que este teste mede é o REDIRECIONAMENTO
 *     do dano, não a sorte do dado de acerto) e `dano: '3d6+21'` (com dado de
 *     verdade, porque o teste lê o total rolado no próprio texto da rolagem).
 *     É O MESMO NOS DOIS `?fase=`: a porta que muda é a de `interp`, não a
 *     do golpe que cai.
 *   `alvo` · o alvo ORIGINAL do golpe. Defesa 12 (a que o acerto tem de
 *     vencer, decisão do item 1: nenhum novo teste de acerto) e Absorção 3,
 *     DIFERENTE da do interpositor, de propósito: se o teste confundisse as
 *     duas Absorções, o dano líquido bateria com as duas contas por acidente.
 *   `interp` · quem vai se interpor. Adjacente a `atk` (alcance corpo a
 *     corpo), Absorção 9 (a outra metade do par acima). Com `?fase=preparo`
 *     (o padrão), nasce montando um gesto qualquer (`golpes: [20]`), a fase
 *     que abre o `✋ Abortar` no menu dele. Com `?fase=recuperacao`, nasce
 *     já tendo golpeado (`golpes: [2]`) e ainda se recompondo (`livre: 8`),
 *     a janela em que abre o `⏱ Agir fora da vez` no lugar do `✋ Abortar`
 *     (o Tick da cena precisa cair em `[2, 8)`; ver `tickDaPeca` mais abaixo).
 *
 * PV 999 nos dois que podem levar o golpe: descontar 9 ou 3 de um dano de
 * ~30 nunca chega a zero, e a asserção fica livre de se preocupar com Vida
 * negativa.
 *
 * NENHUM DOS TRÊS TEM `personagem_id`: são PCs "figurantes", com `dados`
 * escrito à mão (o mesmo caminho que `resumoDe`/`baseResumo` já usa para uma
 * peça sem ficha de verdade: `base` sai nulo e `ov` vence sozinho). Não
 * reusa `resumoCombatePC`/KAEL como a cena `bandeiras`: aqui os TRÊS números
 * que decidem a asserção (ataque, as duas Absorções) precisam ser exatos e
 * visíveis nesta lista, não derivados de uma ficha que o teste teria de abrir
 * para conferir.
 */
if (INTERPOR) {
  const qaNeutro = { armaBonus: 0, armaDano: 0, armaduraBonus: 0, armaduraReducao: 0, armaduraClasses: [] };
  COMBS.length = 0; TOKENS.length = 0;
  const por = [
    {
      id: 'atk', q: 5, r: 5, alvo: 'alvo',
      dados: {
        // O ACERTO É SEM DADO (`0d6+50`): o que este cenário mede é o
        // REDIRECIONAMENTO do dano, não a sorte do dado, e um bônus fixo
        // grande demais para qualquer Defesa razoável garante o acerto sem
        // depender de semente. O DANO TEM DADO DE VERDADE (`3d6+21`), de
        // propósito: o teste lê o total rolado no próprio texto da rolagem
        // (`al-dn-pool`), então a semente não precisa ser adivinhada.
        arma: 'espada-longa', ataque: '0d6+50', dano: '3d6+21', defesa: 10,
        soak: { impacto: 0, corte: 0, perfuracao: 0 }, velocidade: 6, classe: 'media', qa: qaNeutro,
      },
    },
    {
      id: 'alvo', q: 5, r: 7, alvo: null,
      dados: {
        arma: 'espada-curta', ataque: '1d6+2', dano: '1d6+1', defesa: 12,
        soak: { impacto: 3, corte: 3, perfuracao: 3 }, velocidade: 5, classe: 'leve', qa: qaNeutro,
      },
    },
    {
      id: 'interp', q: 6, r: 5, alvo: null,
      dados: {
        arma: 'adaga', ataque: '1d6+2', dano: '1d6+1', defesa: 12,
        soak: { impacto: 9, corte: 9, perfuracao: 9 }, velocidade: 5, classe: 'leve', qa: qaNeutro,
      },
    },
  ];
  let k = 0;
  for (const p of por) {
    const acaoAtk = p.id === 'atk'
      ? { golpes: [3], livre: 8, desde: 0, tipo: 'simples', arma: p.dados.arma, alvo: p.alvo, aid: 'gtesteinterpor', aResolver: [3] }
      // `interp` NASCE NA FASE QUE `?fase=` PEDIU: em Preparo (golpe daqui a
      // 20 Ticks) é o que faz `podeAbortar` ligar o "✋ Abortar" no menu dele;
      // em Recuperação (golpe no Tick 2, livre só no 8) é o que faz
      // `podeForaDeHora` ligar o "⏱ Agir fora da vez", as duas portas que a
      // régua fechou para a interposição (L34 §6).
      : p.id === 'interp'
        ? (INTERPOR_FASE === 'recuperacao'
          ? { golpes: [2], livre: 8, desde: 0, tipo: 'simples', arma: p.dados.arma }
          : { golpes: [20], livre: 25, desde: 0, tipo: 'simples', arma: p.dados.arma })
        : {};
    // `relogio()` (`grid.astro`) NÃO LÊ `encontros.tick_atual` fora do caso
    // em que a fila está vazia: ele deriva o Tick da cena de `c.tick` de cada
    // peça (`tickDaVez`) e do golpe mais cedo no ar (`golpeMaisCedo`). Como
    // `atk` tem um golpe agendado no Tick 3 (`aResolver`), o relógio nunca
    // passa de 3 — por isso `alvo.tick` (a peça "livre" mais antiga da fila)
    // precisa começar em pelo menos 2, senão a cena inteira lê Tick 0 e
    // `interp` nunca sai da janela de Preparo dela mesma. `atk`/`interp`
    // ficam no fim do próprio ciclo (`livre`), a mesma convenção da bancada
    // padrão ("o Tick de quem tem ação no ar é o fim do ciclo dela").
    const tickDaPeca = p.id === 'atk' ? 8 : p.id === 'alvo' ? 5
      : (INTERPOR_FASE === 'recuperacao' ? 8 : 25);
    COMBS.push({
      id: p.id, encontro_id: ENC, nome: p.id === 'atk' ? 'Agressor' : p.id === 'alvo' ? 'Alvo original' : 'Interpositor',
      tipo: 'pc', grupo: p.id === 'atk' ? 'inimigo' : 'aliado',
      monstro_id: null, personagem_id: null,
      pv_max: 999, pv_atual: 999,
      mana_max: null, mana_atual: null,
      tick: tickDaPeca, iniciativa: 20 - k,
      acao: acaoAtk,
      dados: p.dados,
      condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
    });
    TOKENS.push({
      arena_id: ARENA, combatente_id: p.id, q: p.q, r: p.r,
      movido_em: new Date(1700000000000 + (k++) * 1000).toISOString(),
    });
  }
}

const LOG = Array.from({ length: 40 }, (_, i) => ({
  id: `l${i}`, ts: new Date(1700000000000 + i * 60000).toISOString(),
  txt: `Linha de registro ${i + 1}`, ord: i,
}));

/**
 * A casa da brasa: o canto de baixo à direita, longe de todo olho do grupo.
 *
 * Longe de propósito: se ela caísse dentro do alcance de visão de alguém, a casa
 * já estaria clara e o teste não mediria a luz do fogo, mediria a do grupo.
 */
const BRASA_LINHA = ROWS - 2;
// A conversão é a do `offsetParaAxial`: `q = col - floor(row / 2)`. Escrever
// `{ q: COLS - 4, r: ROWS - 2 }` direto punha a brasa FORA do tabuleiro, e o
// teste passou a acusar sozinho: "a mesma Arte, caída, abre (100 -> 100)". Foi o
// par de asserções que pegou, e não uma delas: a metade "não abre" passava.
const BRASA_HEX = { q: (COLS - 4) - Math.floor(BRASA_LINHA / 2), r: BRASA_LINHA };
const BRASA_EFEITO = {
  id: 'ef-brasa', arena_id: ARENA, arte_id: 'fogo', efeito_id: 'brasa',
  conjurador_id: null, nome: 'Brasa Retardada', nivel: 2, forma: 'zona',
  molde: 'explosao', angulo: 60, figura: null, hexes: [BRASA_HEX],
  centro: BRASA_HEX, raio_m: 1, dano_dados: 0, dano_bonus: 0, condicao: null,
  // SEM DANO, e de proposito: a brasa existe para provar a LUZ, e uma zona que
  // fere abriria a caixa de mordida do `verificarEfeitos` assim que caisse em
  // cima de alguem. Essa caixa espera um clique, e teste que espera clique nao
  // falha: ele pendura, que e o pior dos dois.
  elemento: 'fogo', materia: null, gatilho: 'imediato', alvos: [], item: null,
  desde_tick: BRASA || 0, ate_tick: (BRASA || 0) + 60, mordidos: {}, oculto: false,
};

/**
 * As duas zonas de sombra. Ver `SOMBRA` acima.
 *
 * O hexágono claro é o do PRIMEIRO TOKEN, que é o do primeiro combatente: ele é
 * PC, então é olho, então a casa dele está clara por definição. Ler a posição do
 * token em vez de escrever um par de números é o que impede a cena de mudar de
 * significado quando o `cols`/`rows` da bancada mudar.
 *
 * E o CONJURADOR das duas é uma criatura no escuro (a última da lista, que o
 * laço dos tokens não alcança): é assim que a regra "o que se esconde é quem"
 * fica exercitável no mesmo objeto.
 */
const SOMBRA_CLARO = TOKENS[0] ? { q: TOKENS[0].q, r: TOKENS[0].r } : { q: 0, r: 0 };
const SOMBRA_ESCURO = { q: BRASA_HEX.q, r: BRASA_HEX.r };
const SOMBRA_ESCURO2 = { q: BRASA_HEX.q - 1, r: BRASA_HEX.r };
/**
 * O conjurador tem de estar MESMO no escuro, e "o último da lista" não garante
 * isso: com 12 peças em 24x16, a última cai em cima da fila dos heróis e a casa
 * dela está clara. O teste passou a acusar sozinho ("o conjurador no escuro não
 * viaja junto (c011)"), que é a direção certa do erro.
 *
 * Então ele é escolhido por medida: a criatura cujo token está MAIS LONGE do
 * olho mais próximo. Não depende do `claraNoMock` (que só existe adiante no
 * arquivo) e não depende do alcance de visão da cena: seja qual for o raio, essa
 * é a última a entrar na luz.
 */
const CONJ_ESCURO = (() => {
  const olhos = TOKENS.filter((t) => {
    const c = COMBS.find((z) => z.id === t.combatente_id);
    return c && (c.tipo === 'pc' || c.grupo === 'aliado');
  });
  if (!olhos.length) return COMBS[COMBS.length - 1]?.id ?? null;
  const doOlho = (t) => Math.min(...olhos.map((o) => distanciaHex(
    { q: o.q, r: o.r }, { q: t.q, r: t.r })));
  let alvo = null, melhor = -1;
  for (const t of TOKENS) {
    const c = COMBS.find((z) => z.id === t.combatente_id);
    if (!c || c.tipo === 'pc' || c.grupo === 'aliado') continue;
    const d = doOlho(t);
    if (d > melhor) { melhor = d; alvo = t.combatente_id; }
  }
  return alvo;
})();
const zonaSombra = (id, hexes) => ({
  id, arena_id: ARENA, arte_id: 'sombra', efeito_id: 'veu',
  conjurador_id: CONJ_ESCURO, nome: 'Véu de Sombra', nivel: 2, forma: 'zona',
  molde: 'explosao', angulo: 60, figura: null, hexes,
  centro: hexes[0], raio_m: 1, dano_dados: 0, dano_bonus: 0, condicao: null,
  elemento: 'sombra', materia: null, gatilho: 'imediato',
  alvos: CONJ_ESCURO ? [CONJ_ESCURO] : [], item: null,
  desde_tick: 0, ate_tick: 60, mordidos: {}, oculto: false,
});
const SOMBRAS = SOMBRA
  ? [zonaSombra('ef-sombra-meia', [SOMBRA_CLARO, SOMBRA_ESCURO]),
     zonaSombra('ef-sombra-toda', [SOMBRA_ESCURO, SOMBRA_ESCURO2])]
  : [];

const ARENAS = [{
  id: ARENA, mesa_id: MESA, nome: 'Bancada', cols: COLS, rows: ROWS, escala_m: 1,
  ativa: true, ordem: 0, criado_em: '2026-01-01T00:00:00Z',
  fundo: {}, fundo_path: null, fundo_url: null, grade: {},
  nevoa: (NEVOA || LEMBRANCA) ? {
    ligada: true, visao: 6, luz: 2, claros: [], explorado: [],
    // A `vistos` só nasce com o knob ligado (ver o comentário de `LEMBRANCA`
    // acima): sem ela, o comportamento de hoje (sem migração 33) não muda.
    ...(LEMBRANCA ? {
      vistos: { 'c-lembr': { q: 3, r: 1, em: '2026-09-04T12:00:00Z', pv: 15, pvmax: 20 } },
    } : {}),
  } : {},
  trilha: {}, log: LOG,
}];

/**
 * A cena como o JOGADOR a recebe, pela `combate_visao` da migração 27.
 *
 * ATÉ 04/09/2026 ISTO ERAM TRÊS LINHAS que tiravam `acao.arma` e `acao.alvo` e
 * mais nada, e a bancada ficava MAIS GENEROSA QUE O ESQUEMA: a view mascara
 * também a Vida em número, `dados`, energia, mana, condição e o resumo do
 * colega. Uma asserção de "ele não vê X" era segura; uma de "ele vê X" passava
 * aqui e quebrava na mesa, que é como o relógio do Simultâneo ficou em zero por
 * três semanas.
 *
 * Agora a máscara é COMPUTADA, pela mesma tradução da migração que o
 * `test-visao.mjs` confere: `scripts/visao-combate.mjs`.
 *
 * O que continua sendo generosidade declarada, e é o único ponto que resta:
 * aqui "meu" é o primeiro PC por convenção, e no banco é `dono_do_personagem()
 * = auth.uid()`. Não há RLS por trás, então a LINHA sempre chega; o que este
 * arquivo imita é o corte de COLUNA.
 */
const MEU_PC = 'p000';
// O `resumo_pc` da view sai de `personagens.resumo`, que na mesa é escrito pelo
// `resumoParaBanco`. Aqui sai do MESMO par de funções, sobre a mesma ficha: as
// quatro peças de jogador da bancada dividem a `FICHA_PC`, então é um valor só.
const RESUMO_DA_FICHA = resumoParaBanco(resumoFicha(FICHA_PC));
const paraJogador = (c) => combateParaJogador(c, {
  meu: c.personagem_id === MEU_PC,
  revelarMesa: TABELAS.mesas[0].revelar || {},
  resumo: c.personagem_id ? RESUMO_DA_FICHA : null,
  // `retrato` é subselect em `personagens` na view, e aqui é a mesma busca na
  // tabela do mock. Hoje dá `null` dos dois lados, e é justamente por isso que
  // vale escrever: campo que empata por acaso é o que ninguém confere depois.
  retrato: TABELAS.personagens.find((p) => p.id === c.personagem_id)?.imagem_path ?? null,
});

// O BALDE DE ARQUIVOS DA BANCADA: caminho para conteúdo, em memória.
// Os dois PNGs abaixo têm dez por seis e seis por dez pixels. Um mapa de
// verdade não caberia aqui e não provaria mais nada: o que a tela precisa ler
// da imagem é o tamanho natural dela.
const PNG_DEITADO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAGCAIAAAB1kpiRAAAAdElEQVR4nAXBwQAAIBBFwQ5BhPAOwSzEQnyIhViIDxFEECE0MxRU0IGDE9zgBTNYwQ6Gkko6cXKSm7xkJivZyZAo0cLiiCuemGKJLYaKKrpwcYpbvGIWq9jFUFNNN25Oc5vXzGY1uxkyZdrYHHPNM9Mss80HifJHEa5LbAkAAAAASUVORK5CYII=';
const PNG_EM_PE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAKCAIAAAAYbLhkAAAAeklEQVR4nAXBIQEAIAwAwSUgx0J8iGn09PQ0epoQhCAEIQiB4k60Q8c63slOdUQDAgs8yKAC0QEDG/ggBzUQnTCxiU9yUhPRBQtb+CIXtRDdsLGNb3JTG9EDBzv4IQ91EL1wsYtf8lIX0QcPe/gjH/UQbdCwhjeyUY0PfB1HWV1jrxEAAAAASUVORK5CYII=';
const BALDE = new Map([
  [`${MESA}/mapas/1-deitado.png`, PNG_DEITADO],
  [`${MESA}/mapas/2-em-pe.png`, PNG_EM_PE],
]);

const TABELAS = {
  mesas: [{
    id: MESA, nome: 'Mesa de bancada', descricao: 'bancada de teste',
    mestre_id: PAPEL === 'mestre' ? UID : OUTRO_UID, codigo_convite: 'BENCH1', revelar: {},
    // A ROLAGEM NO SITE é o que o espelho exige: sem ela a folha abre com os
    // campos vazios esperando o número da mão, e não há dado para comparar.
    // `?rolagem=site` liga em qualquer cena; o padrão continua sendo a mesa.
    combate: {
      sistema: TEMPO, marcacao: 'fita', golpeAdiado: ADIADO,
      ...(P.get('rolagem') || ESPELHO || CAIDO ? { rolagem: P.get('rolagem') || 'site' } : {}),
    },
  }],
  mesa_arenas: ARENAS,
  arena_visao: ARENAS,
  // A CENA DO CAÍDO começa no Tick 1: o teste avança um e o golpe vence no 2.
  encontros: [{ id: ENC, mesa_id: MESA, ativo: true,
    tick_atual: CAIDO ? 1 : FORADAVEZ ? 10 : OCUPACAO ? 10 : CAIDOFILA ? 0 : LEVANTAR ? 0
      : OCUPACAODETECTOR ? 0 : PASSOCOLOSSAL ? 0 : TICK_CENA,
    rodada: 1, estado: null, ordem: 0, criado_em: '2026-01-01T00:00:00Z', nome: 'Cena' }],
  // `encontro_visao` é COMPUTADA, e por projeção de coluna. Ver `COLUNAS` abaixo.
  encontro_visao: [],
  combatentes: COMBS,
  // `combate_visao` é COMPUTADA, e por getter. Ver a propriedade lá embaixo.
  combate_visao: [],
  arena_tokens: TOKENS,
  // `token_visao` é COMPUTADA, e não uma cópia. Ver `claraNoMock` abaixo.
  token_visao: TOKENS,
  arena_efeitos: [...(BRASA === null ? [] : [BRASA_EFEITO]), ...SOMBRAS],
  // `efeito_visao` é COMPUTADA, e imita o corte de estado da migração 31.
  efeito_visao: [],
  arena_log_visao: LOG,
  personagens: COMBS.filter((c) => c.personagem_id)
    .map((c) => ({ id: c.personagem_id, imagem_path: null, ficha: { ...FICHA_PC, nome: c.nome } })),
  profiles: [],
  mesa_membros: [],
  // OS DOIS MAPAS DA BANCADA, um deitado e um em pé.
  //
  // Miúdos de propósito (dez por seis pixels e seis por dez): o que se prova
  // aqui é a MEDIDA e o encanamento, e não a beleza da arte. O mapa em pé é o
  // caso que existe na vida real, que é a arte que subiu na orientação errada
  // e precisa deitar sem que ninguém abra editor de imagem.
  arquivos: [
    { id: 'aq-mapa-1', mesa_id: MESA, nome: 'A ponte, deitada', categoria: 'mapa',
      bucket: 'mesa', tipo: 'image/png', storage_path: `${MESA}/mapas/1-deitado.png` },
    { id: 'aq-mapa-2', mesa_id: MESA, nome: 'A torre, em pé', categoria: 'mapa',
      bucket: 'mesa', tipo: 'image/png', storage_path: `${MESA}/mapas/2-em-pe.png` },
  ],
  mesa_criaturas: P.get('formas')==='1' ? ['a','b'].map((n,i)=>({id:'mc-lobo-'+n,mesa_id:MESA,monstro_id:'lobisomem',apelido:'Lobisomem '+n,grupo:'teste',ordem:i,dados:{},notas:'',visivel_jogadores:true})) : [],
  mesa_codex: [],
  mesa_notas: [],
  mesa_sessoes: [],
  mesa_relogios: [],
};

/**
 * A `casa_clara` da migração 31, imitada.
 *
 * POR QUE ELA EXISTE AQUI: `token_visao` era `TOKENS`, a mesma lista da escrita,
 * então **o jogador recebia as doze peças mesmo com a névoa ligada**. Nenhuma
 * afirmação sobre o que ele vê era falsificável na bancada, e foi assim que um
 * vazamento de informação chegou à produção sem nada acender.
 *
 * As três fontes de luz são as do banco, na mesma ordem: o pincel do mestre, o
 * alcance de quem é do grupo, e o fogo ou a luz **que já caiu e ainda vale**. O
 * estado sai de `montando`/`venceu`, importadas de `artes-grid`, e não copiadas:
 * o mock tem de errar junto com a mesa quando a regra mudar, e não à parte.
 *
 * Não é o Postgres: aqui não há RLS, e "minha peça" é o `MEU_PC`.
 */
function claraNoMock(q, r) {
  const nv = ARENAS[0].nevoa || {};
  if (!nv.ligada) return true;
  if ((nv.claros || []).includes(`${q},${r}`)) return true;
  const visao = nv.visao ?? 6;
  const luz = nv.luz ?? 2;
  const doGrupo = new Set(TABELAS.combatentes
    .filter((c) => (c.tipo === 'pc' || c.grupo === 'aliado') && c.ativo !== false)
    .map((c) => c.id));
  for (const t of TABELAS.arena_tokens) {
    if (doGrupo.has(t.combatente_id) && distanciaHex({ q: t.q, r: t.r }, { q, r }) <= visao) return true;
  }
  const tick = TABELAS.encontros[0]?.tick_atual ?? 0;
  for (const e of TABELAS.arena_efeitos) {
    if (e.elemento !== 'fogo' && e.elemento !== 'luz') continue;
    if (montando(e, tick) || venceu(e, tick)) continue;
    for (const h of (e.hexes || [])) {
      if (distanciaHex({ q: h.q, r: h.r }, { q, r }) <= luz) return true;
    }
  }
  return false;
}

/**
 * A vista do jogador, recalculada a cada leitura.
 *
 * Getter, e não array guardado: as peças andam, o relógio anda e a Arte cai, e
 * uma lista congelada mentiria a partir do segundo Tick. O mestre recebe a
 * lista inteira, como no banco.
 */
/**
 * A `efeito_visao` da migração 31, imitada.
 *
 * O jogador só recebe o efeito que JÁ CAIU e ainda vale. Antes o mock mandava a
 * lista inteira, como a view antiga fazia, e por isso a Arte em montagem chegava
 * ao navegador dele com nome, condição e alvo, cinco Ticks antes de existir.
 *
 * O MESTRE continua recebendo tudo, porque ele lê `arena_efeitos` e precisa ver
 * a mancha tracejada do que está sendo montado.
 */
/**
 * A PROJEÇÃO DE COLUNA, e por que ela é obrigatória aqui.
 *
 * `encontro_visao` era um objeto escrito à mão, com `tick_atual` dentro. **A
 * view de verdade nunca teve essa coluna**, desde a migração 14: o mestre lê a
 * tabela e tem o relógio, o jogador lê a view e não tem. O mock era MAIS
 * GENEROSO QUE O ESQUEMA, então a cena do jogador rodava aqui com um relógio
 * que a mesa não lhe dá, e nenhuma asserção sobre o Tick dele valia.
 *
 * Cópia à mão erra assim de novo no dia seguinte. Projeção não: a lista abaixo
 * é a lista de colunas da view, escrita ao lado da migração que a define, e
 * qualquer coisa fora dela some da vista do jogador na bancada como some na
 * mesa. Acrescentar coluna à view sem acrescentar aqui deixa o teste vermelho,
 * que é a direção certa do erro.
 */
const COLUNAS = {
  // migrações 14 · 29 · 31
  encontro_visao: ['id', 'mesa_id', 'nome', 'ativo', 'estado', 'ordem', 'criado_em',
    'tick_atual', 'rodada', 'perfil', 'perfil_em', 'log'],
};
/**
 * `?semrelogio=1`: a view COMO ELA ERA, sem `tick_atual`.
 *
 * O banco de produção fica assim até alguém rodar a migração 31, e a página tem
 * de degradar sem quebrar e dizer qual arquivo rodar (é a regra do `CLAUDE.md`).
 * Sem este modo a degradação seria escrita e nunca exercitada, que é o mesmo
 * que não existir.
 */
if (P.get('semrelogio') === '1') {
  COLUNAS.encontro_visao = COLUNAS.encontro_visao.filter((c) => c !== 'tick_atual');
}
const projetar = (linha, cols) => {
  const o = {};
  for (const k of cols) if (k in linha) o[k] = linha[k];
  return o;
};

Object.defineProperty(TABELAS, 'encontro_visao', {
  enumerable: true,
  get: () => TABELAS.encontros.map((e) => projetar(e, COLUNAS.encontro_visao)),
});

/**
 * A `efeito_visao` das migrações 31 e 32, imitada.
 *
 * DOIS CORTES, e o segundo é de 04/09/2026. O de ESTADO (a 31) tira o que ainda
 * não caiu e o que já venceu. O de CASA (a 32) tira o que está no escuro, e ele
 * é DENTRO do jsonb: a mancha viaja com os hexágonos que o jogador enxerga e sem
 * os que não, porque a regra de mesa é "ele lê a parte clara".
 *
 * Sem o segundo, uma Arte inteira no escuro chegava ao navegador dele com nome,
 * hexes, condição, alvos e conjurador. Fogo e luz se entregam sozinhos (acendem
 * o chão pela `casa_clara`); veneno, gelo e barreira não.
 *
 * O MESTRE continua recebendo tudo: ele lê `arena_efeitos` e precisa ver a
 * mancha tracejada do que está sendo montado, e o escuro é dele.
 */
Object.defineProperty(TABELAS, 'efeito_visao', {
  enumerable: true,
  get() {
    const tick = TABELAS.encontros[0]?.tick_atual ?? 0;
    const vivos = TABELAS.arena_efeitos.filter((e) => !montando(e, tick) && !venceu(e, tick));
    if (PAPEL !== 'jogador' || !(ARENAS[0].nevoa || {}).ligada) return vivos;
    const veja = (cid) => {
      const c = TABELAS.combatentes.find((z) => z.id === cid);
      if (!c) return false;
      if (c.tipo === 'pc') return true;
      const t = TABELAS.arena_tokens.find((z) => z.combatente_id === cid);
      return !!t && claraNoMock(t.q, t.r);
    };
    const saida = [];
    for (const e of vivos) {
      const todos = e.hexes || [];
      const claros = todos.filter((h) => claraNoMock(h.q, h.r));
      // Efeito COM chão e sem nenhum hexágono claro não viaja. Efeito SEM chão
      // (os que marcam só alvo) viaja sempre: não tem onde estar no escuro.
      if (todos.length && !claros.length) continue;
      saida.push({
        ...e,
        hexes: claros,
        conjurador_id: veja(e.conjurador_id) ? e.conjurador_id : null,
        centro: (e.centro && !claraNoMock(e.centro.q, e.centro.r)) ? null : e.centro,
        alvos: (e.alvos || []).filter(veja),
      });
    }
    return saida;
  },
});

/**
 * A `combate_visao` da migração 27, imitada, e o corte inteiro dela.
 *
 * GETTER PELO MESMO MOTIVO DAS OUTRAS DUAS: as peças andam, apanham e declaram,
 * e uma lista congelada mente a partir do segundo Tick. Antes disto havia um
 * `refazerVisao()` chamado à mão dentro da `jogador_declara`, que é a forma que
 * funciona até alguém escrever o segundo caminho de escrita e esquecer dele.
 *
 * O MESTRE recebe `combatentes` inteiro, como no banco: a view existe para
 * quem não é dono, e o `where` dela ainda deixa passar a linha (o corte de
 * EXISTÊNCIA é a migração 33, que não rodou).
 *
 * DO `where` DA VIEW, METADE ENTRA AQUI. `c.oculto = false` é computável e está
 * abaixo; `eh_membro(e.mesa_id)` não é, porque depende de `auth.uid()` e de RLS.
 * É a mesma fronteira do `meu` do `paraJogador`, e são os dois únicos pontos em
 * que a bancada não consegue ser o Postgres.
 */
/** Tem um token AGORA, em qualquer casa (clara ou não)? Simplificado para o
 * que o cenário `?lembranca=1` precisa: a criatura da lembrança nunca tem
 * token nenhum, então não precisa da régua completa de `meu`/`casa_clara`
 * que a view real usa para decidir "presente". */
const temTokenAgora = (id) => TABELAS.arena_tokens.some((t) => t.combatente_id === id);

Object.defineProperty(TABELAS, 'combate_visao', {
  enumerable: true,
  get: () => {
    if (PAPEL !== 'jogador') return TABELAS.combatentes;
    // SEM `?lembranca=1` ISTO É O DE SEMPRE, LINHA A LINHA: `vistos` não
    // existe (a arena nasce sem essa chave), o filtro/`map` abaixo não muda
    // nada, e `test-visao.mjs` (pinado na migração 27, a que está em
    // produção) continua conferindo exatamente isto.
    const nevoa = ARENAS[0].nevoa || {};
    const vistos = (nevoa.ligada && nevoa.vistos) ? nevoa.vistos : {};
    if (!Object.keys(vistos).length) {
      return TABELAS.combatentes.filter((c) => c.oculto === false).map(paraJogador);
    }
    // A SIMULAÇÃO DA MIGRAÇÃO 33 (NÃO RODADA): quem tem `vistos` e não tem
    // token agora sai da leitura normal (senão o bicho apareceria com a
    // Vida AO VIVO, que é exatamente o vazamento de existência que a 33
    // fecha) e entra pela forma mascarada abaixo, com o AGORA nulo e a Vida
    // da fotografia: a mesma tradução que `case when f.lembrado` faz na
    // view real (`supabase/migracao-33.sql`).
    const normais = TABELAS.combatentes
      .filter((c) => c.oculto === false && !(vistos[c.id] && !temTokenAgora(c.id)))
      .map(paraJogador);
    const lembradas = Object.entries(vistos)
      .filter(([id]) => !temTokenAgora(id))
      .map(([id, v]) => {
        const cru = TABELAS.combatentes.find((c) => c.id === id);
        if (!cru || cru.oculto !== false || cru.ativo === false || cru.tipo === 'pc') return null;
        const pct = v.pvmax > 0 ? Math.round((v.pv / v.pvmax) * 20) * 5 : null;
        return {
          id: cru.id, encontro_id: cru.encontro_id, tipo: cru.tipo, personagem_id: cru.personagem_id,
          monstro_id: cru.monstro_id, codex_id: cru.codex_id ?? null, nome: cru.nome, grupo: cru.grupo,
          ativo: cru.ativo, imagem: cru.imagem ?? null, criado_em: cru.criado_em ?? null,
          tick: null, iniciativa: null, lembranca: true, visto_em: v.em,
          ver_vida: 'numero', ver_stats: false, retrato: cru.retrato ?? null, resumo_pc: null,
          pv_atual: v.pv, pv_max: v.pvmax, energia_atual: null, energia_max: null,
          mana_atual: null, mana_max: null, pv_pct: pct, mana_pct: null,
          dados: {}, condicoes: [], acao: {},
        };
      }).filter(Boolean);
    return [...normais, ...lembradas];
  },
});

Object.defineProperty(TABELAS, 'token_visao', {
  enumerable: true,
  get() {
    if (PAPEL !== 'jogador') return TABELAS.arena_tokens;
    const meus = new Set(TABELAS.combatentes
      .filter((c) => c.personagem_id === MEU_PC).map((c) => c.id));
    const agora = TABELAS.arena_tokens.filter((t) => meus.has(t.combatente_id) || claraNoMock(t.q, t.r));
    const nevoa = ARENAS[0].nevoa || {};
    const vistos = (nevoa.ligada && nevoa.vistos) ? nevoa.vistos : {};
    if (!Object.keys(vistos).length) return agora;
    // A METADE NOVA (migração 33, simulada): quem tem `vistos` e não tem
    // token agora desenha na última casa vista, marcado com `lembranca`.
    const lembradas = Object.entries(vistos)
      .filter(([id]) => !temTokenAgora(id))
      .filter(([id]) => TABELAS.combatentes
        .some((c) => c.id === id && c.oculto === false && c.ativo !== false && c.tipo !== 'pc'))
      .map(([id, v]) => ({ arena_id: ARENA, combatente_id: id, q: v.q, r: v.r, lembranca: true, visto_em: v.em }));
    return [...agora.map((t) => ({ ...t, lembranca: false, visto_em: null })), ...lembradas];
  },
});

const REG = { log: [] };
const anotar = (tipo, alvo) => REG.log.push({ tipo, alvo, t: Date.now() });

/**
 * O `insert` GUARDA, e carimba um id em quem não trouxe.
 *
 * Devolver a linha e esquecê-la parece inofensivo e não é: quem insere quase
 * sempre recarrega logo depois, e a leitura vinha vazia, então nada do que a
 * bancada criava aparecia na tela. Pior, a linha voltava SEM id (no banco quem
 * dá o id é o Postgres), e o desenho quebrava ao usá-lo como semente do efeito
 * visual. Guardar e carimbar é o mínimo para o caminho de escrita ser exercitável.
 *
 * Contador fixo em vez de sorteio: a bancada tem de dar a mesma cena a cada
 * volta, e `Math.random()` faria o teste mudar de resposta sozinho.
 */
let SEQ = 0;
function guardar(tabela, linhas) {
  const arr = Array.isArray(linhas) ? linhas : [linhas];
  const novas = arr.map((l) => ({ ...l, id: l?.id ?? `mock-${tabela}-${++SEQ}` }));
  if (Array.isArray(TABELAS[tabela])) TABELAS[tabela].push(...novas);
  // As views são a mesma coisa lida por outro nome: quem escreve em
  // `arena_efeitos` lê de volta em `efeito_visao`, e sem isto a leitura mentiria.
  // `token_visao`, `efeito_visao` e `encontro_visao` NÃO entram aqui: as três
  // são derivadas por getter, das tabelas que estas linhas acabaram de mudar.
  const vista = { combatentes: 'combate_visao' }[tabela];
  if (vista && Array.isArray(TABELAS[vista]) && TABELAS[vista] !== TABELAS[tabela]) TABELAS[vista].push(...novas);
  return novas;
}

/**
 * AS DUAS FUNÇÕES COM QUE O JOGADOR ESCREVE (migrações 22 e 28).
 *
 * O mock não tem RLS nem `security definer`, e não é para ter. Mas estas duas
 * decidem o que a TELA consegue fazer, e sem elas o caminho do jogador passava
 * por um `rpc` que devolvia lista vazia e sem erro: o ataque dele "funcionava"
 * na bancada com o relógio parado, e um teste ali passaria sem provar nada.
 *
 * A regra que importa é a da posse, e é a que está imitada: a `jogador_declara`
 * mexe no relógio da PRÓPRIA peça e em mais nenhuma; sobre o alvo ela só soma
 * Guarda sob pressão, sem tocar na agenda dele.
 */
function rpcJogador(nome, args) {
  const a = args || {};
  const acha = (id) => TABELAS.combatentes.find((c) => c.id === id);
  if (nome === 'jogador_declara') {
    const c = acha(a.p_comb);
    if (!c) return { __erro: 'Esta peca nao e de uma mesa sua.' };
    if (c.personagem_id !== MEU_PC) {
      return { __erro: 'So o mestre empurra o relogio de uma peca que nao e sua.' };
    }
    c.tick = Math.max(0, a.p_tick ?? c.tick);
    c.acao = a.p_acao || {};
    const alvo = a.p_alvo ? acha(a.p_alvo) : null;
    if (alvo && (a.p_golpes || 0) > 0) {
      const antes = alvo.acao && Object.keys(alvo.acao).length
        ? alvo.acao : { golpes: [], livre: alvo.tick ?? 0 };
      alvo.acao = { ...antes, pressao: (antes.pressao || 0) + a.p_golpes };
    }
    return [];
  }
  // A POSSE, como a `minha_peca` do banco: personagem do jogador, ou figurante que ele mesmo invocou
  // (`criado_por`). O mestre não passa por estas funções no app, mas o banco o deixa passar: `eh_mestre`.
  const posse = (c) => PAPEL === 'mestre' || c.personagem_id === MEU_PC || c.criado_por === UID;
  if (nome === 'jogador_muda_peca') {
    // Quatro colunas, e o que não for isso ela ignora calada: é o que a
    // migração 22 faz, e é por isso que o relógio precisou da 28. Desde a
    // migração 43 só a peça do próprio jogador (ou o mestre) passa por aqui.
    const c = acha(a.p_comb);
    if (!c) return { __erro: 'Esta peca nao e de uma mesa sua.' };
    if (!posse(c)) return { __erro: 'So o mestre ou o dono mexe nesta peca.' };
    for (const k of ['pv_atual', 'mana_atual', 'condicoes', 'ativo']) {
      if (a.p_dados && k in a.p_dados) c[k] = a.p_dados[k];
    }
    return [];
  }
  if (nome === 'jogador_cura') {
    // Migração 43: cura relativa, sobe até o pv_max e nunca baixa. Qualquer membro da mesa.
    const c = acha(a.p_comb);
    if (!c) return { __erro: 'Esta peca nao e de uma mesa sua.' };
    if (!(a.p_quanto > 0)) return [];
    const antes = c.pv_atual ?? 0;
    const topo = Math.min(c.pv_max ?? antes + a.p_quanto, antes + a.p_quanto);
    c.pv_atual = Math.max(antes, topo);
    return [];
  }
  if (nome === 'jogador_dano') {
    // Migração 22/40: dano relativo, pelo valor do BANCO, até o limite da morte (-ceil(pv_max / 2)).
    const c = acha(a.p_comb);
    if (!c) return { __erro: 'Esta peca nao e de uma mesa sua.' };
    if (!(a.p_quanto > 0)) return [];
    const limite = c.pv_max > 0 ? -Math.ceil(c.pv_max / 2) : 0;
    c.pv_atual = Math.max(limite, (c.pv_atual ?? 0) - a.p_quanto);
    return [];
  }
  if (nome === 'jogador_condicao') {
    // Migração 43: põe ou tira UMA condição pelo id. Dono e mestre (`posse`) mexem em qualquer uma; os outros
    // membros só em condição de ARTE, com as chaves que a Arte grava, pequena, e sem trocar a que o mestre pôs.
    const c = acha(a.p_comb);
    if (!c) return { __erro: 'Esta peca nao e de uma mesa sua.' };
    if (a.p_op !== 'poe' && a.p_op !== 'tira') return { __erro: 'Operacao de condicao desconhecida.' };
    const id = a.p_cond && a.p_cond.id;
    if (!id) return { __erro: 'Condicao sem id.' };
    const livre = posse(c);
    const atuais = c.condicoes || [];
    if (!livre && a.p_op === 'poe') {
      if (a.p_cond.porArte !== true) return { __erro: 'So uma condicao de Arte se poe em peca alheia.' };
      if (Object.keys(a.p_cond).some((k) => !['id', 'ate', 'porArte', 'desde', 'pago', 'nome'].includes(k))) {
        return { __erro: 'Condicao com campo que a Arte nao grava.' };
      }
      if (JSON.stringify(a.p_cond).length > 512) return { __erro: 'Condicao grande demais.' };
      if (atuais.some((k) => k.id === id && k.porArte !== true)) return { __erro: 'Esta condicao foi posta pelo mestre e so ele a troca.' };
    }
    const resto = atuais.filter((k) => !(k.id === id && (livre || k.porArte === true)));
    c.condicoes = a.p_op === 'poe' ? [...resto, a.p_cond] : resto;
    return [];
  }
  return [];
}

/**
 * O `update` e o `delete` MEXEM na tabela, e para isso o `eq` precisa ser lembrado.
 *
 * Enquanto os dois devolviam lista vazia sem tocar em nada, todo caminho de
 * escrita passava no teste sem escrever: a tela mandava, a bancada respondia
 * "pronto" e a leitura seguinte trazia o estado velho. Um `filtros` vazio não
 * apaga a tabela inteira de propósito, ainda que o Postgres fizesse isso: um
 * engano meu aqui derrubaria a cena toda e o erro apareceria longe daqui.
 */
const casa = (linha, filtros) => filtros.every(([c, v]) => linha[c] === v);

function mudar(tabela, campos, filtros) {
  const arr = TABELAS[tabela];
  if (!Array.isArray(arr) || !filtros.length) return [];
  const tocadas = arr.filter((l) => casa(l, filtros));
  for (const l of tocadas) Object.assign(l, campos);
  return tocadas;
}

function remover(tabela, filtros) {
  const arr = TABELAS[tabela];
  if (!Array.isArray(arr) || !filtros.length) return [];
  const fora = arr.filter((l) => casa(l, filtros));
  TABELAS[tabela] = arr.filter((l) => !casa(l, filtros));
  return fora;
}

function encadeavel(tabela, verbo, valor) {
  const filtros = [];
  const o = {
    select: () => o, in: () => o, order: () => o, limit: () => o,
    eq: (col, val) => { filtros.push([col, val]); return o; },
    neq: () => o, is: () => o, not: () => o, or: () => o, gte: () => o, lte: () => o,
    maybeSingle: () => { o.__um = true; return o; },
    single: () => { o.__um = true; return o; },
    then: (ok, ko) => {
      anotar(verbo, tabela);
      const dado = typeof valor === 'function' ? valor(filtros) : valor;
      // A recusa também é resposta. Nada aqui erra por acidente (consulta que
      // ninguém ensinou devolve lista vazia, de propósito), mas quem imita uma
      // função do banco precisa poder dizer "não": sem isto, a bancada só
      // saberia contar o caminho feliz.
      if (dado && dado.__erro) {
        return Promise.resolve({ data: null, error: { message: dado.__erro } }).then(ok, ko);
      }
      const r = { data: o.__um ? (Array.isArray(dado) ? dado[0] ?? null : dado) : dado, error: null };
      return Promise.resolve(r).then(ok, ko);
    },
  };
  return o;
}

export function createClient() {
  const canal = {
    on: () => canal,
    subscribe: (cb) => { setTimeout(() => cb && cb('SUBSCRIBED'), 0); return canal; },
    send: () => { anotar('broadcast', 'canal'); return Promise.resolve('ok'); },
    track: () => Promise.resolve('ok'),
    presenceState: () => ({}),
    unsubscribe: () => Promise.resolve('ok'),
  };
  const sb = {
    auth: {
      getUser: async () => ({ data: { user: { id: UID, email: 'bancada@local', user_metadata: { nome: 'Bancada' } } }, error: null }),
      getSession: async () => ({ data: { session: { user: { id: UID } } }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
      signOut: async () => ({ error: null }),
    },
    from: (tab) => ({
      select: () => encadeavel(tab, 'select', () => TABELAS[tab] ?? []),
      insert: (l) => encadeavel(tab, 'insert', () => guardar(tab, l)),
      upsert: (l) => encadeavel(tab, 'upsert', () => guardar(tab, l)),
      update: (l) => encadeavel(tab, 'update', (f) => mudar(tab, l, f)),
      delete: () => encadeavel(tab, 'delete', (f) => remover(tab, f)),
    }),
    rpc: (nome, args) => encadeavel('rpc:' + nome, 'rpc', () => rpcJogador(nome, args)),
    channel: () => canal,
    removeChannel: () => Promise.resolve('ok'),
    storage: {
      from: () => ({
        createSignedUrl: async (c) => ({ data: BALDE.has(c) ? { signedUrl: BALDE.get(c) } : null, error: null }),
        createSignedUrls: async (cs) => ({
          data: (cs || []).filter((c) => BALDE.has(c)).map((c) => ({ path: c, signedUrl: BALDE.get(c) })),
          error: null,
        }),
        // O que sobe fica guardado como URL de objeto, e não como promessa
        // devolvida e esquecida: quem acabou de gravar uma arte girada volta
        // para a lista e precisa VER a arte girada, com a medida nova.
        upload: async (c, corpo) => {
          BALDE.set(c, corpo instanceof Blob ? URL.createObjectURL(corpo) : String(corpo));
          anotar('upload', c);
          return { data: { path: c }, error: null };
        },
        remove: async (cs) => {
          for (const c of cs || []) BALDE.delete(c);
          anotar('remove', (cs || []).join(','));
          return { data: [], error: null };
        },
        getPublicUrl: (c) => ({ data: { publicUrl: BALDE.get(c) || '' } }),
        list: async () => ({ data: [], error: null }),
      }),
    },
  };
  // As TABELAS viajam junto para o smoke poder conferir o que de fato chegou
  // ao navegador, e não só o que a tela desenhou. É a diferença entre a
  // cortina e a parede: `efeito_visao` vazia com a Arte em montagem prova
  // que o corte foi na view, e não no CSS.
  if (typeof window !== 'undefined') window.__SB = Object.assign(REG, { tabelas: TABELAS });
  return sb;
}

export default { createClient };

// A CENA DAS BANDEIRAS, segunda parte: o oitavo porte e a D-077 (etapa 8b da
// publicação do bestiário, D-179). Fica no fim do arquivo, e não na lista do
// bloco `if (BANDEIRAS)` lá em cima, para não mover as linhas que os documentos
// citam. As peças entram nas mesmas COMBS e TOKENS, com o golpe agendado pro
// Tick 2 e os números da mesma Adaga. O arco é de mentira: um nome fora do
// catálogo com `classe: 'distancia'`, que é o que `classeDeTempo` lê quando o
// catálogo não acha a arma. As criaturas que atacam usam os números da Adaga
// por `dados`; o porte delas vem do MON.
if (BANDEIRAS) {
  const r = resumoCombatePC({
    ...KAEL,
    conjuntos: [{ ativo: true, habil: { ref: 'a:adaga' }, inabil: { ref: 'nada' } }],
    equip: { armaduras: [] },
  });
  const numeros = {
    arma: r.arma, ataque: r.ataque, dano: r.dano,
    defesa: r.defesa, soak: r.soak, resistPerf: r.resistPerf, perfArma: r.perfArma,
    velocidade: 5, classe: 'leve', passo: r.passo, qa: r.qa,
  };
  const ARCO = 'arco de teste';
  const por = [
    { id: 'a3', tipo: 'pc', monstro_id: null, q: 1, r: 8, alvo: 'b3', arco: true },
    { id: 'a4', tipo: 'pc', monstro_id: null, q: 1, r: 9, alvo: 'b4', arco: true },
    { id: 'a5', tipo: 'pc', monstro_id: null, q: 1, r: 10, alvo: 'b5' },
    { id: 'a6', tipo: 'criatura', monstro_id: 'doninha', q: 1, r: 11, alvo: 'b6' },
    { id: 'a7', tipo: 'criatura', monstro_id: 'gato', q: 1, r: 12, alvo: 'b7' },
    { id: 'b3', tipo: 'criatura', monstro_id: 'cachorro', q: 4, r: 8 },
    { id: 'b4', tipo: 'criatura', monstro_id: 'doninha', q: 4, r: 9 },
    { id: 'b5', tipo: 'criatura', monstro_id: 'doninha', q: 2, r: 10 },
    { id: 'b6', tipo: 'pc', monstro_id: null, q: 2, r: 11 },
    { id: 'b7', tipo: 'criatura', monstro_id: 'tarrasque', q: 9, r: 13 },
  ];
  let k = COMBS.length;
  for (const p of por) {
    COMBS.push({
      id: p.id, encontro_id: ENC, nome: `Peça ${p.id}`,
      tipo: p.tipo, grupo: p.tipo === 'pc' ? 'aliado' : 'inimigo',
      monstro_id: p.monstro_id, personagem_id: null,
      pv_max: 999, pv_atual: 999,
      mana_max: null, mana_atual: null,
      tick: 0, iniciativa: 20 - k,
      acao: p.alvo ? {
        golpes: [2], livre: 7, desde: 0, tipo: 'simples', arma: p.arco ? ARCO : numeros.arma, alvo: p.alvo, aResolver: [2],
      } : {},
      dados: p.arco ? { ...numeros, arma: ARCO, classe: 'distancia' } : (p.tipo === 'pc' || p.alvo) ? { ...numeros } : {},
      condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
    });
    TOKENS.push({
      arena_id: ARENA, combatente_id: p.id, q: p.q, r: p.r,
      movido_em: new Date(1700000000000 + (k++) * 1000).toISOString(),
    });
  }
}

// A CENA DA D-206 `?cena=vestida`: a Defesa com e sem o equipamento, que o Mestre
// escolhe no card (defesa-vestida.ts). Um PC (`v1`, com os números da Adaga do
// Kael) golpeia o campeão esquelético (`v2`, que veste peitoral e heater) no Tick 2;
// o soldado veterano (`v3`, cota de malha) fica ao lado, sem ser atacado, para
// provar que a troca de um não mexe no outro. Fica no fim do arquivo para não
// mover as linhas que os documentos citam.
if (P.get('cena') === 'vestida') {
  const r = resumoCombatePC({
    ...KAEL,
    conjuntos: [{ ativo: true, habil: { ref: 'a:adaga' }, inabil: { ref: 'nada' } }],
    equip: { armaduras: [] },
  });
  const numeros = {
    arma: r.arma, ataque: r.ataque, dano: r.dano,
    defesa: r.defesa, soak: r.soak, resistPerf: r.resistPerf, perfArma: r.perfArma,
    velocidade: 5, classe: 'leve', passo: r.passo, qa: r.qa,
  };
  const por = [
    { id: 'v1', tipo: 'pc', monstro_id: null, q: 3, r: 8, alvo: 'v2' },
    { id: 'v2', tipo: 'criatura', monstro_id: 'campeao-esqueletico', q: 4, r: 8 },
    { id: 'v3', tipo: 'criatura', monstro_id: 'soldado-veterano', q: 6, r: 8 },
  ];
  let k = COMBS.length;
  for (const p of por) {
    COMBS.push({
      id: p.id, encontro_id: ENC, nome: `Peça ${p.id}`,
      tipo: p.tipo, grupo: p.tipo === 'pc' ? 'aliado' : 'inimigo',
      monstro_id: p.monstro_id, personagem_id: null,
      pv_max: 999, pv_atual: 999,
      mana_max: null, mana_atual: null,
      tick: 0, iniciativa: 20 - k,
      acao: p.alvo ? { golpes: [2], livre: 7, desde: 0, tipo: 'simples', arma: numeros.arma, alvo: p.alvo, aResolver: [2] } : {},
      dados: p.tipo === 'pc' ? { ...numeros } : {},
      condicoes: [], ativo: true, oculto: false, imagem: null, retrato: null,
    });
    TOKENS.push({
      arena_id: ARENA, combatente_id: p.id, q: p.q, r: p.r,
      movido_em: new Date(1700000000000 + (k++) * 1000).toISOString(),
    });
  }
}
