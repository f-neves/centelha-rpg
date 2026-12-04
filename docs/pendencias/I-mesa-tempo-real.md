# I. Mesa virtual · tempo real

Frente aberta em **2026-08-11**, quando o Grid passou a atualizar sozinho. O desenho está escrito
em `src/lib/mesa-tempo-real.ts` e no topo de `supabase/migracao-20.sql`: quem escreve toca uma
**campainha** no canal `mesa:<id>` com uma palavra, e quem ouve relê aquele pedaço pela própria
view. Nada de estado viaja pelo canal, e é isso que mantém a máscara de coluna da migração 14 de pé.
Medido: 1,1 s do dedo sair do mouse até a peça aparecer na outra tela, uma consulta por evento.

- [ ] **I1 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] Fechar o canal.** Hoje ele é público: quem soubesse o UUID da mesa poderia
  ouvir as campainhas dela (descobriria que *algo* mexeu, e leria o nome de quem apontou uma casa).
  As duas policies estão prontas e comentadas no fim de `migracao-20.sql`; falta ligar o
  `private: true` no cliente e **testar com dois navegadores antes de subir**. O motivo de não estar
  ligado é o preço de errar: com a policy torta, todo mundo é recusado e o tempo real some sem
  mensagem de erro na tela.
- [ ] **I2 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] O registro da arena ainda é um `jsonb` reescrito inteiro.** A migração 20
  barateia a LEITURA (uma linha por entrada, as 60 últimas); a ESCRITA continua subindo o array
  todo, até uns 45 KB, a cada peça movida. O conserto é o mesmo da migração 19 com os efeitos:
  `arena_log` como tabela, uma linha por entrada, e o desfazer virando um `delete`.
- [x] **I5 · [DECIDIDO 2026-12-03] Um editor de cenário no Grid (T96, D-458: terreno difícil, visão e altura decididos no livro; o editor é código do Grid refeito, N46).** O texto abaixo é o histórico.
  Histórico: **Um editor de cenário no Grid.** Hoje o mestre só põe peças: o tabuleiro não
  tem parede, terreno difícil nem item no chão, e o único veto de passo é casa ocupada
  (`ocupadoPor`, `grid.astro:7457`). Decidido em 02/09/2026, ao desenhar o harness de simulação
  (`docs/simulacao/02-projeto-harness.md` §0.4 P2): a **parede entra como funcionalidade**, e o
  encaixe já existe, porque `caminharHex` recebe um veto arbitrário (`hex.ts:131`). O terreno
  difícil tem gancho pronto e não usado: a condição `terreno-dificil` existe em `condicoes.json`
  com campo de `velocidade`, e o Grid não a lê. Abre junto a pergunta da **linha de visão**, que
  não existe em lugar nenhum e que o Efeito `passo-relampago` exige pelo texto.

- [ ] **I3 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] As outras abas ainda não ouvem.** Grid e Combate estão no canal; Grupo, Mapas,
  Compêndio, Diário e Arquivos não. A ficha aprovada, o mapa revelado e o handout liberado
  continuam pedindo F5 do outro lado. É barato: `abrirCanal` + um `carregar()` no aviso, como em
  `combate.astro`.
- [ ] **I4 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] Nada garante entrega.** Sem número de sequência, uma mensagem perdida deixa a
  tela velha até o próximo aviso, até religar o canal ou até voltar para a aba. Um contador por
  mesa (um `int` que sobe a cada campainha) deixaria o ouvinte perceber o buraco e pedir tudo.
- [ ] **I14 (renumerado de I5 em 23/09/2026) · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] O anel de Vida remoto aparece em salto.** A peça que anda por ordem de outra
  tela desliza; a Vida que muda por ordem de outra tela pula direto para o valor final, porque o
  desenho troca o nó e transição de CSS não roda em elemento recém-nascido. O caminho é o mesmo do
  `deslizarTokens`: mexer no `stroke-dashoffset` do nó que já está lá.
  **Renumerado na rodada 96:** a sigla I5 era também a do editor de cenário (acima), que é o citado de fora (`02-projeto-harness.md` §0.4 P2) e ficou com ela. O conteúdo deste item não mudou, e nenhum documento citava este pela sigla velha.
