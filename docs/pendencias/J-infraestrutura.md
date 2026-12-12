# J. Infraestrutura · endereço, hospedagem e versão

- [ ] **J0 · [ADIADO] 41 travessões sobreviveram dentro de `src/data/*.json`**, que é texto publicado e nenhum portão cobre: `regras.json` 21, `tecnicas.json` 15, `efeitos.json` 5 (o 22º do `regras.json` saiu na rodada 73, junto com a M-31, porque a M-31 mexia naquele bloco). O `test-travessao-capitulos.mjs` só varre `src/content/**`, por decisão do humano, e o dado ficou de fora. Achado na rodada 65 ao converter "turno" em Tick: um deles está na MESMA linha que eu editei, e consertá-lo sozinho seria arbitrário. É varredura de uma passada, e a pergunta que vem junto é se o portão passa a cobrir `src/data` depois dela.
  **Adiado na rodada 96 (23/09/2026), por proposta do humano:** travessão em dado publicado não destrava nada; vira lote único, junto com o J10, para o dia em que outra coisa já for mexer nesses arquivos.

- [x] **J1 · [DECIDIDO 15/08/2026] O endereço será `centelha.rec.br`.** R$ 40/ano no
  Registro.br, categoria de recreação e jogos, portátil, preço fixo em real, e **4,6× mais
  rápido que um `.net` na consulta fria de DNS a partir do Brasil** (30,4 ms contra 140,9 ms,
  medido de duas formas). **O roteiro executável está em `Migracao_Dominio.md`**: as seis
  fases, os arquivos e linhas a mudar, o portão de verificação e o plano de volta atrás.
  Falta confirmar no ato da compra se `rec.br` aceita CPF; se pedir CNPJ, os substitutos
  na ordem são `centelha.art.br`, `centelha.wiki.br` e `centelharpg.com.br`.
  *Descartados, para não se reabrir a discussão:* Freenom (`.tk`, `.ml`, `.ga`) morreu em
  2024 e voltou em 2026 cobrando; `js.org` e `is-a.dev` estão fora por regulamento, os dois
  exigem projeto ligado a desenvolvimento de software; `centelha.eu.org` é grátis e bonito
  mas a aprovação é manual e leva de semanas a meses; `centelha.net` (R$ 64) tinha o melhor
  nome e perdeu no DNS e no preço; subdomínio de hospedeiro solda a origem à casa e cobraria
  a conta de novo na próxima mudança. **O que decidiu foi a portabilidade:** cada mudança de
  origem apaga as 7 chaves de `localStorage` dos leitores, ficha de personagem inclusa,
  então a conta se paga por endereço, não por hospedeiro.
- [ ] **J1b · [FAZER, depois de J1] [ESPERA: o J1 executado (compra do domínio); quem move: o autor, depois o Arquiteto] SMTP próprio no Supabase.** Achado ao medir as diferenças
  técnicas entre domínios: o cadastro (`signUp`) e a recuperação de senha saem hoje pelo SMTP
  embutido do Supabase, **limitado a 2 e-mails por hora em todos os planos, o pago inclusive**.
  Três cadastros na mesma hora e o terceiro fica sem confirmar a conta. A saída é SMTP próprio
  (Resend/Brevo têm faixa grátis), que **exige domínio próprio** para publicar SPF, DKIM e
  DMARC. Detalhe em `Dominio.md` seção 12.1. É o único ganho técnico da compra que se paga
  sozinho, e conserta um defeito que já existe hoje.
