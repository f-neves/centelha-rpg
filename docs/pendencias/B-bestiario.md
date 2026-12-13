# B. Bestiário

- [x] ~~**B12 · O Grid da mesa não aplica fraqueza/resistência de criatura nenhuma.**~~
  **FECHADO em 08/09/2026, sha `20daeea`.** `elementosCombate()` (`src/lib/mesa-core.ts`) passa a
  centralizar a leitura de `combate.fraquezas`/`combate.resistencias`, usada pelos quatro pontos
  (`artes-grid-mesa.ts` ×2, `mesa-bestiario.ts`, `criaturas.astro`). `scripts/test-elementos-combate.mjs`
  trava a regressão, ligado ao `npm run validate` (confirmado no `package.json`, linha do script
  `validate`). **Conferido em 08/09/2026, contra uma afirmação de fora do arranjo, que o
  achado da frente L não fica inválido:** o caminho de dano da bateria (`scripts/sim/bateria.mjs`
  → `scripts/sim/lib-ponte.mjs`) importa `resolverGolpe`/`fonteRolada`/`defesaEfetiva` de
  `src/lib/lance.ts` (zero menção a fraqueza/resistência nesse arquivo) e `tierDe`/`somarCondicoes`
  de `mesa-core.ts`, **não `elementosCombate`**. Os três call-sites reais de `elementosCombate`
  (`artes-grid-mesa.ts`, `mesa-bestiario.ts`, `criaturas.astro`) não são alcançáveis pela ponte da
  simulação. O B12 nunca afetou nenhum número da bateria, inclusive o teto de 76,7% do item de
  carga do mestre: ele só mudava o dano de Arte e a exibição no Grid ao vivo, nunca a bateria
  standalone. Não havia pré-requisito real, então nada a tirar de porta nenhuma.
- [x] ~~**B1 · Preencher `fraquezas` e `resistencias` nas 308 criaturas.**~~ **FEITO em
  2026-08-10.** Os campos não cabiam no `inimigos.json`, que é gerado, então viraram o **sétimo
  satélite** do bestiário: `src/data/elementos-bestiario.json`, semeado por
  `scripts/gen-elementos.mjs` e embutido no `monsters.json` pelo `gen-monsters.mjs`. **Três
  camadas** dentro do script, cada uma vencendo a de cima: a regra por categoria e tag (64
  criaturas), o **material** de que a criatura é feita (22) e as exceções à mão (14); o JSON de
  saída é descartável. **100 das 308 têm alguma coisa (32%)**, 101 contando a criatura de
  `inimigos-custom.json`, que traz as suas inline e não passa por este script. E a
  previsão do `Arcano_revisao.md` bateu na mosca: são **47 com fraqueza a luz e sagrado**, os 32
  Corruptores mais os 15 Mortos-vivos, os 15% do livro que o Luz mira. O vocabulário ficou fechado
  em 15 palavras e o **validador falha o build** em qualquer palavra fora dele ou em fraqueza e
  resistência ao mesmo tipo. Aparece no bloco do bestiário, em duas linhas novas.
- [x] ~~**B1b · O que a fraqueza faz em número.**~~ **Decidido em 2026-08-10**, e a resposta é uma
  só para todos os tipos: **o dano não é absorvido por nada e é agravado.** Nem armadura, nem
  resistência, nem Absorção natural, nem Centelha; e ainda não fecha com descanso nem com a
  perícia Cura. **Com isso o Luz deixa de ser exceção**: ele é agravado contra as criaturas das
  trevas porque elas têm a fraqueza, não porque a Arte seja especial, e uma criatura de água
  atingida por Raio sofre agravado pela mesma razão. Isso rendeu dado novo: **água e metal
  ganharam fraqueza a raio** (condutividade), cinco criaturas. Escrito em `Arcano_revisao.md` §9,
  pendência 4c e na tabela de dano, e explicado num callout do bestiário.
- [ ] **B4 · [DECIDIR] [ESPERA: a mecânica de clérigo e paladino (F3 e as Trilhas, C); quem move: o autor] Nada causa dano `sagrado` nem `profano`.** As duas palavras só existem
  hoje *dentro* de dois Efeitos de Luz, como condição. São **47 criaturas com fraqueza a sagrado**
  e 8 a profano esperando uma fonte de dano que o livro não tem. Ela viria da mecânica de clérigo
  e paladino: **depende de F3**. Enquanto não vier, metade das fraquezas do bestiário é decorativa.
- [x] **~~B5 · [DECIDIR] [MESTRE: frase proposta em varredura-26-11/mestre.md] `prata` não é representável.~~ FECHADA em 12/12/2026 (D-564):** O Mestre reconhece pela cena o material ou a origem da arma (prata, ferro frio, bênção), sem campo `material` em `armas.json`: a frase está em `poderes-das-criaturas.md`, em "Resistência que depende da arma", com a Resistência à arma comum do lobisomem como exemplo (a prata do vampiro é Fraqueza da Regeneração, outra coisa). O golpe ainda passa pela Absorção (D-329, D-377). *Era:* `armas.json` não tem campo de material, então
  "adaga de prata" não existe como dado. Vampiro e lobisomem têm fraqueza que nenhuma arma do livro
  dispara. Ou entra um campo `material` na arma, ou vira etiqueta narrativa que o Mestre aplica.
- [x] **~~B6 · [DECIDIR] [MESTRE: frase proposta em varredura-26-11/mestre.md] `sol` é ambiente, não ataque.~~ FECHADA em 12/12/2026 (D-564):** O Mestre julga pela cena quando a luz do sol alcança a criatura, e, se a exposição causar dano, vale a forma de fraqueza da Regeneração indicada na ficha (frase em `poderes-das-criaturas.md`, em "Regeneração"; D-367, D-377). A ficha do vampiro, que diz o contrário do capítulo, é da B32. *Era:* Só o vampiro tem, e quem dispara é a cena.
  Talvez pertença à ficha de **Ambiente** (`Acoes_Sistema.md` §8.5) em vez da régua de dano.
- [x] ~~**B2 · [FAZER] Modificadores de Defesa por porte.**~~ Criatura não média não tem ajuste de
  Defesa hoje; o porte já mexe em PV e Absorção, falta a esquiva.
  Fechado em 26/11/2026 (varredura): D-077: "só o menor ganha bônus contra o maior" (+3 por categoria, sem teto); `regras.json:1105` `porteAcerto.nota`: "Só no acerto: NÃO altera a Defesa passiva do alvo, não é modificador de Defesa"; `combate.md:540-541`. D-077 "NO AR desde 22/10/2026"
- [x] ~~**B3 · [FAZER] Rebalancear os brutos grandes.**~~ O pool de ataque deles está acima da régua da
  Centelha (registrado em `Proezas_revisao.md` e `REVISAR.md`).
  Duplicado de B14 (varredura de 26/11/2026): D-152: "As paradas e o dano já estão calibrados para Força e Vigor altos. Se tiver dúvida, consulte a Veterana"; o resto é desafio e ficha: fica a B14 (e a B20, que já a absorve)

**O editor de criaturas** entrou em 2026-08-10 (`BestiaEditor.astro` + `src/lib/bestia-editor.ts`):
botão no bloco de cada criatura e um "Nova criatura", os dois só para o ADM, abrindo um modal de
cinco abas que cobre o esquema inteiro e recalcula os derivados ao vivo. Ele nasceu com três
limitações conhecidas, que são as três de baixo.

- [x] ~~**B7 · [FAZER] O ataque da criatura do livro não volta para o formulário.**~~ O `monsters.json`
  guarda o ataque **já calculado** (`pool: "2d6 +1"`, `dano: "1d6 +2 corte"`, `speed`) e não a
  origem dele (atributo, perícia, dados, mão, penetração), então não há como repopular a linha sem
  adivinhar. O modal mostra o ataque do livro em leitura, marcado como tal, em vez de deixar a
  lista vazia fingindo que a criatura não ataca. **O conserto é no gerador**: o `gen-monsters.mjs`
  preservar os campos de origem ao lado do calculado. Criatura nova não sofre disso, porque ela
  nasce com os campos de origem.
  Duplicado de B9 (varredura de 26/11/2026): Problema do modal de ADM, que a T12/B3 tornou secundário (a ficha agora tem `ataques` estruturado em `src/data/bestiario/*.json`, ex. `golem-de-ferro.json` com `dado`, `pgr`, `multiplicadorForca`). Fica a B9
- [x] ~~**B8 · [FAZER] O modal não edita poderes, técnicas nem artes.**~~ As três listas existem no
  `monsters.json` e o formulário não as toca, então criatura cadastrada por ele sai sem nenhuma das
  três. Encosta em **A9** (como uma criatura carrega Efeito Especial no stat block): não vale
  desenhar a UI das artes antes de A9 dizer o formato.
  Duplicado de B9 (varredura de 26/11/2026): A dependência que ele cita (A9, o formato do Efeito Especial) está fechada (D-274, `poderes-das-criaturas.md:12`; ver `itens-A.md` A9). O resíduo é o modal em si: fica a B9
- [ ] **B9 · [ADIADO: banco, o ponto 2 só vale se a edição escrever no Supabase] `ehAdmin()` não é segurança.** **Triagem de 12/12/2026 (D-565):** O ponto 1 está resolvido: a fonte única das criaturas é `src/data/bestiario`, editada pelo editor B3, e `src/data/inimigos-custom.json` está vazio. Resta o ponto 2: o portão `ehAdmin()` é de interface, não de segurança; basta enquanto o dado é estático e deixa de bastar no dia em que a edição escrever no Supabase.
  Histórico: O site é estático: o modal guarda a edição no
  `localStorage` do navegador e oferece o bloco pronto para colar no `inimigos-custom.json`, que é
  o único caminho que entra no build. Duas pontas soltas nisso. A primeira: **editar criatura do
  livro não tem para onde ir**, porque o `inimigos.json` é gerado, e a correção teria de voltar à
  bancada `conversao-monstros.html`. A segunda: o portão de ADM é `ehAdmin()`, **portão de
  interface e não de segurança**, o que basta enquanto o dado é estático e deixa de bastar no dia
  em que a edição escrever no Supabase, como as fichas já escrevem.
- [x] **B10 · [RESOLVIDO 2026-08-17] `inimigos.json` saía de sincronia calado.** Detalhe em
  `Bestiario_Centelha.md`. A suspeita registrada aqui (**"os números novos são os que a bancada
  manda; os antigos é que estavam velhos"**) estava invertida: **o regen de 10/08 desfez a
  Reescala**. A prova é tripla: a distribuição antes do regen tinha um buraco exatamente no degrau
  que a Reescala **inseriu** (nada em Centelha 2); o `Reescala.md` já avisava, na Fase 6, *"se
  regerar do zero, reaplicar o +1 nos ≥2"*, e o passo não foi refeito; e o **Campeão (herói
  inimigo)**, cujo conceito é "um adversário à altura dos PJs", lia Desperto 2 enquanto Kael, o
  herói de referência, é 3. Quatro criaturas ficaram até impossíveis, carregando Técnica de nível 3
  com Centelha 2. **110 criaturas subiram +1**: as 91 de Centelha ≥3 e 19 das 57 do degrau 2, que
  passou por **triagem** em vez de subir em bloco (sobe quem tem piso técnico 3 ou ameaça 4+; ficam
  no Desperto as 38 de tropa, emboscada e bicho de estrada). Os derivados vieram por fórmula, sem
  delta à mão. **O conserto de fundo:** o +1 passou a morar **na fonte** (bancada,
  `conversao-extra.json` e os builds inline), o gerador ficou idempotente (verificado byte a byte) e
  o novo **`gen-bestiario.mjs --check`** falha o `validate` e o `build` se o JSON commitado divergir
  da fonte, nomeando as criaturas. De quebra, dois resquícios da régua velha saíram do gerador: a
  nota de "acima do teto mortal" ia marcar 16 Semideus como entidade, e o nível de Arte era cortado
  em 5 quando as Artes já têm 6.
