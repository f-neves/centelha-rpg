# D. Proezas e Técnicas

Detalhe em `Proezas_revisao.md`.

- [x] **D1 · [FAZER] Fase 3 da migração.** Matar a **banda** de vez (Velocidade independente por nível,
  apagar o campo `banda` e tirar do schema) e **surfar o modificador da trilha na UI**, mostrando o
  valor ao lado da Técnica.
  **Fechado na revisão da rodada 94 (23/09/2026), com prova:** `971b6f4` (17/07/2026) tirou a banda de dado, schema, validador e código e pôs o modificador ao lado da Técnica. Conferido hoje: nenhuma entrada de `tecnicas.json` tem `banda`, e a árvore de Técnicas mostra o modificador.
- [x] **D2 · [FEITO, achado na auditoria de memória de 08/09] Reconciliado.** O texto já bate com a
  régua (`tecnicas.json` traz "+3 em Furtividade", nível×3), não "+2" como este item ainda dizia.
- [ ] **D3 · [ADIADO] [DECIDIR] Densidade dos funis.** Caminhos reaproveitados têm ~3 Técnicas no nível 1
  (funil 3·2·1·1·1), mais enxuto que o padrão de Força. Alargar ou aceitar.
  **Adiado na rodada 96 (23/09/2026), por proposta do humano:** refinamento que ninguém sentiu falta em mesa.
- [x] **D4 · [SEM CAUSA 2026-08-17] O retag já estava feito; o item nasceu de uma leitura errada.**
  A frase da auditoria (**"Defesa Mental agora só aparece em Comando e Marionete"**) fala dos dois
  **Caminhos**, não de duas Técnicas, e "Marionete" ser também o nome de uma Técnica de nível 6 é a
  armadilha. Conferido no dado vivo: as **15 Técnicas** que citam Defesa Mental estão **todas** em
  Comando (9) e Marionete (6), que é exatamente o que o doc manda. As 12 que a auditoria nomeia
  estão lá; a 13ª é **Tom de Autoridade**, que **baixa** a Defesa Mental em 3 em vez de rolar contra
  ela, como o próprio doc prevê; e as outras duas são **Ordem que Pesa** e **Impulso Plantado**, as
  de nível 2 nascidas depois, na Fase 6 da Reescala, nos mesmos dois Caminhos. Nenhuma Técnica que
  a auditoria manda para a Social cita Defesa Mental. **O lado Social não precisa de marcação:** o
  capítulo de Relações Sociais faz da Defesa Social o alvo padrão, e a Mental é a exceção, que é o
  que se marca. O Arcano também está tagueado, com 15 Efeitos citando Defesa Mental. Sobra só um
  detalhe cosmético, registrado e não corrigido: 17 Técnicas sociais marcam o alvo padrão e 15
  vizinhas, de mesmo efeito, não marcam.
- [x] **D5 · [DECIDIDO 2026-12-03] Reorg de conteúdo (T68, D-434: entram, nesta ordem, as três de Perspicácia, Arremesso e Vigarista e Confessor, cada árvore como proposta Técnica por Técnica que o autor aprova antes (como na T18), com o número de `escalasProeza.trilhas` e o "aumenta ou substitui" da T2; Força de Guerra não entra (Punho de Ferro segue Caminho, T61); Presença Aterradora e Salto ficam como referência; Confidente e Confessor seguem a T67; o custo em XP segue a T25). As árvores voltam ao autor uma a uma; a decisão fecha aqui.**
  Histórico: As árvores novas do doc (Atlas reorganizado, Força de
  Guerra, Presença Aterradora, Arremesso, Salto, Vigarista/Confessor, as novas de Perspicácia) ainda
  não entraram na data viva.
- [ ] **D6 · [ADIADO] [DECIDIR] Custo de Técnica e de Arte em ×10.** Ficou de fora da recalibração de XP de
  propósito (largura segue sendo o gasto caro). Confirmar que fica.
  **Adiado na rodada 96 (23/09/2026), por proposta do humano:** refinamento que ninguém sentiu falta em mesa.
- [x] **D7 · [FECHADO por substituição, 28/09/2026] Bônus de Centelha em ataque e defesa.** Levantado em
  24/09/2026: `centelha.md:44` e `:65` diziam "+1 por ponto de Centelha" no ataque e nas Defesas;
  `regras.json:114` (nota de `escalasProeza`) dizia "+2/ponto de Centelha". A Reforma da Centelha
  (despacho `docs/simulacao/caixa/reforma-centelha-briga-despacho.md`) não escolheu um dos dois:
  substituiu a fórmula inteira por **2 × menor(Centelha, Habilidade)** em toda jogada e Defesa, com
  a Centelha do atacante somando inteira (sem teto) só no dano. `calc.ts`, `combate-resumo.ts`,
  `lance.ts`, `grid.astro`, `motor.mjs`, `lib-bestiario.mjs` e os capítulos `centelha.md`,
  `combate.md`, `defesas.md` foram alinhados nessa rodada (commit `adfbb5d7` e o commit desta Fase
  2). Ver **D12** para a jogada só-de-Atributo, que ainda usa a regra antiga.