- [ ] **I15 · [DECIDIR] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] Sugestão de interface: mostrar juntos os resultados de todos os golpes de
  um Tick.** Registrado pelo autor em 27/09/2026 (item 7f do despacho da Regra do Quase-Acerto),
  sem resolver. Hoje a faixa dos golpes no ar (`pintarGolpesNoAr`, `grid.astro`) mostra um cartão
  por golpe, resolvido um de cada vez pelo mestre; a sugestão é uma tela que reúna o resultado dos
  vários golpes do MESMO Tick (o "simultâneo" de verdade) numa vista só, em vez de o mestre clicar
  cartão por cartão. Sem desenho de tela ainda: só a pergunta registrada.
- [ ] **I6 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] A presença não distingue quem está olhando.** Ela conta abas abertas, e uma
  aba em segundo plano conta igual. O navegador estrangula os timers da aba escondida, então ela
  também **atrasa a própria campainha** quando é ela que escreve (não incomoda na prática: quem
  age está com a aba na frente).
- [x] **I7 · FEITO em 2026-08-12. Névoa de guerra.** Três estados (claro, névoa leve, névoa
  pesada), visão em volta das peças do grupo, fogo e luz abrindo o mapa, e memória do que já foi
  explorado. As perguntas de mesa foram respondidas assim: a névoa é **do grupo**, o explorado
  **fica** (vira névoa leve, que mostra o chão e esconde quem está nele), e o alcance é um **raio da
  cena**, igual para todos. Migrações 23 e 25; o corte é na view `token_visao`, e não na tela. O
  quadro completo e os seis limites que sobraram estão em `Grid_melhorias.md`.
- [ ] **I8 · [ADIADO: o autor, rodada 96 (23/09/2026), por proposta do humano: o próprio item pergunta se o ponteiro ao vivo vale a pena] [DECIDIR] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] Ponteiro ao vivo.** Hoje há o ping (dois cliques acendem uma casa para todo
  mundo, assinada). O passo seguinte é o cursor de cada um deslizando pelo mapa, que é o que as
  mesas virtuais grandes fazem. Custa uma mensagem a cada ~50 ms por pessoa que estiver mexendo o
  mouse, e é a única coisa desta lista que pesa de verdade: vale a pena?
  **Adiado na rodada 96 (23/09/2026), por proposta do humano:** o próprio item pergunta se o ponteiro ao vivo vale a pena.
- [x] **I9 · [DECIDIDO 2026-12-03] O caderno de melhorias do tabuleiro (T96, D-458: as três decisões de regra, terreno por hexágono, altura e face da peça, estão no livro; o código vai com o Grid refeito, N46).** O texto abaixo é o histórico.
  Histórico: **O caderno de melhorias do tabuleiro.** `Grid_melhorias.md` guarda a lista
  inteira do que as mesas virtuais têm, do que os usuários reclamam que falta nelas e do que os
  jogos de combate por turno resolveram (Fire Emblem, FFT, Into the Breach, Grandia, Valkyria,
  XCOM, Divinity, BG3). São ~25 ideias com custo estimado; três delas precisam de decisão de regra
  antes do código (**terreno por hexágono**, **altura** e **face da peça**).
- [ ] **I10 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] As pontas soltas do jogador no tabuleiro.** Em 2026-08-12 o jogador passou a
  mover a própria peça, mirar, conjurar e lançar dano (migração 22: funções `jogador_*`, e não
  policy, porque RLS filtra linha e o que precisa ser filtrado é coluna). Ficaram seis pendências
  pequenas, listadas em `Grid_melhorias.md` na seção "Pontas soltas": as **Proezas** ainda não são
  ação de tabuleiro, a **invocação do jogador não sobrevive ao F5**, a **Absorção não entra no dano
  dele**, a **caixa de acerto vem vazia** do lado dele, o **número de dano só aparece para quem
  enxerga o número**, e o adaptador `sbDoJogador` conhece cinco formas de escrita (nota de
  manutenção, para quando o módulo das Artes ganhar outra).