- [x] ~~**B11 · [FAZER] Palavra nova de fraqueza precisa de rito para virar oficial.**~~ O vocabulário
  vive em `src/data/elementos-vocab.json` (15 palavras, lido pelo validador, pelo gerador e pelo
  editor) e o **validador falha o build** em qualquer palavra fora dele. O modal aceita palavra
  avulsa e a guarda no `localStorage`, o que serve para rascunhar mas não atravessa: quem quiser
  oficializar tem de editar o JSON à mão. Falta o passo que promove a palavra rascunhada.
  Duplicado de B9 (varredura de 26/11/2026): Vocabulário em `elementos-vocab.json` (9 elementos, 3 físicos, 4 de natureza; o ácido entrou pela D-191); com o modal fora de uso o rito é editar o JSON. Fica a B9
- [x] **B13 (renumerado de B12 em 08/09/2026) · [FAZER] `roladaManual` dobra o bônus fixo em pool
  "0d6" literal.** Colidia de código com o B12 da fraqueza/resistência: as rodadas 17-18 já o
  citavam como "D16c/B12" (`docs/simulacao/caixa/17-executora.md:53`, `18-revisora.md:99`) antes de
  este item entrar no mapa, e quando entrou o código já estava em uso por outro achado. Renumerado
  para não haver dois itens com o mesmo código; o conteúdo não mudou. Achado colateral
  da rodada 16 do Interpor (`docs/simulacao/caixa/16-executora.md`), fora de escopo daquela
  frente. `roladaManual` (`src/lib/rolagem.ts:131`) trata qualquer expressão sem `d6` como "total já
  pronto" quando só um número é digitado, certo para dano fixo de verdade, mas quando a expressão
  é um pool escrito como `"0d6+2"` (caso real de `mon-bat`/`mon-toad`) e a rolagem sai por
  `rolagem=site` e é relida como digitação manual, o `+2` fixo entra duas vezes: uma dentro do
  total rolado, outra somada de novo por `flatDeExpr`. Não corrigido ainda; a Executora contornou
  no teste novo usando um pool com dado de verdade (`3d6+21`) em vez de reproduzir o caso "0d6".
  **Fechado na revisão da rodada 94 (23/09/2026), com prova:** `888a196` (22/09/2026), "roladaManual dobrava o bonus fixo de qualquer golpe com o bolo em zero dado", com asserção em `scripts/test-rolada-manual.mjs`.
- [ ] **B14 · [ADIADO: grande, da Bestiarista com a bancada, junto da B20] Recalibrar nível de desafio e Centelha das criaturas, e revisar as fichas do
  bestiário.** **Triagem de 12/12/2026 (D-565):** A recalibração do desafio e da Centelha das criaturas é trabalho da Bestiarista com a bancada, em cima das fichas refeitas pela B20. **Desde 10/10/2026, a revisão das fichas segue a B20 (o bestiário novo, D-095 a D-103).** Registrado em 26/09/2026, na rodada 115, a partir da proposta do autor, que segue
  abaixo como ele escreveu. **Achado, e não decisão:** no dado vivo, o desafio é o campo `ameaca` de
  `src/data/inimigos.json`, de 1 a 6 nas 309 criaturas; a `centelha` vai de 0 a 10 (só a
  `mon-tarrasque` está em 10). O fator da recompensa de caça é `REC_FATOR` em
  `lore/economia/v2/modelo.py:447`.
  - **Critérios de medição (T185, D-580, perguntas 160 a 162).** Aceitar até meio degrau de
    diferença entre o Desafio de referência e o medido. Se a referência já é uma faixa, vale a
    faixa registrada. Publicar o Desafio medido quando a ficha cumpre a descrição e a medição é
    conclusiva. Se a diferença passar da tolerância, conferir a ficha e a medição. Se o valor
    conflitar com uma referência expressa do autor, levar a curva e o dado que explica a diferença.
    Para o Desafio 0 de bando, vale o menor N que força o grupo de Centelha 0 a pagar um custo,
    conforme a B18.
  - **Plano em lotes (relatório `b14-2-20261212-135237.md`).** Conferir fonte, fixture, motor e
    derivados em cada lote com `test-fonte-criaturas.mjs`, `test-bancada-carga.mjs`,
    `gen-bestiario.mjs --check` e `gen-monsters.mjs --check`.
    1. Calibração inicial. Reproduzir as oito fichas do piloto com a mesma semente e política de
       ataque. Registrar a Tarrasca como fora do alcance desse piloto.
    2. Famílias com mais de 12 fichas com ataque, em lotes de até 12. Animais em nove lotes,
       humanoides em quatro, corruptores e bestas mágicas em três cada. Aberrações, elementais,
       dragões e mortos-vivos em dois lotes cada.
    3. Um lote por família de até 12 fichas com ataque. Humanoides monstruosos, gigantes,
       construtos, celestiais, plantas, outsiders, limos e fadas.
    4. Sem ataque cadastrado. Conferir a integridade da Rã-dourada-venenosa e do Sapo-cururu.
       A medição aguarda uma ação decisiva que o laço possa executar.
    5. Acima de C6. Usar a C-044 para o Dragão Vermelho Adulto e a Tarrasca, com Marilith como
       controle. Registrar a dispersão e conferir se o grupo consegue ferir a criatura. A
       publicação exige que a curva cruze o limiar de 80% e que o limite ofensivo das personas
       permita medir o Desafio.

    Nos lotes por família, medir C0 a C6, comparar as fichas da família com as referências e
    conferir se os poderes decisivos estão cobertos. Rodar 200 lutas por ponto, repetir os da
    fronteira com 2.000 e usar a nova amostra nesses pontos. Se o intervalo do ponto decisivo ainda incluir
    80%, a medida fica inconclusiva. Além do grupo misto, medir os perfis sem armadura e todo
    de malha (C-045) e registrar PV perdidos e recursos gastos. A publicação depende da
    conferência da ficha pela B20.
  - **Proposta do autor (DECIDIR):**
    > Escalas desejadas pelo autor: nível de desafio de 1 a 12 (hoje 1 a 6, os losangos, campo
    > `ameaca`) e Centelha da criatura de 0 a 12 (hoje 0 a 10, campo `centelha`).
    > Definição do autor: nível de desafio X é feito para um grupo de 4 personagens de Centelha X, com
    > habilidades variadas, passarem dificuldade para vencer, gastando recursos e se ferindo. É
    > absoluto, não relativo ao grupo que joga.
    > Personagem sem Centelha fere criatura com Centelha, e o inverso também.
    > Revisar todas as fichas do bestiário por essa definição.
    > Dependência: a recompensa de caça usa o desafio. Se a nova escala cobrir o mesmo perigo em passos
    > menores, o fator da recompensa passa de 1,75 para cerca de 1,32 (um parâmetro em `modelo.py`).
    > Revisar junto.
  - **A escala do desafio, DECIDIDA pelo autor (registrado em 02/10/2026, sem executar):** de 0 a
    12, e nenhuma criatura passa de 9, exceto a Tarrasca (10). O campo `ameaca` (1 a 6, os
    losangos) é o que precisa se ajustar a isso, quando a B14 gravar o desafio nas fichas.
  - **O `REC_FATOR` (1,75 contra 1,32) não é decisão aberta** (autor, 02/10/2026): era da regra de
    Degrau, que saiu no item 2e do fechamento da economia, trocada pela tabela de valor por
    desafio. Conferido em 02/10/2026: o `REC_FATOR` já não existe em `lore/economia/v2/modelo.py`
    (saiu em `5d068c65`, 01/10/2026) nem em outro código do repositório; a citação
    `modelo.py:447` do achado acima é histórica.
  - **Armas naturais (D-066, 05/10/2026), para quando a B14 chegar às criaturas:**
    - uma linha na abertura do bestiário, no tom da Luta desarmada do Cap. XIII: quem tem armas naturais
      (garras, chifres, carapaça, corpo de pedra ou ferro) ataca e se defende com elas, quase todas
      bloqueiam sem tomar dano, e o Mestre julga as exceções;
    - o ataque e a defesa do Golem de Ferro e do Golem de Pedra são revistos com essa regra. A fixação
      dos dois como "media" no `gen-monsters.mjs` (N20) fica como está até lá.
  - **Criatura não tem dupla de garras ou patas (D-068 e a cláusula dos dois Punhos da D-083, 10/10/2026).**
    Só as mãos fazem par (os dois punhos e a mão que conta como arma); chute, mordida, cauda e patas de animal
    são opções de ataque, não par. **As medições da bancada de 01/10/2026 que modelaram "duas armas naturais,
    uma por pata" estão infladas** (davam à criatura o segundo golpe da empunhadura dupla que ela não tem).
    Não as use como base de desafio. **As fichas refeitas nascem com uma arma natural por ação.** O bestiário
    não se edita agora; a divergência fica aqui até a B14 chegar nas fichas.
  - **A Regeneração na conta do desafio (D-362, B2 do autor, 07/11/2026).** Com o pulso fracionado (N/10 PV a cada 6
    Ticks, desde o primeiro dano), duas criaturas caem um pouco abaixo dos 80% no C6, em 2000 lutas: a **marilith (N 9)**,
    de 81,5% para 76,8%, e o **linnorm-dos-penhascos (N 10)**, de 83,8% para 78,4% (`tmp/bancada/regeneracao-b1.md`,
    tabela dos casos refeitos com 2000 lutas, coluna "fracionado"). Pela B2, as duas ficam com o N como está até a B14
    recalibrar o desafio com a regeneração na conta.
    - **Correção (08/11/2026):** A medição de 07/11/2026 da marilith tinha dois defeitos, achados no conserto da bancada (branch `bancada-fichas`, `8f9c6787` e `f0abeecb`; provas em `docs/bestiario/bancada-carga.md` e `../tmp/executora/bancada/causa.txt`): a carga lia o tipo de dano da Espada longa como impacto (é corte), e a cópia do laço contava o pulso desde a entrada na luta, e não desde o primeiro dano, como manda a D-362. Com o motor e a carga certos, a marilith dá **94,7% sem regeneração e 94,2% com ela** no C6, em 2000 lutas: não cai abaixo de 80%. O linnorm-dos-penhascos reproduz 78,4%. Os números do autor (D-362) ficam como ele os disse. O defeito do tipo de dano também atingiu o diabo-barbado, o diabo-chifrudo, o planetar e o solar naquela medição (`../tmp/bancada/regeneracao-b1.md`, nota no topo); a B14 mede todas de novo com a carga certa. A marilith continua na lista da B14 pelo traço de regeneração.
  - **Achado da bancada (07/11/2026), só registro, sem conserto agora:** `scripts/sim/desafio-bancada.mjs` lê
    `ficha.attrs` (o formato de antes de 58db84be, "Integra A5 e A5j ao motor com 155 fontes unificadas") e não
    carrega as fichas de hoje; `desafio-matriz.mjs`, `desafio-5b-bateria.mjs` e `desafio-diagnostico.mjs` importam
    dele. A recalibração da B14 precisa dele lendo as fontes unificadas antes de qualquer número.
    **Consertado em 08/11/2026** (frente 3 do autor, etapa 1, branch `bancada-fichas`): o carregador lê `lerCriaturas()`, os
    quatro scripts carregam, e o `test-bancada-carga.mjs` confere a carga contra o motor (`docs/bestiario/bancada-carga.md`).
    O laço ainda não usa a regeneração, o sopro nem o multiataque: carrega-os como dado.
  - **A bancada de criaturas, decisões da 086 (26/11/2026, por delegação do autor, T22) e o piloto:**
    1. **Laço corrigido (302c99ad, ramo `bancada-b14`):** o `multiataque` da ficha (teto 3, 4 só se a ficha disser, partes diferentes do corpo, −1d6 acumulado por golpe extra), a empunhadura dupla só nas fichas com `regra: 'empunhadura-dupla'` (8), e a Rajada comum não se soma ao multiataque (D-314); antes o laço dava a dupla e a Rajada pela classe a toda criatura. **As medições antigas que usavam a dupla geral estão infladas** onde forem citadas.
    2. **Regeneração ligada por padrão**, com as duas colunas (com e sem) no relatório de marilith, trol e tarrasque.
    3. **Desafio estimado** = a menor Centelha do grupo em que a proporção de vitórias nas 200 lutas é de 80% ou mais, com o intervalo de Wilson de 95% ao lado; fronteira (70% a 90% numa Centelha): 2000 lutas, uma por vez, marcando quando o intervalo contém 80%.
    4. **Desafio 7 a 12 pela C-044, sem tabela nova:** grupos de 4 × m personagens de Centelha 6 (m = 1, 2, 4, 8, 16), k medido como a média geométrica das razões entre as Centelhas 0 a 6, com a dispersão registrada; meio degrau no máximo. **Rodado em 26/11/2026** (`scripts/sim/c044-k.mjs`; o grupo de 4 × m existe na bancada, e com m = 1 é byte a byte o de antes): k = 1,82 (razões por par 1,48 a 2,30, desvio geométrico 1,20; medida grossa); dragao-vermelho-adulto **7** (o `desafio` é em meio degrau, e o k é medida grossa: a estimativa fica entre 6,9 pela interpolação em log m e 7,2 pelo k = 1,82; 15% com 4 personagens e 98,5% com 8); tarrasque **não medível pela bancada** (0% até 64 personagens: a Absorção dele, 22 a 30, passa do dano máximo das personas, 18, que só têm arma comum, sem Arte nem Proeza com dano; o número não vem do tamanho do grupo); marilith 6 como controle. Sem tabela de Centelha 7 a 12; a calculadora de recompensa segue recusando o 10 (`CalculadoraRecompensa.astro:137`, fora de 0 a 9), e a pendência da Tarrasca continua.
    5. **Bando: refatorar depois e NÃO rodar o caminho antigo** (`rodarBatalhaBando`), nem como indicativo (o autor pediu para não propagar erro). Lobo, javali, goblin e orc aparecem como "não alcançado no 1 contra 1; bando depois do refator". O refator (a mesma função de turno do 1 contra 1; indivíduos até 7, Horda a partir de 8) é o passo seguinte.
    6. **Nota de bando, sem desafio individual:** lobo, javali, goblin e bandido-de-estrada. Origem: o autor disse em 28/09/2026, na conversa das regras, "Lobo, goblin, bandido e javali só são desafio em bando"; **não estava no registro com essas palavras** e entra agora com essa origem. Hoje não se grava nada nas fichas.
    7. **Campo novo `desafio` (0 a 12, meio degrau)**, na fonte e no esquema, mostrado como número no /bestiario com a Centelha ao lado (losangos só como reforço visual; `ameaca` fica para a mesa não quebrar): para a noite seguinte; os leitores da mesa viram pendência pela T21. Hoje não se grava nada. (D-518: o campo na fonte e no esquema continua aqui, dentro da B14; mostrá-lo na tela é a B41.)
    8. **Tarrasca fora da tabela, pago por acordo, junto da B-030:** a tabela de recompensa fica como está e a calculadora segue recusando o 10.
    9. **Piloto (26/11/2026, `scripts/sim/piloto-b14.mjs`, modo `melhor`, partes diferentes do corpo na ordem escrita, D-314; 200 lutas por Centelha, 1 contra 1):** desafio estimado urso-pardo 0, ogro 0, trol 1, gigante-da-colina 1, elemental-da-terra-grande 4, marilith 6, dragao-vermelho-adulto e tarrasque acima de 6 (o grupo de Centelha 6 vence 15% e 0%). Nenhuma fronteira (70% a 90%). Tolerância (092): as 10 fichas com Rajada sem número ficam no teto 3 (aboleth, boca-tagarela, dracolisk, ettin, froghemoth, linnorm-do-gelo, linnorm-dos-penhascos, neothelid, pseudodragao, wyvern; nenhuma das oito do piloto é dessas), sem decisão nova. Ressalva da marilith: a ordem escrita do Multiataque dela é primeira a quarta lâmina, e a ficha só tem Espada longa e Cauda, então os quatro golpes saem da Espada longa (sem partes diferentes mapeadas); o resultado dela vale com essa ressalva. A tabela com os intervalos e a coluna com e sem regeneração estão em `tmp/arquiteto/b14/piloto.md`. Tolerâncias: reserva de Vontade = Centelha + 2; a Arte do terceiro personagem = Centelha + 2; as Proezas pelo substituto 3 × Centelha (sem dano); sopro com metros, sem mapa. A mesa não aplica regeneração nem multiataque de criatura (só o `motor.ts` e o livro): a bancada é referência, não paridade.
