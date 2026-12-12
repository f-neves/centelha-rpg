# A. Arcano · As Artes

Detalhe em `Arcano_revisao.md` §10. O que já está fechado está no site (`/artes/regras`,
`/artes/efeitos`, `/artes/catalogo`) e em `regras.json → arcano`.

> **~~PRIMEIRA PRIORIDADE desta frente: pôr o site em dia com o `Arcano_revisao.md`.~~ Feito em 18/08.**
> As **§5.3** (os cinco moldes), **§5.4** (a manifestação em fatias) e **§5.5** (o tempo da Arte e as
> duas saídas) foram para `regras.json → arcano` e para o capítulo XV, em três seções novas
> (`#manifestacao`, `#moldes`, `#tempo`). O `"Ocultismo + Atributo"` já tinha saído em 17/08. O que
> ficou de fora é só o que **espera decisão**: a §5.4 entrou na versão da **corda** com a abertura paga
> pela **distância**, que é como a regra em seis linhas do doc está escrita, e a A21 e a A22 seguem
> abertas na caixa "Em revisão" da própria página.

- [x] **~~A1 · [AUTOR-REGRA] Guardar um feitiço: os limites.~~ DECIDIDA (T50, D-418), em 2026-12-01:** cada feitiço guardado tira mais um nível de Raciocínio no Passivo; o −1d6 do Ativo é um só, quantos forem os feitiços; o Raciocínio não cai abaixo de 1, então o máximo é (Raciocínio − 1) feitiços guardados; o feitiço guardado não vence com o tempo. Texto em `/artes/regras` ("Guardar um feitiço") e em `regras.json` `arcano.guardar`. A regra base está no site (paga o Mana na
  hora, Raciocínio conta um nível abaixo e −1d6 nas rolagens enquanto carrega). Falta: a penalidade
  **acumula** por feitiço guardado? Há **teto** de quantos dá para carregar? O feitiço guardado
  **vence** com o tempo?
- [x] **~~A2 · [DECIDIR] [MESTRE: frase proposta em varredura-26-11/mestre.md] Focos das Artes não elementais.~~ FECHADA em 12/12/2026 (D-564):** O foco material rende o mesmo +1 da fonte, e o Mestre julga se o foco da cena basta para o maior parâmetro investido; a lista de sete é de exemplos (`arcano.fonteElemental.focos.texto`, em `/artes/regras#fonte`). Não se estendeu aos focos a condição especial da fonte (D-396), porque nenhuma decisão a estende. O aviso saiu da caixa "Em revisão" (`fonteElemental.pendencias` ficou `[]`). *Era:* As sete rascunhadas estão no site. Falta
  dizer quais outras Artes ganham foco e, principalmente, **como se mede a abundância** de um foco
  que não é elemento (um baralho de tarô não tem volume como um rio tem).
- [x] **~~A3 · [AUTOR-REGRA] O desconto da fonte pode passar de +1?~~ SIM, até +2 com condição especial (T26, D-396), em 2026-11-30.** Com a fonte comum presente, uma condição especial
  (crivo do Mestre: lugar sagrado, pacto, fonte muito abundante, lugar que toca o plano do elemento) soma +1, teto +2; sem fonte comum não vale. A estação do ano só entra por Firula, no lugar do bônus de jogada, e essa Firula não devolve reserva. Dado: `regras.json` `arcano.fonteElemental.condicaoEspecial`; página: `/artes/regras#fonte`.
- [ ] **A36 · [DECIDIR] A ficha não tem a opção de fonte do elemento no cálculo do Mana.** O Mana da ficha é `Centelha×2 + Vontade` (`ficha-engine.ts`, linha da "Mana"), sem fonte nem condição especial; o desconto da fonte (+1, +2 com condição especial, T26/D-396) só vale na mesa, por conta do Mestre. Decidir se a ficha ganha um seletor de fonte (e, nesse caso, quem lê `fonteElemental.desconto` no Grid, T21) ou se segue assim.
- [x] **~~A4 · [DECIDIR] [MESTRE: frase proposta em varredura-26-11/mestre.md] Rituais.~~ FECHADA em 12/12/2026 (D-564):** O catálogo não traz nenhum Efeito com Ritual como requisito; o Mestre pode exigir um tempo mínimo em Ritual para um caso da cena (um círculo de invocação), e os custos em Mana e Força de Vontade seguem o modo escolhido (`arcano.ritual.notaCatalogo`, em `/artes/regras#rituais`). A regra antiga de "metade do Mana no Ritual" saiu do texto vigente. *Era:* Ritual já é o modo lento de conjurar (troca Mana por tempo e
  Vontade). Falta: a regra antiga de "metade do Mana no Ritual" **morre de vez**? Existe **algum
  Efeito que só funciona no modo lento** (o círculo de invocação, por exemplo)?
  - **Sugestão do Comerciante, não aprovada (registrada na rodada 114, texto dele sem alteração)**, a parte de Mana em ação Longa (a primeira frase do bloco 1d):
    > Serviço mágico = tabela de serviços pelo perfil do conjurador × tempo, mais Mana e material quando houver regra.
- [x] **~~A5 · [AUTOR-REGRA] Clarão Cegante.~~ SEM TESTE, nas ações de visão (T28, D-398), em 2026-11-30.** O Clarão continua sem Dificuldade: quem está na área e olhando sofre a Penalidade −(nível da Arte), em pontos, nas ações que dependem da visão, o ataque incluído. Texto em `efeitos.json` (`clarao`, campo `efeito`). Abriram-se a A37 (recalibrar o Cego) e a N36 (o Grid aplica Ofuscado −2).
- [x] **A37 · [DECIDIDO 2026-12-02] Recalibrar a condição Cego (T59, D-426: agora −2d6, com o piso de 1d6; antes −1d6, `condicoes.json`).** O texto abaixo é o histórico.
  Histórico: O autor a considera fraca: com Arte 4 ou mais, o Clarão Cegante (−nível da Arte, sem teste) já atrapalha mais que ficar Cego (T28, D-398). Decisão do autor pela conversa Decisões do Centelha. O −1d6 do Cego aparece em: `src/content/chapters/condicoes.md` (linhas 92 e 94), `src/data/condicoes.json` (nota do Cego), os quatro verbetes de criatura que repetem a frase "Cego aplica −1d6 nas ações de visão" (`bestiario/marid.json`, `ninfa.json`, `rastejador-sombrio.json`, `capa-sombria.json`, e as cópias geradas em `monsters.json`), e indiretamente em todo Efeito ou poder que aplica a condição `cego` (`efeitos.json`: Aurora, Dia, Noite e Devorar a Luz). O capítulo Combate e `regras.json` só dão as Defesas do Cego (−4/−8), sem o −1d6. Em `tecnicas.json` não há texto que dependa do −1d6.