- [~] **I11 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] A Arte sai no ÚLTIMO Tick, no tabuleiro. PARCIAL em 2026-08-21.** O que entrou
  (§15.6 do `Combate_Tempo.md`): conjurar declara a ação com a anatomia da Arte (Preparo = ciclo − 1,
  Golpe no último Tick), o relógio anda a Velocidade inteira, e o efeito **nasce no Tick do Golpe**
  em vez de na hora do clique; enquanto o relógio não o alcança ele não queima ninguém e não é
  obstáculo, e a mancha aparece tracejada só para o mestre. O estado de preparo coube em
  `arena_efeitos` porque a linha guarda o Tick de nascimento, e `montando()` responde o resto.
  **O que NÃO entrou, e é a parte que esta pendência dizia ser a difícil:** a §5.5 manda a mira e a
  forma travarem **no fim** do preparo, e hoje elas travam na declaração (o mestre escolhe onde a
  bola cai antes de montar). A diferença é de regra e não de tela: com a forma travada cedo, quem
  se move durante o preparo escapa; com ela travada tarde, não escapa. Junto continua faltando a
  janela de **identificar o feitiço** (Inteligência + Ocultismo, Dificuldade caindo a cada Tick),
  que hoje é o +2 ou +4 que o mestre marca à mão.

  **A régua da conjuração (`docs/simulacao/CONJURACAO.md`) cobre só METADE desta pergunta, ligado
  em 24/09/2026 a pedido do humano.** Ela fixa o nível efetivo na declaração, como teto, e reabre
  os Parâmetros no Golpe só para baixar (§2.1 e §2.3). Sobre a forma, diz uma frase: "a
  distribuição exata dos Parâmetros e o formato da figura não precisam estar decididos ainda" (na
  declaração), e não diz quando a figura trava. **Sobre a mira (onde a Arte cai) ela não diz
  nada.** Quem implementar a régua sem ler este item vai manter a mira travada na declaração, que
  é o que o código faz hoje (`conjurar` posiciona a figura antes de montar). A pergunta, que é do
  humano e está na lista única de decisões (`docs/simulacao/caixa/lista-unica-decisoes.md`): com a
  mira e a forma travadas cedo, quem se move durante o Preparo escapa; travadas tarde, não escapa.
  **A marca `[DECIDIR]` entrou em 24/09/2026**: o item carregava a pergunta sem marca, e o contador
  da lista não o via.

  **A parte da Arte está decidida no livro (03/12/2026, prompt 203; D-084):** `regras.json`, `arcano.tempoDaArte`: "Na declaração se compra o tamanho, no Tick do Golpe se dá a forma e a mira. O feiticeiro não fica preso à posição que o inimigo tinha na declaração", no ar desde 86fb96d9. Pela T49, só o Grid diverge (trava a figura na declaração): o que falta é código do Grid refeito, e o item leva a etiqueta [FRENTE RUST]. **A parte do golpe de arma** (acompanhar o alvo que se moveu) foi decidida na T132 (D-474, 04/12/2026): o golpe acompanha andando no Preparo; o que falta é só o Grid.