- [x] **B15 · [CORRIGIDO em 28/09/2026, achado da própria rodada estava ERRADO] O bônus de
  Centelha NÃO sai 0 em toda criatura.** Registrado em 28/09/2026, Fase 1 da Reforma da
  Centelha, como "as 309 fichas do bestiário não têm bloco `pericias`, o bônus de Centelha em
  Defesa/ataque de TODA criatura sai 0". **Essa conclusão estava errada**, achado ao investigar
  o CI vermelho do editor de bestiário na mesma rodada: eu tinha testado passando a ficha SOURCE
  (`src/data/bestiario/<id>.json`, campo `skills`) direto para `stat()`, sem passar por
  `paraStat()` primeiro, que é quem converte `skills`→`pericias` e `willpower`→`vontade`.
  Conferido agora pelo caminho real (`lerCriaturas()` → `paraStat()` → `stat()`): **0 das 309
  fichas** ficam sem Esquiva ou Integridade (as duas têm valor em `skills` sempre), e o bônus de
  Centelha nessas duas Defesas funciona normalmente (ex.: Treant, Centelha 3, Integridade 4,
  `centelhaNaJogada` = 6, Defesa Mental publicada 22). A única lacuna real: **309 de 309 sem
  `skills.sociabilidade`**, mas `stat()` já tem um fallback (linha ~82, igual ao de
  `bestia-editor.ts`) que usa a melhor perícia social presente (Oratória/Manha/Persuasão/
  Liderança/Política) em vez de zerar, então Defesa Social também não sai capada por omissão na
  maioria dos casos. Não há lacuna de dado a preencher aqui; fechado.