- [x] **~~A6 · [AUTOR-REGRA] O campo `escalonavel`.~~ FECHADA em 12/12/2026 (D-564):** A RT-066 (25/11/2026, `D-proezas-tecnicas.md`) revogou a compra pela diferença: cada Efeito custa 4 × o nível dele, cheio, e a alternativa `sucede` não vai adiante. O campo `escalonavel` fica inerte: 140 Efeitos (137 `true` e 3 `false`), e só o esquema (`content.config.ts:136`) e o validador (`validate-data.mjs:44`) o declaram; nada decide custo por ele. Remover o campo seria mudança de formato (D-518). *Era:* Órfão desde que os níveis dos Efeitos viraram
  fixos. Ou vira `sucede` (comprar a Fenda por cima do Terremoto pagando a diferença), ou some do
  schema.
- [ ] **A7 · [AUTOR] [ESPERA: a lista de recalibração dos Efeitos (D-380, T7a) e a recalibração das Artes (A34); quem move: o Arquiteto abre a lista, o autor abre a recalibração] Treze Efeitos elementais ainda sem número**, e **Fogo, Raio e Luz não têm nada
  de nível 1**. Sua frente de revisão dos elementais.
  Em 07/12/2026 (T149, D-519), o autor decidiu que os sete Efeitos que prometem número sem dá-lo (pergunta 99 do lote 15, item C3; o Enferrujar já cita o parâmetro Penalidade) esperam esta recalibração, junto com este item; nada muda nos dados agora. Meio Corpo, Fera de Guerra e Asas (T150, pergunta 100) entram aqui e no A34.
- [ ] **A8 · [FAZER] [ESPERA: jogo em mesa e a recalibração das Artes (A34); quem move: o autor] Revisar em mesa a primeira leva** dos Efeitos das Artes não elementais: os
  números e os limites saíram no papel e não passaram por jogo.
- [x] **A9 · [FAZER] O Efeito Especial no bestiário.** Na ficha ele já tem lugar; falta decidir
  como uma criatura carrega Efeitos no stat block.
  Fechado em 26/11/2026 (varredura): D-274: "Efeito similar à magia ... Funciona como a ação sobrenatural, com usos grátis"; `poderes-das-criaturas.md:12` "A base de um poder é um Efeito Especial de Arte num nível" e `:24`. D-196: "A ficha traz as Artes que a criatura tem e os efeitos especiais"; D-253 (linha `livro:` com `arte`). O site já remete: `regras.astro:570`
- [x] **~~A10 · [FAZER] Abertura do capítulo para iniciante.~~ FECHADA em 12/12/2026 (D-565):** A seção 2 do `Arcano_revisao.md` ("O que a feitiçaria é") virou a seção "O que a feitiçaria é" de `src/pages/arcano.astro`, antes de "Os muitos nomes": a Proeza vem de dentro e o Arcano de fora; a Centelha sozinha é ferramenta e o conhecimento faz o fogo; grimório é tesouro (o XP paga o treino, não o acesso); o mesmo efeito por caminhos diferentes. Sem lore, sem número. O item dizia "seções 2 a 4", e as seções 3 e 4 já estavam no site (`src/pages/artes/efeitos.astro`, `src/pages/artes/regras.astro` e `regras.json` `arcano.resistencia.armadura`).
  Histórico: As seções 2 a 4 do `Arcano_revisao.md`
  (o que a feitiçaria é) ainda não viraram prosa no site.
- [x] **A11 · [DECIDIR] Duas partes, dois estados** (achado na auditoria de memória de 08/09: fechar isto
  como um item só escondia uma condição futura dentro do "fechado", a forma que o `CATALOGO.md` da
  simulação agora cataloga). **[FECHADO em 2026-08-17, escopo elemental improvisado:]** o "Ocultismo
  + Atributo" saiu de todos os textos e do `regras.json`, porque nunca foi regra viva: a única
  jogada de magia hoje, para o improviso elemental sem Tradição, é **Percepção + Acerto Arcano** nos
  efeitos mirados, e o resto sai de Dificuldade fixa do Efeito ((nível da Arte) × 4 ou × 5), da
  Defesa passiva do alvo ou de tabela. Isso não muda mais sozinho. **[ABERTO, camada de Tradição:]**
  revisar as seções 3 e 4 do `Arcano_revisao.md` continua esperando **C1/C2** fecharem: só quando a
  Tradição decidir se um efeito **Moldado** rola por perícia própria (a proposta de
  `trilhas-feiticaria.md`, 28/07, nunca batida) é que o par de dados acima pode mudar para esse caso.
  "Quando a Tradição decidir" não é ressalva de rodapé: é a condição que mantém esta metade aberta.
  Duplicado de C1 (varredura de 26/11/2026): 1ª parte FECHADA: `regras.json:1967` já diz que o "Ocultismo + Atributo" saiu e que Ocultismo LÊ. 2ª parte é a mesma coisa que C1/C2 (`C-trilhas-feiticaria.md:5-14`: "Trava a metade Tradição do A11"). Fica o C1
- [x] **A12 · [RESOLVIDO 2026-08-15] Metal não vira Arte.** Passa a ser um **bloco de Efeitos de
  Terra** aberto por **Trilha**: os verbos dele são coisas que se fazem com equipamento (e coisa
  que se faz é Efeito), não tem dano nem parâmetro próprio, e a tabela de estado já o põe junto da
  Terra em "sólido, metade". Falta escrever os Efeitos, o que é conteúdo e cai na A15.