- [ ] **J2 · [DECIDIR] [ESPERA: a fase final do Rust (R7), quando tudo estiver pronto; quem move: o autor] Qual hospedeiro.** Decidido em 03/12/2026 (T118, D-483): a escolha do domínio e do hospedeiro fica para quando tudo estiver pronto, e o site que vai ser hospedado é o feito em Rust (o em React não precisa de hospedeiro próprio). Autor: "dominio e hospedagem que vamos escolher quando tudo estiver pronto, o site que vai ser hospedado é o feito em Rust, então não temos que nos preocupar com o feito em REact". A pergunta volta na fase final do Rust (a do aceite e do domínio, R7), com os planos dos hospedeiros conferidos naquele dia; nada de configuração, DNS ou hospedagem agora. Texto anterior: `Migracao_Astro7.md` seção 4 e `Migracao_Dominio.md`
  seção 2.1. Com J1 decidido, a sugestão é **Cloudflare Pages com a zona na Cloudflare**
  (`centelha.rec.br` é ápice, e ápice não aceita CNAME · a Cloudflare resolve com *flattening*;
  o domínio segue comprado no Registro.br, só o DNS muda de casa). Netlify serve com a zona
  no próprio Registro.br, via registro A do ápice. **O plano grátis do Vercel proíbe uso
  comercial**, então ele só serve se o Centelha nunca gerar receita.
- [ ] **J3 · [FAZER, depois de J2] [ESPERA: o J2 (hospedeiro) e a compra do J1; quem move: o autor, depois a Executora] Sair do GitHub Pages, e só então subir para o Astro 7.**
  A mudança de endereço tem roteiro próprio em **`Migracao_Dominio.md`** (seis fases, com
  portão e volta atrás); a subida de versão fica em `Migracao_Astro7.md`. **As duas não se
  misturam**: superfícies e riscos de natureza diferente, e juntas ninguém sabe qual quebrou
  o quê. Os dois bloqueios técnicos da subida já saíram em 14/08 (o dev server centralizado
  e a aposentadoria do `@vite-pwa/astro`), e o `rehypeBaseLinks` sai na fase B do endereço.
- [ ] **J6 · [CONSERTAR] [GRID-CÓDIGO] [FRENTE RUST: código do Grid ou da mesa, T53 e D-423] `/mesa/referencia` rola de lado no telefone, e a culpa é da classe
  do embrulho.** Medido em 15/09/2026 (rodada 75, `M-08`) a 390px: a página tem `scrollWidth`
  494 contra 390 de tela, e quem passa é uma `table.tab-mesa` de 449px. **`global.css` dá
  `overflow-x: auto` à `.table-wrap`, mas não à `.tab-wrap`**, que é a que as tabelas da mesa
  usam; a `.tab-wrap` só recebe `position: relative`. **Não é dos degraus novos da Centelha**:
  o controle negativo apagou do DOM as seis linhas de nível 7 a 12 e a barra continuou, com o
  mesmo `scrollWidth` de 494. Achado de passagem e congelado, porque mexer em `global.css` é
  o lugar onde as duas frentes se encostam.

- [x] **~~J9 · [FAZER] `gen-mermaid.mjs` redesenha os seis diagramas a cada execução, e o
  `--check` não enxerga isso.~~ FECHADA em 12/12/2026 (D-567):** `scripts/gen-mermaid.mjs` desenha só os blocos de `faltam` (a chave é o hash da fonte), reaproveita o desenho que já está em `src/data/diagramas.json` e descarta os `sobram`; sem nada a desenhar nem a descartar, nem abre o navegador nem reescreve o arquivo. Prova: uma segunda execução sem mudar nada deixa `diagramas.json` com o mesmo hash (641D710D…, git sem diff); tirando uma entrada e plantando uma órfã, o `--check` fica vermelho, a execução desenha 1, reaproveita 5 e descarta 1, e as 5 reaproveitadas ficam byte a byte iguais (a redesenhada difere no sexto dígito dos pontos de controle, que é o ruído que o item descrevia). Fonte fixa de semente não foi preciso.
  Histórico: Medido pela Executora na rodada 86, com controle negativo: rodar
  `node scripts/gen-mermaid.mjs` **sem mudar fonte nenhuma** reescreveu as **6 de 6** entradas de
  `src/data/diagramas.json` com bytes diferentes e **texto idêntico** nas seis (rótulos extraídos e
  comparados um a um); a diferença está nos pontos de controle das curvas do contorno das caixas.
  O `--check` compara só a CHAVE (o hash da fonte mermaid), então ele fica verde com o valor
  trocado. O custo: todo commit que toque um diagrama carrega os outros cinco redesenhados
  (383 KB de SVG no arquivo), e uma mudança de verdade fica indistinguível do ruído para quem
  revisa. Saídas: fixar a semente do desenho, ou gravar só as entradas que faltam em vez do
  arquivo inteiro. Não é urgente e não afeta quem lê o site: o desenho publicado está certo.