- [x] **~~B16 · [FAZER] [MESTRE: frase proposta em varredura-26-11/mestre.md; só a primeira, a da adamantina; a segunda, "imunidade a magia é a Resistência", vai proposta para corte] Tipos de dano fora do vocabulário fechado (ácido, e possivelmente
  outros).~~ FECHADA em 12/12/2026 (D-565):** O que cabia está feito: o ácido entrou no vocabulário (`elementos-vocab.json`, D-191); a prata, o ferro frio e a arma abençoada passam pela Resistência que depende da arma (B5, D-564, `poderes-das-criaturas.md`); a "adamantina do golem" não existe em ficha nenhuma (só a Técnica `pele-adamantina`); a segunda frase proposta, imunidade a magia, foi cortada com razão, porque a imunidade a magia é a Resistência à magia do mesmo capítulo.
  Histórico: Registrado em 29/09/2026, B14 Fase 4, processando o Pudim Negro: a nota dos
  graves diz "dano principal passa a ser ácido", e "ácido" não está no vocabulário de
  `fraquezas`/`resistencias`/`imunidades` (`elementos-vocab.json`) nem é um dos três tipos
  físicos (`corte`/`perfuracao`/`impacto`) que o `tipoDano` de um ataque aceita hoje. Não
  criei palavra nova no vocabulário, conforme o item 8 do despacho original ("resistências
  novas... só anote em pendência, não crie palavra agora"). O Pudim Negro e a Lesma
  Gigante (língua raspadora) ficaram com o tipo de dano físico que já tinham (impacto/
  perfurante) até esta pendência fechar. Achados aplicando o resto das notas mecânicas
  (29/09/2026): a mesma lacuna aparece em "resistência contornada por ferro frio" (Crag
  Linnorm, Sátiro), "resistência contornada por prata ou pelo bem" (Diabo Barbado),
  "resistência contornada por adamantina" (Golem de Argila, Golem de Carne) e "imunidade a
  magia" (Golem de Argila, Fogo-fátuo): nenhuma dessas quatro entrou na ficha, ficam só
  documentadas aqui. "Efeitos mentais" (Crag Linnorm, Cubo Gelatinoso) também não tem
  palavra própria no vocabulário; usei o mais próximo que já existe (nenhum, nestes dois
  casos) em vez de forçar uma palavra errada.
  - **Adiada pelo autor em 03/10/2026** (rodada de pendências de 03/10/2026, Bloco K): o vocabulário de resistências fica
    para depois.
- [x] **~~B17 · [FAZER] Poderes "sem regra ainda" nas fichas.~~ FECHADA em 13/12/2026 (D-579):** Das 75 marcas do inventário, 19 saíram pela D-576 e 47 pela solução 1 das perguntas 152 a 159 do lote 28 (T185). As 9 marcas que restam dependem da cosmologia dos planos, adiada pela D-321, e ficam anotadas aqui: Aranha das Fases (Salto etéreo), Bebilith (passagem entre planos), Cauchemar (Viagem entre planos e passeio etéreo), Couatl e Efreeti (Viagem planar), Janni (Passagem entre mundos), Pesadelo (Viagem entre planos) e Xill (passagem entre planos).
  - **Adiadas pela D-321.** Aranha das Fases (Salto etéreo), Bebilith (passagem entre planos), Cauchemar (Viagem entre planos e passeio etéreo), Couatl (Viagem planar), Efreeti (Viagem planar), Janni (Passagem entre mundos), Pesadelo (Viagem entre planos) e Xill (passagem entre planos).
  - **Triagem de 12/12/2026 (D-565):** As 38 criaturas citadas não têm `artes` gravada (só Cultista, Feiticeiro Menor e Mago de Batalha têm `arte`), e a ficha nova usa habilidades especiais, não descrição por poder. O que resta: 73 habilidades com `classe: "sem regra ainda"`, em 61 fichas de `src/data/bestiario` (não se limitam ao íncubo e ao sereiano da B43, que são 3 delas). Contagem de 12/12/2026 por leitura dos JSON.
  - **Triagem de 12/12/2026 (D-576, relatório `b17-2` do Codex):** 19 marcas retiradas sem decisão nova: 8 habilidades RESOLVE-SOZINHO (Shoggoth, esfinge-ginosfinge, Lillend, Treant, Bodak, carcaju atroz, rato gigante e serpente-marinha, cada uma com os oito campos preenchidos pela D-197) e 11 JÁ-RESOLVIDO-NO-REGISTRO (a visão verdadeira do Planetar e do Solar, a telepatia do Dretch e do Glabrezu, o esqueleto sem medo, o Wyrm vermelho, a múmia, a casca do Treant, a do Vegepygmy, o basilisco e o remorhaz); mais as duas notas de peçonha dos linnorms, sem a marca antiga. As 19 marcas são 17 entradas com `classe: "sem regra ainda"` (que passaram a "regra da ficha") e 2 nomes de sentido que traziam a marca no texto (73 menos 17 dá os 56 de agora). **Restavam 56 entradas com `classe: "sem regra ainda"`** nesta etapa, 47 para o autor e 9 adiadas.
  Histórico: Registrado em 29/09/2026,
  B14 Fase 4, item 3/4/8; **unificado em 29/09/2026** por decisão do autor (as duas
  pendências eram separadas antes e viraram uma só). Cobre:
  - **86 poderes naturais sem `descricao`** (contagem em 29/09/2026, depois de fechar os
    52 graves mecânicos e Balor/Diabo do Fosso/Kraken): poderes de fases anteriores
    (golems, elementais pequenos, dragões, etc.) e das próprias 38 criaturas abaixo, uma
    vez revertidas. Os campos MECÂNICOS (`efeito`, `resiste`, `usos.periodo`, `base`
    quando aplicável) estão completos em 100% dos poderes naturais hoje (conferido por
    varredura própria); só a prosa do `descricao` falta.
  - **38 criaturas com `arte` gravada ainda para reverter a poder natural**, sem nota dos
    graves: não são caster de verdade (não estão na lista fixa dragões/Lich/Couatl/Ninfa/
    Planetar/Solar/Ghaele/Rakshasa/Naga, nem são as três NPCs humanas Cultista/Feiticeiro
    Menor/Mago de Batalha): `mon-aranha-das-fases, mon-archon-cao, mon-assombracao-wraith,
    mon-behir, mon-besta-deslocadora, mon-bodak, mon-bruxa-verde-hag, mon-ciclope,
    mon-cocatriz, mon-diabo-osseo, mon-diabrete-imp, mon-doppelganger, mon-dretch,
    mon-driade, mon-erinia, mon-espectro, mon-ghast, mon-ghoul, mon-glabrezu,
    mon-gorgona-touro-de-ferro, mon-harpia, mon-hezrou, mon-lamia, mon-marilith,
    mon-medusa, mon-monstro-da-ferrugem, mon-mumia, mon-ogro-mago-oni, mon-pegaso,
    mon-pixie, mon-quasit, mon-quimera, mon-sucubo, mon-unicornio, mon-vampiro, mon-vrock,
    mon-wight, mon-xorn`.

  Decisão do autor (29/09): ele vai mandar um arquivo pronto com efeito, usos, resiste e
  descrição de cada poder das 38 criaturas, e as descrições que faltam nas fichas já
  revertidas; a aplicação inteira vira uma rodada própria, fora desta Fase 4. A Fase 5
  não depende disso: lê os campos mecânicos, que já estão completos.
- [ ] **B18 · [ADIADO: grande, da Bestiarista com a bancada, fila da B14] Fila da B14: medir o bando por N, com a Regra de Horda a partir de 8.** **Triagem de 12/12/2026 (D-565):** A medição do bando por N é fila da B14 e depende da bancada.
  Registrado em 01/10/2026, Adendo 3 do fechamento da economia
  (`docs/simulacao/caixa/fechamento-economia-reforma-despacho.md`, item 2c), só anotado: medir fica
  para a B14, sem decidir nada. A recompensa de caça usa hoje "+1/2 desafio a cada dobra dos
  equivalentes", marcado como provisório no capítulo e na calculadora, e a bancada do item 3
  (`docs/simulacao/caixa/fechamento-economia-reforma-relato.md`) contradiz: para N = 1, 2, 4 e 8,
  lobos 0, 0, 1, 2 e worgs 0, 2, 3, 5. Ressalva: o N = 8 rodou como indivíduos
  (`rodarBatalhaBando`), e não como Horda.
  - **Medir** o bando com N = 1, 2, 4, 8, 16 e 32 para lobos, worgs e uma criatura de desafio 2,
    usando a Regra de Horda (`src/content/chapters/combate.md:409`, o esquadrão com Magnitude) a
    partir de 8 (2 por personagem).
  - **Informar** o desafio por N e se a curva casa com "+1/2 por dobra".
  - **Suspeita a registrar:** a Guarda sob pressão (`combate.md:405`) pode pesar demais com 2 a 4
    atacantes (1 worg = 0, 2 worgs = 2).
  - **Ajuste do Adendo 5 (02/10/2026, item 9):** a medição de bando (N = 1 a 32, com Horda a
    partir de 8) passa a informar **quantos indivíduos são precisos para desafio 0, 1 e 2**, para
    lobos, worgs, gatos, cães e ratos. Esse número vai para a nota das fichas de animal comum. As
    fichas de animal comum do bestiário ficam **sem desafio e com a nota** (aplicar quando a B14
    chegar nas 309). A regra que o capítulo já traz: "Animal comum não tem desafio próprio; a ficha
    traz uma nota de quantos formam um desafio 0 para um grupo de Centelha 0, como referência."
  - **Worg é besta mágica, com desafio próprio; lobo é animal comum, sem desafio próprio**
    (Complemento do autor, 02/10/2026, item 11).
  - **Nota da ficha do lobo** (aplicar quando a B14 chegar nas fichas; agora só registrada),
    verbatim do autor: "Animal comum, sem desafio próprio. 1 ou 2 lobos não chegam a desafio 0 para
    um grupo de Centelha 0; uma matilha de 4 é desafio 1; 8, desafio 2 (medição provisória, Fase
    5b)."
  - **A matilha de worgs** (Complemento, item 14): o autor esperava a matilha de worgs em desafio 1
    ou 2; a bancada mede 3, com salto de 0 (1 worg) para 2 (2 worgs). A medição de bando com Horda
    (N = 1 a 32) deve dizer se o salto vem da Guarda sob pressão com 2 a 4 atacantes. Só medir,
    sem decidir.
    **Decidido em 03/10/2026 (P-05):** o exemplo da recompensa passa a tratar a matilha de 4 worgs
    como **desafio 1** (380 pc em `custo-servicos.md`, `test-recompensa.mjs`). A medição continua
    na fila, e não mexe no exemplo.
  - **Critérios de medição (T185, D-580, perguntas 160 a 162).** Aceitar até meio degrau entre o
    Desafio de referência e o medido, respeitando as referências em faixa. Publicar o Desafio
    medido quando a ficha cumpre a descrição e a medição é conclusiva. O Desafio 0 é o menor bando
    para o qual o grupo de Centelha 0 vence pelo menos 80% das lutas e, na maioria das vitórias,
    sofre ferimento ou gasta recurso para defesa ou cura.
  - **Plano em lotes (relatório `b14-2-20261212-135237.md`).** Primeiro, refatorar o laço de
    bando para usar indivíduos até N = 7 e Horda a partir de N = 8. Conferir N = 1 com o piloto, a
    passagem de 7 para 8 e a perda de Magnitude quando cai um membro de uma Horda de 8. Depois,
    medir nestes lotes.
    1. Lobo e worg de N = 1 a 32. Para worgs em N = 2 e 4, repetir com as mesmas sementes,
       suprimindo apenas a pressão que os ataques do bando impõem à Guarda do grupo para medir
       seu efeito.
    2. Gato e cão de N = 1 a 32. Localizar os menores bandos que atingem os Desafios 0, 1 e 2.
    3. Rato Gigante de N = 1 a 32. A nota de rato comum depende de uma ficha individual aprovada.
    4. Controle de Desafio 2 em N = 1, 2, 4, 8, 16 e 32. Confirmar antes o Desafio individual do
       Elemental do Ar (Grande), candidato do piloto, ou escolher o controle no lote da B14.
    5. Notas da T23 para javali, goblin e bandido de estrada nos mesmos seis tamanhos. Completar
       os tamanhos intermediários se a nota precisar deles.

    Registrar custo para o grupo, intervalo da medida, poderes decisivos ausentes e saltos na
    curva. Comparar a curva com a referência provisória de meio degrau por dobra do bando.
- [x] **B19 · [SEM AÇÃO] Dragões (Filhote, Jovem, Adulto) ficam como estão.** Registrado em
  03/10/2026 (rodada de pendências de 03/10/2026, Bloco K, P-08). Decisão do autor: "deixar do jeito que estão, sem mexer".
  Nenhuma alteração de ficha.
- [ ] **B20 · [FAZER] Bestiário novo: refazer as fichas pelas descrições da ficha humana, começando pelos animais.**
  Registrado em 10/10/2026, a partir das decisões do autor D-095 a D-103 (`docs/decisoes-partes/decisoes.md`).
  Etapa atual: só leitura e registro. Nada de conversão de ficha nem de despacho à Executora.
  - **Método (D-095):** cada número sai de uma descrição do sistema, com justificativa e teste de ordem entre
    criaturas. Ordem: regra de construção; fichas de referência aprovadas pelo autor; bancada; comparação com D&D e
    Pathfinder; tabela de conversão; conversão do resto com validador.
  - **Sistema (D-096):** tudo em P/G/R; o Normal fica de lado neste trabalho.
  - **Ataques (D-097):** um ataque por ação (D-068), também para as criaturas.
  - **Piloto (D-098):** todos os animais adultos com Centelha 0, inclusive os pré-históricos. Filhote, atroz e de
    guerra ficam para depois.
  - **Habilidades (D-099) e Bloqueio (D-100):** Briga, Bloqueio e Esquiva sempre; nunca Atirador, Armas ou
    Arremesso. O animal bloqueia como a mão nua (D-088); chifre, galhada e carapaça, como arma.
  - **Campos próprios (D-101):** absorção extra, veneno por id (catálogo de venenos), constrição como Agarrão,
    enxame como uma criatura, marcas de montaria e de carga, comportamento do animal real ou extrapolação marcada.
  - **Imagens (D-102):** as atuais ficam até a troca, uma a uma, começando pelas que vieram dos livros; as novas
    saem do ChatGPT, com guia de estilo e descrição visual por criatura.
  - **Fontes (D-103):** `C:\Users\Neves\ClaudeCode\centelha\fontes-bestiario\` (livros, pesquisa, fatos), fora do
    repositório. Espera o ajuste do portão da pasta mãe (`test-portoes.mjs` seção 7).
  - **Respostas ao inventário (10/10/2026):** o teto 6 é o humano, e cada espécie tem a sua faixa natural (D-104);
    animal gigante continua animal, com Centelha 0, e os 16 entram no piloto (D-105); leituras de Prontidão,
    Atributo mínimo 1, Vontade recalculada, absorção que soma com a couraça, `docs/bestiario/visual/<id>.md` e os
    sete "atroz" que são espécie extinta e entram como pré-históricos (D-106).
  - **Rodada de texto (anotada, sem escrever):** `src/content/chapters/atributos.md` l.74 ganha a frase da D-104
    (o teto 6 é o humano; cada espécie tem a sua faixa natural; a Centelha abre o que passa dela).
  - **Pesquisa, regra de construção e pilotos (10/10/2026):** 30 animais pesquisados (`fontes-bestiario/pesquisa/`),
    tabela comparada, regra de construção e três fichas piloto (lobo, cavalo, urso-pardo), tudo fora do repositório
    em `../tmp/arquiteto/bestiario/`. Respostas do autor (D-107 a D-114): Aparência pela régua humana, a maioria no 6;
    Vontade do animal de 3 a 6; Sobrevivência entra na lista fixa; o valor do Bloqueio sai do quanto o animal bloqueia
    na vida real; criaturas podem ter Habilidades secundárias, inclusive próprias; a jararaca é a quarta piloto, e a
    peçonha botrópica entra no catálogo só com o nome quando a ficha entrar; o urso-pardo está aprovado; o recorde do
    puro-sangue não vale para o cavalo de sela.
  - **Curva e velocidade (10/10/2026):** a análise (`../tmp/arquiteto/bestiario/crescimento-atributos.md`) e a ficha
    da jararaca foram entregues. Resposta do autor (D-115): três camadas, modificador de porte (peso, arremesso e
    velocidade), modificador de anatomia e Habilidades, secundárias e Especialidades para o resto; a Força é
    universal e o porte muda o peso, não o dano. Leituras (D-116): o gorila é Grande; a Força entra no Arranque da
    criatura só até 6; sem secundária de Corrida; a Força dos grandes sai do dano, conferido na bancada.
  - **Modelo fechado (11/10/2026):** Musculatura, secundária de espécie que soma na FAH, e o gorila volta a ser
    Médio (D-117); o peso da ficha do quadrúpede é a capacidade de carga real, sem modificador de anatomia (D-118);
    velocidade = (fórmula do livro + secundária do modo × 0,5) × porte × anatomia, com a Corrida só para
    quadrúpedes (D-119); Grande 1,5 (D-120); fronteira Médio/Grande em 220 kg, guepardo com Corrida 6, cavalo de
    sela com Corrida 1 e puro-sangue com Corrida 3 (D-121). A proposta de peso 0,75 para halfling e gnomo não
    entrou: o autor decidiu 0,5 (D-123, abaixo).
  - **Carga e cinco pilotos fechados (11/10/2026):** a Leve do quadrúpede é a carga medida, ou massa × fração pela
    estrutura (20% com estrutura de carga, 10% sem) × fator de porte (Médio e Grande 1, Enorme 0,75; os outros a
    calibrar); P = 4 × Leve; o mínimo medido sempre vale (D-122). A pesquisa de carga e da velocidade dos pequenos
    chegou (`fontes-bestiario/pesquisa/<id>-carga.md` e `-velocidade.md`).
  - **Rodada de texto e de código, anotada, sem fazer agora (D-123):** halfling e gnomo erguem com fator 0,5, e a
    velocidade não muda; mexe em `src/content/chapters/racas.md` e em `src/lib/ficha-engine.ts`
    (`pesoMaximoErguido`). Não toca no Grid.
  - **Quadro de Regras de Criaturas (D-118), só a lista; o texto entra numa rodada futura:** o quadrúpede ergue com
    a boca só uma fração da Força (Mestre), e a ficha traz dois números, a Carga e o Peso erguido (D-160); secundárias exclusivas por
    anatomia ou raça (Corrida, Musculatura, Voo depois); o agarrar pelo porte (anotado, sem regra); o piso de 1 m
    por Tick para bichos muito lentos (Mestre); o bônus de PV por criatura, com justificativa, numa linha à parte na
    ficha (D-135, que substituiu o PV por massa das D-125 e D-129); a arrancada curta do bote do crocodilo, do
    Mestre (D-126).
  - **Os 30 animais APROVADOS pelo autor (D-128, 11/10/2026):** as cinco pilotos e os outros 25 no modelo final, com o
    PV por massa (D-125) e o nado das D-124 e D-126, em `../tmp/arquiteto/bestiario/aprovacao-30.md`. A Força dos
    animais Enorme para cima fica provisória até a bancada do dano (D-116 d). O primata continua em 0,6 (D-127).
  - **Nado na proporção real (D-124 e D-126, 11/10/2026):** a fórmula humana passa a 0,5 + Vigor × 0,15 + (Atletismo
    + Natação) ÷ 12 (comum 0,80 m/s, teto 2,40); anatomias de nado: nadador e réptil de corpo baixo 3,8, quadrúpede
    1,5, o resto 1.
  - **Rodada de texto e de código, anotada, sem fazer agora (D-124, D-125, D-126):** `src/data/regras.json`
    `derivados.deslocamento.natacao`; `src/content/chapters/acoes-corpo-e-movimento.md` l.49-55 (fórmula e exemplo);
    `src/lib/calc.ts` `deslocamento()` (o nado pede uma casa decimal); `src/lib/ficha-engine.ts` l.1619 (rótulo) e
    l.1713-1721 (tabela de Deslocamento com carga; a armadura na água passa a tirar 40% por ponto de penMov, com piso
    0, em vez de subtrair em m/s); `scripts/test-kael.mjs`, se guardar a Vel. de Natação; no quadro de Regras de
    Criaturas, o PV por massa (D-125) e a frase da arrancada do bote (D-126).
  - **Resíduo 1, o nado, feito em 12/12/2026 (D-569):** a Vel. de Natação humana passou a 0,5 + Vigor × 0,15 + (Atletismo + Natação) ÷ 12 (comum 0,8; teto 2,4), com uma casa decimal, em `regras.json` `derivados.deslocamento.natacao`, `motor.ts` `deslocamento()`, o rótulo e a tabela de Deslocamento com carga de `ficha-engine.ts` e o capítulo `acoes-corpo-e-movimento.md`; a armadura passou a tirar 40% por ponto de penMov, com piso 0 (`natacaoComArmadura`, `regras.json` `natacaoArmadura`). `calc.ts` já não existe (é o `motor.ts`) e a ficha não subtraía a armadura da natação em m/s: ela simplesmente não a aplicava. Ficam as anatomias de nado dos animais (nadador e réptil de corpo baixo 3,8; quadrúpede 1,5; o resto 1), que são das fichas de criatura, e o PV por massa, que a D-135 substituiu.
  - **Plano dos animais que faltam (11/10/2026):** as 84 fichas da categoria Animal, com os 16 gigantes da D-105, em
    `../tmp/arquiteto/bestiario/plano-proximos.md`: 62 por fazer, em 9 lotes.
  - **Antes dos lotes (D-130, D-131):** o esquema da ficha (`esquema-ficha.md`) e a fórmula do voo (`voo.md`).
    **Respondidos em 11/10/2026 (D-132 a D-138):**
    - o porte vem das dimensões, e a massa vai para faixas de massa (Arrátel a Nau, numeradas depois pela D-141) que levam peso, carga, PV e
      couraça (D-132), pelas referências do autor (D-133);
    - o Vigor do animal pesa a resistência do corpo, e o fôlego vai para a Especialidade de Atletismo (D-134);
    - o PV por massa sai, e entra um bônus por criatura (D-135);
    - o voo fica sem porte, e as espécies se separam pela secundária Voo (D-136);
    - o mergulho é só de quem caça mergulhando (D-137);
    - o esquema está aprovado (D-138).
    A régua de porte e as faixas estão em `../tmp/arquiteto/bestiario/porte-faixas.md`; as 30 fichas, refeitas e
    consolidadas, em `fichas/`; o teste de ordem, em `teste-de-ordem.md`.
  - **A régua do autor (11/10/2026, D-139 a D-142):**
    - o porte é o maior entre a altura total e metade do comprimento total, com os mesmos cortes (D-139);
    - as raças jogáveis ficam no porte publicado (D-140);
    - as faixas de massa ficam numeradas, de Faixa 1 a Faixa 7 (D-141);
    - as leituras do Arquiteto estão aprovadas (D-142).
    O teste nos 30 está em `../tmp/arquiteto/bestiario/regua-d139.md`: mudam 12. Duas questões ao autor:
    - o cavalo sai Médio, contra a D-133;
    - o 0,7 do réptil perdeu a razão.
  - **A resposta do autor ao teste (11/10/2026, D-143 a D-153):**
    - Força e Vigor passam de 6 pela física, e os outros Atributos só com a Centelha (D-143);
    - a tabela de PV vale para qualquer Vigor, o que resolve o platô (D-144);
    - a inversão de Vigor é sinal, e não defeito (D-145);
    - a FAH vale para todas as criaturas, e a tabela vai além da 40 (D-146);
    - o espaço sai das dimensões (D-147, anotado na N22);
    - o porte combina massa e maior área, e a D-139 sai (D-148);
    - o voador tem dois portes (D-149);
    - os sentidos entram por bônus, Especialidade ou secundária (D-150);
    - o Arranque segue com Força até 6 (D-151);
    - as paradas e o dano já estão calibrados, e a bancada do dano dos grandes sai (D-152);
    - a besta deslocadora sai, e entra uma criatura nossa (D-153).
    O trabalho está em `../tmp/arquiteto/bestiario/porte-area-forca.md`, com cinco questões ao autor:
    - a regra de porte (recomendada a R1 sem a cauda);
    - a régua de Força e Vigor, com a Força 15 do braquiossauro;
    - a carga e a FAH no quadrúpede, que mexe na D-118;
    - a curva da extensão da FAH;
    - a criatura nova (três conceitos).
  - **A resposta do autor (11/10/2026, D-154 a D-161):**
    - porte pela R2, com o peso e a área exatos (D-154);
    - a cauda grossa conta, e o JSON ganha dados de pesquisa (D-155);
    - o troll pesa cerca de 350 kg (D-156);
    - o Vigor é resistência e fôlego, sem a régua por massa (D-157);
    - a Força se encaixa no animal, e a régua fica só como conferência (D-158);
    - a tabela de levantamento muda para todos, com o bônus do corpo (D-159);
    - Carga e Peso erguido no quadrúpede (D-160);
    - a Enguia-do-Entremeio entra no lugar da besta (D-161).
    O trabalho está em `../tmp/arquiteto/bestiario/levantamento-novo.md` e `enguia-do-entremeio.md`, com questões
    ao autor: a forma de rebalancear a carga, o bônus do corpo contra a D-123 e os multiplicadores de faixa,
    a Força e o Vigor dos gigantes, e as da Enguia.
  - **A fórmula do peso erguido (12/10/2026, D-162):** fechada pelo autor, e depois passada a outra frente, com a
    Veterana. O P das fichas fica provisório, e as Forças encaixadas por feito de levantar ou arrastar também.
  - **A resposta do autor (12/10/2026, D-163 a D-168):**
    - a Força dos gigantes por comparação com o mamute, conferida no Pathfinder (D-163);
    - o Vigor alto dos gigantes, caso a caso (D-164);
    - a carga e o equipamento ficam (D-165);
    - o Minúsculo abaixo do Miúdo (D-166);
    - a Força 0 dos bichos menores que Pequeno (D-167);
    - a Enguia parada até o fim do bestiário (D-168).
    A passada nas 30 está em `../tmp/arquiteto/bestiario/passada-30.md`, com quatro questões ao autor (a raposa
    no Miúdo, a serpente e o porte, o nado do mosassauro e o PV do Minúsculo). O pacote dos Bestiaristas está em
    `bestiaristas-esquema.md` e `bestiaristas-escala.md`, na mesma pasta.
  - **A resposta do autor (12/10/2026, D-169 a D-174):**
    - as faixas de PV dos minúsculos e o peso erguido ficam adiados (D-169);
    - a velocidade fica para o fim, depois do peso erguido; o estranho vira observação (D-170);
    - a raposa fica Miúda, e o corte de massa do Pequeno fica em 4 kg (D-171);
    - os Bestiaristas liberados para os 62, em rascunho, com peso e velocidade provisórios (D-172);
    - nada vai ao ar antes de todas as fichas e do código (D-173);
    - na dúvida, decisão provisória do Arquiteto ou da Veterana, com nota de observação (D-174).
  - **Feito em rascunho (D-175, 13/10/2026):** as 92 fichas em `../tmp/arquiteto/bestiario/fichas/`, todas
    batendo com `calc-fichas2.mjs`, e as pesquisas refeitas. **Próximo passo:** o autor responder às sete
    questões de `../tmp/arquiteto/bestiario/relatorio-leva-62.md`; depois, aplicar as respostas nas fichas.
    A rodada de código (Minúsculo com identificador novo, venenos novos no catálogo, o gerador para o Grid)
    só depois, e nada vai ao ar antes de tudo pronto (D-173).
  - **Etapa anterior (D-175, 12/10/2026):** primeiro a passada nas 30 fichas de referência, em rascunho e com
    as notas de observação; depois os nove lotes de uma vez, com a anatomia provisória onde for nova.
  - **Próxima etapa (substitui a de baixo):** os Bestiaristas produzem os 62 em rascunho, em
    `../tmp/arquiteto/bestiario/`, a partir das 30 aprovadas. Depois, a rodada de código (com o identificador novo
    do Minúsculo), a releitura das notas de observação, e só então a publicação (D-173). O P e a velocidade se
    refazem quando a outra frente fechar a fórmula (D-169, D-170).
  - **Etapa anterior (feita pela D-172):** o autor aprovar a passada e o pacote dos Bestiaristas. Depois, as
    30 fichas são gravadas, e os lotes 1, 2, 3 e 5 começam. O P só vai para o site quando a outra frente fechar a
    fórmula.
  - **Etapa anterior:** o autor responder. Depois, numa passada só, as 30 fichas recebem o
    porte pela R2, o Vigor e a Força de encaixe e o P novo; a tabela de levantamento e a carga entram numa rodada
    de código própria (`regras.json`, `forca-empurrao.ts`, `ficha-engine.ts`, o capítulo e o `test-l85`).
  - **Etapa mais antiga:** o autor responder. Depois, numa passada só, as 30 fichas recebem o porte, a faixa
    numerada, o Vigor novo e os PV. Em seguida vêm o 0,7 do réptil e as serpentes contra a velocidade real.
    Os lotes 1, 2, 3 e 5 só começam depois disso; o lote 4 (voadores) já tem o voo. A largura entra na pesquisa
    dos lotes (D-147).
  - **Anotado, sem regra (D-115):** o porte afeta o agarrar (o grande agarra o pequeno com mais facilidade).
  - **N22, quando a ficha entrar:** o Grid não multiplica o P por porte nem anatomia; o `pesoDoPorte` do Grid
    (`artes-grid-mesa.ts` l.1362) usa pesos que não batem com as faixas novas; o Grid lê só `locomocao.terra` e
    carrega a criatura com `skills2: {}` (então nem Musculatura nem Corrida chegam a ele); a FAH do Grid
    (`forca-empurrao.ts`) não soma Musculatura. O Grid não lê nado hoje; quando ler, o metro por Tick inteiro erra
    até 25% perto de 1 m/s (D-124).
  - **Absorve:** a B14 (desafio, Centelha e revisão das fichas) e a N20 (classe de ataque dos golems) passam a ser
    feitas dentro desta frente quando ela chegar a essas criaturas.
  - **Leitura de apoio, fora do repositório:** `../tmp/arquiteto/bestiario/diagnostico.md`,
    `animais-centelha-0.md` e `inventario.md` (o esquema proposto e as descrições da ficha humana com linha).
  - **Resíduo 2 feito em 12/12/2026 (D-565):** o quadro de Regras de Criaturas entrou em `src/content/chapters/poderes-das-criaturas.md`, na seção "O corpo da criatura": o quadrúpede ergue com a boca só uma fração da Força (o Mestre decide) e a ficha traz dois números, a Carga (o que leva andando) e o Peso erguido (o que arrasta, empurra ou vira), pela D-160, que substituiu em parte a D-118; as secundárias exclusivas por anatomia (Corrida dos quadrúpedes, Musculatura da espécie ou do tipo de corpo); o piso de 1 m por Tick para o bicho muito lento, ao Mestre; a arrancada do bote do crocodilo, ao Mestre. O PV por massa (D-125) foi substituído pela D-135 e não entra. Falta o resíduo 1, o nado (ramo `nado-1212`, D-569).

- [x] ~~**B21 · [FAZER] Regeneração N: a regra sai da bancada (R46, D-325).**~~ Registrado em 05/11/2026. Diretriz do autor:
  a regeneração natural é muito lenta, a ponto de não pesar no combate rápido, salvo nos níveis muito altos; as propostas de
  N PV a cada 6 Ticks são aceleradas demais. A bancada propõe a unidade (por minuto ou por hora nos níveis baixos) e o nível a
  partir do qual pesa na luta, e leva ao autor. Até lá a D-246 segue ("Regeneração N · sem regra ainda"); a R47 (D-326) já está no livro.
  Fechado em 26/11/2026 (varredura): D-361 (B1): "Regeneração N = N PV por minuto, sempre ativa, até o PV máximo"; D-362: "N/10 PV a cada 6 Ticks a partir do Tick do primeiro dano"; `poderes-das-criaturas.md:89` e `:93-95`. A D-246 ("sem regra ainda") deixou de valer

- [ ] **B22 · [ADIADO: D-321 (autor, 05/11/2026): "o autor acerta os planos depois", ligado ao lore F] [ESPERA: o lore dos planos (F3, D-321); quem move: o autor] Os planos: aguarda o lore (R42, D-321).** Registrado em 05/11/2026. Existem outros planos, ainda não fechados.
  Esperam o lore: passeio etéreo (cauchemar), passagem entre planos (bebilith, xill), estado etéreo (item 060) e a origem dos convocados
  (item 122). O livro não ganha o estado Etéreo agora.

- [x] **B23 · [DECIDIDO em 08/11/2026, D-370] Atropelar: a Centelha inteira ou 2 × Centelha (R40, D-319).** Registrado em 05/11/2026. A bancada calcula se
  a Força pura do Atropelar soma a Centelha inteira (como está no livro) ou 2 × Centelha, para que uma criatura de Centelha alta consiga
  parar criaturas grandes. O autor confirmou que o fator é o mesmo nos dois lados (quem atropela e quem quer Parar).
  - **08/11/2026, decidido pelo autor (A1, D-370):** 2 × Centelha, nos dois lados, como exceção escrita à regra do Atributo puro. A bancada mediu com conta de dado exata (`../tmp/bancada/atropelar-prep.md` e `atropelar-tabelaB.md`): com a Centelha inteira, nem C12 passa de 38% para um Médio de Força 6 parar um elefante; com 2 × Centelha, C8 dá 69%. O texto do livro foi trocado em `combate.md` (*Atropelar e Pisoteio*).

- [x] **~~B24 · [ADIADO: preço de Florete, Tridente e Forcado, na revisão econômica (D-360, Comerciante)] Catálogo de armas: as que as fichas usam por equivalência (itens 014, 016, 017, 019, 020 e 021; D-344).~~ FECHADA em 12/12/2026 (D-574):** Preços Comuns: Florete 150 pc, Tridente 50 pc e Forcado 25 pc (D-574, pergunta 148, T184, "solução 1, recomendada"). `armas.json` ganhou `preco` nas três; as três linhas entraram em Armas de Exemplo e nos exemplos das Classes de `armas-e-armaduras.md`; o aviso Provisório de `custo-qualidade-e-equipamento.md` perdeu a frase de que estavam sem preço e a tabela de preços foi regerada; a cópia da bancada (`combate-tempo-bench.html`) também.
  Histórico: **Triagem de 12/12/2026 (D-565):** O catálogo está feito: Tridente, Florete, Forcado, Besta Média, Glaive e a rocha arremessada entraram, e as fichas passaram a usá-los (lote `r-listas-07-11`). Falta só o preço de Florete, Tridente e Forcado, que a D-360 mandou para a revisão econômica.
  Histórico:
  Registrado em 05/11/2026. Por ora as fichas usam a equivalência que já têm: tridente como Lança, florete como espada curta, forcado
  como bordão, besta pesada como Média, rocha como arremesso pesado, armas de gigante como variantes de tamanho. O catálogo vai à
  revisão de armas (Comerciante).
  - **07/11/2026:** Tridente, Florete e Forcado entraram no catálogo (F3, D-360); a Besta Média diz que "besta pesada" é o
    nome da fonte (G3, D-365); a arma de outro tamanho tem a régua do dado base no motor (G1, D-363). Falta a rocha arremessada,
    e as fichas que usam equivalência esperam o lote da Bestiarista (L18).
  - **07/11/2026:** a rocha arremessada entrou como arma de criatura (G1, D-363, `6c17d092`), fora da loja e da ficha de
    jogador, como o autor confirmou na G6 (D-368).
  - **08/11/2026:** as fichas que usavam equivalência entraram com o lote `r-listas-07-11` da Bestiarista (`9455a024`): gigantes com as
    armas do catálogo no Tamanho, as 6 rochas, tridente, florete, forcado e a Besta Média do merfolk. Falta o preço, na revisão econômica.
  - **12/11/2026 (I2, D-372):** a Glaive Serrilhada virou a Glaive (`glaive`), sem Sangramento; o preço fica o da Alabarda
    (280 pc) até a revisão econômica.
- [x] **B25 · [DECIDIDO 2026-12-03] Quem empunha arma de outro tamanho: a regra por peso e Força (T103 e T104, D-464 e D-465: até P ÷ 20 com duas mãos e P ÷ 40 com uma; o peso da arma de outro tamanho, ×2 por categoria acima de Médio e metade abaixo).** O texto abaixo é o histórico.
  Histórico: **Quem empunha arma de outro tamanho: a regra por peso e Força (G4, D-366).** Registrado em 07/11/2026.
  A regra por peso e Força para empunhar arma de outro tamanho: a faixa de peso que cada Força consegue usar, sobre o peso que o
  catálogo já tem (D-366). Por ora o livro diz "Quem empunha" (Cap. XIII): a arma fica um degrau mais leve para quem é uma
  categoria maior, e um mais pesada para quem é uma menor; além da Pesada, o Mestre julga.
- [ ] **B26 · [ADIADO: D-368 (G6), o autor, 07/11/2026: uma seção de armas improvisadas "para depois"] [FAZER] Armas improvisadas: uma seção no livro que ensine o Mestre a calcular o dano de objetos que não são armas (G6, D-368).**
  Registrado em 07/11/2026. Cadeira, mesa, barril, rocha, carroça, árvore, parede. Por ora a rocha arremessada é arma de criatura e usa a
  régua da G1 (dano pelo tamanho). Não escrever agora.
- [x] **B27 · [RESOLVIDO em 12/11/2026, D-372] A ficha .md do diabo barbado, depois da I2 (D-372): a glaive serrilhada como ataque da própria ficha.** Registrado em 12/11/2026.
  O JSON do diabo (`src/data/bestiario/diabo-barbado.json`) foi editado em 12/11 antes da ficha .md da Bestiarista, que ainda diz
  `armas: glaive-serrilhada`. Até o lote dela, reconverter o diabo para no conversor, e a fixture `criaturas-esperado.json` tem a
  entrada do diabo de 12/11 com o sha256 da .md de antes. A lista vai à Bestiarista pelo autor (L18):
  `../tmp/arquiteto/lista-bestiarista-glaive.md`. Fecha quando o lote entrar e a fixture for regenerada.
  - **12/11/2026, resolvido:** a Bestiarista aplicou a lista em `rascunhos/r-listas-07-11/fichas/diabo-barbado.md`. A reconversão
    passa sem parada, e o JSON reconvertido é igual ao publicado em todos os campos de jogo; a única diferença era a `revisao`,
    que o conversor monta só da .md. O JSON do site passou a ser o reconvertido, e a nota antiga da `revisao` (a glaive como item
    do catálogo) saiu; o registro fica na D-372 e nas notas da D-248, D-249 e D-262. A fixture foi regenerada com o sha256 da
    .md nova (`../tmp/arquiteto/fichas-glaive`: as 324 fichas de `tmp/executora/lote/fichas-misto` com o diabo novo), e só
    o sha do diabo e o cabeçalho mudaram. A cópia `tmp/executora/lote/fichas-misto/diabo-barbado.md` ainda é a de antes: o
    próximo lote toma a ficha do diabo da pasta da Bestiarista, e não dessa cópia.
- [x] **~~B28 · [AUTOR-REGRA] Carrossel de imagens do bestiário: o código está pronto; as imagens reais ainda não entraram no repositório (prompt 056-imagens, 25/11/2026).~~ FECHADA em 12/12/2026 (D-564):** Feito em 30/11/2026 no commit `1b1f1af9`: a carga inicial trouxe 442 imagens para 319 criaturas, com 884 arquivos WebP contando as miniaturas. Hoje (conferido em 12/12/2026): 324 criaturas no índice, 582 imagens e 1.164 WebP, todos com o par de arquivos presente e sem órfão; 108 criaturas têm duas ou mais imagens e, portanto, carrossel. *Era:* Substitui a D-179 ("a segunda imagem com `_2`"): o registro da decisão é do Arquiteto.
  O que há: `src/lib/bestiario-imagens.ts` (leitura tolerante do índice, `imagensDe(id, estilo)` ordenado por `n`, até 8 e o total), `src/lib/bestiario-galeria.ts` (lê `src/data/bestiario-imagens.json` com `fs` e try/catch, de modo que ausente ou com JSON inválido vale como sem carrossel e não derruba o build, e descarta entrada sem arquivo em `public/bestiario-galeria/`), `src/lib/galeria-criatura.ts` e a caixa em `bestiario.astro` (quadro 3:2 com setas, miniaturas ao lado e, no celular, embaixo e rolando, teclado, arrastar o dedo, tela cheia pelo `#lightbox`, galeria em grade "Ver todas as N imagens" quando passa de 8), `scripts/sync-bestiario-imagens.mjs` (cópia repetível; dry-run por padrão; só reduz a grande que chega maior que 1200x800 (q75, `fit inside`, sem ampliar) e copia sem tocar a que já cabe; aborta se a origem não for 3:2; compara por conteúdo; só apaga órfão no formato `<id>_NN.webp` e `<id>_NN_mini.webp` e só recusa destino que não seja de galeria) e a fixture de teste (`scripts/fixtures/bestiario-galeria/`, nunca em `public/`). Testes: `test-bestiario-imagens.mjs` (no `validate`) e `test-galeria-bestiario.mjs` (navegador, no `smoke` e na matriz do CI). O smoke do navegador não usa a pasta nem o índice reais: copia a fixture para `public/bestiario-galeria-teste/` e um índice em `os.tmpdir()`, e o site os lê pelos ganchos `BESTIARIO_GALERIA_DIR` e `BESTIARIO_GALERIA_INDICE` (escolha de 25/11/2026), então roda igual no dia em que o conjunto real entrar. `sharp` é devDependency (a versão do lock, 0.34.5).
  Falta: decidir o peso e copiar as imagens da Curadora (`tmp/curadora/bestiario-site/`: 324 criaturas, 578 imagens; 266 MB como estão, uns 144 MB reexportadas a 1200x800 q75; o `.git` já tem uns 486 MB e todo webp trocado entra no histórico para sempre), rodando `node scripts/sync-bestiario-imagens.mjs --gravar`. Regras do carrossel: a LISTA mostra a `_01` do índice como principal (resposta 067), com `srcset` (mini 384w e grande 1200w) e `sizes` "(max-width: 700px) calc(100vw - 2rem), 28rem" (o card mede 341 px a 375 e 445 px a 1280, e a grade o faz variar de 320 a uns 640; por isso, a 1x no computador o navegador escolhe a grande, e a mini só onde o card couber em 384 px), a criatura com uma só imagem no índice também a mostra, sem selo nem lupa; sem índice a lista sai idêntica à de antes (324 cartões; só muda o hash do script do cliente); a tela cheia usa a legenda do índice; REGRA do autor (T16, D-384): nunca cortar imagem e todas do bestiário em 3:2, então o sync RECUSA a que sai de 3:2 (2% de tolerância), as miniaturas e a grade usam `contain` e o card não dá zoom no :hover; a criatura fora do índice (ou com menos de duas imagens válidas) segue sem carrossel e, se não tiver nenhuma no índice, com a imagem de sempre; o campo `estilo` está reservado (hoje só "padrao") para as versões por raça; a troca por clique da D-179 segue nas criaturas fora do índice, porque a mesa e o Grid leem `imagem-escolhida.ts` (D-054).
- [ ] **B29 · [FAZER] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] A Mesa e o Grid seguem com a imagem antiga do bestiário (resposta 067, 25/11/2026).**
  - O livro (a lista de `/bestiario`) diz: a imagem principal é a `_01` do índice das imagens (aquarela com fundo), servida por `srcset`.
  - A Mesa e o Grid fazem: leem o campo `imagens` do dado e `imagem-escolhida.ts` (D-179, a troca por clique), que o carrossel não mexeu (D-054), então continuam com o recorte transparente de antes. Quando o autor quiser a imagem nova na Mesa, é outro prompt.
