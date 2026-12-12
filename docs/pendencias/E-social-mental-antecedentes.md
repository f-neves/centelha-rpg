# E. Social, Mental e Antecedentes

- [x] **E1 · [FEITO 2026-08-18] Antecedentes portados: dado, capítulo e ficha.** As três entregas
  saíram. O **`antecedentes.json`** (14 verbetes, 84 níveis, extraído do doc e não digitado) tem
  schema próprio no validador, onde os seis níveis são obrigatórios. O **capítulo VII** traz a
  prosa à mão e o catálogo **gerado** do JSON entre marcadores, com
  `gen-cap-antecedentes.mjs --check` no `validate` e no `build`, então dado e capítulo não
  divergem calados; ele entrou depois de Raças e **treze capítulos andaram um numeral** (Ações
  VII→VIII … Qual Sistema XIX→XX). Na **ficha**, a seção fica **logo depois das Artes**, com aba
  própria no celular (entre "Artes" e "Equip"), e tem duas
  naturezas: os **3 Únicos** são linhas fixas, e os **11 Nomeados** são listas que o jogador cria,
  cada instância com nome livre e régua própria (três Reputações diferentes são três traços). A
  chave de instância é `id~uid`, e não o índice, para sobreviver a apagar a linha de cima. O custo
  saiu de `regras.json → xp.antecedente` (**×3 por ponto**: 3·6·9·12·15·18, acumulado até 63), e
  entra na quebra de XP com nome próprio. Ao portar, duas correções no doc de origem: a folha de
  referência listava **Posição** e **Refúgio** como Únicos, contra as seções das duas, e chamava o
  Aliado Animal de "Familiar".
  **Duas coisas ficaram de fora, de propósito:** o **teto de criação** (3 em Recursos e Relíquia)
  aparece como aviso na linha e **não trava a bolinha**, porque o modo Criação/Evolução já tinha
  saído do motor e essa seria a única trava de criação da ficha inteira; e a **ficha resumida**
  (`FichaResumo`) ainda não mostra Antecedentes.
- [x] **~~E2 · [FAZER] Portar `Ataques_Mentais.md` ao site.~~ FECHADA em 12/12/2026 (D-565):** O capítulo já traz o que decide; portar `Ataques_Mentais.md` como está regrediria o livro (contradiz `defesas.md` na "blindagem temporária", na fórmula da Defesa Mental e no "Rancor ou pior"). Só falta a "Camada 3" (o controle cai quando a fonte cai), que fica com o Mestre (D-087).
  Histórico: A Defesa Mental já está no motor e no
  bestiário; o capítulo (as três camadas, a duração dos efeitos, a inimizade ao despertar) não.
- [x] **~~E3 · [AUTOR-REGRA] Banda neutra da Régua de Relação: 5 ou 3?~~ TRÊS PASSOS (T5, D-378) e o decaimento rumo ao NEUTRO (T32, D-402), em 2026-11-30.** O Neutro é uma trilha de três passos com a posição guardada (T5). A relação abandonada esfria sempre rumo ao Neutro, não ao repouso do par (autor, 30/11/2026, 15:45: "Opção 2"); o ponto de partida entre povos vale só para o primeiro encontro.
- [x] **~~E4 · [FAZER] A jornada "Neutro → +2 Apreço" do ritmo da régua não se reconstrói pela
  fórmula.~~ FECHADA em 12/12/2026 (D-565):** No capítulo (`relacoes-sociais.md`) a conta está certa: o termo da régua é por nível e vale zero no Neutro, e do centro à primeira Simpatia são três passos. A linha errada (4, 10, 22, 34) existia só em `docs/simulacao/caixa/ritmo-da-regua.md`, seção 4, e foi trocada por 4, 15, 27, 39, que a fórmula do capítulo reproduz (Defesa parada 11 contra ataques 10, 7, 4 e 1: três passos com o termo em 0 e o quarto com o termo em −1).
  Histórico: Achado pela Executora na rodada 85, aplicando a fórmula do item 1 aos números que a
  própria especificação traz (`docs/simulacao/caixa/ritmo-da-regua.md`, seção 4, "As jornadas").
  A linha publicada diz 4 / 10 / 22 / 34 intervalos (cortesão / mediano / inepto / bruto) e a
  fórmula dá 4 / 15 / 27 / 39: diferença de **exatamente 5** em três das quatro células. A causa
  é o termo da régua: aquela linha foi contada com o termo caindo 1 por **passo**, inclusive
  dentro do Neutro, e o termo publicado é por **nível** e **zera no Neutro**. A linha
  "Nêmesis → Neutro" da mesma tabela reconstrói exata (27 / 45 / 63 / 81), porque na faixa
  negativa passo e nível coincidem. **Duas saídas, e é regra de jogo:** ou o termo passa a contar
  passos de distância do Neutro (a régua anda mais rápido saindo do zero, e a banda larga deixa
  de morder duas vezes), ou a linha da jornada se corrige para 15 / 27 / 39. O capítulo publicou
  só o que fecha.
  **E há uma segunda metade neste item, achada ao conferir a primeira:** a linha "Nêmesis →
  Neutro" só reconstrói se a faixa NEGATIVA da régua for de **um passo por nível** (6 passos de
  −6 até 0). O capítulo diz que o Neutro é largo de três passos **na subida** e nunca disse nada
  sobre a descida; se ela fosse simétrica, −6 estaria a 8 passos do zero e o bruto gastaria 116
  intervalos, não 81. A rodada 85 publicou a oração "abaixo do Neutro cada nível é um passo",
  porque é a geometria que os números medidos pressupõem, **e isso é regra de jogo que ninguém
  decidiu explicitamente.** Se a decisão for outra, cai com ela a jornada inteira e a oração do
  capítulo. Junto vem a mesma pergunta para o termo da régua: ele é fotografado no começo do
  cortejo ou recalculado a cada passo conquistado? Os números medidos só fecham com o segundo.