- [x] **A13 · [DECIDIDO 2026-12-02] Área × Volume (T57, D-424).** Decidido: os dez Efeitos que mediam corpo usam o molde da forma que declaram (Lascas e Sopro do Norte, Leque; Clarão Cegante, Aura; Sarçal, Aurora, Erguer a Montanha, Onda, Maremoto e Tromba, Explosão; Escudo de Força, Muralha), e o Volume fica só para a matéria que fica e se pega. O texto abaixo é o histórico.
  Histórico:  **Encaminhado pela A17**, que separou os dois de vez:
  chão é molde, matéria é Volume. **E encaminhado outra vez em 18/08**, quando o improviso ficou com
  o Volume: o parâmetro passou a ter duas réguas, a da **manifestação** (o lado da base, 0,5 a 6 m) e
  a da **matéria** (o lado, 2 cm a 2 m), e a Área ficou sem dono, sobrevivendo na tabela só pelos 46
  Efeitos que ainda a declaram. O que sobra aqui é a escada de Volume em si, e a leitura de que
  ela está calibrada como massa (169 kg de pedra no grau 3, 10,8 t no grau 6) e não como chão.
  O parâmetro inteiro está em revisão pelo autor.
  Tudo que foi calibrado contra ele depende do resultado: a escada de Volume (lado 2 cm · 10 cm ·
  25 cm · 50 cm · 1 m · 1,5 m · 2 m), a tabela de **estado da matéria** (sólido metade, granular
  normal, líquido normal, fenômeno dobro, gás oito vezes), o teste de que o Volume cabe embaixo da
  Área do mesmo grau, e o corte entre **corpo** (Volume) e **jurisdição** (Área).
- [ ] **A14 · [ADIADO: a recalibração das Artes (A34) mexe nos mesmos blocos] Revisar os textos de Regras das Artes** **Triagem de 12/12/2026 (D-565):** A passada de edição de `/artes/regras` espera a recalibração das Artes, que reescreve os mesmos blocos. (`/artes/regras`, capítulo XV). O
  capítulo cresceu por acréscimo em várias conversas seguidas (grau 0, as três travas do improviso,
  Área ou Volume, estado da matéria) e precisa de uma passada de edição: ordem das seções, o que
  ficou repetido e o que ficou sem explicação de por quê.
- [x] **A24 · [DECIDIDO 2026-12-02] Dar um molde a cada Efeito que ainda declara `zona` (T58, D-425).** Decidido: zonas na Explosão e auras na Aura, no mesmo grau; o Terremoto segue na Explosão só no livro (o Grid mantém a escala própria, N42), e o Inverno e o Semear o Ermo ficam na régua velha (N44). O texto abaixo é o histórico.
  Histórico: Dar um molde a cada Efeito que ainda declara `zona`. Aberta em 2026-08-18,
  quando o Grid passou a ler as réguas da **§5.3** e da **§5.4**. A forma declarada por um Efeito já
  escolhe o molde dele (`cone` é o Leque, `muro` é a Muralha, `aura` é a Aura), e isso resolveu 12 dos
  48 sozinho. Sobram os **23 que declaram `zona`**, a genérica que engordou: hoje todos caem na
  **Explosão**, e o mestre pode trocar na caixa, mas vários pedem outra coisa (a Chuva de Fogo é
  Explosão mesmo, o Vendaval não). Cada um é um julgamento, não é mecânica. Junto vem o resto da
  **A13**: doze deles nem chão medem, medem corpo, e deveriam usar Volume.
- [x] **A25 · [DECIDIDO 2026-12-03] A geometria das Artes que não manifestam elemento (T64, D-430: as dezesseis universais não têm chão; o improviso age por Alvos e Alcance, e o que pega um pedaço de chão é Efeito Especial). O texto abaixo é o histórico.**
  Histórico: Cura, Fascinação,
  Adivinhação, Conjuração e Metamorfose não põem elemento no mundo, e a fatia da §5.4 não quer dizer
  nada nelas. No tabuleiro isso agora está dito em voz alta (a caixa avisa e o improviso delas vira
  Dardo, que gruda num alvo), mas o que **deveria** acontecer não está decidido: a §5 já promete
  parâmetros próprios por Arte (Gravidade na Cura, Plateia na Fascinação, Porte na Conjuração) e
  nenhum deles tem forma no chão.
- [x] **~~A15 · [FAZER] Revisar as descrições de nível das Artes~~ DECIDIDA (T130, D-496), em 2026-12-04, na parte da T64 (Fascinação 4 e Proteção 3); o que sobra está na A38:** em `artes.json`, conforme os
  Efeitos Especiais e os Parâmetros de hoje. Vários níveis ainda descrevem improvisos que as travas
  não permitem mais: Fogo 3 "sustentar uma parede baixa de chamas", Fogo 4 "parede de chamas
  fechando um corredor" e "explosão que pega quatro inimigos juntos". Os seis níveis de cada Arte
  deixaram de ser regra e passaram a ser **exemplo de alocação típica**, e o texto ainda não sabe
  disso. **Da T64 (D-430, 03/12/2026):** nas universais, Fascinação 4 "calar uma multidão" (exemplo) e Proteção 3 "campo protetor contra ataques" (efeito) ainda leem como área, e entram nesta revisão (a Revisora os achou depois da T64).
- [x] **A17 · [DECIDIDO 2026-08-15] O chão se compra por MOLDE, e cada molde tem régua.** Detalhe
  em `Arcano_revisao.md` §5.3. O problema era que uma régua métrica solta mais liberdade de moldar
  deixa o jogador **lavar matéria em alcance**: 1 m³ vira 127 m de cilindro fino, e a laje
  improvisada **vence o Muro comprado com XP** a partir do grau 5 (17 m contra 12; 40 contra 20).
  A alavanca não é o cuboide (ele é o mais manso dos oito), é a **esbeltez**, então nenhum teto de
  forma resolve. A escola escolhida é a de D&D 3.5, Pathfinder, Warhammer e FFT: **o molde é o
  parâmetro**, com nome e régua própria, em metros. Cinco moldes: **Explosão** (diâmetro 0,5 · 1 ·
  2 · 3,5 · 5 · 6,5 · 8 m), **Leque** (comprimento a 60°), **Linha** (comprimento, 1 m de largura,
  compra 6× o alcance da Explosão e paga na largura), **Muralha** (a régua que o Muro já tem) e
  **Cadeia** (inimigos ligados, o único molde imune à formação). O **Volume fica intacto** e perde só
  o direito de virar forma. **Corrigido em 17/08:** os cinco moldes são o que se compra com **XP**; o
  improviso ganhou geometria própria, que é a **A18**.