- [ ] **B30 · [DECIDIR] [ESPERA: quem move: o autor] Os losangos de Ameaça têm contraste baixo sobre a aquarela (conjunto real das imagens do bestiário).**
  - O livro (a lista de `/bestiario`) diz: a imagem principal é a `_01` do índice, aquarela com fundo; o card põe os losangos de Ameaça (◆◇) sobre ela.
  - O site faz: os losangos mantêm o desenho de hoje, pensado para o recorte transparente; sobre a aquarela o contraste é baixo. O autor decide agora: as imagens do conjunto real entraram em 30/11/2026 (B28, `1b1f1af9`), e a espera por elas acabou; o contraste dos losangos continua em avaliação. Numeração: o main tem B28 e B29 do carrossel; esta é a B30.
- [ ] **B31 · [FAZER] [ESPERA: o autor querer o fluxo de propostas no editor novo (070); quem move: o autor] O fluxo "o Arquiteto propõe, o autor aprova" do editor antigo de criaturas não foi portado para o editor novo (Etapa 2, B3, 26/11/2026; resposta 078, sem urgência).**
  - O livro (B3, decisão do autor T12): a fonte única das fichas de criatura são os dados do site (`src/data/bestiario/*.json`), editados pelo editor novo (`tmp/arquiteto/bestiario/editor/fichas-editor-fonte.html`). O autor não tem proposta pendente a migrar (070).
  - O editor antigo (`fichas-editor.html`, agora histórico, com a faixa do 068) tinha a aba "Propostas": o Arquiteto escrevia por lote um `proposta-<lote>.json` (ficha, campo, valor novo, justificativa) e o editor mostrava o campo em azul, com "Aceitar" (vira edição do autor, valor e justificativa juntos), "Recusar", "Aceitar tudo" e "Recusar tudo desta criatura". Uma recusa não volta com o mesmo valor, e o item que mudou desde a proposta fica de fora. O estado ficava só no `localStorage` do navegador do autor, e a proposta pendente nunca ia ao "Exportar". Descrição completa: `tmp/arquiteto/bestiario/propostas-antigo.md`.
  - O editor novo não tem azul, aceitar nem recusar: uma mudança vinda de outra pessoa só entra como arquivo de alterações (versão 2) conferido por quem aplica, e as mudanças de número saem numa lista à parte.
  - Seis propostas ficaram só no antigo (lote "Tamanho e massa no texto das fichas", complemento 2 da D-183, `proposta-tamanho-2026-10-21.json`: `elasmossauro`, `megalodonte`, `mosassauro`, `orca`, `tubarao-branco`, `hienodonte`). Todas editam a seção "No jogo" das fichas .md; essa seção não existe no JSON do site (conferi em duas fichas: nenhum trecho do texto está nos dados). Sem efeito no site; ficam guardadas na pasta do editor antigo.
  - Se o autor quiser o fluxo no editor novo: marcar uma alteração como "proposta a aprovar" no arquivo de alterações, com o autor aceitando uma a uma. É desenho novo; não está no plano.