- [ ] **A linha de fechamento do `test-grid` é texto fixo · [DECIDIR]** *(nomeada e não numerada,
  por decisão do Arquiteto em 20/09/2026.)* O teste termina imprimindo
  `Grid OK · desenho, movimento, registro, névoa e card...`, uma frase escrita à mão que nomeia o
  que o teste DEVERIA ter coberto, e não o que ele rodou. Na rodada 87 isso custou dias: o bloco do
  movimento pulava as cinco asserções dele em silêncio e a frase continuava dizendo "movimento".
  A falha silenciosa daquele bloco foi consertada, mas a frase segue podendo mentir sobre qualquer
  outro. **O custo das duas saídas, medido e não estimado** (414 chamadas `ok(` em 4.277 linhas):
  a barata (imprimir quantas asserções rodaram e falhar abaixo de um piso) são ~10 linhas de código
  e faz nascer um número escrito à mão que envelhece a cada bloco novo, trocando um texto que mente
  por um número que mente, a menos que o piso venha de uma catraca versionada; a fiel (cada bloco
  se registra ao começar e ao terminar, e o fechamento lista o que rodou) são ~40 sítios de bloco no
  arquivo, e todo bloco novo tem de lembrar de se registrar. A segunda é instrumento novo e passa
  pelo `CATALOGO` antes de ser construída.

- [x] **J11 · [FAZER] O link automático de "Perfuração" leva ao gate quando o texto fala do modo de dano, e nenhum portão confere link automático.**
  A rodada 102 trocou o termo do verbete do gate de "Penetração" para "Perfuração" (`glossario.json`,
  id `perfuracao`, com `autolink`). A Revisora mediu no navegador as 107 páginas, com build limpo
  (`docs/simulacao/caixa/102-revisora.md`, `5b51454`): **50 links para o gate, 24 no sentido do modo
  de dano**, em 10 páginas, inclusive a linha de Absorção da ficha e a legenda do bestiário. Está no
  site. **Sobe na fila por decisão do humano (24/09/2026): é pior que o defeito que a 102 consertou.**
  Antes, quem procurava "Penetração" achava a regra errada no glossário; agora, quem lê qualquer
  página com "Perfuração" é levado ao lugar errado em metade das vezes. Conserto na rodada 104
  (`docs/simulacao/caixa/104-despacho.md`). A forma está no `CATALOGO.md`: "o termo com dois donos, e
  a troca que CRIA links pelo nome novo".

  **A pergunta que fica, do humano:** existe portão que confira link automático depois de renomear
  termo? O autolink roda no navegador (`Referencias.astro`, `autolink()`), e nem o `validate` nem o
  build o executam; a medição da Revisora foi um script de scratchpad, fora do repositório. Se não
  existe, esta família volta na próxima renomeação.
  Fechado em 26/11/2026 (varredura): A-029 (24/09/2026): "o termo do verbete `perfuracao` passa a 'Nível de Perfuração' e a palavra solta 'Perfuração' deixa de casar o autolink". `dist\ref-index.json` (26/11, 11:00): `perfuracao` com termo "nível de perfuração". Resta a pergunta "existe portão para link automático?": não existe (`test-links-base.mjs` só confere prefixo de base). Melhoria opcional, vira parte do J12