- [x] **D8 · [FECHADA em 25/11/2026, decidida pelo coordenador por delegação do autor: +3] Mãos Hábeis: +3 ou +2 em Ofícios?** `tecnicas.json` já dizia "+3 em Ofícios" (a régua de nível 1 da trilha Bônus); nada mudou no dado. O "+2" era do `Proezas_revisao.md`, na régua velha. Levantado em 24/09/2026.
  `tecnicas.json:6076` dá "+3 em Ofícios" (a régua de nível 1 da trilha Bônus); `Proezas_revisao.md:606`
  dá "+2". O caso é o mesmo do D2 (o doc ficou na régua velha), mas a Técnica pesa direto no
  ganho por ofício e pede confirmação antes de mexer.
- [x] **D9 · [FECHADA em 25/11/2026: a régua fechou na Etapa 3 e a Técnica foi marcada `pendente: true`] Esquiva Impossível: marcar `pendente: true`.** Decisão do autor
  (26/09/2026, análise externa via ChatGPT desktop, `docs/calibracao/discussao/
  decisoes-entendimento.md`, item 3a): `esquiva-impossivel` (`tecnicas.json`) fica sem efeito
  determinável (não inventar a partir do nome, nível ou custo), e a Técnica deve virar
  `pendente: true` só DEPOIS que a régua (a recalibração de custo/nível das Técnicas, item D6)
  fechar. Ainda não aplicado. **Adiado até a régua fechar**, por decisão do próprio autor.
- [x] **D10 · [DECIDIR] Novo escopo da Prestidigitação.** Registrado pelo autor em 27/09/2026
  (item 7d do despacho da Regra do Quase-Acerto), sem resolver. Proposta: "mãos hábeis sob os
  olhos dos outros" (furto e plantar objetos, trapaça em jogos, sabotagem discreta, truques de
  mão); Abrir Mecanismos continua com fechaduras e armadilhas. Texto do livro ainda por escrever;
  hoje Prestidigitação e Abrir Mecanismos já existem como conceitos em
  `src/content/chapters/acoes-sentidos-e-engano.md:87-94` e `habilidades-secundarias.md:107`, sem
  o reescopo.
  Fechado em 26/11/2026 (varredura): `habilidades.md:46`: "A mão que engana o olho, e o ofício do furto em volta dela: escamotear, sacar sem que se veja, bater uma carteira, cortar uma bolsa, plantar uma prova, trocar um dado viciado ... não é a velocidade, é a testemunha ... a tranca no meio do caminho é Abrir Mecanismos" (texto de 09/08, commit 7850c44c). `acoes-sentidos-e-engano.md` traz Roubar, Trapacear no jogo, Arrombar fechadura e Desarmar armadilha na mesma divisão. C-023(d) "(d) texto do livro por escrever" é anterior a esta conferência. Resíduo: a palavra "sabotagem discreta" não aparece; não muda a regra
- [x] **~~D11 · [AUTOR-REGRA] Proeza de Quase-acerto, com duas alavancas.~~ DECIDIDA (T134 e T135, D-498 e D-499), em 2026-12-04: um Caminho próprio (nome provisório), com a linha da Margem (+3, +6, +9) e a do raspão (+2 a +12), o raspão que sangra e o que conta como acerto; a defesa em Dança da Lâmina:** Registrado pelo autor em
  27/09/2026 (item 7e do despacho da Regra do Quase-Acerto), sem resolver. Uma Proeza/Técnica que
  mexa no Quase-Acerto teria duas alavancas possíveis e independentes: o **dano do raspão** (a
  metade que a arma carrega) e a **Margem** (a metade que soma arma e armadura). Decidir se a
  Proeza mexe numa, na outra, ou nas duas, e o preço de cada caminho.
- [x] **D12 · [FECHADA] Jogada só-de-Atributo, sem Habilidade que sirva de teto.** Registrado em
  28/09/2026, item 1 da Reforma da Centelha. A fórmula nova (2 × menor(Centelha, Habilidade)) exige
  uma Habilidade para travar o bônus; jogadas que rolam **só Atributo** (Vontade pura, Resistir sem
  perícia, alguns testes de Bravura) não têm esse segundo termo. **Decidido pelo autor em
  01/10/2026**: fica assim de propósito, +1 por ponto de Centelha sem teto, como regra oficial (não
  mais "regra de primeira versão" sobrevivendo por acaso). `calc.ts` traz
  `centelhaSoAtributo(centelha)`; a regra está escrita em `src/content/chapters/centelha.md`, junto
  ao item 1 da Reforma.
  **Precisado pelo autor em 02/10/2026** (correção da Reforma, Adendo 1): "jogada só de Atributo" é o
  TIPO de jogada que o Mestre pede ("role Destreza"), e não o personagem com Habilidade 0. "Role
  Destreza + Atletismo" com Atletismo 0 leva bônus 0, pelo 2 × menor; só a jogada de Atributo puro
  pedida leva a Centelha inteira. Os exemplos acima ("Vontade pura", "Resistir sem perícia",
  "testes de Bravura") são de antes dessa precisão e não valem como lista. O critério, verbatim do
  autor (o mesmo de `centelha.md:44`): "O Mestre pede uma jogada de Atributo puro só quando nenhuma
  Habilidade do livro cobre a ação. É sempre o Mestre quem decide, e não o jogador. Se existe
  Habilidade que cubra, ela é pedida, e quem não a tem leva bônus 0." Os dois casos que seguiam com
  o autor foram decididos em 02/10/2026 (despacho dos achados de duas leituras): a provocação do orc
  (`racas.md:169`) é Força de Vontade × 2 + 2 × mín(Centelha, Integridade), como na Defesa Mental;
  e o teste de Virtude não leva a Centelha (achado 16 da Revisão 119).