- [x] **~~B32 · [FAZER] Fichas da T4 (D-377) não aplicadas: trol, vampiro, planetar, solar.~~ FECHADA em 12/12/2026 (D-566):** Aplicada pelo editor B3 em 12/12/2026: `trol.json` com `elementos.fraquezas` vazio (fogo e ácido ficam só na fraqueza da Regeneração 5); `planetar.json` e `solar.json` sem `profano` (o maligno fica só na Regeneração, que interrompe por 6 Ticks); `vampiro.json` com só luz e sagrado em `elementos.fraquezas` e, em `fisiologia.tracos`, a frase final trocada por "Feridas de luz do sol, prata ou fogo só fecham com Arte, Cura ou descanso" (o campo não leva ponto final em nenhuma das 333 fichas). O texto de regeneração das quatro já estava certo (D-329, D-367, D-377). Nenhum número muda; `monsters.json` e `monsters-mesa.json` regerados (a mesa perde as fraquezas fogo, prata e sol do vampiro, fogo e ácido do trol e profano do planetar e do solar).
  Histórico: (Achado da varredura de 26/11/2026, que o chamou B-T4.) T4/T4a (D-377): "o tipo sai da linha `fraquezas:` do bloco Elementos e fica só na fraqueza da Regeneração" (`tmp\revisao-textos\bestiario\lista-bestiarista-t4-regeneracao.md`). Conferido de novo em 26/11 nos JSON: `trol.json` (fraquezas: fogo, ácido), `vampiro.json` (fogo, luz, sagrado, prata, sol), `planetar.json` e `solar.json` (profano). Lote da Bestiarista, no próximo lote do bestiário já combinado (098). **Verificação de 12/12/2026 (a do B6):** confirmou a parte do vampiro: `vampiro.json` diz que o dano de sol, prata ou fogo "ignora toda a Absorção do vampiro e é agravado", e o capítulo (`poderes-das-criaturas.md`) diz o contrário, com o registro do lado do capítulo (D-329, D-367, D-377). A correção da ficha é retirar `fogo`, `prata` e `sol` de `elementos.fraquezas` (preservando `luz` e `sagrado`), trocar a última frase de `fisiologia.tracos` por "Feridas de luz do sol, prata ou fogo só fecham com Arte, Cura ou descanso." e regenerar os derivados (a frase antiga também está em `monsters.json`). Não se aplicou no ramo da D-564.