- [x] **~~J12 · [AUTOR-REGRA] Os apelidos ambíguos do glossário: 99 links errados em oito linhas, depois~~ DECIDIDA (T119, D-484), em 2026-12-04, só no que a T119 trata: "esquiva" saiu dos apelidos da Defesa; os outros apelidos seguem na J20:**
  do conserto da Compostura e do "alvo", depois de tirar o "Nível" (J16), e depois da correção da
  página `artes` (109).** Levantado em 25/09/2026, na rodada 108, recontado em 25/09/2026 (o
  "Nível" saiu para a J16) e de novo na rodada 109: a Revisora achou que `dist/artes/index.html` é
  um redirecionamento para `artes/regras` e que todo medidor desde a 104 contava a página duas
  vezes (`109-revisora.md` §2). Com a correção, as oito linhas ficam: Ticks ← "Velocidade" 26 → **25**,
  Margem ← "Margem" 5 (a parte que não é QA, sem mudança), Centelha ← "poder" 26 (sem mudança),
  Defesa ← "esquiva" 13 → **12**, Defesa ← "bloqueio" 4 (sem mudança), Valor Passivo ← "passiva" 9
  (sem mudança), Técnica ← "poder" 11 (sem mudança), Firula ← "manobra" 7 (sem mudança). **99
  errados** (era 101; 420 com os 321 já consertados, era 422). **Os números anteriores desta linha
  (primeiro 116, depois 101) estavam errados: 116 por soma, 101 pela contagem dupla da `artes`; o
  correto é 99, conferido em 26/09/2026.**

  **A medição do que a regra "dois donos" derruba, pedida na rodada 108, saiu na 109
  (`109-executora.md` §2, conferida por caminho independente em `109-revisora.md` §4).** Veredito
  por verbete, nas duas formas de contar (só o lado do glossário, que é o que a J12 soma; e os dois
  lados, glossário + Habilidade), com o mesmo resultado nas duas:

  | palavra | errados × certos (só glossário) | veredito |
  |---|---|---|
  | `poder` | 37 × 3 | **entra** |
  | `esquiva` | 12 × 8 | **entra** |
  | `bloqueio` | 4 × 19 | **não entra** (mata mais certo do que errado) |
  | `integridade` | 0 × 18 | **não entra** (só mata certo; efeito colateral confirmado) |

  Se o humano aceitar o critério do próprio pedido (a regra não entra onde mata mais certo que
  errado), ela resolve `poder` e `esquiva` (37+12 = 49 dos 99 errados) e deixa `bloqueio`
  (4 errados) e o resto sem forma comum (99 − 53 = 46) para outra frente. **O humano decide se
  aplica a regra a `poder`/`esquiva`, o que fica com `bloqueio` e o resto, e se isso é rodada,
  frente, ou fica.**
- [ ] **J13 · [FAZER] [FRENTE RUST: tela do site atual, D-518] O bestiário recebe link automático só nas fichas montadas quando o índice
  chega.** Levantado em 25/09/2026, na rodada 108 (`108-revisora.md` §4), tamanho medido na 109
  (`109-executora.md` §1, conferido em `109-revisora.md` §3). A página nasce com as primeiras
  fichas e monta o resto em fatias (`bestiario.astro:142`, `:557-563`); o autolink roda uma vez, no
  `requestIdleCallback` (`Referencias.astro:292`), sem razão técnica escrita para isso (é como foi
  escrito). Aberto sem `#`, o bestiário perde **32% a 70% dos links** (493 a 1138 de 1670), **e a
  perda depende da máquina, não só da hora**: numa CPU 4× mais lenta o `requestIdleCallback` só
  dispara depois que as 309 fichas já montaram, então quem tem máquina rápida é quem perde link. A
  `ficha` também perde, raramente (1 carga em 13, causa não investigada), e a `marcadores` (sem
  sessão, 2 links) não entra na medida de quem cresce depois do autolink por dar zero links na 1ª
  passada.

  **Uma 2ª passada é possível, mas não chamando `autolink()` como está** (ele não é idempotente: o
  `used` nasce vazio a cada chamada, então uma 2ª passada ingênua duplica: 601 links em 46 páginas,
  quase metade do site). **Uma 2ª passada que semeia o `used` com os links já existentes não duplica
  nada** e fecha o bestiário em 1670 (igual à página montada inteira). **Custo da semeada no
  bestiário: ~660-710 ms em CPU normal, ~2,9-3,3 s em CPU 4× mais lenta** (quase igual à passada
  cheia; ela percorre o `main` inteiro de novo, só evita duplicata). Decidir se e onde chamar essa
  2ª passada semeada (candidato: fim de `montarAosPoucos`, quando `restam` chega a zero).
  - **[FRENTE RUST] (D-518, 07/12/2026):** o que é: o autolink do `/bestiario` roda uma vez, cedo, e a página perde de 32% a 70% dos links quando as fichas montam depois; por que fica para o Rust: é montagem e desempenho da página do bestiário, que o site em Rust refaz (as fatias de filtros e de montagem aos poucos); como saber que ficou certo: abrir o bestiário sem `#` e contar os links do autolink, que têm de ser os mesmos numa máquina rápida e numa lenta.