- [x] **D13 · [DECIDIDO 2026-12-02] Proeza "punho como arma média" (T61, D-428: Técnica Punho como Arma Média, Punho de Ferro nível 1; o par de punhos médios fechou na T63, D-435: os dois ficam médios e fazem par, no ciclo 7).** Registrado em 28/09/2026, Fase 3 da
  Reforma da Centelha/Briga (item 3). O desarmado (`armas.json:1278`, id `desarmado`) subiu de
  acerto 0 → 1 e defesaArma 0 → 1 nessa rodada, mas continua classe **leve** no Quase-Acerto (dano
  médio 1,5) e na régua de dano (1d6−2). Uma Proeza/Técnica que fizesse o punho valer como arma
  **média** (Briga séria, estilo de combate desarmado avançado) foi cogitada e não implementada:
  decidir se existe, o que ela muda exatamente (classe de QA? dado de dano? as duas?) e o custo.
  **Seguimento (T133, D-497, 04/12/2026):** com a Técnica Punhos Temperados (T128), os Punhos usam o tempo da média em tudo: a Rajada na linha da média (teto de 3 golpes, ciclos 6, 8 e 10) e o par de médias em Preparo 2, Golpes 2, Recuperação 3 (`combate.md`).

- [ ] **D14 · [DECIDIR] [ESPERA: a D19 (o orçamento de XP; o custo de Habilidades anda com ele, T14); quem move: o autor] Custo de Habilidades a revisar depois da Parte B.** Registrado
  em 28/09/2026, no despacho da Reforma da Centelha ("Pendências a registrar"): a regra nova
  (2×menor(Centelha,Habilidade) em toda jogada/Defesa, sem teto no dano) valoriza a Habilidade
  alta mais do que a régua antiga (+1×Centelha flat), porque agora é ela quem decide o teto do
  bônus de Centelha, não só o próprio valor da perícia. O preço de XP das Habilidades (capítulo
  de Criação de Personagem) não foi revisado para refletir esse ganho a mais no topo. Adiado
  pelo próprio despacho até a Parte B (a rodada de recalibração econômica, ainda não retomada
  nesta frente) fechar; não decidir nem mexer em preço agora.
- [ ] **D15 · [ADIADO] Botão de Atributo puro.** Registrado em 02/10/2026, decisão do autor no
  despacho dos achados de duas leituras (item 17): sem botão de jogada de Atributo puro na ficha nem
  no Grid por enquanto. O Mestre faz a conta à mão (a Centelha inteira, pela D12).
  `centelhaSoAtributo` (`src/lib/calc.ts`) segue sem chamador.
- [x] **D16 · [FECHADA em 25/11/2026, decidida pelo coordenador por delegação do autor (consulta 014)] O que sobrou do Fôlego: as nove Técnicas da Coração Incansável e o campo
  `folego` das armas, removidos dos dados, do código e dos testes.** Prova antes de remover (`test-ficha-item-inteiro.mjs`, navegador): a ficha salva com `folego-profundo`, `incansavel` e `coracao-eterno` em `proezas` e uma arma com `folego: 15` abria sem erro e sem NaN; as três ids ocultas ainda cobravam 65 XP (Restam 851 XP sem elas, 786 com elas). Depois de remover: abre igual, as ids continuam na ficha (nada é apagado calado), o `folego` da arma some ao regravar (`semFolego`, `equip.ts`) e o XP volta a 851 (quem ainda guardava uma das ids recebe o XP de volta). Achado da Revisora (conhecido e ACEITO): o card "Ver a ficha por dentro" da mesa (`ficha-card.ts`, o laço de `R.tecnicas`) mostra o chip cru "Folego profundo", sem nível, para uma ficha salva antes de 03/10/2026 com uma das nove ids; só ficha pré-outubro e só visual (conserto na N32, para a passada única da mesa). O Caminho `coracao-incansavel` ficou SEM nenhuma Técnica e segue em `caminhos.json` (já não aparecia em lugar nenhum: a ficha e as páginas só mostram Caminho com Técnica); não foi criada Técnica nova. Saíram também `src/lib/modulos.ts` (`tecnicaDisponivel`, agora sem uso), o campo `modulo` das Técnicas e dos esquemas, o `folego` dos esquemas das armas (`content.config.ts`, `validate-data.mjs`), o `scripts/add-folego.mjs` e a coluna Fôlego da lista de equipamentos gerada. Registrado em 03/10/2026 (D-016, rodada de pendências, Bloco C). O Fôlego saiu
  do sistema (capítulo, reserva, ficha, mesa, condição "Sem fôlego"), mas, por decisão do autor, ficam
  nos dados, ocultos e inertes:
  - as nove Técnicas com `modulo: "folego"` da Proeza `coracao-incansavel` (`folego-profundo`,
    `segundo-vento`, `marcha-forcada`, `incansavel`, `pulmoes-de-ferro`, `sem-limites`,
    `vigor-inesgotavel`, `coracao-eterno`, `folego-de-sobra`), que `src/lib/modulos.ts`
    (`tecnicaDisponivel`) mantém fora da ficha e das listas;
  - o campo `folego` de cada arma (`armas.json`) e dos schemas (`scripts/validate-data.mjs`,
    `src/content.config.ts`), que nenhuma tela mostra mais.
  Decidir o destino de cada um junto com a recalibração das Proezas.