- [~] **B33 · [AUTOR-REGRA] Sete imagens de elemental sem ficha.** PARCIAL (T113, autor 06/12/2026; D-511): as sete fichas entraram por INTERPOLAÇÃO dos Pequenos, provisórias; o teste de ordem foi feito pela Bestiarista no lote 45 (09/12/2026, D-526) e os números mudaram; falta a medição na bancada (T23) e o vínculo das imagens, que está na B40. (Achado da varredura de 26/11/2026, que o chamou B-CUR1.) `_relatorio.json` da Curadora, `imagens_sem_ficha (ignoradas)`: `elemental-da-agua-grande`, `elemental-da-agua-medio`, `elemental-da-terra-medio`, `elemental-do-ar-grande`, `elemental-do-ar-medio`, `elemental-do-fogo-grande`, `elemental-do-fogo-medio`. Em `src/data/bestiario` só há `elemental-da-agua-pequeno`, `elemental-da-terra-pequeno`, `elemental-da-terra-grande`, `elemental-do-ar-pequeno` e `elemental-do-fogo-pequeno`. Ver AUTOR.
- [x] **B34 · [FEITO] `iffrit` e `incubo`: imagem com nome sem ficha.** (Achado da varredura de 26/11/2026, que o chamou B-CUR2.) `_relatorio.json`: as duas estão em `imagens_sem_ficha`, mas as fichas existem com outro nome: `iffrit` é a ficha `efreeti` (`efreeti.json`) e `incubo` ganhou ficha própria em 02/12/2026 (`incubo.json`, derivada da súcubo, D-420; a súcubo voltou às 27 imagens dela). Regra do autor de 17/11: "humanoides que podem ser homem ou mulher ganham ao menos uma versão de cada". A Curadora casou o `iffrit` com a `efreeti`; o íncubo deixou de ser versão na ficha da súcubo.
- [ ] **B35 · [FAZER] `cao-de-guerra-nessiano` sem imagem (é da Ilustradora); a ninfa já foi refeita.** **Triagem de 12/12/2026 (D-565):** A ninfa foi refeita (`fora_de_3x2_precisa_refazer` vazio). Seguem sem imagem principal o `cao-de-guerra-nessiano`, a `lamia` (também em `fichas_sem_imagem`) e a `rakshasa` (`principal_ausente`), do lado da Ilustradora. Totais do relatório de 12/12/2026: 324 criaturas no índice, 582 imagens, 216 fichas com uma imagem só.
  Histórico: (Achado da varredura de 26/11/2026, que o chamou B-CUR3.) `_relatorio.json`: `fichas_sem_imagem` e `principal_ausente` = ["cao-de-guerra-nessiano"] (a ficha `cao-de-guerra-nessiano.json` existe, sem imagem); `fora_de_3x2_precisa_refazer` = ninfa, `ninfa_verde-mar_pantano.png`, 1024x1536 (refazer sem cortar). Do lado da Ilustradora; só registro. Os totais do relatório: 323 criaturas no índice, 576 imagens, 216 fichas com uma só imagem.