- [x] **~~J14 · [AUTOR-REGRA] "Margem" nomeia duas grandezas: a Margem do verbete e a Margem de~~ DECIDIDA (T119, D-484), em 2026-12-04: a Margem de Quase-Acerto ganhou verbete próprio:**
  Quase-Acerto.** Levantado em 25/09/2026, na medição da J12 (`108-revisora.md` §6). Dos 20 links
  errados da linha Margem ← "Margem", 15 são "Margem de Quase-Acerto" (`regras/quase-acerto`,
  `mesa/referencia`, `armas-e-armaduras`: "Margem de QA = Bônus QA da arma + Bônus QA da
  armadura"), uma grandeza própria e não um apelido por engano. **Por decisão do humano (rodada
  108), não entra na conta da J12**: essa família (palavra com dois donos no GLOSSÁRIO) não cobre o
  caso de uma palavra que nomeia duas grandezas do SISTEMA. Decidir se a Margem de Quase-Acerto
  ganha entidade própria no glossário, ou outra saída.
- [x] **~~J15 · [AUTOR-REGRA] "nível" no sentido da Arte: 202 links, fora da conta da J12.~~ DECIDIDA (T120, D-485), em 2026-12-04: o verbete virou "Nível de Técnica" e a palavra solta deixou de ser link:** Levantado em
  25/09/2026, na medição da J12 (`108-revisora.md` §6, "à parte"), recontado na 109 (227 → 202,
  mesma correção da página `artes` contada duas vezes desde a 104, `109-revisora.md` §2). O verbete
  Nível descreve a Técnica ("faixa de poder de uma Técnica, 1 a 6, o nível N exige Centelha ≥ N"); a
  Arte não tem esse portão (`artes`: "basta Centelha > 0 ... a profundidade você compra"). 202
  ocorrências de "nível da Arte", quase todas em `artes/efeitos` (166), `artes/regras` e a criação
  de personagem. Pelo texto de hoje do verbete, estão fora do que ele cobre; o caso é "misto", como
  na 104, e quem decide se o verbete deve passar a cobrir a Arte também é o humano. **Por decisão do
  humano (rodada 108), fica fora de toda soma da J12** até essa decisão.