- [ ] **D17 · [ADIADO: D-053 e D-059: as fichas de exemplo ficam até o fim da revisão] [DECIDIR] Revisar as fichas de exemplo (Kael, Sora, Veil, Bram) ao fim da revisão do sistema.**
  Registrado em 04/10/2026, rodada 10 do veterana-1e (D-053). As fichas são só direcionamento. Elas ficam
  como estão até o fim da revisão do sistema, quando o autor volta a elas.
  - Bram precisa do corte das Artes ao nível 3, com total 1401 (D-044). A seção dele na Criação
    (`criacao-de-personagem.md:151` em diante, a linha de abertura em `:153`) continua com as Artes no
    nível 5 e não foi tocada.
  - Pontos do veterana-1e pulados por D-053, para quando o autor voltar às fichas:
    - N1 (a Sociabilidade de Veil);
    - ART-26 (Derivados, "Cabe no orçamento", nota Pendente com "quatro exemplos", Exceção declarada de
      Veil);
    - BRAM (abertura, Secundárias, Artes, frase final, Total);
    - TECNICAS-EXEMPLOS (as contagens e os totais da decisão 36: 1065, 1323, 1864);
    - C20a (Atributos 415, Habilidades 208, Virtudes 74 de Bram);
    - ART-25 (Acerto Arcano nas Secundárias de Veil e de Bram).
  - BRAM também pede o título novo da seção O mortal-tocado ("magia como estudo, com teto de Centelha") e
    o parágrafo de abertura reescrito. A seção já foi reescrita pela D-038, com texto do autor, e na
    rodada 10 entrou só a troca da frase da Mana ("uma reserva separada da Vontade e do mesmo valor dela").
    O título e o resto do parágrafo do BRAM esperam o autor.
  - **A D-047 precisa ser revista pelo autor: a troca não existe.** A linha de Técnicas das fichas não
    nomeia Técnicas, só dá uma contagem (Kael "29 | 450", Sora "35 | 590", Veil "34 | 615", Bram "12 |
    120").
    - No catálogo (`tecnicas.json`), "todas as de" cada Proeza até o nível da ficha dão Kael 19 (285 XP),
      Sora 19 (270), Veil 23 (375) e Bram 6 (60).
    - Três delas pedem uma Técnica de outra Proeza que a ficha não tem:
      - Encontrão Relâmpago (Kael, Vento 3) pede o Golpe Pesado, de Punho de Ferro;
      - Comando Inspirador (Sora, Comando 3) pede a Presença Imponente, de Lenda Viva;
      - Investida Devastadora (Veil, Punho de Ferro 3) pede o Salto do Grilo, de Vento.
    - As outras Técnicas de nível 3 dessas Proezas já estão na contagem, e no catálogo inteiro não há
      nenhuma Técnica de nível 3 sem pré-requisito.
    - A opção "fica sem" daria Kael 18 (265 XP, total 1045), Sora 18 (250, total 1303) e Veil 22 (355,
      total 1844).
    - Escolha do Arquiteto na rodada 10: (c), as fichas não mudam e o caso vai ao autor.
    - Respondido pelo autor em 04/10/2026 (D-059): as fichas ficam sem a Técnica (Kael 1045, Sora 1303,
      Veil 1844), aplicado só ao fim da revisão, e o Arquiteto pergunta antes de mexer.
  - A "Exceção declarada" de Veil (`criacao-de-personagem.md`, seção Veil) ainda diz "o teto de criação é
    Centelha 3". A D-055 tirou esse teto, mas a frase é da ficha (D-053) e espera a revisão.
  - Fora das fichas de exemplo, na ficha do site: `src/lib/ficha-engine.ts:174-175` ainda marca o teto
    de Arte Centelha + 2 como TOLERÂNCIA ("ainda não é definitivo", LEVANTA QUANDO o autor fechar o
    teto do mortal), e o comentário de `:177` diz "provisório". O teto foi fechado pela D-006 e saiu do
    livro como "provisório" na rodada 8. O código não foi tocado (rodada 12, ordem do Arquiteto).
- [x] **D18 · [FECHADA em 25/11/2026, decidida pelo coordenador por delegação do autor (consulta 008)] O efeito novo da Técnica Ambidestria: "Golpeando com as duas armas, a Defesa no Tick do Golpe fica em −2, e não em −4."** O mesmo alívio que o livro já dá a quem golpeia com uma só (`combate.md`, a régua das fases). Livro e dado (`tecnicas.json`); a ficha não mostra a Defesa por fase, então só o texto; o Grid não muda (D-054, N29). Registrado em 10/10/2026, vindo da K18
  (`K-combate-linha-do-tempo.md`), fechada pela D-091: a mão inábil não tem penalidade extra, então o que a
  Ambidestria fazia (tirar o −2d6 da inábil) sumiu. Na rodada 9 do plano das armas a Técnica fica na lista, com
  a descrição e "efeito em recalibração" (para não quebrar ficha salva), e a ficha deixa de lê-la.
  - **Candidata já levantada:** o "alívio de defesa", golpear com as duas e ficar a −2 em vez de −4 no Tick do
    Golpe (`Combate_Tempo.md` l.1234-1236). A outra candidata de lá, tratar par com média como par leve, foi
    medida (67,7%) e descartada.
  - Decidir junto com a recalibração das Proezas (decidido: a candidata do alívio de defesa, em 25/11/2026).

- [ ] **D19 · [ADIADO] Orçamento de XP da criação (R54).** Registrado em 05/11/2026. O autor adiou: o orçamento vai ser
  recalculado depois. Nada muda no livro agora; os exemplos que não fecham (Lia: 630 gastos) ficam como estão até o recálculo.

- [x] **D20 · [DECIDIDO 2026-12-02] Recalibração das Proezas (último resíduo, a "Margem alta" do Enigma Vivo, decidido pela T60, D-427) (D-358): as Técnicas de nível maior que repetem o bônus de uma de nível menor sem dizer se aumentam ou substituem (T2, D-374).** Registrado em 15/11/2026.
  A T2 do autor manda que o texto da Técnica de nível maior diga se aumenta ou substitui a de nível menor (se não substitui, valem as
  duas; se substitui, vale a de nível maior), e que "o custo das Técnicas que substituem entra na recalibração das Proezas". O
  levantamento de `src/data/tecnicas.json` achou **89 pares em 46 Caminhos, com 64 Técnicas de nível maior a decidir**, e mais 23
  casos duvidosos: `docs/calibracao/proezas-t2-aumenta-ou-substitui.md` (critério, método, cada par com os dois textos). Quem decide
  cada uma é a recalibração, não a revisão de textos: o texto das Técnicas não muda antes dela. A D18 (Ambidestria, fechada em 25/11/2026) e o cansaço do
  poder inato (fechado em 25/11/2026: frase para o Mestre em `poderes-das-criaturas.md`, consulta 009, com exemplo, D-087), que a D-358 já pôs na mesma recalibração, seguem nos itens deles.

- [ ] **D21 · [ADIADO] [DECIDIR] A ficha não calcula a Rajada nem a Investida com Técnica: o Frenesi (C20) e a Investida Devastadora (C21) valem só como texto (25/11/2026).** Decididos pelo coordenador por delegação do autor (consultas 010 e 011); texto no livro e em `tecnicas.json`.
  - **Adiado pelo autor (01/12/2026, T38, D-407):** "Recomendado, mas anotado que vamos colocar a ficha para calcular automaticamente no futuro, quando finalizarmos o site em Rust". Hoje a ficha não calcula Técnica de nenhuma Proeza (Frenesi e Investida Devastadora seguem como texto, como todas); a ficha vai calcular as Técnicas automaticamente quando o site em Rust estiver finalizado. A anotação para a frente Rust vai por quem a coordena; este repositório não tem pendências do Rust.
  - O livro diz: Frenesi, "por 6 Ticks, suas Rajadas saem sem o −1d6 acumulado por golpe; o teto de golpes é o da arma".
  - A ficha faz: a Rajada da ficha (`ficha-pgr.ts`, `ficha-engine.ts`) não lê Técnica nenhuma; quem usa o Frenesi aplica o texto à mão. Se o autor quiser a conta na ficha, é uma passada própria (código; consulta).
  - Investida Devastadora: "+1 de dano a cada 2 m percorridos na investida, até +7"; a Investida da ficha soma a Força mais uma vez e nada mais.
  - **Andamento da D20 (25/11/2026):** RT-132 fechada (consulta 012, adendo 064): Reflexos Premonitórios, "+6 na Iniciativa; 1×/cena, obrigue o atacante a refazer o acerto contra você", e soma com a Proeza do Destino (a de nível 3 é passiva, grátis e só contra o acerto do atacante; a Proeza do Destino é ativa, custa 5 de Energia e 1 de Força de Vontade e vale para qualquer rolagem; substituir tiraria de quem chega ao nível 5 o refazer grátis; o critério 3B compara números de trilha, e a trilha `estado` não tem número).
  - **RT-066 fechada (25/11/2026, consulta 013):** revogado o "paga só a diferença" da versão maior de um Efeito; cada Efeito custa 4 × o nível dele, cheio (como a D-374 fez com as Técnicas). Saíram a linha "Em revisão" de `arcano.efeitos.upgrade` (`regras.json`) e o item do quadro "Em revisão" da página das Artes. O campo `escalonavel` de `efeitos.json` fica como está: nada o lê além do esquema (`content.config.ts`), e nenhum código decide custo por ele.
  - **D20, o 3B aplicado (25/11/2026):** 42 textos de Técnicas de nível maior ganharam a frase "substitui a ..." (os 31 pares SUBSTITUI do levantamento, os de texto duplicado, P27/P31/P32 e, dos casos duvidosos, o D1 do Quebra-Muralhas, cuja regra já estava na nota do Caminho), em 31 commits, um por Caminho, em 5 lotes (a conta por par em `tmp/arquiteto/recalibracao/lote-01.md` a `lote-05.md`). Ficaram FORA, por regra do próprio 3B: os 29 pares de estado (sem número), 5 pares de trilhas diferentes, os 22 casos duvidosos restantes e a unidade da Penetração: vão à consulta (`tmp/arquiteto/recalibracao/consultas/09-d20-fora-da-conta.md`, com a minha proposta em cada um). Os 63 achados de equilíbrio: nenhum número fora da trilha (`achados63-veredito.md`).
  - **D20, o que ficou fora da conta, decidido (25/11/2026, respostas 072 e 074):** P45 SUBSTITUI na Defesa dos aliados; P65, P67, P80 e P88 SOMAM; a Penetração é Absorção ignorada e ganhou "(Absorção ignorada)" na primeira menção de cada Técnica; os duvidosos D3 a D8, D10 a D21 e D23 foram escritos como o coordenador aprovou (D3 depois de conferir o teto de +6 de `combate.md`: ele cobre só bônus de Defesa, e o −9 do Borrão é do atacante); D13: o "cura o dobro" vale para a cura recebida de outra fonte, não para a própria Regeneração; D22: o Coração Aberto dá a jogada do Farejar a Mentira em toda mentira ou disfarce social; D23: SOMA, e "Margem alta" NÃO está definida no livro (pendência de texto, sem número inventado). D2 e D8 ficam em SOMA e sem número (resposta 076: só as quantidades ganham número; a lista das 95 Técnicas de topo está em `tmp/arquiteto/recalibracao/topo-sem-numero.md`).
  - **D7 e D12 viram SOMA (resposta 074; a 072 fica corrigida neste ponto):** a aprovação do SUBSTITUI vinha de uma premissa velha (antes da RT-020 o Aguentar o Tranco ignorava só o Machucado de −1); com o Machucado inteiro (−2) ignorado, "substitui" deixaria o Machucado pior para quem tem as duas. Teimosia: "Soma com a Técnica Aguentar Firme: a Aguentar Firme zera o Machucado, e esta tira 1 dos estados piores."
  - **Correções da Revisora (89342540):** P27 por componente (o dano soma, o total é +2d6; a Penetração de +4 substitui a do Tiro Certeiro), P44 e P82 com escopo ("enquanto ativa", "no que as duas fazem igual"), P87 sem o parêntese sobre a provocação, e P69 SOMA (a Sempre Alerta ficaria sem uso com "substitui").
  - **Pendência de texto resolvida em 02/12/2026 (T60, D-427):** a "Margem alta" do Enigma Vivo é uma Margem ou mais (6 acima da Defesa Social); a Técnica diz isso.
  - **Coração Incansável (T18, 075, 25/11/2026; 256622fb):** o autor aprovou as nove Técnicas novas, sobre o Desgaste, com os mesmos nove ids e nomes (molde: Carne Teimosa; 175 XP; regras do autor: as que ignoram degraus não somam, vale a maior, e "ignorar um degrau" é só a penalidade, com o degrau contando no teto de 4). O Caminho voltou a ter Técnicas e saiu da situação "sem nenhuma Técnica" que o fbc83892 deixou; a marca "em revisão" que eu tinha preparado foi descartada (diff em `tmp/executora/marca-em-revisao.diff`). A conta de cada Técnica está em `tmp/arquiteto/recalibracao/lote-06.md`. Com os ids reaproveitados, o chip cru do `ficha-card.ts` (N32) deixa de aparecer para essas nove; vale só para uma id que alguém tire no futuro.
- [x] **~~D22 · [DECIDIR] A Fortaleza Mental não diz quanto dura (03/12/2026).~~ DECIDIDA (autor, 06/12/2026, "a opção recomendada"; D-512), aplicada em 06/12/2026:** a Fortaleza Mental dura uma cena (texto da Técnica em `tecnicas.json`). A Técnica Fortaleza Mental (Mente Serena, nível 4, T79, D-442) "barra Técnicas de Comando e de Marionete e Efeitos de Fascinação de nível até 4", mas o texto não traz o degrau de duração: ela ficou fora da tabela das 16 Técnicas da T81 (D-444). Falta o autor dizer o degrau (a régua é 1 ação, 6 Ticks, 1 cena, várias cenas, horas, 1 dia ou mais) ou outra regra de duração para ela. Achado da leitura das Decisões (prompt 203, ponto 5); o texto não foi mudado.
- [x] **~~D23 · [DECIDIR] A última frase da Imortalidade Tênue pode ser lida como valendo também depois do uso do dia (03/12/2026).~~ DECIDIDA (autor, 06/12/2026, "a opção recomendada"; D-512), aplicada em 06/12/2026:** a Imortalidade Tênue protege só enquanto o uso do dia durar; gasto o uso, a morte comum volta (texto da Técnica). A Técnica (Cerne Vital, nível 6, T86, D-448) termina: "Uma vez por dia. Só a destruição do corpo (queimado até as cinzas, desfeito, esmagado sob uma muralha) mata você." Lida solta, a última frase pode querer dizer que só a destruição do corpo mata, mesmo depois que o uso do dia já foi gasto, quando a intenção é que, gasto o uso, a morte comum volte a valer. Falta o autor dizer qual das duas é. Achado da leitura das Decisões (prompt 203, ponto 5); o texto não foi mudado.
- [ ] **D24 · [ADIADO] [ESPERA: a recalibração das Proezas (D20, D-358)] A lista da recalibração: oito Técnicas fortes e três Efeitos (T129, D-490, 04/12/2026).** O autor decidiu anotar e levar à recalibração, sem mudar o livro agora; a régua é a das trilhas (T14). Cada linha é a da pergunta 93 (lote 12):
  - **Escudo de Carne** (Agarrão do Urso, nível 3, 3 de Energia): a cobertura é só +2, mas o desvio pesa; com Defesa 14, 37% dos golpes de fora caem no agarrado e só 38% em quem agarra (sem a Técnica, 63%).
  - **Aperto Esmagador** (Agarrão do Urso, nível 5, 5 de Energia e 1 de Vontade): toda manutenção que supera parte a arma ou o escudo e ignora a Absorção da armadura (a trilha de Penetração do nível 5 já é "toda a armadura"), e ainda soma o +1d6 da Prensa Crescente e o +3d6 do Dominar a cada manutenção.
  - **Velocidade Divina** (Vento, nível 6, 6 de Energia e 1 de Vontade): uma ação inteira num Tick, sem Preparo que se veja, sem interrupção e sem Reflexiva do alvo; "Velocidade até 7" inclui a Arte de grau 5 ou 6. Uma vez por cena.
  - **Ataque Relâmpago sem Preparo** (Vento, nível 5, 5 de Energia): um ataque a mais a cada 6 Ticks, que ocupa só 1 Tick, sem Preparo e sem Recuperação; com 18 de Energia, três por cena.
  - **Disparo Múltiplo** (Olho de Águia, nível 3, 3 de Energia): dois alvos no tempo de um tiro, sem os +2 de Velocidade da Rajada; na Besta Grande, 7,5 Ticks por alvo em vez de 15.
  - **Fortaleza Mental** (Mente Serena, nível 4, 4 de Energia): barra 9 das 12 Técnicas de Comando, 7 das 9 de Marionete e 4 dos 6 Efeitos de Fascinação; o texto não diz quanto dura (D22).
  - **Recusa à Morte** (Carne Teimosa, nível 6, 6 de Energia e 2 de Vontade): na cena inteira nenhum dano derruba nem mata; na prática, quem a tem não morre em combate.
  - **Imortalidade Tênue** (Cerne Vital, nível 6, 6 de Energia e 2 de Vontade): uma vez por dia, a morte vira uma hora de desmaio; a última frase pode ser lida como valendo também depois do uso do dia (D23).
  - **Os três Efeitos, numa linha à parte:** Empurrão, Dissipar e Legião: custo caiu até 6 pontos pela T65 (sem a Área, o custo cai 1 ponto por grau; no grau 6 a queda chega a 6).
  - D22 e D23 seguem [DECIDIR] e vão junto para a recalibração; até lá, o Mestre as lê (D-087). O `DEPOIS-DAS-PERGUNTAS.md` do autor ganha "e três Efeitos" no item da recalibração (fora do repositório).
- [x] **~~D25 · [DECIDIR] Os nomes provisórios do Caminho do Quase-Acerto e da Guarda Fechada (T134, D-498, 04/12/2026).~~ DECIDIDA (autor, 06/12/2026: "Aceitar tudo como está"; D-510), aplicada em 06/12/2026:** os nomes ficam definitivos e a marca de provisório sai (`caminhos.json` e `quase-acerto.md`); os pré-requisitos propostos também ficam.** O Caminho `fio-da-navalha` ("Fio da Navalha") e as onze Técnicas dele (Folga no Erro, Folga Larga, Folga Total, Arranhão, Arranhão Fundo, Arranhão Cruel, Arranhão Duro, Arranhão Brutal, Arranhão Mortal, Arranhão que Sangra, Arranhão que Conta) e a Guarda Fechada de Dança da Lâmina foram escritos com nome provisório, porque a decisão diz "nome a escolher". Falta o autor dizer os nomes; o `id` interno fica. Os Requer do Caminho e da Guarda Fechada são PROPOSTOS e vão ao autor com os nomes (a decisão não os diz): a cadeia de cada linha, o Arranhão que Sangra (nível 3) exigindo o Arranhão (nível 1), o Arranhão que Conta (nível 5) exigindo o Arranhão Duro (nível 4), a Folga Larga exigindo a Folga no Erro e a Guarda Fechada exigindo Postura Fluida; o autor confirma ou diz outros.
- [x] **~~D26 · [DECIDIR] O raspão inocula veneno? (T134, D-498, 04/12/2026).~~ DECIDIDA (autor, 05/12/2026: "Inocula sempre"; D-506), aplicada em 06/12/2026:** o raspão inocula a lâmina envenenada mesmo ignorando a Absorção. O texto está em `acoes-resistir.md` ("Quando o veneno entra") e em `quase-acerto.md`. Dose e custo do veneno não mudaram; a pergunta de calibragem é a D28.
- [x] **~~D27 · [DECIDIR] Os nomes provisórios das seis Técnicas novas da Sentinela e do Nível de Perfuração (T139 e T141, D-502 e D-504, 04/12/2026).~~ DECIDIDA (autor, 06/12/2026: "Aceitar tudo como está"; D-510), aplicada em 06/12/2026:** os nomes ficam definitivos e a marca de provisório sai (`caminhos.json` e `quase-acerto.md`); os pré-requisitos propostos também ficam.** Aprumo e Prumo Perfeito (Sentinela, contra o contrapé), Disparo Penetrante e Disparo Rompe-Placa (Olho de Águia), Estocada Penetrante e Estocada Rompe-Placa (Dança da Lâmina): a decisão diz "nomes a escolher" e os dois da Sentinela "provisórios até o autor dizer outro". Falta o autor dizer os nomes; o `id` interno fica. O Requer da Estocada Penetrante e do Rompe-Placa segue a decisão (Postura Fluida e a de nível 2).
- [ ] **D28 · [DECIDIR] Com o raspão inoculando sempre, a lâmina envenenada pede dose menor ou custo maior? (D26, D-506, 06/12/2026).** O autor decidiu que o raspão inocula sempre (D26). Com o Caminho do raspão (Fio da Navalha) quase todo ataque raspa, então a lâmina envenenada fica quase certa em todo golpe. Hoje a dose vale "até o primeiro golpe que inocula, ou até o fim da cena" e passar veneno na arma é uma ação de Velocidade 5 (R28). Opções: (1) deixar como está, o veneno é bom e a Técnica o torna melhor; (2) a dose na lâmina vale só o primeiro golpe que inocula, e não até o fim da cena, mesmo no raspão; (3) o raspão inocula, mas a dose é metade (o veneno entra com efeito reduzido); (4) passar veneno na arma custa mais (Velocidade maior ou um recurso). Nada foi mudado: o texto só diz que o raspão inocula.
- [ ] **D27 · [DECIDIR] Os nomes provisórios das seis Técnicas novas da Sentinela e do Nível de Perfuração (T139 e T141, D-502 e D-504, 04/12/2026).** Aprumo e Prumo Perfeito (Sentinela, contra o contrapé), Disparo Penetrante e Disparo Rompe-Placa (Olho de Águia), Estocada Penetrante e Estocada Rompe-Placa (Dança da Lâmina): a decisão diz "nomes a escolher" e os dois da Sentinela "provisórios até o autor dizer outro". Falta o autor dizer os nomes; o `id` interno fica. O Requer da Estocada Penetrante e do Rompe-Placa segue a decisão (Postura Fluida e a de nível 2).
- [x] **~~D28 · [DECIDIR] Com o raspão inoculando sempre, a lâmina envenenada pede dose menor ou custo maior? (D26, D-506, 06/12/2026).~~ DECIDIDA (autor, 06/12/2026, "a opção recomendada"; D-512), aplicada em 06/12/2026:** opção 1: fica como está; a dose vale até o primeiro golpe que inocula ou até o fim da cena, e o raspão inocula (nenhum texto mudou). O autor decidiu que o raspão inocula sempre (D26). Com o Caminho do raspão (Fio da Navalha) quase todo ataque raspa, então a lâmina envenenada fica quase certa em todo golpe. Hoje a dose vale "até o primeiro golpe que inocula, ou até o fim da cena" e passar veneno na arma é uma ação de Velocidade 5 (R28). Opções: (1) deixar como está, o veneno é bom e a Técnica o torna melhor; (2) a dose na lâmina vale só o primeiro golpe que inocula, e não até o fim da cena, mesmo no raspão; (3) o raspão inocula, mas a dose é metade (o veneno entra com efeito reduzido); (4) passar veneno na arma custa mais (Velocidade maior ou um recurso). Nada foi mudado: o texto só diz que o raspão inocula.