- [x] **~~B36 · [AUTOR-REGRA] Fichas provisórias do íncubo e do sereiano (D-420, 02/12/2026).~~ FECHADA em 09/12/2026 (T162, T163, D-526):** o íncubo foi refeito como criatura própria (lote 45) e o sereiano pelas 49 imagens (lote 46), com o tridente e a besta mantidos (T162) e como PdM do bestiário, capanga, Ameaça 1, Centelha 1 (T163). A raça jogável virou a B42 e os poderes "sem regra ainda" a B43. Texto de antes: As duas fichas novas (`incubo.json` e `sereiano.json`) nascem derivadas: o íncubo da súcubo (mesmos números, texto no masculino) e o sereiano do merfolk, com o corpo e o deslocamento em terra do camponês assustado (o corpo do merfolk tem cauda). O sereiano só tem do autor "humanoides anfíbios de pele azul e barbatana no lugar da orelha" (nome de trabalho); o comportamento dele está "a definir" e o lore é uma frase. Falta: o autor ou a Bestiarista ajustarem números, lore, comportamento, armas e nome, (o `esperado` das duas no fixture, `scripts/fixtures/criaturas-esperado.json`, foi conferido pela Revisora em 03/12/2026 sobre faaad460).
- [x] **~~B37 · [BESTIARIO] A lupa do visor pode ficar fora da tela depois do Esc, quando a página mudou de altura.~~ FECHADA em 12/12/2026 (D-577):** Não reapareceu na repetição de 12/12/2026 (D-577): `node scripts/test-galeria-bestiario.mjs --b37`, novo, abre o catálogo real num servidor recém-subido (carregamento frio) a 1.280 px, rola ao topo com o visor aberto de um cartão a cada 5 do catálogo inteiro (21, até o fim da lista, onde o defeito original apareceu), aperta Esc, espera 400 ms e mede posição, altura da página e foco: 21 de 21 lupas visíveis, clicáveis e reabrindo a criatura certa, e 21 de 21 com foco. A medição original da Revisora (2 a 3 de 20 fora da tela, no site publicado) não se repete; a causa que ela suspeitava (imagens lazy mudando a altura da página) não foi isolada, e o teste fica no repositório para o caso de voltar (se voltar, é ESCALA pela D-518, porque é código de tela).
  Histórico: Sem trabalho agora: entra num próximo lote do bestiário. Depois do conserto do Esc no visor (merge 7069a666), na medição de geometria da Revisora no site publicado (computador, 1280; rolar ao topo com o visor aberto, Esc, ler a posição 400 ms depois), 2 a 3 de 20 ciclos terminaram com a lupa fora da tela; a posição da lupa na página tinha andado milhares de px enquanto o visor estava aberto (exemplo: 9305 para 14044). No fluxo do clique os mesmos cartões deram 80 de 80 a 250 ms. Não se sabe se existia antes do conserto. Hipótese a conferir: as imagens que carregam tarde (lazy) mudam a altura da página enquanto o visor está aberto. Prova da Revisora: `tmp/revisora/veredito-pub-7069a666.txt`. (Pedido das Regras, 158, 03/12/2026.)
- [ ] **B38 · [FAZER] [ESPERA: a recalibração do bestiário] O Desafio das sete fichas que baixaram a Integridade (T115, D-480, 04/12/2026).** Diabo Chifrudo, Fênix, Ghaele Azata, Linnorm do Gelo, Linnorm dos Lagos, Unicórnio e Planetar tiveram a Integridade baixada ao teto (a Defesa Mental caiu 1, ou 2 no Linnorm dos Lagos). O Desafio (Ameaça) delas não foi remedido: fica para a recalibração do bestiário.
- [x] **~~B39 · [DECIDIR] O Tosco do "Machado (base 160 pc)" sai "por até 55 pc", e a Tosca da tabela de Qualidade diz "até ⅓×" (04/12/2026).~~ DECIDIDA (autor, 05/12/2026; D-506), aplicada em 06/12/2026:** o 55 fica. A tabela de Qualidade em `custo-qualidade-e-equipamento.md` passa a dizer "até ⅓× (arredondado para cima ao múltiplo de 5)" (160 ÷ 3 = 53,3 vira 55). Nenhum número mudou.
- [ ] **B40 · [FAZER] [ESPERA: a Bestiarista e a bancada (T23)] Os sete elementais interpolados: teste de ordem, Desafio, poderes ao tamanho, imagens e o Grande da Terra (T113, D-511, 06/12/2026).** As fichas `elemental-da-agua-medio`, `-grande`, `elemental-do-ar-medio`, `-grande`, `elemental-do-fogo-medio`, `-grande` e `elemental-da-terra-medio` entraram provisórias, e o `esperado` delas no fixture é o do motor, A CONFERIR pela Revisora. O Elemental Grande da Terra teve a fonte corrigida ao SRD (Str 24 e Con 17, eram 26 e 21; 20 ft, era 30 ft) e o deslocamento em terra passou de 3, 5, 7 para 2, 3, 5; a Força 10 e o Vigor 7 ficam até a Bestiarista refazer o teste de ordem. O pedido completo, com a conta de cada número, está em `tmp/bestiarista-fichas/PEDIDO-elementais-0612.md`. **Lote 45 aplicado (09/12/2026, D-526):** o teste de ordem foi feito, e os poderes ao tamanho ficaram provisórios; a terra média passou a Vigor 5 (PV 50), a água e o ar grandes a Vigor 6 (PV 54), o fogo médio a Força 3, Destreza 5 e Vigor 4 (PV 37), o fogo grande a Vigor 5 (PV 50), e a água e o ar médios a Força 5; o Grande da Terra manteve Força 10 e Vigor 7 pelo teste de ordem. **Falta:** medir o Desafio na bancada (T23; as Ameaças 3 e 4 são o degrau interpolado e seguem provisórias) e o vínculo das imagens.
- [ ] **B41 · [FAZER] [FRENTE RUST: tela do site atual, D-518] Mostrar o campo `desafio` como número no `/bestiario`, com a Centelha ao lado (B14, item 7).** O que é: a ficha da criatura mostra o `desafio` (0 a 12, meio degrau) como número, com a Centelha ao lado, e os losangos da `ameaca` ficam só como reforço visual. Por que fica para o Rust: é função nova de tela; o campo na fonte e no esquema, e a gravação do valor pela bancada, continuam na B14. Como saber que ficou certo: a criatura que já tem `desafio` gravado o mostra na ficha, e a que não tem continua mostrando só a `ameaca`.
- [ ] **B42 · [AUTOR-REGRA] A raça jogável do sereiano (T163, 08/12/2026).** O sereiano entrou no Bestiário como personagem do Mestre (capanga, Ameaça 1, Centelha 1) e a raça jogável não se decide agora: o autor a decide à parte, no capítulo de raças (`racas.md`), quando quiser. Hoje ela NÃO existe em `racas.json` nem em `racas.md`. Como saber que ficou certo: o autor escolhe o custo, os tetos e os traços, e a raça aparece em `racas.json` (a ficha e o capítulo leem de lá).
- [x] **~~B43 · [FAZER] Os poderes "sem regra ainda" do íncubo e do sereiano.~~ FECHADA em 13/12/2026 (D-579):** A pergunta 158 da B17, respondida na T185, definiu Visita no sonho, Entra pela fresta e Mergulho fundo. As três marcas saíram de `incubo.json` e `sereiano.json`. *Era:* a lacuna dos lotes 45 e 46 (D-526). A revisão do cenário e dos números provisórios do íncubo fica na anotação de origem.
- [ ] **B44 · [FAZER] [ESPERA: a Bestiarista e o autor] Os valores de Voo das fichas do Bestiário agora que a Habilidade Voo existe (T171, Q9 e Q10, 09/12/2026).** A secundária Voo entrou no livro (D-530), e as fichas a gravam em `habilidadesSec.voo` sem terem sido revistas: 90 fichas com Voo 0 (86 delas de bicho que não voa, ruído), 4 que voam com 0 (besouro-de-fogo, besouro-veado-gigante, enxame-de-vespas, louva-a-deus-gigante), 9 que voam sem a chave (arconte-lanterna, arconte-trombeta, ghaele-azata, lillend, os três linnorms, planetar, solar), a águia-real em 3 contra o 0 de D-136, o falcão-peregrino em 1 (caça mergulhando) e o corvo em 5. Além disso, `deslocamento.voo` só grava o voo de batalha em 76 fichas. Não foi mexido nenhum valor. Como saber que ficou certo: uma passada de revisão pela tabela dos sete níveis do verbete, pelo editor B3 e com a lista à parte de mudança de número, conferida pela Revisora.