- [x] **~~E8 · [AUTOR-REGRA] A trava de um gesto por intervalo não é monotônica.~~ RESOLVIDO pela conta por intervalo (T27, D-397), em 2026-11-30.** Cada intervalo rende 1 ponto mais o gesto
  daquele intervalo; intervalos = (Defesa parada − Ataque parado) ÷ (1 + gesto), arredondado para cima; um gesto por intervalo.
  O dente some (o passo de 15 e o de 14, com +4, fecham ambos em 3). A Firula Infeliz que deixa o saldo abaixo de zero derruba um passo
  (o de baixo recomeça em zero; no máximo um passo por gesto; vale o teto de vidro). Os números do Nêmesis: 81 e 42 ficam, o 25 vira 19.
  Capítulo `relacoes-sociais.md`, seção "Os gestos são a moeda"; dado `regras.json` `modoDevagar.nota`.
- [x] **E5 · [DECIDIDO 2026-12-03] O que a leitura revela no modo devagar (T66, D-432: a folga diz até onde o olho alcança, em intervalos: com 6, se o passo fecha no próximo intervalo; a cada 6 a mais, um intervalo mais longe; gesto diferente do anunciado, a resposta deixa de valer).** O texto abaixo é o histórico.
  Histórico: O capítulo dizia "a cada 6 de
  folga, descobre +1 **ponto** do que ainda falta", e ponto era o que faltava para furar a Defesa.
  No modelo novo não há furo: o passo custa **intervalos**. A rodada 85 escreveu "um intervalo do
  que ainda falta", que é a tradução mínima da mesma forma, **e é redação da Executora, não
  decisão da mesa**. Uma linha resolve.
- [x] **E6 · [DECIDIDO 2026-12-03] O preço de um gesto em moeda (T111, D-470, opção 2: um dia, dois e quatro dias do custo de vida do alvo; o ⚑ saiu).** O texto abaixo é o histórico.
  Histórico: **O preço de um gesto em moeda.** O modelo do ritmo da régua diz que o
  dinheiro compra pressa e que o custo cresce por nível, e a medida publicada (81 → 42 → 25
  intervalos) depende de um preço por nível que não existe na régua. O capítulo publicou os
  intervalos e deixou o preço com o Mestre, marcado com ⚑, em vez de inventar a tabela.
- [x] **~~E7 · [FAZER] A Dama Vesna tem três estados diferentes no mesmo capítulo.~~ FECHADA (D-505), em 2026-12-05, pelo Princípio do Mestre (D-087): os dois exemplos Nêmesis abrem com "Numa campanha em que Lírio a ofendeu", e a Dama Vesna segue o mesmo personagem nos outros; nenhum número muda:** Anterior a
  esta conversa e achado de passagem na rodada 85, em `src/content/chapters/relacoes-sociais.md`:
  ela é **−6 (Nêmesis)** no exemplo de "A história empurra o dado", **uma desconhecida no Neutro**
  no exemplo dos povos, e no duelo do Combate Social aceita **uma dança** com Defesa Social 18.
  Os três exemplos funcionam isolados e o leitor que ler o capítulo inteiro não reconhece a mesma
  pessoa. É `C`, não regra.
- [x] **E9 · [CONSERTAR] O `regras.json` também afirma a cláusula do Antecedente, e o dado vence o
  capítulo.** Achado pela Executora na rodada 86, varrendo `src/` inteiro por "move a régua" antes
  de fechar o grupo A: o bloco `aparencia` do `src/data/regras.json` (chave `nota`) diz que a pilha
  situacional dos Antecedentes "só move a Régua de Relação, teto +6", que é a mesma afirmação de
  `antecedentes.md:72-74` nomeada no veredito da rodada 85. A varredura da Revisora não a alcançou
  (a frase não usa nenhum dos oito termos com a grafia que ela procurou), e o despacho da rodada 87
  nomeia só o capítulo. **Pela regra da casa o JSON é a fonte da verdade**, então consertar o
  capítulo e deixar esta frase faz o modelo morto vencer o vivo. Entra junto com a decisão do
  humano de 20/09/2026 sobre o Antecedente, não antes dela.
  **Fechado na revisão da rodada 94 (23/09/2026), com prova:** `b903a26` (20/09/2026) tirou a cláusula de `aparencia.nota`. Conferido hoje: a nota diz que os Antecedentes descontam passos do Neutro e não somam jogada.