- [~] **I12 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] O Grid como copiloto: menos toque, mais escolha. FEITO em 21/08; a decisão de regra que faltava (a fonte do alcance máximo do arremesso) está tomada na D-072.** Medido
  antes: **um ataque custava seis toques e um número digitado, e só três dos sete eram escolha**; o
  resto era o mestre transcrevendo para o Grid um número que o Grid já tinha. O documento é o
  `Grid_Automacao.md`: a conta do atrito, o princípio (nunca perguntar o que dá para calcular · todo
  número calculado é campo editável · a mesa escolhe a intenção e o Grid faz a conta), oito emendas
  e o **contrato do improviso** em três degraus.

  **Entraram as oito:** a **folha da ação** (uma caixa só, do acerto ao dano, com a Defesa
  pela escada, o bolo de dados de quem ataca, o modo do dano lido da arma e a Absorção ao vivo, tudo
  editável); o **ajuste avulso com motivo**, que vai para o registro; os **três modos de rolagem**
  no painel ⏱ (`mesa` é o padrão: ninguém rola no site); o **arrasto que ataca**; os **atalhos**
  (A · O · T · 1-9 · Z); o **deslocamento pago** (K20); o **aviso de alcance**; a ação **"outra
  coisa"**; e o **modo TV**. A conta nova do ataque comum é **dois toques**.

  **As duas últimas entraram no mesmo dia.** A ação **"outra coisa"** (emenda F, item no menu e
  tecla `O`) cobra o tempo com a mesma régua do resto, rola o bolo que a mesa digitar, compara com a
  Dificuldade e escreve no registro a frase do mestre, que é obrigatória; custo zero é ação livre.
  No motor entrou `anatomiaLivre`: a ação sem classe resolve **agora** ou **no fim**, e no sistema
  normal as duas colapsam. O **modo TV** (emenda G) esconde a barra da mesa, a da arena, a coluna
  lateral e o campo do custo, deixando o tabuleiro e a ordem de combate; botão, tecla `T`, `Esc` e
  porta de saída flutuante, guardado no aparelho.

  **A distância virou número em 21/08, e a decisão foi MOSTRAR E NÃO APLICAR.** A convenção subiu
  para o `regras.json` (`combate.alcance`): um hexágono no corpo a corpo, dois na haste, e as
  **quatro faixas de −3** do `Arremesso.md`, que são quartos do que SOBRA entre o alcance livre e o
  máximo. As armas de distância ganharam `alcanceLivreFrac` no catálogo, que é o que a regra manda a
  arma dizer ("a arma diz a fração; você diz o resto"). A conta está em `src/lib/alcance.ts` e a
  folha escreve a faixa e o preço; **quem soma é o mestre**, conforme o que o jogador rolou na mesa.

  Ficou de fora, e é o mesmo buraco de sempre: **o arremesso**. O alcance máximo de uma adaga
  atirada sai da Força de Arremesso de QUEM joga, e não da arma, e esse número não chega ao Grid
  (o `RESUMO` não o carrega). Enquanto não chegar, a folha cala para o arremesso, que é melhor do
  que mostrar uma faixa inventada.

  **A marca é `[DECIDIR]`, desde 24/09/2026.** O Arquiteto marcou `[FAZER]` ("é só transporte"), o
  humano discordou, e a conferência no código deu razão a ele: (a) o catálogo dá um `distMax` fixo
  às 8 armas de arremesso de `armas.json`, e o `Arremesso.md` diz que o máximo sai da Força de
  Arremesso de quem joga, então há duas fontes para o mesmo número; (b) as frações do alcance livre
  das armas arremessadas estão só na tabela do `Arremesso.md`, e nenhuma das 8 tem
  `alcanceLivreFrac`; (c) "a folha cala" pode estar velho: `alcanceDaArma` só devolve nada quando a
  arma não tem `distMax`, e essas 8 têm, então a folha mostraria faixas do catálogo com o livre em
  zero (leitura de código, não exercitada na tela). Qual fonte vale é regra, e está na lista única
  de decisões (`docs/simulacao/caixa/lista-unica-decisoes.md`, seção I).

  **A leitura (c) decide a prioridade, e vai ser MEDIDA (pedido do humano, 24/09/2026):** se a folha
  CALA, o item é o que o texto diz; se ela MOSTRA faixa, há número inventado em produção e o item
  sobe. Cinco minutos de navegador da Executora, olhando a folha de uma arma de arremesso, depois que
  a rodada 101 fechar. É medição, e não conserto.

  **MEDIDO em 24/09/2026 pela Executora (`docs/simulacao/caixa/medicao-i12.md`, `8ffc7e0`): a folha
  MOSTRA faixa, e o item sobe de prioridade.** Na bancada, com a arma trocada pelo campo Arma da ficha
  do lance, a folha usa **livre 0 m e máximo = `distMax` do catálogo**, o palpite lido no código. A
  adaga de arremesso (`distMax` 10) a 4 m já sai na "2ª faixa (livre até 0 m, máximo 10 m): -6 no
  acerto", a 7 m na 3ª (−9), a 9 m na 4ª (−12); a azagaia (`distMax` 40) a 4 m e a 7 m, na 1ª (−3). O
  alvo mais perto já leva penalidade. **"A folha cala para o arremesso" estava velho: há número
  inventado em produção**, em toda mesa que arremessa pelo Grid. Não medido: a arma vinda da ficha de
  um PC equipado (o caminho é o mesmo `ra.arma`, não exercitado).

  **Conserto imediato, decidido pelo humano em 24/09/2026, e que NÃO é a decisão do I12:** a folha
  CALA para o arremesso enquanto o número certo não chega, que é o que este item dizia que ela fazia.
  Rodada 103 (`docs/simulacao/caixa/103-despacho.md`). A escolha entre as três opções (o `distMax` do
  catálogo, a Força de Arremesso de quem joga com o `RESUMO` carregando, ou calar de vez) continua do
  humano; calar agora só tira da tela o que ninguém escolheu pôr lá.

  **A fonte do alcance máximo do arremesso está decidida (03/12/2026, prompt 203; D-072):** "a distância do catálogo passa a ser a Efetiva por arma, e a Máxima do arremesso vem do FAA e do peso (D-074)"; `/regras/acoes-corpo-e-movimento`: a Máxima é 7 × FAA^0,7 ÷ peso^0,4 metros. O que sobra é dado e Grid: o `distMax` das armas de arremesso em `armas.json` e `combate.alcance.faixas` em `regras.json` (o modelo antigo dos "quartos"). **O dado não se mexeu, porque a mesa o lê:** `src/pages/mesa/grid.astro` importa `src/lib/alcance.ts`, que lê o `distMax` do catálogo e as faixas de `combate.alcance`; mudar um número do dado muda o que a mesa mostra (T21). Por isso a parte do dado e do código leva a etiqueta [FRENTE RUST], e o `distMax` dos arcos e bestas, que a mesa também usa, continua como está.