- [x] **A18 · [DECIDIDO 2026-08-17] A manifestação da Arte básica: fatias que saem do feiticeiro.**
  Detalhe em `Arcano_revisao.md` §5.4, e desenhada na bancada `volume-bench.html` (modo *molde de
  chão*). O parâmetro compra uma **base de n × n** (0,5 · 1 · 2 · 3 · 4 · 5 · 6 m de lado): *n* de
  frente somada e *n* de altura. A Arte sai do feiticeiro em **fatias** vizinhas, todas do mesmo
  ponto, e há **três aberturas, 60°, 90° e 120°**, que são as três que fecham o círculo em número
  inteiro (6, 4 e 3). Com a base travada, ângulo e distância são **amarrados**:
  `distância = (aresta ÷ 2) ÷ tan(ângulo ÷ 2)`. Cada fatia é uma **pirâmide**, então
  `volume = base × distância ÷ 3`, ou em fechado `n³ ÷ (6 · N · tan(θ÷2))`. **O nº de fatias nunca
  passa do nível**, o que faz três coisas de uma vez: a cobertura cresce em todo grau, só o grau 6
  fecha o círculo em fatias de 60° (o 4 fecha em 90°, o 3 em 120°) e o **piso sai de graça** (dividir
  pelo próprio nível dá aresta de 1 m, ou seja 87 cm do peito). **O que é conservado é a base, n²**, e
  quem paga as fatias a mais ficou aberto na **A22**. No grau 6 com uma fatia (os dois modelos
  coincidem aí): 60° → 5,196 m e 62,35 m³; 90° → 3,000 m e 36,00 m³; 120° → 1,732 m e 20,78 m³.
  **Duas alturas**, o
  ápice e o pé da base, com o ápice preso dentro da altura da base e as duas limitadas pelo alcance do
  braço; deslizar o ápice não custa nada (Cavalieri) e com isso o desperdício no subsolo virou
  escolha. **Estado da matéria incide no lado da base:** Terra metade, Ar o dobro, o resto igual
  (grau 6: Terra 3 m, água 6 m, Ar 12 m). Recusado no mesmo dia: o nível da Arte **não** vale alcance
  grátis. Parede, reta e bloco passam a ser **só Efeito Especial**. Três erros de conta foram
  corrigidos no caminho e estão nomeados no fim da §5.4, porque são fáceis de repetir: o volume vinha
  de um **prisma** e não de uma pirâmide (0,433 n³ em vez de 0,289 n³, 50% alto), a conservação do
  volume era propriedade **do modelo** e não da forma, e baixar a altura pela metade dá **98,2°** e não
  120°.
- [x] **A22 · [DECIDIR] Quem paga a abertura: a distância ou a altura.** Aberta em 2026-08-17, e os
  dois modelos estão na bancada no controle **Abrir cobra**. A superfície comprada é n² nos dois, e com
  **uma** fatia eles são o mesmo desenho; a diferença só aparece ao abrir. Em **distância**, a aresta
  de cada fatia é n ÷ N: a base se aproxima, e o volume e o chão dividem por N. Em **altura**, a aresta
  fica em n e a altura vira n ÷ N: a distância **não encolhe nunca** e o volume é **conservado**,
  enquanto o chão cresce com N. No grau 6 fechando os 360° em fatias de 60°: distância dá 0,87 m de
  alcance, 6 m de altura, 2,6 m² e 10,4 m³, e pega 6 hexágonos; altura dá 5,20 m de alcance, 1 m de
  altura, **93,5 m²** (o hexágono regular de lado 6 m) e 62,4 m³, e pega **126** hexágonos, 66 de 80
  inimigos frouxos. Seis vezes o volume e vinte e uma vezes o chão. **A escolha é de jogo:** o modelo
  da altura é o que entrega o "raio cada vez maior" pedido no começo da revisão, e em troca faz do
  lençol rasteiro a jogada quase sempre certa; o da distância protege a decisão do jogador, e em troca
  não entrega o raio. Há um meio-caminho registrado na §5.4 e não implementado: cobrar as duas em
  parte (altura em n ÷ √N), com o volume caindo por √N.
  **Argumento novo, de 2026-08-18 (§5.5):** com a saída da área custando **1 Tick por metro**, o
  **Deslocamento livre** (`(Destreza + Atletismo) ÷ 2`, de 1,5 a 5 m, grátis durante outra ação) passa
  a ser a régua contra a qual o molde é medido, e ela separa os dois modelos. A roda de 360° do modelo
  da **distância** tem raio de **0,87 m**: sai-se dela de graça, na própria vez, e o Volume comprado
  não prende ninguém. A do modelo da **altura** tem raio de **5,20 m**: sair custa até 5 Ticks, e é o
  primeiro molde do jogo que não caiba num passo grátis. Se o Volume tem de valer contra quem pode se
  mexer, o modelo da altura é o único dos dois que entrega isso.
  **Fechado na revisão da rodada 94 (23/09/2026), com prova:** esta é a entrada de ANTES da decisão, que ficou aberta. A decisão está no próprio arquivo, na outra A22 (AS DUAS, 19/08/2026), fechada.