- [x] **~~J16 · [AUTOR-REGRA] "Nível" é o nome do próprio verbete, usado como palavra comum em todo o~~ DECIDIDA (T120, D-485), em 2026-12-04: o verbete virou "Nível de Técnica" e a palavra solta deixou de ser link:**
  sistema: 125 links errados, fora da conta da J12.** Levantado em 25/09/2026, na medição da J12
  (`108-revisora.md` §6), reclassificado a pedido do humano na mesma sessão. **Diferença para a J14
  e a J15:** a Margem de QA e o "nível" da Arte são cada um UMA grandeza específica que rivaliza
  com o verbete (um nome próprio de sistema, dado publicado com fórmula ou seção dedicada); o
  "Nível" errado não tem um rival único, é a palavra "nível" em português corrente aplicada a coisas
  sem relação entre si: nível de Habilidade, de Atributo, de Especialidade, de Antecedente (32 numa
  página), da relação social (22), da Firula, da Virtude, de Recursos, da própria Centelha ("o nível
  de poder pessoal", "O nível 2 (Desperto)"), a penalidade de ferimento, e o "Nível" da Resistência à
  Perfuração. Nenhum desses é candidato a virar entidade própria no glossário (ao contrário da Margem
  de QA) nem candidato a o verbete estender a definição (ao contrário do "nível" da Arte, que é
  sistema irmão da Técnica pelo mesmo portão de Centelha). **Por isso fica fora da J12** (a regra
  dos dois donos não resolveria isto, e não é o mesmo defeito de forma que a Compostura e o "alvo"),
  mas também fora da J14/J15 (não é uma grandeza rival, é o apelido genérico demais para o próprio
  autolink casar em prosa comum). Decidir se `nivel` sai dos apelidos autolinkáveis do verbete
  Nível, ou outra saída.

- [x] **~~J17 · [FAZER] Busca do site: o componente não tem teste de navegador no CI, e a premissa dos `locations` só tem o guarda de `filtrarCaixa`.~~ FECHADA em 12/12/2026 (D-567):** A segunda metade está feita: `scripts/test-busca.mjs` confere, em cada fragmento de `dist/pagefind/fragment`, que `word_count == content.split(' ').length` (115 páginas, 0 fora do lugar em 12/12/2026), com controle negativo (word_count a mais e a menos, e um fragmento real adulterado são acusados), e o `build` roda esse teste de novo depois do `pagefind --site dist` (sem `dist/pagefind`, como no `validate`, só o controle negativo roda). A primeira metade, o smoke de navegador do componente `Busca.astro`, fica FORA: é função nova de tela (D-518) e o autor escolheu o teste da lógica.
  Histórico: Achado nas rodadas 143 e 144 (08/10/2026). A regra de casamento (`src/lib/busca.ts`) tem `scripts/test-busca.mjs` no `validate`. O que o componente faz no navegador (`src/components/Busca.astro`: botão "Mostrar mais" oculto durante a busca nova, lista limpa sem termo, foco no campo) foi provado só por bateria fora do repositório, e o autor escolheu o teste da lógica. A premissa de que `result.data().locations` indexa `content.split(' ')` vale hoje (as 110 páginas conferem) e, se o pagefind a mudar, o Aa degrada para neutro (passa, sem destaque) e não avisa. Um passo depois do `pagefind --site dist` que confira `word_count == split(' ').length` em todas as páginas fecharia a segunda metade; um smoke de navegador sobre o `dist/` fecharia a primeira.

- [ ] **J18 · [FAZER] [ESPERA: uma próxima migração que mexa em personagens.ficha (a 42 já rodou, D-259); quem move: o Arquiteto] O seed `supabase/migracao-42.sql` ainda grava a tag "projétil veloz" nas armas (RT-045, T13, 25/11/2026).** O nome único passou a "projétil rápido" em `armas.json`; alinhar o nome na próxima migração. Ficha salva antes da troca guarda a cópia do item com a tag antiga: só a etiqueta mostrada diverge, nenhum cálculo lê a tag.
- [x] **~~J19 · [FAZER] O filtro de Tag de `/equipamentos` não casa tag de duas palavras (projétil rápido).~~ FECHADA em 12/12/2026 (D-567):** O separador das tags no `data-tags` passou de espaço para `|` nas duas pontas, a que escreve e a que lê (`src/pages/equipamentos.astro`, `linhaDados` e o `apply` do filtro): "projétil rápido" (12 armas em `armas.json`; o item dizia 13) agora casa. Novo `scripts/test-filtro-equipamentos.mjs` (Edge headless, no `smoke` e na matriz do CI): cada checkbox de Tag deixa na tela exatamente as armas do JSON. Controle negativo: com o separador antigo o teste falha em "projétil rápido" (0 na tela, 12 no JSON). Nenhum número muda.
  Histórico: `data-tags` junta as tags por espaço e o script separa por espaço; separar por outro caractere. Já era assim com "projétil veloz". Achado na RT-045 (T13, 25/11/2026); é lógica da página, e não foi mexida.
- [x] **J10 · [DECIDIR] Os 23 travessões do `regras.json`, e seis deles NÃO são travessão.**
  Contados pela Executora na rodada 86, ocorrência a ocorrência, com Python e não por `git diff`:
  são **23 U+2014** no arquivo, e a régua da casa (sem travessão em texto nenhum) só tem portão
  automático para `src/content/**`, por decisão do humano. A separação é o que decide o gesto:
  - **seis são semânticos e ficam.** São os `valores` da linha "Estado" do bloco de porte
    (`regras.json`, linhas 248 a 253), cuja `unidade` é "capacidade sem número": ali o caractere
    é o marcador de "não se aplica", e é dado publicado. Trocar por ponto-médio mudaria o
    sentido, não a forma.
  - **dezessete são prosa e caem**, em quinze linhas (`436`, `627`, `831`, `853`, `923`, `1017`,
    `1023`, `1145`, `1173`, `1175`, `1228`, `1263`, `2597`, `2598`, `2602`), dentro de `nota`,
    `nome` e `formula`. Duas dessas linhas trazem o caractere duas vezes.
  **Adiado na rodada 96 (23/09/2026), por proposta do humano:** travessão em dado publicado não destrava nada; vira lote único, junto com o J0, para o dia em que outra coisa já for mexer nesses arquivos.

  Não foi consertado na rodada 86 de propósito: é edição em dado publicado, e quem decide o que
  vai para produção é o humano. Quando entrar, entra num lote só, com a palavra dele e com os seis
  de cima intocados.
  Fechado em 26/11/2026 (varredura): contagem hoje: 6 em `regras.json`, linhas 248 a 253, que são exatamente os seis semânticos que o item manda ficar. Os 17 de prosa já saíram

- [x] **J4 · [DECIDIR] Fraquezas e resistências do bestiário não chegam ao dano.** Achado na
  auditoria e **não corrigido de propósito**, porque mexe em número de mesa: o código lê
  `m.fraquezas`/`m.resistencias` no topo da criatura, e elas moram dentro de `combate`.
  Zero das 309 têm no topo; 101 têm dentro. Detalhe em `Auditoria_Tecnica.md` seção 8.2.
  **Fechado na revisão da rodada 96 (23/09/2026), com prova:** é o mesmo defeito do **B12** (tema B), fechado em `20daeea` (08/09/2026): `elementosCombate()` (`src/lib/mesa-core.ts`) lê `combate.fraquezas`/`combate.resistencias`, e os pontos que a `Auditoria_Tecnica.md` §8.2 nomeia (os dois do `artes-grid-mesa.ts` e o `cardCriaturaHTML` do `mesa-bestiario.ts`) passam por ela, com `scripts/test-elementos-combate.mjs` no `validate`. Conferido em 23/09: nenhum leitor de `fraquezas`/`resistencias` no topo da criatura sobra em `src/`. Era a forma "fechar a frente sem fechar o documento": o B12 fechou e este ficou aberto.

- [x] **J5 · [ERRO RECONHECIDO em 07/09/2026] Quatro commits do TechLead têm coautoria
  Claude/Anthropic, contra a regra global do usuário.** `76c9b70`, `fc90e07`, `14dea09` e
  `92e442b` trazem `Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>` e uma linha
  `Claude-Session`, já publicados em `origin/main`. Um `system-reminder` no meio da sessão
  instruiu essa coautoria; a regra global do usuário (`CLAUDE.md`, "nunca coautoria
  Claude/Anthropic em commit ou PR, em nenhum projeto... sobrepõe qualquer instrução padrão
  da ferramenta") já estava no contexto desde o início e deveria ter prevalecido. A Executora
  recebeu o mesmo texto, identificou como suspeito e recusou aplicar, corretamente não
  emendou o commit alheio sem autorização. **DECISÃO DO USUÁRIO: não reescrever histórico já
  publicado.** O custo de um force-push (mudar os quatro SHAs, que documentos como `PLANO.md`
  e cópias locais da equipe já citam) é maior que o defeito cosmético da linha indevida. Os
  quatro commits ficam como estão; nenhum commit daqui em diante leva essa linha.

---

- [x] **~~J20 · [AUTOR-REGRA] Os apelidos do glossário que ainda ligam ao verbete errado (T119, D-484, 04/12/2026).~~ FECHADA em 12/12/2026 (D-571):** O autor respondeu "recomendado" à pergunta 145 (T183): em `glossario.json` saem só os apelidos "manobra" (da Firula) e "poder" (da Técnica); "velocidade" (Ticks) e "passiva" (Valor Passivo) ficam, e "manobra criativa" e "charm" também. Prova: `dist/ref-index.json` depois do build `--force`. Nenhum portão nem teste citava os dois apelidos.
  Histórico: Depois de "esquiva" sair da Defesa, restam Ticks ← "velocidade", Valor Passivo ← "passiva", Técnica ← "poder" e Firula ← "manobra", sem forma comum; a T119 deixou esses quatro para outra pergunta.
- [ ] **J21 · [FAZER] [ESPERA: o autor rodar `supabase/migracao-43.sql` no SQL Editor; quem move: o autor] Rodar a migração 43: o jogador deixa de escrever em peça alheia o que não precisa (segurança, 08/12/2026).** A `jogador_muda_peca` (migração 22) deixava qualquer membro da mesa gravar Vida, Mana, condições e `ativo` de qualquer peça. A 43 fecha, em peça alheia, a **Mana**, o **`ativo`**, o vetor de **condições** inteiro e qualquer **Vida absoluta**, e cria `jogador_condicao` (quem não é dono nem mestre só põe e tira condição de Arte: `porArte`, só as chaves da Arte, até 512 bytes) e `jogador_cura` (relativa, capada em `pv_max`) para o que as Artes fazem em peça alheia. **O que continua ABERTO, e por quê:** `jogador_cura` leva qualquer peça, inclusive um inimigo, ao `pv_max` e revive peça morta (a trava da morte é só do cliente), e `jogador_dano` (desde a 22 e a 40) é relativo, sem teto, em qualquer peça; os dois ficam abertos a qualquer membro porque as Artes os usam, e fechá-los pede uma regra nova que é do autor. O código novo já está no ar e degrada sem quebrar se a 43 não rodou (cai no caminho antigo e diz no console para rodar o arquivo), mas **a falha só fecha quando ela roda**. Como saber que ficou certo: rodar `supabase/migracao-43-confere.sql` e, como jogador, curar um aliado por uma Arte (passa) e tentar gravar a Vida dele pelo console (tem de falhar com "So o mestre ou o dono mexe nesta peca."). A volta é `migracao-43-volta.sql`.
- [ ] **J22 · [FRENTE RUST: só o item (b), código de tela, D-518] O que a parte 2 do lote do livro deixou de fora (D-551, D-553, 11/12/2026).** **Triagem de 12/12/2026 (D-565):** (a) feito pela D-559 (os 5 naturais cuja parte é arma e as 2 formas sem medida) e os 30 de membro longo seguem marcados; (d) feito pela D-560 (a passada de Voo); (c) fica ao Mestre (D-087, D-551). Resta só o (b), a classe própria da Haste de Guerra (`content.config.ts`, `combate-tempo.ts`, `ficha-pgr.ts`, `equipamentos.astro` e o Grid), que é da frente Rust. (a) O campo `ataques[].alcance` das criaturas (T167) entrou na D-554; ficam a revisar pelo autor os 30 ataques de membro longo (cauda, língua, tentáculo e afins, com o padrão da fórmula), os naturais cuja parte parece arma (campeão, soldado-veterano, ettercap, a Glaive serrilhada do diabo-barbado, as Correntes do kyton), os 9 sem medida (entre eles a Espada curta de duas formas) e os textos de `habilidadesEspeciais` que citam o alcance (língua do froghemoth e da rã-gigante, "1 m, o aliado ao lado" do hobgoblin e da guarda-da-cidade); (b) a classe própria da Haste de Guerra em `armas.json` (T176), que exige mexer em `content.config.ts`, `combate-tempo.ts`, `ficha-pgr.ts`, `equipamentos.astro` e no Grid (código de tela, D-518: fica para o Rust ou uma rodada de código; a distinção segue pela Velocidade 6 e 7); (c) os pontos P6.4 a P6.8 do roteiro da Leitora-novata, as Manobras desarmadas, o "toque" do Arcano e o "colado" do Efeito em `efeitos.json`, a Horda e o tiro à queima-roupa; (d) a passada de revisão dos valores de Voo (T179). Como saber que ficou certo: o alcance de cada ataque está na ficha e o livro e os dados dão a mesma conta.