- [x] **I13 · O Grid no telefone. FEITO em 2026-08-21**, nas sete fases. O tabuleiro cresceu inteiro numa tela de notebook, e as
  oito emendas do I12 foram desenhadas com mouse na mão. Medido na bancada em 21/08, num viewport de
  390×844 com dedo: **456px de mobília antes do tabuleiro (54% da tela)**, a barra da arena quebrando
  em **6 fileiras**, a página com **1953px** (2,3 telas de rolagem), **44 controles abaixo do piso de
  toque de 44px**, e o tabuleiro abrindo a 100% de zoom numa arena de 24 colunas (mostra 6
  hexágonos). Três defeitos, e não desconfortos: na **folha da ação**, "Errou" e "Acertou · aplicar"
  nascem **fora da tela** (813px de conteúdo em 743 visíveis), o que desfaz a emenda dos dois toques;
  no **registro**, `.rg-acs` nasce com `opacity: 0` e só acende no `:hover`, então **os botões de
  arrumar o registro são invisíveis no dedo**; no **menu da peça**, 439px de altura não cabem em
  paisagem e o encaixe da borda devolve topo negativo. Não existe **pinça** em nenhum lugar do
  `src/`. O plano em sete fases está no `Grid_Mobile.md`, com o princípio (uma superfície de cada
  vez, o tabuleiro é o app), os precedentes que ele copia (a ficha em abas e a mira no dedo) e a
  bateria de bancada que cobra o resultado.

  **O resultado, medido no mesmo aparelho:** a mobília caiu de 456px para **104**, a página deixou
  de rolar (1953px → 844), os 44 controles abaixo do piso de toque viraram **zero**, a decisão da
  folha da ação está na tela sem rolar, e o tabuleiro abre a 55% em vez de 100%. A barra da arena,
  a coluna lateral e a barra da mesa viraram folhas que sobem do pé, e no lugar delas há uma barra
  de polegar montada pelo papel. Entraram a **pinça**, o empurrão de um dedo e o toque duplo, e o
  jogador ganhou a **faixa da vez** (com vibração e título de aba). Tudo cercado pela `cenaCelular`
  do `test-grid.mjs`, nas duas cadeiras e nas duas orientações, que já achou dois defeitos do
  próprio conserto (a altura estimada da barra e o primeiro dedo da pinça contando como toque).

  Duas das três decisões se resolveram na execução (o corte são os dois, largura para o layout e
  `hover: none` para o defeito; o tablet em paisagem fica como está). **Continua aberta uma:** quais
  são de fato os cinco gestos da barra de baixo do mestre, que só uma sessão com o telefone na mão
  responde. Ficaram de fora, listados na seção 5b do doc: a tela cheia e o modo TV no ⋯, as duas
  abas da folha de Em campo, e a mira no dedo estendida ao alvo do ataque.

---