- [x] **A23 · [DECIDIDO 2026-08-18; as pontas a, b e c fecham de vez em 04/12/2026: T51, T52, T54 a T56 e T62, D-421, D-422 e D-472] O desvio da área: metade e dano nenhum.** Detalhe na **§5.5** do
  `Arcano_revisao.md`. A Dificuldade é da **tarefa, não de quem conjurou** (mesmo Efeito, mesma área,
  Arte 3 ou Arte 6, mesma Dificuldade: o nível da Arte compra tamanho, não uma dificuldade extra
  escondida, e um incêndio natural usa a mesma régua, sem "nível de magia equivalente"). Uma jogada só,
  lida contra dois patamares: `Dificuldade = 5 + 5 × metros até ficar fora` reduz a metade, e o
  **dobro** disso zera o dano. A escada bate nos degraus nomeados de sempre: borda (1 m) é Média (10)
  para metade e **Limite humano (20)** para zero, o teto de um mortal de ponta sem Centelha; 2 m já
  é **Sobre-humano (30)** para zero, que a régua reserva para quem tem Centelha/Proeza/Arte; 3 m+ sai
  da escada inteira. **Ticks gastos mesmo falhando** (1 por metro), só rola quem tenta sair de
  verdade, **+2 por ter identificado o efeito** (+4 com Margem), e **ficar parado de propósito pede
  Bravura ou Temperança** contra a Dificuldade da linha "metade": passando, aguenta no lugar e ainda
  come o dano inteiro; falhando, vira desvio de emergência. Sobra: (1) essa calibragem inteira **não
  passou por mesa**; (2) ~~metade por cobertura vertical e metade por desvio não deveriam se
  multiplicar~~ (decidido em 01/12/2026, T51, D-421: se multiplicam, um quarto do dano); (3) ~~a
  **Dificuldade da identificação**~~ (decidido em 01/12/2026, T52, D-422: `5 + 2 × os Ticks que faltam
  para o Golpe`); (4) os números do teste de Bravura/Temperança para ficar parado. Junto vai a
  promoção da pendência 14 do doc: a Dificuldade do teste de concentração virou central, porque
  quebrar a conjuração nos 5 a 7 Ticks de preparo é a contrajogada do corpo a corpo, e falta dizer se
  ela vale para o preparo e se o Mana volta.
- [x] **A27 · [DECIDIDO 2026-08-23] Sair da área nunca é de graça, e a jogada não depende da vez.**
  A §5.5 dizia "as saídas são duas, e só uma é grátis": na própria vez saía-se no passo livre sem
  pagar Tick e sem rolar. Duas correções. **(1) O primeiro metro continua custando.** Num círculo a
  distância até a borda tem densidade `2r/R²`, então a área mora perto da borda: em todos os graus da
  escada de tamanhos, de **55,6%** (lado 6 m) a **100%** (até lado 2 m) das vítimas estão a menos de
  1 m da borda, e a saída mediana vai de 0,07 a 0,88 m, sempre arredondando para o mínimo de 1 m. Um
  primeiro metro grátis não isentaria o caso de borda, isentaria o **caso típico**. Ficou **1 Tick por
  metro**, sem brinde. **(2) A rolagem é da área, não da vez.** Quem está livre **também rola**
  (Destreza + Esquiva contra os mesmos dois patamares) e **também gasta o Tick**, porque sair da área
  é o movimento e não o passo de brinde que acompanha outra ação. A vantagem de estar livre continua
  dupla e grande: o Tick cobre vários metros em vez de um, a rolagem sai limpa (sem a escada de
  Preparo, Golpe ou Recuperação), e depois do movimento o personagem segue livre para agir. Detalhe na
  **§16** do `Golpe_Tardio.md`. A calibragem de `contraOPasso` sobrevive, porque ela mede distância
  por Tick, e essa não mudou.
- [x] **~~A21 · [DECIDIR] A base da fatia fica em corda ou vai para arco.~~ ARCO, em 2026-08-19.** O
  lado do triângulo vira **raio**, a base vira arco e o chão vira setor: `raio = (n ÷ 2k) ÷ sen(θ÷2)`,
  e o volume sai de `arco × altura × raio ÷ 3`. Dois motivos, e o segundo só apareceu ao implementar:
  fechar os 360° dá um **círculo completo** em vez de um polígono com quinas, que é a forma que a mesa
  desenha sozinha ao dizer "em volta de mim"; e o arco **já é o leque** que o Grid desenha desde
  sempre, enquanto a corda pedia um tipo de figura só dela, com teste de dentro, de saída e traço
  próprios. O **arco justo** fica registrado como a opção que mudaria o desenho sem mexer em número
  nenhum, e não foi escolhida porque o ganho do arco (`θ ÷ sen θ`, +21% a 60°, +57% a 90°, +142% a
  120°) é parte do que se quis ao adotá-lo.
- [x] **~~A22 · [DECIDIR] Quem paga a abertura: distância ou altura.~~ AS DUAS, em 2026-08-19, e quem
  escolhe é o conjurador.** A pergunta supunha que a mesa teria de ficar com uma; as duas são
  jogáveis e servem a intenções diferentes (a distância protege a decisão, a altura protege o alcance
  e o volume), então virou botão na caixa de conjuração, a cada conjuração. Junto entrou a obrigação
  de **escrever a altura da base**: vista de cima, no grau 6 em 180°, as duas desenham a mesma
  meia-lua, e só o número diz que uma tem 6 m de altura com 2 m de raio e a outra o contrário.
- [x] **~~A26 · [DECIDIR] [LIVRO-NO-GRID] O improviso pode começar em qualquer lugar?~~ NÃO: fica a trava do livro (T29, D-399), em 2026-11-30.** A §5.4 e `areaNuncaColocada` valem sem mudar texto: a área nasce no corpo do conjurador ou viaja em linha reta a partir dele; pôr uma área num ponto escolhido é Efeito Especial. O afrouxamento `arcano.improviso.manifestacao.numeros.ondeNasce`, que só o Grid lê, sai quando o Grid for refeito (N37).
- [x] **~~A19 · [DECIDIR] [MESTRE: frase proposta em varredura-26-11/mestre.md] O que a matéria dentro da fatia faz em número.~~ FECHADA em 12/12/2026 (D-564):** O tamanho da fatia determina quanto elemento ocupa a cena; o dano direto segue o parâmetro Dano e, em conjuração sustentada, os pulsos da Duração; o Mestre julga as consequências da matéria na cena (o fogo que pega no mato seco, a rocha que cede sob o próprio peso), como a D-320 já faz com o incêndio depois do sopro (`improviso.manifestacao.notaConsequencias`, em `/artes/regras#manifestacao`). `manifestacao.emAvaliacao` ficou `[]`. *Era:* Aberta pela A18. A
  manifestação diz **quanto** elemento aparece e **onde**, e não diz o que ele faz além do parâmetro
  de Dano: o que 62 m³ de chama fazem a quem está dentro, o que a espessura de uma fatia de Terra
  aguenta antes de ceder, o que pesa ao desabar. Encosta na A9 e no capítulo de Vida & Ferimentos.