- [x] **E10 · [CONSERTAR] O registro da M-09 continua publicando o modelo que a rodada 86
  substituiu.** A `nota` de `acoes.longevidadeFirula` (`src/data/regras.json`) passou a dizer que o
  intervalo do cortejo é `intervaloBaseDias` vezes o multiplicador da faixa, e que isso SUBSTITUI o
  deslocamento de degrau da M-09. A decisão M-09 em si continua escrita como DECIDIDO e FEITO em
  `docs/simulacao/caixa/jogador-novo-decisoes.md` (seção "M-09 · tempo de um passo de Relação por
  povo", 17/09/2026), com o deslocamento +1/0/−1/−2 e o roteiro de como implementá-lo. É documento
  de outra frente e não foi tocado de propósito; quem ler o registro sem ler o dado reimplementa o
  modelo morto.
  **Fechado na revisão da rodada 94 (23/09/2026), com prova:** `fb9310c` (20/09/2026) marcou, na seção da M-09 de `jogador-novo-decisoes.md`, o que caiu e o que continua valendo, citando este item.
- [x] **E11 · [FECHADA] Cortejo, em discussão pelo autor.** **Decidido pelo autor em 04/10/2026 (D-017, repetida na D-042):** o teto 4 vale também por intervalo do cortejo, e a frase "não é uma ação" passou a remeter ao Resistir. Aplicado na rodada 6 do veterana-1e (`relacoes-sociais.md`, Quando o alvo segura e Folha de referência; `regras.json` → `social.modoDevagar.resistencia.tetoCusto`). A Vontade presa fica como estava. Registrado em 03/10/2026 (rodada de pendências de 03/10/2026, Bloco K).
  O autor está discutindo o cortejo. Até lá ficam como estão a frase "o intervalo do cortejo (8 dias
  ou mais) não é uma ação" (`relacoes-sociais.md`, Quando o alvo segura) e a Vontade presa
  (`vontadePresa` e `vontadePresaNota` em `regras.json`, `social.modoDevagar.resistencia`).
- [x] **~~E12 · [FAZER] Documentos de trabalho fora do site ainda dizem que Antecedente custa XP (T24, 26/11/2026).~~ FECHADA (D-505), em 2026-12-05, nos documentos versionados (`Antecedentes.md`, `docs/MAPA.md`, `Arcano_revisao.md`); os dois trechos de `lore/economia/etapas-abc/revisao-economica-etapas-abc.md` seguem como estavam, porque o arquivo é ignorado pelo git (`.gitignore`, `etapas-abc/*`):**
  - O livro diz: Antecedente não custa XP, nenhum dos catorze (D-385; `antecedentes.md`, `criacao-de-personagem.md`, `regras.json` `xp.antecedente` como `gratis`).
  - Os documentos de trabalho dizem outra coisa e não foram tocados (não são o site): `Antecedentes.md` na raiz do repositório (seção "Custo e a economia", linhas 61 a 71, com "×2 / ×5 / ×10 / ×15" e "perícia"); `docs/MAPA.md` linha 41 ("14 antecedentes, XP ×3"); `Arcano_revisao.md` linha 1615; e dois trechos de `lore/economia/etapas-abc/revisao-economica-etapas-abc.md` (linhas 629 e 751, sobre o Mentor: "evita cobrar duas vezes (XP e pc)", "A dívida de XP é a mesma").
  - Conserto quando o autor quiser limpar os documentos: tirar o custo de XP desses trechos; nada do site lê isso.
- [ ] **E13 · [DECIDIR] O nível de vida do alvo nas fichas de NPC (T111, D-470, 03/12/2026; prompt 235: ficou com o autor).** O preço do gesto do cortejo depende do nível de vida do alvo (Miserável a Aristocrata), e as fichas de NPC e de criatura não trazem esse campo: o Mestre precisa saber o nível de cada alvo. Falta decidir onde o campo mora (a ficha do bestiário? o cartão?) e preenchê-lo; as fichas não foram preenchidas.
- [x] **~~E14 · [DECIDIR] A nobreza fica cara de cortejar: 750 pc por intervalo no nível 3 (T111) (04/12/2026, prompt 235).~~ FECHADA em 12/12/2026 (D-564):** Decidida pela D-470 (pergunta 70, lote 08, "opção 2"): o gesto de nível 3 para o alvo aristocrata custa 750 pc, e a comparação com os 130 pc semanais de um oficial já constava da opção aprovada (cerca de 5,77 vezes). A economia só se recalibra se o autor pedir (D-386). O nível de vida do alvo nas fichas de NPC é a E13, fechada na D-563. *Era:* Ponto forte apontado na T111 (D-470): cortejar um aristocrata com gestos de nível 3 custa 750 pc por intervalo, mais de cinco vezes o ganho semanal de um oficial (130 pc). Se o autor quiser, vai para a recalibração. Nada foi mudado.