- [x] **~~A20 · [FAZER] Portar a manifestação para `regras.json`.~~ Feito em 2026-08-18.** Entraram
  três blocos: `arcano.improviso.manifestacao` (a escada do lado da base, a trava das fatias, as três
  aberturas, os dois botões, as duas alturas e o fator de estado no lado), `arcano.moldes` (a §5.3,
  que também nunca tinha chegado ao site) e `arcano.tempoDaArte` (a §5.5 inteira: a Arte sai no último
  Tick, o que trava na declaração e o que trava na hora, identificar o feitiço em preparo, e a área que
  não se esquiva nem se bloqueia, com o desvio a 1 Tick por metro). O capítulo XV ganhou as seções
  `#manifestacao`, `#moldes` e `#tempo`, e o `combate.md` pagou a promessa dele ("nem tudo se bloqueia
  ou se esquiva") com um parágrafo que aponta para lá. **Duas pontas ficaram, e as duas são decisão:**
  a §5.4 entrou na versão da **corda** com a abertura paga pela **distância** (a A21 e a A22 vão mudar
  a fórmula do volume quando fecharem). **Onde a manifestação mora na régua de parâmetros fechou no
  mesmo dia:** quem compra a base é o **Volume**, que passa a ter duas réguas como a Duração tem breve
  e longa (`graus.volumeImproviso`, o lado da base do improviso, ao lado de `graus.volume`, o lado da
  matéria criada por Efeito), e **qualquer outra manifestação de volume é Efeito Especial**. Com isso
  a **Área ficou sem dono**: nos Efeitos ela virou molde pela A17, no improviso ela virou a base, e só
  segue na tabela porque 46 Efeitos ainda a declaram. Passar cada um para o molde que lhe cabe é a
  **A14/A18**, e é julgamento de Efeito, não mecânica.
- [x] **~~A16 · [DECIDIR] [MESTRE: frase proposta em varredura-26-11/mestre.md] A Fonte do Elemento: os elementos que faltam.~~ FECHADA em 12/12/2026 (D-564):** Para uma fonte que a tabela não cobre, o Mestre escolhe o degrau pela cena, com a régua mais próxima como referência: um deserto pode contar como fonte farta de Terra solta, e o som da cena pode usar a régua do Vento como estimativa (`fonteElemental.notaForaDaTabela`, logo depois da tabela de abundância). Criar uma Escola de Som seria decisão de regra própria. O aviso saiu da caixa "Em revisão". *Era:* A régua de abundância tem
  oito escadas, uma por elemental, e nenhuma para **Areia**, **Som** e o que mais aparecer. O caso
  da areia é o mais visível: a escada da Terra desliza de solo solto para rocha viva conforme sobe,
  então um deserto cai perto do fundo de uma régua que trata material solto como fraco. Decidir
  quais materiais ganham escada própria, e se Som é escola de Ar ou outra coisa.
- [x] **A28 · [DECIDIR] A Cura com Proeza ou Arte não tem número fora do combate.**
  Registrado em 26/09/2026, na rodada 114, a partir de uma sugestão do Comerciante. **A Cura mundana
  já tem número desde a rodada 110** (`vida-ferimentos-cura.md:90`, 10% de aceleração por nível de
  Cura de quem cuida, 50% exige Cura 5) e preço (`custo-servicos.md`, atendimento 3, consulta 15). A
  Arte Cura existe e tem custo em Mana (`src/data/artes.json:744-826`), mas não há regra de quanto
  ela acelera a recuperação fora do combate nem do preço de quem a vende. O levantamento da rodada D6
  do Revisor externo (`lore/economia/estado-revisao.md`, "3. Artes/Magia") mediu a mesma falta; ele é
  leitura, e não decisão. **Corrigido pela Revisora na rodada 114:** o título e o texto afirmavam que
  a Cura mundana também não tinha número, o que o livro desmente desde a 110.
  - **Sugestão do Comerciante, não aprovada (registrada na rodada 114, texto dele sem alteração):**
    > Curandeiro mortal acelera a recuperação em cerca de 10%, só um pouco melhor que descansar.
    > Preços mundanos baratos já no livro (atendimento 3, consulta 15, tratamento 10 por dia).
    > Cura com Proeza ou Magia encarece: preço pela tabela de serviços do perfil do curador, mais o
    > custo de Mana quando existir regra de Mana em ação Longa.
  Duplicado de G73 (varredura de 26/11/2026): Número: já existe, `vida-ferimentos-cura.md:123` (D-009 "+3 por nível da Arte de Cura, ou +1 por nível da Vida") e `:127`, `:155` (D-062, Acelerar a Cura). Preço: é o G73 (`G-acoes-sistema.md:517`); B-016 "NÃO implementar"; `custo-servicos.md:282` "com Proeza ou Arte, o preço é outro". Fica o G73
- [x] **A29 · [DECIDIR] Preço de serviço e de item mágico, e raridade por lugar.** Registrado em
  26/09/2026, na rodada 114, a partir de uma sugestão do Comerciante. As páginas de custo não citam
  "mágic", "encant" nem "Artefato" com preço nenhum (a mesma ausência que a rodada D6 do Revisor
  externo mediu, `lore/economia/estado-revisao.md`, "5. Item encantado e Artefato").
  - **Sugestão do Comerciante, não aprovada (registrada na rodada 114, texto dele sem alteração)**, a segunda frase do bloco 1d:
    > Raridade por lugar: usar os tetos de aldeia, vila, cidade e capital como base.
  Duplicado (varredura de 26/11/2026; o item que fica está dito abaixo): G73 (preços do sobre-humano) e G76 (`G-acoes-sistema.md:559`, itens mágicos). `custo-de-servico-e-itens.md:10` "O que o sobre-humano custa ... ficam para depois". B-037 "anotar, sem executar". Ficam G73 e G76
- [ ] **A30 · [DECIDIR] [ESPERA: a bancada de Artes e a recalibração das Artes (A34); quem move: o Arquiteto, depois do autor] Cura, Acerto Arcano e Energia Espiritual: comparar por pacote na etapa
  das Artes.** Registrado pelo autor em 27/09/2026 (item 7c do despacho da Regra do
  Quase-Acerto), sem resolver. O valor dessas três Habilidades depende de magia (nível de Arte,
  Efeitos comprados, reserva de Mana), então não dá para calibrar uma delas isolada como se faz
  com Armas/Esquiva na bancada de combate físico. A comparação certa é por PACOTE completo
  (guerreiro com Armas e uma arma contra mago com Arte e Acerto Arcano), e essa etapa ainda não
  chegou: fica registrada para quando a bancada cobrir Artes, não para esta rodada.
- [ ] **A31 · [DECIDIR] [ESPERA: a recalibração das Artes (A34); quem move: o autor, com o Arquiteto] Energia/Mana fora da Reforma da Centelha, avaliar com as Artes.**
  Decisão do autor, 28/09/2026 (mensagem "Decisões do autor: energia/mana fora, quaseAcerto()
  vira fonte única"): a Reforma da Centelha não tocou `centelhaMult` de `derivados.energia`/
  `derivados.mana` (`regras.json`), que continuam com a régua antiga (`Energia = ... + Centelha
  × 2`, `Mana = Centelha × 2 + Vontade`). Texto do autor, verbatim: "a energia cresce com a
  Centelha e as Artes agora também ganham dano +C e Dificuldade de resistência com 2 × min(C,
  nível da Arte); avaliar o conjunto quando as Artes forem calibradas".
- [x] **A32 · [DECIDIR] O mortal conjura no livro, e o código ainda bloqueia.** Registrado em
  02/10/2026, rodada 123 (`docs/simulacao/caixa/123-revisora.md`, ESCALA), sobre a F2 decidida pelo
  autor no Adendo 2 do despacho dos achados de duas leituras: o mortal (Centelha 0) tem Mana, que é a
  Força de Vontade, e conjura Artes. O livro já diz isso (`centelha.md`, `criacao-de-personagem.md`,
  `artes/regras.astro`, `arcano.astro`), e o código ainda bloqueia em três lugares, mais um rótulo:
  - `src/lib/ficha-engine.ts:176`: `capFor('arte2')` dá teto 0 com Centelha 0, e a ficha não deixa
    comprar nível de Arte;
  - `src/pages/mesa/grid.astro:3329`: no Grid, `mana: R.centelha > 0 ? R.mana : 0`, Mana 0 para o
    mortal;
  - `src/pages/mesa/combate.astro:1693`: no rastreador, Mana nula para Centelha 0;
  - `src/components/FichaSkeleton.astro:117`: o cabeçalho da seção de Artes da ficha diz "exige
    Centelha > 0".
  O autor decide o teto de Arte do mortal antes de o código seguir (a medição está no relato dos
  achados de duas leituras, seção "Medição da F2"). **Observação, sem resolver:** a recuperação da
  Mana é por Centelha (`regras.json` `arcano.recuperacaoMana`: "Centelha por hora", e "2 × Centelha
  por hora" em descanso). Com Centelha 0, a Mana do mortal nunca volta pelo relógio, só pela Firula
  ou pela Arte Manipulação de Mana. É pergunta do autor.
  Fechado em 26/11/2026 (varredura): C-076: "o mortal (Centelha 0) tem Mana e pode usá-la, então conjura Artes"; C-077 "Estado: cumprida pela D-006 (código liberado em 7e0d0bb7)"; D-006 "Centelha 0 → 2". Código: `ficha-engine.ts:183-185` lê `tetoNivelArte.porCentelha` (`[2,3,4,5,6,6,6]`); `grid.astro:3329` já é `mana: R.mana`; `FichaSkeleton.astro:117` diz "nível máximo: Centelha + 2, até 6". Recuperação da Mana do mortal: D-002 "1 de Mana por dia, 2 se estiver descansando" (`regras.astro:531`). O enunciado da A32 é anterior a 03/10
- [x] **~~A33 · [FAZER] O campo `custo.mana` dos níveis do catálogo das Artes.~~ FECHADA em 12/12/2026 (D-572):** O autor respondeu "recomendado" à pergunta 146 (T183): o campo `custo: { mana: N }` saiu dos níveis de `src/data/artes.json` e dos dois esquemas (`src/content.config.ts` e `scripts/validate-data.mjs`). Antes de apagar, um script conferiu que cada um dos 138 valores era igual ao número do nível (a Manipulação do Mana nunca teve o campo; são 23 Artes de 24, e o dado é um arquivo só, não um por Arte), e que o resto do JSON ficou idêntico: o diff é só as 414 linhas do campo (138 × 3). O texto do item estava errado num ponto: o esquema não exigia o campo, ele era opcional. Nenhuma leitura de `nivel.custo` em `src/`, `scripts/` ou testes (o `plano.custo.mana` do Grid é o custo calculado e não se tocou).
  Histórico: Registrado em 04/10/2026,
  rodada 9 do veterana-1e (ART-19). O "(N Mana)" saiu da página do catálogo, porque a Mana não é o nível
  (o custo é a soma dos pontos menos a Centelha, e a Cura custa 2 por nível). O campo continua em
  `artes.json` porque o schema de `scripts/validate-data.mjs` o exige, de 1 a 6. Nenhuma tela o mostra
  mais. Decidir se o campo sai do dado e do schema.
- [ ] **A34 · [FAZER] [ESPERA: o autor abrir a recalibração das Artes (D-061, T7a) e o Grid (T21); quem move: o autor] Recalibração das Artes: ART-34, ART-5, ART-38 e ART-40 (D-061).** Registrado em
  04/10/2026, rodada 12 do veterana-1e. Os quatro pontos do 1e mexem em número que o código ou os testes
  leem, e ficam para a recalibração das Artes:
  - **ART-34**: ficar parado contra a régua da Virtude (borda 5, 2 m 7, 3 m 9, núcleo 11);
  - **ART-5**: o grau 0 das duas Durações como "instantâneo (1 Tick)";
  - **ART-38**: o Efeito Bola de Fogo, nível 4, em Fogo, Gelo, Raio e Luz, com 141 Efeitos no total;
  - **ART-40**: a Terra dobra o dado, com a objeção de mesa ao 12d6.
  - O que cada um pede está no relato do veterana-1e (rodada 8).
  - **Ordem (D-061):** o Efeito Bola de Fogo entra na recalibração das Artes ANTES da revisão das fichas de
    exemplo (D17). O Mago de Batalha continua em Fogo 4 (D-051).
  - **Nota de 10/10/2026 (D-084): a recalibração parte do novo tempo da Arte.** A Arte passa a sair no Tick do
    Golpe, o penúltimo (aviso de 4 a 6 Ticks, janela de sair do caminho 1 Tick menor, esticar decide nos Ticks
    4, 9 e 14). Calibrar ART-34, ART-5, ART-38 e ART-40 com o tempo antigo seria calibrar duas vezes. Medir o
    efeito no T6 de `docs/decisoes-partes/fase-de-testes.md`.
  - **T150 (07/12/2026, D-519)**: Meio Corpo, Fera de Guerra e Asas ganham parâmetro e número novos na recalibração (pergunta 100, "opção 2"); os sete Efeitos sem número da T149 (pergunta 99) entram junto, pelo A7.
- [x] **~~A35 · [FAZER] Artes e Técnica que usam o nome das condições com outro efeito (Depois-3 da Revisora, 04/11/2026).~~ Fechada em 06/11/2026 (D-359), branch `a35-artes`.**
  Registrado em 04/11/2026, na revisão da branch `regras-r1-r20` (`tmp/revisora/revisao-regras-r1-r20.md`). O efeito
  de Arte vale pelo próprio texto (D-274; D-284, "se a arma ou o poder disser"), por isso nada aqui é erro de regra;
  mas o tabuleiro põe nestes efeitos um estado do painel que agora tem outra regra (Condições, D-281 a D-294):
  - `efeitos.json`, `passo-lento`: "+2 Ticks por nível em cada ação do alvo", e o `grid` aplica `retardado` (R17: +1 de Recuperação);
  - `efeitos.json`, `peso` ("anda devagar, não salta e não corre") e `definhar` (enfraquece Força e Vigor) também aplicam `retardado`, e nenhum dos dois é atraso de ação;
  - `efeitos.json`, `bolha-temporal` ("o tempo corre ao dobro ou à metade") aplica `acelerado` (−1 de Recuperação); `instante` e `lapso` o mostram como `condicaoAparente`;
  - `efeitos.json`, `paralisia`: "o alvo recebe 2 × (nível da Arte) de penalidade", e o `grid` aplica `imobilizado`, que agora tem `zeraDefesa`; nada disso é o Paralisado da R10;
  - `tecnicas.json`, `soco-trovejante`: "o atordoa (perde Ticks) se ele falhar num teste de Vigor", contra a R11 (Vigor + Resistência contra 10 + 5 × Margem).
  - `efeitos.json`, `mordaca` (Mordaça de Treva), `devorar-a-luz` (Devorar a Luz) e `noite` (Noite) aplicam `escuridao`, que desde a D-346 (05/11/2026) é lembrete da penumbra, sem número; ficam sem número até a revisão (ordem do autor de 05/11/2026).
  - Fazer, no tema 05 (Artes): revisar o `grid.condicao` destes nove efeitos e o texto da Técnica.
  - **Feito em 06/11/2026 (D-359):** a Arte vale pelo próprio texto, e o texto agora diz o que cada uma é. Em `efeitos.json`: o
    Definhar é o Atributo enfraquecido das Condições, pela duração da Arte; a Paralisia não é o Paralisado (o alvo se move e
    age, com a penalidade); na Devorar a Luz, Cego ou Ofuscado em cada ponto da área fica a critério do Mestre, pelo "Só se enxerga
    o que estiver encostado" (D-359); a Noite (escuridão total) deixa Cego quem está dentro e não enxerga. Passo Lento, Bolha Temporal, Peso e Mordaça de Treva não citam condição no texto, e o texto deles já
    basta. Em `tecnicas.json`, o Soco Trovejante atordoa pela R11 (Vigor + Resistência contra 10 + 5 × Margem do golpe, atraso
    pela tabela). O `grid.condicao` dos nove não muda agora: a lista do que muda em cada um está na N23 de
    `N-grid-pendencias.md`, para a passada única do Grid (D-054).
- [x] **~~A38 · [FAZER] O que sobrou da revisão das descrições de nível das Artes (da A15, T130, D-496, 04/12/2026).~~ DECIDIDA (autor, 06/12/2026, "a opção recomendada"; D-512), aplicada em 06/12/2026:** reescritos os textos de nível de `artes.json` (Fogo 3 e 4, Proteção 2, Fascinação 6) para caberem nas travas, sem número novo (o autor deixou a redação à Executora, para conferir depois). `artes.json` ainda tem níveis que descrevem improvisos que as travas não permitem: Fogo 3 "sustentar uma parede baixa de chamas", Fogo 4 "parede de chamas fechando um corredor" e "explosão que pega quatro inimigos juntos"; e, pela mesma leitura da T130, Proteção 2 "dissipa magia de baixo nível ao redor" (ao redor é chão) e Fascinação 6 "virar uma cidade a seu favor" (dez alvos no grau 6; uma cidade é Ritual ou cena com o Mestre). Os seis níveis são exemplo de alocação típica, não regra. Falta escrever os textos novos.
- [x] **~~A39 · [FAZER] O Volume ainda diz "começa um nível acima da Área" (T127, D-495, 04/12/2026).~~ FEITO em 10/12/2026:** a nota do Volume em `efeitos.json` perdeu a frase, ficando "molda em esfera, cúpula, bloco ou coluna"; a escala do Volume não mudou.
