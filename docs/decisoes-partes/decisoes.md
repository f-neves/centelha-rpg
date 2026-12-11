# Registro de decisoes de regra do autor

Montado em 03/10/2026 pelo Arquiteto, a partir dos despachos de `docs/simulacao/caixa/` (86 a 118 e os
despachos nomeados) e do `git log`, lidos por tres leitores (partes A, B e C, em `rpg-system/docs/decisoes-partes/`).
A numeracao A-, B- e C- e do leitor, nao de ordem de importancia. As entradas estao em ordem de data.

**O que este registro NAO cobre (primeira versao):** decisoes que so existem em memoria do Arquiteto, em
documentos fora de `docs/simulacao/caixa/` (Reescala.md, Proezas_revisao.md, Defesas_revisao.md etc.) ou antes
do despacho 86. Muitas entradas trazem so o resumo do despacho, marcado "(resumo)", e nao a fala do autor.
Estado "no ar (nao conferido)" quer dizer que ninguem abriu o capitulo ou o JSON para confirmar.

**Regra de uso** (tambem no CLAUDE.md): antes de despachar mudanca de regra, procure o ponto aqui. Se contradiz
uma decisao registrada, pare e pergunte ao autor.

## Cadeias a conhecer (decisoes sobre o mesmo ponto)

**Resistir (segurar firme com Vontade)**
1. C-071 · 20/07/2026 · `afb818cc` · custa 1 + Margem de Vontade. **Substituida.**
2. C-070 · 02/10/2026 · `ad632f3f` (Adendo 3, item 14, pergunta 1, opcao B) · custa 1 ponto; Margem 0 segura de vez; Margem 1 ou mais cede, com o pedido 1 nivel abaixo. **No ar.** Junto, C-072: o intervalo do cortejo (8 dias ou mais) nao e uma acao.
3. D-001 · 03/10/2026 · decisao do autor, confirmou os conflitos: resistir custa 1 + Margem de Vontade, teto 4, e e um pagamento fora do limite de 1 ponto por acao. **Substitui C-070; restringe C-011.** Estado: a implementar (despacho do Resistir).

4. D-015 · 03/10/2026 · teto 4 fora do cortejo, cortejo em discussão (commit 03c1d711). **Substituída pela D-017** (04/10/2026, decisão 4 do veterana-1d): o teto 4 vale também por intervalo do cortejo, e as linhas :242 e :246 de relacoes-sociais.md remetem ao Resistir. Substitui também o item 5 da D-001 e a C-072 ("o intervalo do cortejo não é uma ação"). Entra na rodada 6.

**Dificuldade da Arte**
1. C-025 · 28/09/2026 · `adfbb5d7` · nivel da Arte × 5 + 2 × min(Centelha, nivel da Arte). **Substituida pela D-060.**
2. D-060 · 04/10/2026 · resposta do autor a duvida 6 · "(maior grau investido) × 5". **No ar desde a rodada 12** (`bd041499`); o Grid segue a conta antiga ate a passada da N (D-054).

**Desarmado**
1. C-029 · 28/09/2026 · `7bbe593d` · acerto +1 e Defesa da arma +1. **Substituida pela D-057** no desarmado; a Proeza "punho como arma media" continua a implementar.
2. D-057 · 04/10/2026 · resposta livre do autor a duvida 3 · Punhos e Chutes. **A implementar**, depois do relato das tres conferencias.
3. D-065 (05/10/2026, ids e Bloqueio) e D-067 (Chutes saem da ficha). **O P/G/R dos Punhos (0/1/4) foi substituido pela D-082** (10/10/2026): Punhos 1/1/3, Velocidade 5. Dois Punhos como par de leves: decidido em 10/10/2026 (cláusula da D-083; D-068 liberada).
4. D-088 (10/10/2026) · Bloqueio desarmado contra arma, **decisão final do autor**: "Punhos não bloqueiam o dano de NENHUMA arma, a não ser com aprovação do Mestre." O Bloqueio com as mãos tira só a Margem; o dano da arma passa sempre. **Substitui por inteiro, nesse ponto, a D-057 (a frase do contundente) e o item 2 da D-065 (lâmina).**

**Agarrado e Imobilizado**
1. D-019 item 23 · 03/10/2026 · o agarrado nao age, nao rola, so se solta quando quem controla erra; -2 contra quem esta de fora; Imobilizado a -4. **Parcialmente substituido pela D-081** (corrigida em 10/10/2026): fora, Esquiva -8 e Bloqueio -4; Imobilizado com Defesas zeradas (Esquiva e Bloqueio, nao a Defesa de agarrao). O resto do item 23 segue.
2. D-043 · 04/10/2026 · Imobilizado nao age; ordem Preso, Agarrado, Imobilizado. **Vale.** O agarrao so gera Agarrado; o Preso vem da boleadeira, da rede e de Arte de prender (D-081, D-079).

**Regua de P/G/R (Preparo, Golpe, Recuperacao)**
1. K15 · 19 e 20/08/2026 · leve 0/1/4, media 1/1/4, haste 2/1/3, pesada 2/1/4. **Baseline historico**, substituido pela D-082 (10/10/2026).
2. K16 · 20/08/2026 · Rajada e empunhadura dupla. **Registradas na D-083** (10/10/2026); a geometria vale sobre a regua da D-082.
3. A Arte no Tick do Golpe: D-084.

**Bonus de Centelha em jogada, Defesa e Valor Passivo**
1. C-024 · Reforma da Centelha (28/09/2026): 2 x min(Centelha, Habilidade).
2. B-029 · 01/10/2026: Atributo puro leva +1 por ponto de Centelha (D12).
3. C-049 · 02/10/2026 · "regra do maior" (`4aaf0fce`, `58869f2f`, `ae1889c9`): **sem decisao do autor, cancelada** pelo Adendo 1 da correcao da Reforma (`0ebc9917`, `a5d66a27`). Valem C-024 e B-029, mais o criterio de Atributo puro (`4fca4a3f`, centelha.md:44).

**Porte do gorila e secundaria Corrida (bestiario)**
1. D-116 a) e c) · 10/10/2026 · o gorila e Grande; sem secundaria de Corrida. **Substituidas.**
2. D-117, D-119 e D-121 a) · 11/10/2026 · o gorila volta a ser Medio, e passa o humano pela Musculatura; a fronteira Medio/Grande fica em 220 kg; a Corrida e secundaria so de quadrupedes. **A implementar (B20).**

**Peso do quadrupede (bestiario)**
1. D-115 · 10/10/2026 · peso por porte x anatomia, com fator 0,7 do quadrupede no rascunho. **Mudada pela D-118 nos quadrupedes** (o 0,7 saiu, D-121 e).
2. D-118 · 11/10/2026 · o peso da ficha do quadrupede e a capacidade de carga real. **Completada pela D-122** (11/10/2026): a Leve e a carga medida, ou massa x fracao pela estrutura x fator de porte; P = 4 x Leve. **A implementar (B20).**
3. D-160 · 11/10/2026 · os dois na ficha: "Carga" (o que leva andando, D-118 e D-122) e "Peso erguido" (o que arrasta, empurra ou vira, pela FAH e pelo bonus do corpo da D-159). **A implementar (B20).**

**Peso de halfling e gnomo**
1. Proposta de 0,75 (rascunho de porte e anatomia, fora do registro). **Nao entrou.**
2. D-123 · 11/10/2026 · fator 0,5 no peso erguido; a velocidade nao muda. **Substituida no peso pela D-162** (12/10/2026); a velocidade continua.
3. D-162 · 12/10/2026 · fator de corpo leve, (massa / 80)^(2/3) abaixo de 80 kg, para todos. **Provisoria:** a formula passou para outra frente, com a Veterana (12/10/2026). Adiada pela D-169; a velocidade do bestiario so e revista depois dela (D-170).

**Porte da raposa e o corte de 4 kg**
1. D-154 e D-166 · 11 e 12/10/2026 · porte pela R2; a raposa e referencia do Miudo, e a R2 a da Pequena.
2. D-171 · 12/10/2026 · o corte fica em 4 kg; a raposa fica Miuda por encaixe, com nota de observacao. **A implementar (B20).**

**Publicacao do bestiario**
1. D-172 · 12/10/2026 · os Bestiaristas liberados para os 62, em rascunho, com peso e velocidade provisorios.
2. D-173 · 12/10/2026 · nada vai ao ar antes de todas as fichas e do codigo. D-174: na duvida, decisao provisoria com nota.

**Forca 0 dos bichos**
1. D-106 b) · 10/10/2026 · nenhum Atributo fica em 0; o 0 fica para quem nao tem a faculdade. **Substituida em parte pela D-167** na Forca.
2. D-167 · 12/10/2026 · Forca 0 para os bichos menores que Pequeno, e alguns Pequenos; personagem jogavel tem Forca minima 1. **A implementar (B20).**

**Vigor dos gigantes**
1. D-143 e D-144 · 11/10/2026 · a regua proposta (resistencia + 1 por dobra de massa) e os alvos do autor (estegossauro 8, braquiossauro 10). **A regua saiu pela D-157.**
2. D-157 · 11/10/2026 · Vigor e resistencia e folego, e nao tem a ver com peso.
3. D-164 · 12/10/2026 · os gigantes tem Vigor alto, caso a caso (D-143 e D-157 valem juntas). **A implementar (B20).**
4. D-176 · 13/10/2026 · "Criaturas maiores costumam ter mais Forca e Vigor"; a versao maior de um animal tem Forca e Vigor maiores que ele (gigantes da D-105 e atrozes). A D-143 vem primeiro; a D-157 nao segura o Vigor do grande no nivel do pequeno. **A implementar (B20).**

**Forca dos gigantes**
1. D-143 · 11/10/2026 · a regua proposta (+1 por dobra de massa). **Saiu como regra pela D-158**, que manda encaixar.
2. D-163 · 12/10/2026 · comparacao com o mamute, conferida no Pathfinder; "todos sobem 5" nao entrou. **A implementar (B20).**

**Dano e Absorcao:** a Centelha inteira soma no dano do atacante (bestia-editor.ts:145) e na Absorcao do alvo uma vez (calc.ts:~297). O raspao do Quase-Acerto (regras.json `quaseAcerto.dano`) soma a do atacante e desconta a do alvo, e ignora a Absorcao (`ignoraSoak`); nao ha desconto em dobro (conferido pelo Arquiteto em 03/10/2026).

## Indice

| id | data | tema | estado |
|---|---|---|---|
| C-071 | 2026-07-20 | Segurar firme custava 1 + Margem de Vontade (decisão antiga) | substituida |
| A-001 | 2026-09-20 | A cena com dados não move a régua social | no ar |
| A-002 | 2026-09-20 | Bloco `social.regua` mora no `regras.json`; sai o `dias`; substitui o deslocamento de degr | sem decisao do autor |
| A-003 | 2026-09-20 | Antecedente mexe no ponto de partida da régua, não é bônus de jogada | no ar |
| A-004 | 2026-09-20 | Mecanismo: desconto nos passos para romper o Neutro | no ar |
| A-005 | 2026-09-20 | Os três traços usam o mesmo desconto, muda só quem alcança | no ar |
| A-006 | 2026-09-20 | Leitura da via dupla do Contato | sem decisao do autor |
| A-007 | 2026-09-22 | Teste de Virtude: a Virtude sozinha é a parada, sem Atributo | no ar |
| A-008 | 2026-09-23 | Régua própria do teste de Virtude, de dois em dois, com rótulos | no ar |
| A-009 | 2026-09-23 | Frenesi: teste único de Temperança, falhar é entrar em fúria, penalidade de ferimento opci | no ar |
| A-010 | 2026-09-23 | Os dois casos que forçam o teste de Frenesi | no ar (nao conferido) |
| A-011 | 2026-09-23 | Escala de Dificuldade situacional do Frenesi | no ar (nao conferido) |
| A-012 | 2026-09-23 | Sair da fúria e manutenção do Frenesi | no ar (nao conferido) |
| A-013 | 2026-09-23 | A ressaca do Frenesi passa de Crítico e nunca leva a Incapacitado | no ar |
| A-014 | 2026-09-23 | Teto de fúrias: metade do Vigor, sem piso | no ar (nao conferido) |
| A-015 | 2026-09-23 | O +2 da fúria vale em ação física; Arremesso ganha, Atirador não | substituida |
| A-016 | 2026-09-23 | "Ficar parado" do Grid: Virtude sozinha contra metade da Dificuldade | no ar |
| A-017 | 2026-09-23 | Só as resistências da alma viram Virtude sozinha; as do corpo somam Atributo | no ar (nao conferido) |
| A-018 | 2026-09-23 | A fúria racial não ativa as Técnicas "em fúria" do Caminho Sangue Fervente | no ar (nao conferido) |
| A-019 | 2026-09-23 | Meio-orc e orc: o orc puro é raça jogável, longevidade 70 anos | no ar (nao conferido) |
| A-020 | 2026-09-23 | A Força entra na definição de ação física | no ar |
| A-022 | 2026-09-23 | Tortura se divide em corpo e alma | no ar (nao conferido) |
| A-023 | 2026-09-23 | Firula negativa vale só no teste de Virtude e não devolve nada | no ar (nao conferido) |
| A-021 | 2026-09-24 | O tiro também sofre a penalidade de ferimento | no ar |
| A-024 | 2026-09-24 | A Firula Infeliz de Relações Sociais fica | no ar (nao conferido) |
| A-025 | 2026-09-24 | Nenhum número do Bram se conserta; a M-02 ganha dívida escrita | no ar (nao conferido) |
| A-026 | 2026-09-24 | A Bravura resiste ao medo, e não à intimidação | no ar |
| A-027 | 2026-09-24 | Perfuração é o nome do gate; Penetração é outra regra | substituida |
| A-028 | 2026-09-24 | A folha da ação cala para o arremesso (I12 continua com o autor) | no ar |
| A-029 | 2026-09-24 | O termo do gate vira "Nível de Perfuração" | no ar |
| A-030 | 2026-09-24 | Condução: quem ajuda a fabricar não cumpre o Requisito mas trabalha contra a Dificuldade d | no ar |
| A-031 | 2026-09-24 | A condução herda oficina e material; o +4 do sem ofício é pessoal; até dez ajudantes | no ar |
| A-032 | 2026-09-24 | Critério de obra versus fabricação | no ar (nao conferido) |
| A-033 | 2026-09-24 | Regra da metade é para apoio; condução e direção são para trabalho divisível | no ar (nao conferido) |
| A-034 | 2026-09-24 | Preços novos de armas e armaduras (Fases 1 a 3 da revisão econômica) | no ar |
| B-001 | 2026-09-25 | Preço sempre objeto {pc}; Livre = Renda x 12% x (60/Renda)^0,35 | no ar |
| B-002 | 2026-09-25 | Placa Completa sobe para 3.600 pc (B8) | no ar (nao conferido) |
| B-003 | 2026-09-25 | Antecedente Relíquia vira Artefato | no ar |
| B-004 | 2026-09-25 | Grau de qualidade: Excepcional vira Excelente; multiplicadores fixos | no ar |
| B-005 | 2026-09-25 | Régua de reparo: leve ~1/10, pesado ~1/3, arruinada ~2/3 | no ar (nao conferido) |
| B-006 | 2026-09-25 | Carroça em dias, barco de pesca em semanas | no ar |
| B-007 | 2026-09-25 | Fabricar vs alugar trabalho: só com a ressalva | no ar (nao conferido) |
| B-008 | 2026-09-25 | Semanas de aventura e Cura acelerada por nível de Cura | no ar |
| B-009 | 2026-09-26 | Âncora do sistema de preços: 1 dia de braçal = 10 pc = 1,5 penny | no ar (nao conferido) |
| B-010 | 2026-09-26 | Fórmula do ganho com o ofício (B2): curva por soma, melhor faixa, tetos | no ar |
| B-011 | 2026-09-26 | Jornada por ofício e salto entre degraus "de oito a sessenta vezes" | no ar (nao conferido) |
| B-012 | 2026-09-26 | Tudo em pc; arredondamento das taxas | no ar (nao conferido) |
| B-013 | 2026-09-26 | Recursos 0 a 6, Nobreza = 6, regra de Imprevistos | no ar |
| B-014 | 2026-09-26 | Livre: regra única, inteiro meio para cima | no ar (nao conferido) |
| B-015 | 2026-09-26 | Tabela de serviços por perfil: Renda/Sem do livro, contrato/avulsa/hora | no ar (nao conferido) |
| B-016 | 2026-09-26 | Sugestões do Comerciante (desgaste, Cura mundana, Empréstimo de XP, comércio regional) | sem decisao do autor |
| B-017 | 2026-09-26 | Recompensa de caça, versão 1 (Degrau, Centelha, quantidade) | substituida |
| B-018 | 2026-09-26 | Escalas do bestiário: desafio 1-12 e Centelha da criatura 0-12 (DECIDIR) | substituida |
| B-019 | 2026-09-26 | Recursos durante a aventura (versão 1, depois reescrita) | substituida |
| B-020 | 2026-09-26 | Recursos durante a aventura, versão final (Livre continua entrando) | no ar (nao conferido) |
| B-021 | 2026-09-26 | Despesas e quantidade na caçada (comida, fracas, semanas, bolsa alta de propósito) | outro |
| B-022 | 2026-09-26 | "Compare com personagens de Centelha parecida" | no ar |
| B-023 | 2026-09-26 | Parte por caçador arredonda para baixo, com sobra | substituida |
| B-024 | 2026-09-26 | Virtude nunca soma à parada de Atributo ou Habilidade, exceto Canalizar Virtude | no ar |
| B-025 | 2026-09-26 | "Vigor + Convicção" vira "Vigor + Resistência" | no ar (nao conferido) |
| B-026 | 2026-09-26 | Banir e Círculo resistem pela Defesa Mental passiva | no ar (nao conferido) |
| C-001 | 2026-09-26 | Poder natural: esquema, sem portão de Centelha e sem Mana | no ar (nao conferido) |
| C-002 | 2026-09-26 | Constructo: flag semVida | a implementar |
| C-003 | 2026-09-26 | Desafio do bestiário: saída individual/bando, recompensa usa só o individual | substituida |
| C-004 | 2026-09-26 | Forma e dimensões da criatura | no ar (nao conferido) |
| C-005 | 2026-09-26 | Classificação dos poderes: Arte, natural, traço social, passivo | substituida |
| C-006 | 2026-09-26 | Defesa Social para Int 1 | no ar (nao conferido) |
| C-007 | 2026-09-26 | Nenhum animal comum com Centelha | no ar (nao conferido) |
| C-008 | 2026-09-26 | Incorpóreos: resistências a corte, perfuração e impacto no lugar da imunidade | no ar (nao conferido) |
| C-009 | 2026-09-26 | Voo: locomocao.voo e velocidade de terra da fonte | no ar |
| C-010 | 2026-09-26 | Orc: atributos fixos e poderes da raça | no ar (nao conferido) |
| C-011 | 2026-09-26 | Vontade em combate: 1 ponto, +1d6 ou +4 na Defesa, máximo 1 por ação | no ar (nao conferido) |
| C-012 | 2026-09-26 | Horda: sugestão ao Mestre a partir de 2 por personagem | no ar |
| C-013 | 2026-09-26 | Grupo de referência da bolsa de 3 para 4 | no ar (nao conferido) |
| C-014 | 2026-09-26 | Subtipos de poder: o que vira poder formal e o que vira texto | no ar (nao conferido) |
| C-015 | 2026-09-26 | Proezas de criatura viram proezaFutura, inertes | no ar (nao conferido) |
| C-016 | 2026-09-26 | Escala do desafio 0 a 12 e campo maisUm | no ar |
| C-017 | 2026-09-26 | Fase 3: resiste decidido pelo EFEITO, não pela Arte de base | no ar (nao conferido) |
| C-018 | 2026-09-26 | Fase 3: poder natural isento do portão; gigantes sobem de Centelha; Gárgula perde resistên | no ar (nao conferido) |
| C-019 | 2026-09-27 | Quase-Acerto: raspão com termo de Centelha, Redução leve 1, piso do acerto | substituida |
| C-020 | 2026-09-27 | Simultâneo: quem estava de pé na abertura do Tick solta todos os golpes | no ar (nao conferido) |
| C-021 | 2026-09-27 | Vida negativa até o limite de morte M-21 | no ar |
| C-022 | 2026-09-27 | Nota do livro: mesa presencial no Simultâneo | no ar |
| C-023 | 2026-09-27 | Pendências de regra registradas, sem resolver (lote do Quase-Acerto) | a implementar |
| C-024 | 2026-09-28 | Reforma da Centelha: 2 × mín(Centelha, Habilidade) em toda jogada e Defesa | no ar |
| C-025 | 2026-09-28 | Resistência a efeito por Dificuldade: nível da Arte × 5 + 2 × mín | substituída por D-060 |
| C-026 | 2026-09-28 | Dano e Absorção: +1 por ponto de Centelha, sem limite, também em cada pulso | no ar |
| C-027 | 2026-09-28 | Raspão com Centelha de atacante e de alvo; Reduções 0/1/3/5 | no ar (nao conferido) |
| C-028 | 2026-09-28 | Escada de Dificuldade com 35, 40, 45+ e nota de alcance humano | no ar (nao conferido) |
| C-029 | 2026-09-28 | Briga: desarmado com acerto +1 e Defesa da arma +1; punho como arma média em Proeza | substituída por D-057 (desarmado) |
| C-030 | 2026-09-28 | Pendências da Reforma, sem resolver | a implementar |
| C-031 | 2026-09-28 | Fichas de referência da bancada (Centelha 0 a 6) | no ar |
| C-032 | 2026-09-28 | Padrão único 0 para Integridade ausente (bestiário) | no ar (nao conferido) |
| C-033 | 2026-09-28 | Bestiário: fixar criatura para comparar (UI, não regra) | no ar |
| C-034 | 2026-09-28 | Três consertos da bancada (não mudam regra) | no ar |
| C-035 | 2026-09-28 | Fase 4 B14: CR da fonte e correções pontuais de fichas | no ar (nao conferido) |
| C-036 | 2026-09-28 | A Centelha da criatura é eixo próprio, independente do desafio | no ar (nao conferido) |
| C-037 | 2026-09-28 | Poderes inatos com usos são naturais; Arte só para quem conjura como classe | no ar (nao conferido) |
| C-038 | 2026-09-28 | Todo poder natural ganha descricao detalhada | no ar (nao conferido) |
| C-039 | 2026-09-28 | Imunidade: dano zero do tipo; imunidade + fraqueza ao mesmo tipo = dano normal | no ar |
| C-040 | 2026-09-28 | Constructo na Fase 4: mantém Vigor, sem teste de Vigor/Resistência/Virtude | a implementar |
| C-041 | 2026-09-28 | Fantasma e Sombra: dano é fenômeno, armadura não absorve | no ar (nao conferido) |
| C-042 | 2026-09-28 | Resistências novas por criatura: só pendência, sem palavra nova | no ar |
| C-044 | 2026-09-28 | Fase 5: definição de desafio e âncoras do autor | no ar |
| C-045 | 2026-09-28 | Grupo de referência: composição, Proezas matemáticas, Vontade | no ar |
| C-043 | 2026-09-29 | Arte exige só Centelha > 0; o portão "nível N exige Centelha ≥ N" é só das Técnicas de Pro | substituida |
| C-079 | 2026-09-29 | Texto do /bestiario: Ameaça em recalibração | no ar |
| B-027 | 2026-10-01 | Reforma da Centelha: 2 × mín(Centelha, Habilidade) em jogada e Defesa; dano soma inteira | no ar |
| B-028 | 2026-10-01 | Valor Passivo, fórmula única com a Reforma | no ar |
| B-029 | 2026-10-01 | Jogada só de Atributo: +1 por ponto de Centelha, regra oficial; Centelha fora da Longa | no ar |
| B-030 | 2026-10-01 | Recompensa v2: tabela de valor por desafio, ×4, soma de criaturas (substituída) | outro |
| B-031 | 2026-10-01 | Equivalentes e desafio do encontro (+1/2 por dobra), depois 2c | substituida |
| B-037 | 2026-10-01 | Pendência de preços do sobre-humano, poções e modificador regional | sem decisao do autor |
| C-046 | 2026-10-01 | Fase 5b: múltiplos ataques só pelas regras escritas; PV não cresce com a Centelha; nova ba | no ar |
| C-047 | 2026-10-01 | Guarda sob pressão: leitura da Defesa final, feito + recebido, dupla conta 2 | no ar |
| C-048 | 2026-10-01 | Penalidade de fase (Preparo −2, Golpe −4) só vale contra golpes no mesmo instante | no ar |
| B-032 | 2026-10-02 | Recompensa é o preço de UM TRABALHO (desafio do trabalho) | no ar |
| B-033 | 2026-10-02 | Desafio do trabalho é absoluto; Semanas é a duração contratada | no ar |
| B-034 | 2026-10-02 | Trabalhos e recompensas: bolsa para qualquer trabalho pontual (Pessoas, Dificuldade, Taref | no ar |
| B-035 | 2026-10-02 | Correções do Comerciante: Dif acima de 20, bolsa vs Serviços, Pessoas, tabela provisória | no ar |
| B-036 | 2026-10-02 | Interpolação geométrica de Dificuldade; piso e Dif 5/20 pela régua | no ar (nao conferido) |
| C-049 | 2026-10-02 | Correção da Reforma, "regra do maior" (proposta do assistente, depois cancelada) | sem decisao do autor |
| C-050 | 2026-10-02 | Correção da Reforma: Defesa parada com 2 × mín(Centelha, Sociabilidade) | no ar |
| C-051 | 2026-10-02 | Regra do bônus de Centelha, versão final do autor | no ar |
| C-052 | 2026-10-02 | Passivos do grupo na mesa seguem o Valor Passivo do livro | no ar |
| C-053 | 2026-10-02 | Nota da B14 sobre bancada com regra antiga: cancelada | no ar (nao conferido) |
| C-054 | 2026-10-02 | Proeza: nível N custa o preço total do nível N; subir paga a diferença | no ar |
| C-055 | 2026-10-02 | Onde a Centelha começa: o Mestre escolhe pela campanha | no ar |
| C-056 | 2026-10-02 | Virtude: a Centelha NÃO entra em teste de Virtude | no ar |
| C-057 | 2026-10-02 | Provocação do orc: Força de Vontade × 2 + 2 × mín(Centelha, Integridade) | no ar (nao conferido) |
| C-058 | 2026-10-02 | D12: critério do Atributo puro é decisão do Mestre | no ar |
| C-059 | 2026-10-02 | Botão de Atributo puro: adiado (D15) | a implementar |
| C-060 | 2026-10-02 | Golpe no sistema Normal resolve na declaração | no ar |
| C-061 | 2026-10-02 | "Para arma Leve, Média e de Distância": restrição não decidida pelo autor, desfeita | sem decisao do autor |
| C-062 | 2026-10-02 | Pressão: o golpe não desconta a si mesmo | no ar |
| C-063 | 2026-10-02 | Armadura na Furtividade: Circunstância é o dobro da Penalidade | no ar |
| C-064 | 2026-10-02 | Corrida: ação de 3 Ticks; a seguinte continua na Velocidade de Corrida | no ar |
| C-065 | 2026-10-02 | Margem na Acumulada é só a leitura do excedente | no ar |
| C-066 | 2026-10-02 | Erro na Acumulada perde só o que passou da faixa de 6 | no ar |
| C-067 | 2026-10-02 | Soma do excedente de cada jogada | no ar |
| C-068 | 2026-10-02 | Cura acelera 10% por nível: o intervalo encurta | no ar |
| C-069 | 2026-10-02 | Vontade: máximo 1 ponto por jogada ou ação, inclusive para resistir | no ar (parte "inclusive resistir" retirada por D-001) |
| C-070 | 2026-10-02 | Segurar firme custa 1 ponto de Vontade (substitui afb818cc) | substituida |
| C-072 | 2026-10-02 | Cortejo: intervalo de 8 dias ou mais não é uma ação | substituida |
| C-073 | 2026-10-02 | Seguir alguém: Dificuldade é o Valor Passivo do alvo | no ar (nao conferido) |
| C-074 | 2026-10-02 | Suspeita no Esgueirar: 70% na Acumulada, suspeita contra o Passivo inteiro | no ar (nao conferido) |
| C-075 | 2026-10-02 | Congelar o intervalo da Margem na Acumulada: fica como está, pendência G75 | substituida (P-01) |
| C-076 | 2026-10-02 | Mortal (Centelha 0): tem Mana (a Força de Vontade) e conjura Arte; Energia não usada | no ar |
| C-077 | 2026-10-02 | Teto de Arte do mortal: não liberar no código antes de ver os números | cumprida (D-006) |
| C-078 | 2026-10-02 | Escala do desafio: de 0 a 12, nada passa de 9 exceto a Tarrasca (10); ameaça 1-6 a ajustar | a implementar |

## Entradas

### C-071 · Segurar firme custava 1 + Margem de Vontade (decisão antiga) [tags: vontade, social, resistir, margem, relacoes-sociais]
- Data: 2026-07-20
- Decisão: (resumo do commit afb818cc) "Combate Social enxuto (Vontade=1+Margem para segurar; senao cede e a regua anda)": "Para segurar firme, ele gasta Força de Vontade naquele lance, e o custo sobe com a Margem"; "Resistir: para não ceder, gaste 1 + Margem de Vontade no lance; se não pagar, cede o ponto e a régua anda Margem passos". Exemplo de Vesna: Margem 1, 2 de Vontade.
- Origem: commit afb818cc, src/content/chapters/relacoes-sociais.md (hoje :149-155)
- Estado: substituída por C-070

### A-001 · A cena com dados não move a régua social [tags: relacoes-sociais, regua, combate-social, alcance]
- Data: 2026-09-20
- Decisão: (resumo) "a cena com dados não move a régua. A jogada única rende alcance do pedido, +1 nível acima da relação a cada 6 de folga, só naquela cena. O Combate Social, quando o alvo não paga a Vontade, cede o ponto e o pedido chega Margem níveis acima, também só naquela cena. Quem move a régua são os atos e o cortejo." O despacho diz que é aplicação de texto já escrito (decisão das rodadas 84/85), não decisão nova; o 86 só corrige `qual-sistema.md` e `mestre.astro` que ainda diziam o contrário.
- Origem: docs/simulacao/caixa/86-despacho.md:27-33, commit 5128794f (abre o despacho)
- Estado: no ar (qual-sistema.md:78 e :115 dizem "Nenhum dos dois move a régua")

### A-002 · Bloco `social.regua` mora no `regras.json`; sai o `dias`; substitui o deslocamento de degrau da M-09 [tags: regua, relacoes-sociais, regras.json, longevidade, escala-intervalo]
- Data: 2026-09-20
- Decisão: (resumo) o bloco `regua` mora no dado; o par `dias` + `multiplicador` vira fonte única (sai `dias`, ficam `multiplicador` e `intervaloBaseDias`); `acoes.longevidadeFirula` ganha `intervaloBaseDias` e `porFaixa`, e a nota nova diz que isto SUBSTITUI o deslocamento de degrau da M-09 de 17/09/2026; `acoes.escalaIntervalo` deixa de citar o cortejo social. Decisão do Arquiteto, o despacho a chama de "minha decisão".
- Origem: docs/simulacao/caixa/86-despacho.md:76-118
- Estado: sem decisão do autor (no ar não conferido)

### A-003 · Antecedente mexe no ponto de partida da régua, não é bônus de jogada [tags: antecedente, regua, relacoes-sociais, xp]
- Data: 2026-09-20
- Decisão: (resumo, três decisões do humano contra a recomendação do Arquiteto) "O ANTECEDENTE MEXE NO PONTO DE PARTIDA DA RÉGUA. Deixa de ser bônus de jogada." Contra comprado: vira estado inicial em vez de bônus vivo; quem pagou XP ×3 aplica uma vez por pessoa e depois não sente mais.
- Origem: docs/simulacao/caixa/87-despacho.md:96-100 (sumário) e `git show c38f9097:docs/simulacao/caixa/87-despacho.md` (texto integral), commit c38f9097
- Estado: no ar (antecedentes.md:82 e :201 trazem o desconto)

### A-004 · Mecanismo: desconto nos passos para romper o Neutro [tags: antecedente, regua, neutro, relacoes-sociais]
- Data: 2026-09-20
- Decisão: (resumo) "Nível N tira N dos 3 passos que separam do Neutro; com 3 ou mais, rompe de cara em +1 Simpatia." Recusada a alternativa de deslocar o início travado no teto de vidro (±2). Contra comprado: acima de 3 pontos o traço não compra mais nada.
- Origem: 87-despacho.md:101-104 e c38f9097
- Estado: no ar (antecedentes.md:201)

### A-005 · Os três traços usam o mesmo desconto, muda só quem alcança [tags: antecedente, reputacao, contato, posicao, regua]
- Data: 2026-09-20
- Decisão: (resumo) Reputação com quem já ouviu falar de você, Contato com o círculo dele, Posição com quem se importa com o posto; mantém o teto de +6 e o "somam entre si". Contra comprado: o Contato passa a ter duas vias e a contradição da Posição continua de pé.
- Origem: 87-despacho.md:105-107 e c38f9097; reescrita nos itens 9 a 11 (antecedentes.md:72-74, :195, :311 e `regras.json` aparencia.nota)
- Estado: no ar (antecedentes.md:201 e :231; `regras.json` aparencia.nota não conferido)

### A-006 · Leitura da via dupla do Contato [tags: antecedente, contato, regua]
- Data: 2026-09-20
- Decisão: (resumo) o `:131` fala do contato em si (Simpatia +1) e o desconto fala do círculo dele; se a leitura estiver errada, o sintoma é um contato contando duas vezes com a mesma pessoa. O despacho a chama "minha" e manda não reabrir. Também ficaram na mesa do humano: contradição da Posição, repreçamento do Antecedente acima de 3 pontos, os três passos do Neutro (E3).
- Origem: 87-despacho.md:147-150 e c38f9097
- Estado: sem decisão do autor

### A-007 · Teste de Virtude: a Virtude sozinha é a parada, sem Atributo [tags: virtude, resistir, teste-de-virtude, parada]
- Data: 2026-09-22 (registro §14), aplicada no despacho de 2026-09-23
- Decisão: (resumo) a Virtude sozinha alimenta a conversão soma para dado de sempre (1 vale 2 fixo, 2 vale 1d6, 3 vale 1d6+2, 4 vale 2d6, 5 vale 2d6+2, 6 vale 3d6), sem somar Atributo, porque o Atributo "dilui demais o peso da Virtude". Sucesso é total maior que a Dificuldade. Zero mecanismo novo. Morre o "Virtude somada a um Atributo" de `aparencia-virtudes-vontade.md`.
- Origem: docs/simulacao/caixa/90-despacho.md:20-33; leitura-de-novato-decisoes.md §14 (:815), commit b268c235 (FRENESI.md)
- Estado: no ar (aparencia-virtudes-vontade.md traz a tabela por Virtude e Dificuldade)

### A-008 · Régua própria do teste de Virtude, de dois em dois, com rótulos [tags: virtude, dificuldade, regua-propria, teste-de-virtude]
- Data: 2026-09-23
- Decisão: (resumo) o teste de Virtude fora do Frenesi usa a régua PRÓPRIA 3, 5, 7, 9, 11, 13 (Branda, Tensa, Séria, Dura, Severa, Extrema) e não a travada 5/10/15/20/25, porque na travada só a 5 e a 10 servem. Os rótulos foram escolhidos varrendo capítulos e JSON por colisão ("Trivial" e "Leve" colidiam). Substitui a parte da §14 que usava a régua travada.
- Origem: 90-despacho.md:25-30; leitura-de-novato-decisoes.md §16 (:872 em diante)
- Estado: no ar (aparencia-virtudes-vontade.md:94-99)

### A-009 · Frenesi: teste único de Temperança, falhar é entrar em fúria, penalidade de ferimento opcional [tags: frenesi, orc, temperanca, forca-de-vontade, ferimento]
- Data: 2026-09-23
- Decisão: (resumo) o modelo do `FRENESI.md` (entrar em fúria é FALHAR no teste de Temperança) foi confirmado pelo humano, que mudou a penalidade de ferimento de obrigatória para opcional. Ela só entra se o personagem quiser ceder e neste teste PODE zerar a parada (o piso de 1d6 não vale aqui). Gastar 1 ponto de Força de Vontade soma OU tira 1d6, no máximo um por teste. O bônus de ferimento da §15 fica substituído. Entra no livro (racas.md, seção própria) e em vida-ferimentos-cura.md (exceção do piso).
- Origem: 90-despacho.md:41-62 e :72-76; leitura-de-novato-decisoes.md §16, commit b268c235
- Estado: no ar (racas.md traz a seção; o motor NÃO tem o teste de Frenesi, ver 95-despacho.md:44-45)

### A-010 · Os dois casos que forçam o teste de Frenesi [tags: frenesi, orc, dano, provocacao, influencia]
- Data: 2026-09-23
- Decisão: (resumo) só forçam o teste: (1) dano grande, um único golpe que tire 20% ou mais da Vida máxima, arredondado para cima, líquido depois da Absorção; (2) provocação importante, decidida pelo mestre, em que quem provoca rola Influência contra Força de Vontade do orc ×2 + Centelha dele. Dano acumulado NÃO dispara teste, de propósito. A provocação de cotidiano deixa de forçar.
- Origem: leitura-de-novato-decisoes.md §16; aplicado pelo 90-despacho.md:41-47
- Estado: no ar (não conferido na seção de racas.md)

### A-011 · Escala de Dificuldade situacional do Frenesi [tags: frenesi, dificuldade, orc, mestre]
- Data: 2026-09-23
- Decisão: (resumo) o mestre escolhe: calma 4; batalha com vantagem 5; estresse 6 a 7; muito desfavorecido 8 a 10; situação muito crítica acima de 10. Substitui a régua 3/5/7 e a entrada automática do `FRENESI.md` §6 antigo.
- Origem: leitura-de-novato-decisoes.md §16 (:872 em diante); 90-despacho.md:41-47
- Estado: no ar (não conferido)

### A-012 · Sair da fúria e manutenção do Frenesi [tags: frenesi, orc, manutencao, saida, forca-de-vontade]
- Data: 2026-09-23
- Decisão: (resumo) sair por vontade própria custa 1 Força de Vontade (+1d6), Temperança limpa contra a Dificuldade da situação; Crítico não bloqueia a saída. A janela da manutenção corre só fora da luta: (Força de Vontade máxima) Ticks sem ação física de combate. Fechar a janela dispara o teste de manutenção (Vigor + Resistência contra 5, 10, 15, 20 a cada renovação), e só falhar encerra.
- Origem: leitura-de-novato-decisoes.md §16; 90-despacho.md:38-47
- Estado: no ar (não conferido)

### A-013 · A ressaca do Frenesi passa de Crítico e nunca leva a Incapacitado [tags: frenesi, ressaca, ferimento, incapacitado, defesa-fisica]
- Data: 2026-09-23
- Decisão: (resumo) cada estado de ressaca além de Crítico soma mais −1d6 na ação física e −4 na Defesa Física; nunca leva a Incapacitado. Não se cria linha nova na tabela de estados, só nota.
- Origem: 90-despacho.md:67-71; leitura-de-novato-decisoes.md §16, commit c5dd3901
- Estado: no ar (vida-ferimentos-cura.md:46 traz a nota)

### A-014 · Teto de fúrias: metade do Vigor, sem piso [tags: frenesi, orc, vigor, teto]
- Data: 2026-09-23
- Decisão: (resumo) o teto fica como está: metade do Vigor, arredondado para baixo, sem piso; Vigor 1 não entra em fúria, "intencional por enquanto", pode ser revisto.
- Origem: leitura-de-novato-decisoes.md §16
- Estado: no ar (não conferido)

### A-015 · O +2 da fúria vale em ação física; Arremesso ganha, Atirador não [tags: frenesi, acao-fisica, arremesso, atirador]
- Data: 2026-09-23
- Decisão: (resumo) o +2 vale para ação física pela definição do capítulo de ferimentos, sem lista. Arremesso ganha; Atirador (arco, besta) não; Aparar é Bloqueio e em fúria leva −2. Definição depois trocada pela A-020.
- Origem: leitura-de-novato-decisoes.md §16
- Estado: substituída por A-020 (definição de ação física); a exclusão do Atirador continua (A-021)

### A-016 · "Ficar parado" do Grid: Virtude sozinha contra metade da Dificuldade [tags: virtude, grid, bravura, temperanca, arcano, area]
- Data: 2026-09-23
- Decisão: (resumo) a Virtude sozinha (Bravura ou Temperança) rola contra metade da Dificuldade da área, arredondada para cima (borda 10 vira 5, meio 15 vira 8, fundo 20 vira 10). Sai Bravura + Vigor e Temperança + Raciocínio. O humano aceitou as quatro recomendações do Arquiteto.
- Origem: docs/simulacao/caixa/91-despacho.md:14-24; leitura-de-novato-decisoes.md §16; 92-despacho.md (CORRIGE da comparação e núcleo da área 4 m, Dif 25 vira 13)
- Estado: no ar (rodada 91 PROCEDE; texto de `regras.json` não conferido)

### A-017 · Só as resistências da alma viram Virtude sozinha; as do corpo somam Atributo [tags: virtude, resistir, vigor, convicção, artes, estabilizar]
- Data: 2026-09-23
- Decisão: (resumo) Vigor + Convicção e Vontade + Convicção nos Efeitos das Artes, e o Estabilizar, continuam somando Atributo; o capítulo diz quando é uma e quando é outra (e, pela nota da 92, "os do mundo" antes de veneno e doença).
- Origem: 91-despacho.md:33-37; 92-despacho.md (nota 2)
- Estado: no ar (não conferido)

### A-018 · A fúria racial não ativa as Técnicas "em fúria" do Caminho Sangue Fervente [tags: frenesi, tecnica, sangue-fervente, furia]
- Data: 2026-09-23
- Decisão: (resumo) só a Técnica Fúria ativa as Técnicas "em fúria"; o nome "Frenesi" fica nos dois lugares (traço racial e Técnica, que é "ataques repetidos") e o livro distingue.
- Origem: 91-despacho.md:39-42
- Estado: no ar (não conferido)

### A-019 · Meio-orc e orc: o orc puro é raça jogável, longevidade 70 anos [tags: raca, orc, meio-orc, longevidade, racas.json]
- Data: 2026-09-23
- Decisão: (resumo) sai do `racas.json` a frase de que o orc puro "vive na lore como criatura, não como raça jogável" (ele é jogável, custo 40, seção no capítulo) e a longevidade do meio-orc passa de 60 para 70 anos, como no capítulo.
- Origem: 91-despacho.md:44-47
- Estado: no ar (não conferido)

### A-020 · A Força entra na definição de ação física [tags: acao-fisica, ferimento, forca, frenesi, penalidade]
- Data: 2026-09-23 (§17), aplicada no despacho de 2026-09-24
- Decisão: (resumo) a frase passa a ser "as que rolam Força, Destreza ou Vigor", em vida-ferimentos-cura.md, racas.md, FRENESI.md §5. O que muda para todos: a penalidade de ferimento passa a valer no golpe das armas que rolam Força (14 de 33 na contagem da 90). Contra comprado: penalidade mais larga para todos, não só no Frenesi. O motor, se filtrar por atributo, ganha a Força.
- Origem: docs/simulacao/caixa/98-despacho.md:28-39 e :46-49; leitura-de-novato-decisoes.md §17 (:990), commits 3b2a6014, 84228f35
- Estado: no ar (vida-ferimentos-cura.md:36, racas.md:146)

### A-022 · Tortura se divide em corpo e alma [tags: tortura, virtude, convicção, vigor, resistir, defesa-mental]
- Data: 2026-09-23 (§17), reafirmada em 2026-09-24
- Decisão: (resumo) aguentar a dor do ferro é corpo e rola Vigor + Convicção; aguentar sem falar, sem ceder, sem trair é alma e rola a Convicção sozinha no teste de Virtude. A "Tortura" da Defesa Mental continua como defesa contra quem interroga (ele rola contra ela), com uma frase ligando as duas. O "Dor e tortura: Vontade + Integridade" sai do Resistir. Contra comprado: uma cena pode pedir os dois testes.
- Origem: 98-despacho.md:31-33; leitura-de-novato-decisoes.md §17
- Estado: no ar (não conferido)

### A-023 · Firula negativa vale só no teste de Virtude e não devolve nada [tags: firula, virtude, frenesi, forca-de-vontade, habilidades]
- Data: 2026-09-23
- Decisão: (resumo) a Firula negativa vale só no teste de Virtude (e no Frenesi, que é teste de Virtude), não devolve nada e não entra no capítulo de Habilidades como regra geral; a Firula de nível 2 que devolve 1 de Força de Vontade não vale para ela. Contra comprado: a Firula passa a ter duas formas.
- Origem: 98-despacho.md:33-35 e :50-52; leitura-de-novato-decisoes.md §17; 90-despacho.md:28 (Firula negativa no teste)
- Estado: no ar (não conferido)

### A-021 · O tiro também sofre a penalidade de ferimento [tags: ferimento, arco, besta, percepcao, atirador, acao-fisica]
- Data: 2026-09-24
- Decisão: (resumo) arco e besta rolam Percepção, que fica fora de "Força, Destreza ou Vigor", mas o motor já penaliza o tiro como qualquer golpe; o livro passa a dizer que o ataque à distância sofre a penalidade. O +2 da fúria continua fora do Atirador. Nada muda na mesa. Rodada 101 corrige em racas.md:145 e FRENESI.md:116-118 com "menos o tiro".
- Origem: leitura-de-novato-decisoes.md §17 (três leituras da rodada 98); 101-despacho.md:1.4
- Estado: no ar (racas.md:146 cita o tiro; não conferido o texto exato)

### A-024 · A Firula Infeliz de Relações Sociais fica [tags: firula, relacoes-sociais, regua]
- Data: 2026-09-24
- Decisão: (resumo) é o gesto que desagrada na régua de Relação (−1/−2/−4), não a Firula que mexe na jogada; o "só no teste de Virtude" vale para a Firula de jogada. Contra comprado: dois nomes parecidos para mecânicas diferentes.
- Origem: leitura-de-novato-decisoes.md §17 (rodada 98)
- Estado: no ar (não conferido)

### A-025 · Nenhum número do Bram se conserta; a M-02 ganha dívida escrita [tags: exemplo, bram, m-02, custo, criacao-de-personagem]
- Data: 2026-09-24
- Decisão: (resumo) o a18 NÃO entra, "por decisão do humano": nenhum dos cinco números da tabela do Bram se mexe; a M-02 fica de pé e passa a dizer em voz alta por que o total não se confere (a linha de Técnicas não se confere em nenhum dos quatro exemplos, porque a lista de Técnicas deles não existe no dado; `cost-examples.mjs` carrega os 120 de Técnicas sem conferir e supõe níveis das Secundárias e Especialidades primárias de nível 1).
- Origem: docs/simulacao/caixa/101-despacho.md:41-43 e :72-90, commit d4dc84e5
- Estado: no ar (não conferido)

### A-026 · A Bravura resiste ao medo, e não à intimidação [tags: bravura, virtude, defesa, intimidacao, medo, defesa-social, defesa-mental]
- Data: 2026-09-24
- Decisão: (resumo) "vale o `defesas.md:37-39`. Intimidação na Defesa Social, medo imposto na Defesa Mental, medo da cena na Bravura. A Bravura resiste ao MEDO, e não à intimidação." Alinha `virtudes.json` valor.resiste e aparencia-virtudes-vontade.md:45. A Temperança ("provocação", defesas.md:54) NÃO foi decidida. O a2 da 101 já tinha entrado por confirmação do humano; o a3 (alvo do interrogatório sem tortura) ficou no monte B.
- Origem: 102-despacho.md:19-33 e 101-despacho.md:44-46, commit badd0874
- Estado: no ar (`virtudes.json` traz "ao medo")

### A-027 · Perfuração é o nome do gate; Penetração é outra regra [tags: perfuracao, penetracao, glossario, absorcao, tecnica, gate]
- Data: 2026-09-24
- Decisão: (resumo, "a forma do G8") o termo do gate é Perfuração (combate.md:197-204); Penetração é a trilha de Técnica `penetracao` (Absorção ignorada, regras.json:155-166). O verbete do gate passa a "Perfuração" com apelidos "nível de perfuração", "resistência à perfuração", "r.perf", "gate"; "Penetração" e "pen" viram apelido do verbete da Técnica. Valores do exemplo do Machado (custo-de-servico-e-itens.md:125) NÃO mudam, dependem da revisão econômica.
- Origem: 102-despacho.md:35-65, commit badd0874
- Estado: substituída em parte por A-029 (o termo do gate passa a "Nível de Perfuração")

### A-028 · A folha da ação cala para o arremesso (I12 continua com o autor) [tags: arremesso, alcance, grid, folha-da-acao, distmax, i12]
- Data: 2026-09-24
- Decisão: (resumo) pedido do humano após o veredito da 102: a folha da ação deixa de mostrar faixa de distância e "Além do alcance máximo" para arma de classe `arremesso`, porque o número (livre 0 m, máximo igual ao `distMax` do catálogo) é inventado; arcos e bestas ficam como estão; o `alcanceInterpor` NÃO muda. A decisão do I12 (distMax do catálogo, Força de Arremesso de quem joga, ou calar de vez) continua do humano. Mudança de produção.
- Origem: docs/simulacao/caixa/103-despacho.md:1, :24-30, :34-50
- Estado: no ar (rodada 103; I12 em aberto, não conferido)

### A-029 · O termo do gate vira "Nível de Perfuração" [tags: perfuracao, glossario, autolink, absorcao, dano]
- Data: 2026-09-24
- Decisão: (resumo) o humano subiu o CORRIGE da 102: o termo do verbete `perfuracao` passa a "Nível de Perfuração" e a palavra solta "Perfuração" deixa de casar o autolink (24 dos 50 links estavam no sentido errado, em 10 páginas). O id `perfuracao` não muda; apelidos que ficam: "resistência à perfuração", "r.perf", "gate". `.no-gloss` caso a caso NÃO é o conserto.
- Origem: docs/simulacao/caixa/104-despacho.md:1, :18-30, :37-45
- Estado: no ar (glossario.json:70 traz "Nível de Perfuração")

### A-030 · Condução: quem ajuda a fabricar não cumpre o Requisito mas trabalha contra a Dificuldade da peça [tags: oficio, fabricacao, conducao, requisito, ajuda, direcao-de-obra, g19, g20]
- Data: 2026-09-24
- Decisão: "A Direção a Dificuldade 4 é regra de OBRA (construção: alvenaria, engenharia, naval, carpintaria de construção, as obras das tabelas de semanas e estações). Na FABRICAÇÃO de peças vale a regra nova: 'Quem ajuda a fabricar sob a condução de alguém que cumpre o Requisito da peça não precisa cumprir o Requisito, mas trabalha contra a Dificuldade da peça: se a média não passar dela, não soma Acúmulo.'" E: "dez aprendizes aceleram uma espada Comum" funciona pela regra nova; "um braçal (média 7) não soma na espada".
- Origem: docs/simulacao/caixa/105-despacho.md:17-27, commit bbec609e. Fecha G19 e G20. A G24 (teto de demanda do ganho de ofício) ficou só registrada como [DECIDIR].
- Estado: no ar (acoes-oficio-e-mundo.md:123); critério de "obra" refinado por A-032

### A-031 · A condução herda oficina e material; o +4 do sem ofício é pessoal; até dez ajudantes [tags: oficio, conducao, oficina, material, ajudante, g29]
- Data: 2026-09-24
- Decisão: "A regra de condução HERDA os modificadores. Oficina e material (±2/±4 na Dificuldade) são circunstâncias da tarefa e valem para todos que trabalham nela. O +4 de quem não tem o ofício específico é pessoal e pesa sobre quem não o tem. [...] o braçal (sem ofício) não soma na espada em nenhuma oficina (7 − 4 + 4 = 7 na oficina de mestre); aprendizes (Habilidade 1 ou 2) somam numa oficina bem equipada ou de mestre. Trava nova: a condução admite até DEZ ajudantes, como a direção de obra. Trocar o exemplo por: 'numa oficina bem equipada ou de mestre, dez aprendizes aceleram uma espada Comum e não fazem uma Ótima'."
- Origem: docs/simulacao/caixa/106-despacho.md:14-24, commit 5407b382 (b396c834 traz a conta "7 − 4 + 4")
- Estado: no ar (acoes-oficio-e-mundo.md:123)

### A-032 · Critério de obra versus fabricação [tags: oficio, obra, fabricacao, direcao-de-obra, escala-de-estacoes, g29]
- Data: 2026-09-24
- Decisão: "obra = construção fixa no lugar (casa, celeiro, forja, moinho, muralha, ponte, catedral) ou peça da escala de estações. Todo o resto é fabricação. Carroça e barco de pesca são fabricação; navio de guerra é obra (escala de estações). O critério não depende do ofício da linha."
- Origem: 106-despacho.md:26-31, commit 5407b382
- Estado: no ar (não conferido na Direção de obra)

### A-033 · Regra da metade é para apoio; condução e direção são para trabalho divisível [tags: ajuda, apoio, conducao, direcao, regua-comum, acumulo, g18]
- Data: 2026-09-24
- Decisão: "As duas regras convivem com alcances diferentes. A regra da metade (ajudante contra metade da Dificuldade; +1 a cada 6 acima) vale para APOIO numa jogada única, ação indivisível. Condução (fabricação) e direção (obra) valem para trabalho DIVISÍVEL, ação Longa com Acúmulo. Deixar isso escrito na Régua Comum e no capítulo de ofício; acoes-oficio-e-mundo.md:8 passa a apontar para a condução. O modo 'Apoiar' do Acoes_Sistema.md (mesma Dificuldade, +2) se alinha à regra publicada."
- Origem: 106-despacho.md:33-39 e :60-67, commit 5407b382. Fecha G18.
- Estado: no ar (não conferido na Régua Comum, acoes-e-sistema.md:172)

### A-034 · Preços novos de armas e armaduras (Fases 1 a 3 da revisão econômica) [tags: economia, preco, armas, armaduras, custo, sabre, g25]
- Data: 2026-09-24
- Decisão: (resumo) proposta de preços aprovada pelo autor. Base: custo = tempo da tabela de fabricação × salário do produtor; preço = 1,2 × custo base, arredondado (< 100 pc múltiplo de 5; 100 a 999 múltiplo de 10; ≥ 1.000 múltiplo de 100). Mudam: sabre 170, martelo de guerra 600, machado pesado 650, arco curto 100, camisa de malha 900. Ganham preço: espada serrilhada 250, maça 250, picareta de guerra 240, adaga de arremesso 50, machado de arremesso 80, azagaia 65, pilum 50, funda 10, bumerangue 30, rede 30, dardos 5 por unidade (só se o item for unidade), gambeson 140, couro 130, brigandina 680, lamelar 700, malha 1300, placa de munição 1400, placa de transição 2100, placa completa 2600. Mantidos: escudos, machado 300, placa articulada 1400, peitoral 280, peitoral reforçado 900, malha completa 1800, as três bestas. O aviso "Provisório" do capítulo fica; seis pendências de design (brigandina domina a malha, placa articulada domina a de transição, Kite x Heater e Pavês x Scutum, Machado mais caro que a Espada Longa, preços de baixa confiança, bestas dependentes da G25) vão ao tema G como [DECIDIR].
- Origem: docs/simulacao/caixa/107-despacho.md:5, :18-44, :113-142, commit 639851e1
- Estado: no ar (armas.json traz o preço do sabre; demais não conferidos)

### B-001 · Preço sempre objeto {pc}; Livre = Renda x 12% x (60/Renda)^0,35 [tags: economia, renda, livre]
- Data: 2026-09-25
- Decisão: (resumo) formato "decisão do autor" F1-F6: preço sempre `"preco": {"pc": N}`, procedência é lore e não dado, JSONs de economia são saída do modelo `gerar.py`. F6: "_nota" de renda.json = "Livre = Renda x 12% x (60/Renda)^0,35 (curva D: 12% no braçal, 2% na nobreza), arredondado."
- Origem: docs/simulacao/caixa/110-despacho.md:36-53, commit 1860d7b3
- Estado: no ar (fórmula do Livre depois unificada, ver B-014)

### B-002 · Placa Completa sobe para 3.600 pc (B8) [tags: economia, armadura, preco]
- Data: 2026-09-25
- Decisão: (resumo) "pela decisão B8 (aceita, estado-revisao.md:922, +39%) tem de subir para 3.600 pc" (era 2.600).
- Origem: docs/simulacao/caixa/110-despacho.md:19-23, commit 1860d7b3
- Estado: no ar (não conferido)

### B-003 · Antecedente Relíquia vira Artefato [tags: antecedentes, artefato, ficha]
- Data: 2026-09-25
- Decisão: (resumo) renomear "Relíquia" para "Artefato" em antecedentes.json, com migração de ficha salva (entrada equivalente a `RENOMES`).
- Origem: docs/simulacao/caixa/110-despacho.md:25-32 e :73-74, commit 1860d7b3
- Estado: no ar (antecedentes.md:203 "### Artefato")

### B-004 · Grau de qualidade: Excepcional vira Excelente; multiplicadores fixos [tags: economia, qualidade, preco, oficio]
- Data: 2026-09-25
- Decisão: (resumo) nomes Sucata/Tosca/Comum/Boa/Ótima/Excelente; "multiplicador fixo Boa 5×, Ótima 30×, Excelente 70×" (Tosca até ⅓, Sucata até ⅙); "Excelente/Relíquia é rótulo com piso de 100×"; "Requisito máximo 6 (cada ponto acima vira +3 na Dificuldade)". Não trocar "Excepcional" do degrau 25 da escada de Dificuldade. Mantido o degrau "intervalo sobe a cada dois graus".
- Origem: docs/simulacao/caixa/110-despacho.md:93-118, commit 1860d7b3 (reaplicado na 113, :53-56)
- Estado: no ar (custo-qualidade-e-equipamento.md:25 e :29, acoes-oficio-e-mundo.md:82)

### B-005 · Régua de reparo: leve ~1/10, pesado ~1/3, arruinada ~2/3 [tags: economia, oficio, reparo, montagem]
- Data: 2026-09-25
- Decisão: (resumo) sai "A Montagem se paga igual"; entra a régua E2: leve ~1/10 do preço sem Montagem, pesado ~1/3 com meia Montagem, arruinada ~2/3 mais o material que faltar.
- Origem: docs/simulacao/caixa/110-despacho.md:103-106 (e 113-despacho.md:58-61), commit 1860d7b3
- Estado: no ar (não conferido)

### B-006 · Carroça em dias, barco de pesca em semanas [tags: economia, oficio, fabricacao]
- Data: 2026-09-25
- Decisão: (resumo) Carroça: Carpintaria, Req 3, Dif 7, Montagem 4, Peça 20, escala de dias (~267 pc avulso, 6,3 dias); barco de pesca em semanas, ~1.600 pc. Na 113 o despacho corrige para 6,9 dias.
- Origem: docs/simulacao/caixa/110-despacho.md:107-112; 113-despacho.md:63-64, commit 1860d7b3
- Estado: no ar (acoes-oficio-e-mundo.md:164 "6,9 dias")

### B-007 · Fabricar vs alugar trabalho: só com a ressalva [tags: economia, oficio, renda]
- Data: 2026-09-25
- Decisão: "coincidem no produtor de referência de cada faixa de Dificuldade; fora dele, divergem, e o sinal muda com a soma". Proibido escrever "fabricar e alugar rendem o mesmo" sem essa ressalva.
- Origem: docs/simulacao/caixa/110-despacho.md:119-124, commit 1860d7b3
- Estado: no ar (não conferido)

### B-008 · Semanas de aventura e Cura acelerada por nível de Cura [tags: economia, semanas, cura, recursos]
- Data: 2026-09-25
- Decisão: (resumo) seções novas: "Semanas de aventura" (renda proporcional a dias trabalhados em semana parcial, sem custo de vida de faixa para quem não tem casa fixa; depois reescrita, ver B-019 e B-020) e Cura acelerada (G66): "cada nível de Cura acelera a recuperação em 10%; 50% exige Cura 5".
- Origem: docs/simulacao/caixa/110-despacho.md:131-135, commit 1860d7b3
- Estado: no ar (cura: vida-ferimentos-cura.md:90); semanas de aventura substituída por B-019/B-020

### B-009 · Âncora do sistema de preços: 1 dia de braçal = 10 pc = 1,5 penny [tags: economia, preco, ancora]
- Data: 2026-09-26
- Decisão: (resumo) o README de lore/economia/ deve registrar "a âncora do sistema inteiro de preços: 1 dia de braçal = 10 pc = 1,5 penny". Mesmo despacho: vocabulário fechado de `por` (unidade, dia, hora, jornada, semana, mes, ano, km, 10 km, tonelada-km, trajeto, vez, pagina, carta, consulta, atendimento, noite, cerimonia, apresentacao, animal, pessoa), com `muda`=unidade e `parto`=atendimento "decidido pelo autor"; o modelo Python emite o formato direto (formato, sem mudar valor).
- Origem: docs/simulacao/caixa/112-despacho.md:25-60 (formato na 111-despacho.md:17-55), commit b95bca64
- Estado: no ar (não conferido)

### B-010 · Fórmula do ganho com o ofício (B2): curva por soma, melhor faixa, tetos [tags: economia, renda, oficio, longa, firula]
- Data: 2026-09-26
- Decisão: (resumo) sai a fórmula linear "(média − 4) × 10 pc". Entra: ganho por semana = melhor de (média − Dificuldade) × valor da faixa: simples (Dif 4) 20 pc/ponto, ofício (Dif 7) 37, arte rara (Dif 11) 67; bônus: a segunda Habilidade soma fixo, só uma, "Firula não conta"; exemplo oficial (soma 6) 130, perito (9) 330, mestre (12) 670; tetos de demanda aldeia 100, vila 300, cidade 1.000, capital sem teto, "o teto limita o ganho, não a venda bruta"; semana = 6 jornadas em 8 dias (7 ou 8 na guerra/colheita, 5 fora de estação).
- Origem: docs/simulacao/caixa/113-despacho.md:23-46, commit 8d0b281b
- Estado: no ar (acoes-oficio-e-mundo.md:250 "Firula não conta")

### B-011 · Jornada por ofício e salto entre degraus "de oito a sessenta vezes" [tags: oficio, jornada, dificuldade]
- Data: 2026-09-26
- Decisão: (resumo) jornada: leve 6 h, artesão 8 h, braçal 10 h; meia jornada = meio intervalo; apressar = dobrar a jornada do ofício. Em Acoes_Sistema.md o salto passa de "de dez a sessenta vezes" para "de oito a sessenta vezes"; relacoes-sociais.md "8 a 24" fica.
- Origem: docs/simulacao/caixa/113-despacho.md:73-80, commit 8d0b281b
- Estado: no ar (não conferido)

### B-012 · Tudo em pc; arredondamento das taxas [tags: economia, preco, arredondamento]
- Data: 2026-09-26
- Decisão: (resumo) toda tabela de preço, renda, custo e salário mostra só pc com ponto de milhar; taxas (renda por perfil, diária, hora, salário, Livre) em pc inteiro, meio para cima; preços de loja mantêm `arred`; serviços derivados do perfil usam o inteiro da tabela de perfil; nenhuma vírgula decimal nas tabelas de economia.
- Origem: docs/simulacao/caixa/114-despacho.md:76-96, commit 54510af2
- Estado: no ar (não conferido)

### B-013 · Recursos 0 a 6, Nobreza = 6, regra de Imprevistos [tags: economia, recursos, renda, livre, antecedentes]
- Data: 2026-09-26
- Decisão: "Nobreza 6" (Braçal/Destreinado 1; Treinado 2; Especialista/Doutor 3; Abastado/Rico 4; Aristocrata 5). Texto: "Recursos 0. Sem renda contínua. Vive do que ganha em trabalhos e recompensas." Imprevistos: "A cada estação (12 semanas), o personagem perde o Livre de tantas semanas quanto o seu Recursos. Na conta do ano: Livre/Ano = Livre/Sem × (48 − 4 × Recursos)." Em jogo o Mestre pode narrar o imprevisto no lugar do desconto, "nunca os dois". Colunas da tabela: Recursos, Faixa, Renda/Sem, Custo/Sem, Livre/Sem, Livre/Ano.
- Origem: docs/simulacao/caixa/114-despacho.md:98-138, commit 54510af2
- Estado: no ar (custo-de-servico-e-itens.md:35 e :57)

### B-014 · Livre: regra única, inteiro meio para cima [tags: economia, livre, renda, arredondamento]
- Data: 2026-09-26
- Decisão: "Regra única para o Livre: pc inteiro, meio para cima, em toda tabela"; "Livre = Renda × 0,12 × (60/Renda)^0,35". Valores: Braçal 7/308; Destreinado 10/440; Treinado 19/760; Especialista 30/1.080; Doutor 39/1.404; Abastado 56/1.792; Rico 85/2.720; Aristocrata 114/3.192; Nobreza 200/4.800. Sai o `arred` do Livre da tabela de Renda. (Na 114 já fora fixada a coluna Livre/Sem por perfil com valores 7, 10, 12, 16, 19, 22, 26, 31, 35.)
- Origem: docs/simulacao/caixa/116-despacho.md:20-38 (114-despacho.md:160-163), commit 47ac4acc
- Estado: no ar (não conferido)

### B-015 · Tabela de serviços por perfil: Renda/Sem do livro, contrato/avulsa/hora [tags: economia, servicos, renda, perfil]
- Data: 2026-09-26
- Decisão: (resumo) Renda/Sem: soma 4 = 60, 5 = 100, 6 = 130, 7 = 200 (linha nova), 8 = 260, 9 = 330, 10 = 430, 11 = 570, 12 = 670. Diária por contrato = Renda/6; avulsa = Renda/4; hora = avulsa ÷ jornada (6, 8 ou 10 h). Coluna Livre/Sem. Texto: "A renda é o que o contratante gasta com quem trabalha. Quando o personagem trabalha por semanas, ele recebe o Livre/Sem, e não a renda". Nada sobre somar com Recursos (fica em aberto).
- Origem: docs/simulacao/caixa/114-despacho.md:140-169, commit 54510af2
- Estado: no ar (não conferido)

### B-016 · Sugestões do Comerciante (desgaste, Cura mundana, Empréstimo de XP, comércio regional) [tags: economia, desgaste, xp, comercio, pendencia]
- Data: 2026-09-26
- Decisão: (resumo) 1a a 1f registradas como pendências, "não aprovadas", NÃO implementar: desgaste e manutenção por marcas; Cura com Proeza/Magia encarece; Proeza na Longa; serviço mágico e raridade por lugar; Empréstimo de XP (tempo = custo em XP ÷ 2 em jornadas, dívida de metade do XP ganho, aula em grupo até 4 × 1,5); pechincha teto 20%, venda direta 70-100%. G44 tem desenho aprovado em parte pelo autor.
- Origem: docs/simulacao/caixa/114-despacho.md:29-74 e :242-300, commit 54510af2
- Estado: sem decisão do autor

### B-017 · Recompensa de caça, versão 1 (Degrau, Centelha, quantidade) [tags: economia, recompensa, caca, bestiario, centelha]
- Data: 2026-09-26
- Decisão: (resumo) Bolsa = Valor do degrau × Semanas × Tarefa × Risco × 3 (grupo de 3); Degrau = desafio + quantidade (+1 por dobra) + Centelha (+1 a cada 4); valor do degrau 15, 25, 45, 80, 140, 250, 430, 750, 1.300, 2.300, 4.000, 7.100 (15 × 1,75^(n−1)); Tarefa (afugentar 0,75; matar, trazer parte, recuperar 1; capturar vivo 1,5; sem ferimentos/domar 2); Risco (1, 1,5, 2, 3); Tom (0,5/1/2); urgência (1/3/10); três testes (prejuízo, capacidade, oferta); aldeia 1 trabalho/ano, vila 1/estação, cidade 1/mês. Calculadora /recompensa.
- Origem: docs/simulacao/caixa/115-despacho.md:62-124 e :173-209, commit 7cd7dfe6
- Estado: substituída por B-030 e B-032 (Degrau, Centelha e quantidade saíram); tabela de risco, Tarefa, Tom, urgência e testes seguem

### B-018 · Escalas do bestiário: desafio 1-12 e Centelha da criatura 0-12 (DECIDIR) [tags: bestiario, desafio, centelha, escala]
- Data: 2026-09-26
- Decisão: "Escalas desejadas pelo autor: nível de desafio de 1 a 12 (hoje 1 a 6, os losangos, campo `ameaca`) e Centelha da criatura de 0 a 12 (hoje 0 a 10). Definição do autor: nível de desafio X é feito para um grupo de 3 personagens de Centelha X ... É absoluto, não relativo ao grupo que joga. Personagem sem Centelha fere criatura com Centelha, e o inverso também." Pendência B14, ainda "DECIDIR". Fator da recompensa 1,75 → ~1,32 se a escala mudar.
- Origem: docs/simulacao/caixa/115-despacho.md:39-53, commit 7cd7dfe6
- Estado: substituída por decisão posterior a localizar (inventario-calculos cita depois "grupo de referência 4"; B-032 usa 4 personagens)

### B-019 · Recursos durante a aventura (versão 1, depois reescrita) [tags: economia, recursos, livre, aventura]
- Data: 2026-09-26
- Decisão: (resumo) o personagem recebe Livre de uma fonte por semana, ou nenhuma, nunca paga o custo de vida à parte; Recursos 1 a 3 é trabalho próprio (na semana de aventura não paga, entra o Livre do contrato); Recursos 4 a 6 é renda de propriedade, "continua pagando". Substitui a regra antiga de "Semanas de aventura".
- Origem: docs/simulacao/caixa/115-despacho.md:118-123 e :131-144, commit 7cd7dfe6
- Estado: substituída por B-020

### B-020 · Recursos durante a aventura, versão final (Livre continua entrando) [tags: economia, recursos, livre, aventura]
- Data: 2026-09-26
- Decisão: "1. O personagem nunca paga o custo de vida à parte. Ele recebe Livre, de uma ou mais fontes ... 2. A bolsa é o Livre do trabalho inteiro. Ela ocupa as semanas estimadas no contrato. 3. Recursos 1 a 3 é trabalho próprio: nas semanas do contrato, não rende. O personagem recebe só a bolsa. 4. Recursos 4 a 6 é renda de propriedade, que rende sem o dono presente: o Livre de Recursos continua entrando, somado à bolsa."
- Origem: docs/simulacao/caixa/117-despacho.md:17-34, commit db05cae8
- Estado: no ar (não conferido)

### B-021 · Despesas e quantidade na caçada (comida, fracas, semanas, bolsa alta de propósito) [tags: economia, recompensa, caca, despesas, semanas]
- Data: 2026-09-26
- Decisão: "Comida e pouso na estrada nunca são cobrados: fazem parte do custo de vida, que a bolsa já descontou. Em terra sem suprimento, o Mestre pode exigir que o grupo leve rações; aí contam o peso e os dias de autonomia, não o preço. Munição, cura, reparo, transporte, iscas e cães saem da bolsa." Quantidade: criaturas até 2 abaixo contam inteiras, mais fracas metade, "+1 cada vez que o total dobra". Semanas: "A viagem conta metade porque é tempo gasto, não perigo". Parágrafo "A bolsa por semana é alta de propósito".
- Origem: docs/simulacao/caixa/117-despacho.md:36-77, commit db05cae8
- Estado: despesas e semanas no ar (custo-servicos.md:86 e :147); regra de quantidade substituída por B-030/B-031

### B-022 · "Compare com personagens de Centelha parecida" [tags: economia, recompensa, texto]
- Data: 2026-09-26
- Decisão: troca de "Compare com os pares do grupo, não com um trabalhador" para "Compare com personagens de Centelha parecida, não com um trabalhador".
- Origem: docs/simulacao/caixa/118-despacho.md:15-23, commit 9e573a7a
- Estado: no ar (custo-servicos.md:147)

### B-023 · Parte por caçador arredonda para baixo, com sobra [tags: economia, recompensa, arredondamento]
- Data: 2026-09-26
- Decisão: "O autor decidiu: arredondar para baixo sempre, e mostrar a sobra quando houver." `Parte por caçador = piso(bolsa / tamanho do grupo)`; `Sobra = bolsa − Parte × grupo`.
- Origem: docs/simulacao/caixa/118-despacho.md:25-52, commit 9e573a7a
- Estado: substituída por B-032 (Adendo 5 tira a divisão por criatura); calculadora, no ar (não conferido)

### B-024 · Virtude nunca soma à parada de Atributo ou Habilidade, exceto Canalizar Virtude [tags: virtude, canalizar-virtude, jogada, regras-json]
- Data: 2026-09-26
- Decisão: "nenhum teste tem Virtude na parada ao lado de Atributo ou Habilidade; a Virtude se rola sozinha (teste de Virtude, Frenesi) ou entra como bônus pelo Canalizar Virtude, que continua valendo (M-18 segue aberto só quanto ao teto)". Escrever no capítulo de Virtudes e no regras.json.
- Origem: docs/simulacao/caixa/m-virtude-somada-despacho.md:8-12, commit 9596cd5d
- Estado: no ar (aparencia-virtudes-vontade.md:88)

### B-025 · "Vigor + Convicção" vira "Vigor + Resistência" [tags: resistir, vigor, virtude, convicção, artes]
- Data: 2026-09-26
- Decisão: "as 17 ocorrências de 'Vigor + Convicção' viram 'Vigor + Resistência' (dor, veneno e doença das Artes, Estabilizar sozinho, Sangramento), inclusive a tabela arcano.resistencia e src/pages/artes/regras.astro; a tortura que tenta dobrar a pessoa continua com Integridade".
- Origem: docs/simulacao/caixa/m-virtude-somada-despacho.md:13-15, commit 9596cd5d
- Estado: no ar (não conferido)

### B-026 · Banir e Círculo resistem pela Defesa Mental passiva [tags: resistir, defesa-mental, artes, efeitos]
- Data: 2026-09-26
- Decisão: "Banir e Círculo (efeitos.json, 'Vontade + Convicção') resistem pela Defesa Mental passiva".
- Origem: docs/simulacao/caixa/m-virtude-somada-despacho.md:16, commit 9596cd5d
- Estado: no ar (não conferido; efeitos.json:3687 Banir, :3781 Círculo)

### C-001 · Poder natural: esquema, sem portão de Centelha e sem Mana [tags: bestiario, poder-natural, centelha, mana]
- Data: 2026-09-26
- Decisão: "Poder natural NÃO passa pelo portão de Centelha e NÃO usa Mana. `resiste` é categoria, sem fórmula" (poder: {id, nome, tipo: "natural", base: {arte, nivel} só parâmetro, resiste: esquiva|corpo|mente|nenhum, area, efeito, usos: {quantidade, periodo, recarga}})
- Origem: b14-fase2-despacho.md:13-22 (item A.2), pino 3e29b03
- Estado: no ar (não conferido; a regra de Imunidade e dos poderes naturais foi refeita na Fase 4, ver C-037 e C-039)
- **Substituída em parte pela D-274** (R1, 03/11/2026): o poder natural pode usar Mana (e Energia) nos usos extras, quando a ficha especificar. Só quem tem Centelha paga com Energia, e só quem tem Mana paga com Mana.

### C-002 · Constructo: flag semVida [tags: constructo, bestiario, vigor, resistir]
- Data: 2026-09-26
- Decisão: "constructo: flag `semVida: true`. Mantém Vigor (PV e Absorção pela fórmula), mas não faz teste de Vigor, Resistência nem Virtude, não cura nem regenera sozinho (conserto por Ofício), e fica imune a tudo que se resiste por "corpo". Golem de material herda a fraqueza do material (lib-materiais.mjs), escrita na ficha."
- Origem: b14-fase2-despacho.md:26-29 (A.4); reafirmado em b14-cr-desafio-fase4-5-despacho.md:32-34 (Fase 4 item 6)
- Estado: a implementar (a flag existe na ficha mas Grep em src/lib e scripts/sim acha 0 ocorrências de `semVida`: nenhum código a lê; a fase3 despacho já pedia registrar como pendência)
- Repetida para o constructo e estendida ao morto-vivo pela D-298 (R21, 04/11/2026). Continua.

### C-003 · Desafio do bestiário: saída individual/bando, recompensa usa só o individual [tags: bestiario, desafio, recompensa]
- Data: 2026-09-26
- Decisão: "desafio: {individual, bando: {quantidade, desafio}} como saída (vazio até a bancada), com nota: a recompensa usa só o individual."
- Origem: b14-fase2-despacho.md:23-24 (A.3)
- Estado: substituída por decisão posterior: a recompensa passou à soma dos valores das criaturas (commits 5d068c65, 2e) nos despachos de economia, fora desta parte; decisão posterior a localizar

### C-004 · Forma e dimensões da criatura [tags: bestiario, porte, dimensoes]
- Data: 2026-09-26
- Decisão: "dimensoes: {comprimento, largura, altura} em metros, mais envergadura (quem voa) e forma (humanoide, quadrupede, serpentiforme, alado, amorfo, radial). Forma comum dá padrão; as três medidas são obrigatórias só em forma não padrão. O porte continua pela massa (M-29b)."
- Origem: b14-fase2-despacho.md:9-12 (A.1)
- Estado: no ar (não conferido)

### C-005 · Classificação dos poderes: Arte, natural, traço social, passivo [tags: bestiario, poder-natural, arte, centelha]
- Data: 2026-09-26
- Decisão: "Aplicar a classificação: Arte vira `arte` na ficha (id e nível ≤ Centelha); natural vira poder natural com os usos da tabela; "traço social" vira texto em habilidades; "passivo" de voo vai para locomocao, de defesa vira Absorção/resistência/imunidade; as 4 "alternativa mágica" saem." E: "Onde a Arte sugerida passa da Centelha da criatura, NÃO suba a Centelha: liste para o autor."
- Origem: b14-fase2-despacho.md:30-35 (B.5, B.6)
- Estado: substituída por C-037 (Fase 4 item 3: Arte só para quem conjura como classe; o resto vira poder natural) e pelo Adendo 1 da Fase 4 (C-043, Arte não tem portão de Centelha)

### C-006 · Defesa Social para Int 1 [tags: defesa, social, bestiario]
- Data: 2026-09-26
- Decisão: "Defesa Social: Int 1 passa a ter Defesa Social, com Sobrevivência no lugar de Sociabilidade (regras.json já prevê isso); "-" só para Int 0. Vale em gen-bestiario, bestia-editor.ts e onde mais calcular."
- Origem: b14-fase2-despacho.md:37-40 (C.7)
- Estado: no ar (não conferido). **Confirmada pelo autor em 26/10/2026** (pergunta P4 da Fase 3, em `../tmp/arquiteto/PERGUNTAS.md`, opção a, sem D nova; o autor autoriza o registro, mensagem de 28/10/2026): "vale o registro (C-006) e o livro (`defesas.md:78`): toda criatura de Inteligência 1 usa a Sobrevivência no lugar da Sociabilidade na Defesa Social, o animal também (D-109). O motor muda numa linha, e as 54 fichas não animais de Inteligência 1 passam num lote de ajuste."

### C-007 · Nenhum animal comum com Centelha [tags: centelha, bestiario]
- Data: 2026-09-26
- Decisão: "Nenhum animal comum com Centelha: Cão de Montaria, Rã Gigante e Leão Atroz vão a 0."
- Origem: b14-fase2-despacho.md:41-42 (C.8)
- Estado: no ar (não conferido). Complementado em C-036 (Centelha da criatura é eixo próprio; Worg 1, Orc 5)

### C-008 · Incorpóreos: resistências a corte, perfuração e impacto no lugar da imunidade [tags: bestiario, resistencia, imunidade, incorporeo]
- Data: 2026-09-26
- Decisão: "Incorpóreos (Sombra, Assombração, Espectro, Fantasma): sai a imunidade "só Arcano, Proteção ou arma encantada"; entram resistências a corte, perfuração e impacto (regra de resistência do regras.json). Fraquezas a luz e sagrado continuam."
- Origem: b14-fase2-despacho.md:43-45 (C.9)
- Estado: no ar (não conferido)

### C-009 · Voo: locomocao.voo e velocidade de terra da fonte [tags: bestiario, locomocao, deslocamento]
- Data: 2026-09-26
- Decisão: "as criaturas que voam na fonte ganham locomocao.voo; a velocidade em terra passa a ser a da fonte (hoje há casos com a velocidade de voo lida como terra, ex.: mon-roc)." Reforçado depois: "ft ÷ 10 = m/Tick de batalha, como o resto do deslocamento ... Terra passa a ser a velocidade de terra da fonte ... Os outros modos (natação, escalada, escavação) entram do mesmo jeito."
- Origem: b14-fase2-despacho.md:46-48 (C.10); b14-fase2-resposta-despacho.md:26-29 (item 4)
- Estado: no ar (deslocamento resolvido em 28/08 e estendido; 309 criaturas, ver memória "Deslocamento do bestiário"; não conferido por criatura). **Atualizado em 10/10/2026:** nos animais, o "ft ÷ 10" vai ser substituído pela fórmula humana × porte × anatomia (D-115) quando a ficha nova entrar no repositório; até lá, segue no ar.

### C-010 · Orc: atributos fixos e poderes da raça [tags: bestiario, orc, racas, atributos]
- Data: 2026-09-26
- Decisão: "Orc (mon-orc): Força 5, Destreza 3, Vigor 5, Influência 2, Perspicácia 2, Compostura 1, Percepção 3, Inteligência 2, Raciocínio 2; ganha Vitalidade (+Vigor de PV) e Frenesi como poderes naturais, iguais aos da raça (racas.json)."
- Origem: b14-fase2-despacho.md:49-52 (C.11)
- Estado: no ar (não conferido)

### C-011 · Vontade em combate: 1 ponto, +1d6 ou +4 na Defesa, máximo 1 por ação [tags: vontade, defesa, combate]
- Data: 2026-09-26
- Decisão: "Vontade em combate, em regras.json: 1 ponto dá +1d6 na jogada ou +4 numa Defesa, no máximo 1 ponto por ação ou jogada (inclusive cada golpe que se defende). Ajuste o texto de aparencia-virtudes-vontade.md, que hoje diz "turbinar" sem número."
- Origem: b14-fase2-despacho.md:53-56 (C.12)
- Estado: no ar (não conferido; estendida a "inclusive resistir" em C-069). NOTA de 03/10/2026 (D-001): o limite de 1 ponto por ação vale SÓ para melhorar uma ação ou uma Defesa; resistir é pagamento à parte.

### C-012 · Horda: sugestão ao Mestre a partir de 2 por personagem [tags: horda, combate, bestiario]
- Data: 2026-09-26
- Decisão: "Horda: texto sugerindo ao Mestre tratar como Horda a partir de 2 criaturas por personagem, deixando explícito que é decisão dele."
- Origem: b14-fase2-despacho.md:57-58 (C.13)
- Estado: no ar (combate.md, parágrafo da Horda; a fase3 despacho corrigiu um asterisco literal em combate.md:426)

### C-013 · Grupo de referência da bolsa de 3 para 4 [tags: economia, recompensa, grupo, desafio]
- Data: 2026-09-26
- Decisão: "lore/economia/v2/modelo.py:445 (comentário) e :466 grupo=4; src/data/recompensas.json _nota e "grupo": 4 (regerar pelo gerador, não à mão); custo-servicos.md:40 (× 4) e :42 ("grupo de 4"); CalculadoraRecompensa.astro:24, o value="3" do "Tamanho real do grupo" vira "4"; docs/pendencias/B-bestiario.md:118, a definição do desafio passa a "grupo de 4 personagens"."
- Origem: b14-fase2-despacho.md:60-66 (D.14); CORRIGE de `_nota` em b14-fase3-despacho.md:41-43 (commit 513f5a1)
- Estado: no ar (não conferido; Grep de "grupo.*4" em recompensas.json não achou texto, o campo é numérico)

### C-014 · Subtipos de poder: o que vira poder formal e o que vira texto [tags: bestiario, poder-natural, ataque]
- Data: 2026-09-26
- Decisão: "`disparo` vira entrada em `ataques` (distancia: true); `manobra` vira efeito do ataque (bote, investida) ou texto em `habilidades`; `agarrao` e constrição viram efeito do ataque ("agarra ao acertar"); `sentido` vira texto em `habilidades`. Poder formal (resiste/area/usos) só para sopro, olhar, aura, presenca, toque, veneno, teia, regeneracao, forma, travessia, invisivel, convocar, explosao, canto e dominio. Veneno e toque ganham `ataque: <id do ataque>`"
- Origem: b14-fase2-resposta-despacho.md:15-20 (item 1)
- Estado: no ar (não conferido) **Substituída em parte pela D-180 (21/10/2026), ponto 21:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### C-015 · Proezas de criatura viram proezaFutura, inertes [tags: bestiario, proeza, poder-natural]
- Data: 2026-09-26
- Decisão: "Referências a Caminho de Proeza já existentes (Águia Gigante e as outras 45 entradas tipo proeza): NÃO apagar. A mecânica de hoje vem da tabela; o Caminho vai para um campo `proezaFutura` ({caminho, tecnica}), inerte até as Proezas fecharem."
- Origem: b14-fase2-resposta-despacho.md:21-23 (item 2)
- Estado: no ar (não conferido)

### C-016 · Escala do desafio 0 a 12 e campo maisUm [tags: desafio, bestiario, escala]
- Data: 2026-09-26
- Decisão: "acrescente `desafio.maisUm` (quantos indivíduos juntos sobem o desafio em 1), vazio até a bancada. A escala de desafio vai de 0 a 12: 0 = feito para 4 personagens de Centelha 0."
- Origem: b14-fase2-resposta-despacho.md:29-31 (item 5)
- Estado: no ar (escala refinada em C-078: nada passa de 9, exceto a Tarrasca 10)

### C-017 · Fase 3: resiste decidido pelo EFEITO, não pela Arte de base [tags: resistir, bestiario, poder-natural]
- Data: 2026-09-26
- Decisão: (resumo do despacho; o texto do autor está em ../tmp/arquiteto/decisoes-fase3.md, não colado) "a regra do `resiste` decide pelo EFEITO, não pela Arte de base, e reescreve os poderes já gravados"; substitui o padrão da fase 2.
- Origem: b14-fase3-despacho.md:18-21 e :77-80
- Estado: no ar (não conferido)

### C-018 · Fase 3: poder natural isento do portão; gigantes sobem de Centelha; Gárgula perde resistências; locomoção jato [tags: bestiario, centelha, poder-natural, locomocao]
- Data: 2026-09-26
- Decisão: (resumo) poder natural é isento do portão de Centelha; Gigante da Tempestade Centelha 3 para 5 e das Nuvens 1 para 4 ("decisão do autor ... aplique direto"); a Gárgula PERDE as resistências a corte, perfuração e fogo (não existem na fonte); modo de locomoção novo `jato` (só o Kraken); 3 criaturas sem natação na fonte (Tigre, Urso Cinzento, Urso-pardo) não gravam natação; mudanças também em treant, elemental da terra grande, gigante do fogo, montão tropeçante, rakshasa e tarrasque ("As 7 defesas").
- Origem: b14-fase3-despacho.md:21-28, :83-96
- Estado: no ar (não conferido)

### C-019 · Quase-Acerto: raspão com termo de Centelha, Redução leve 1, piso do acerto [tags: quase-acerto, raspao, armadura, centelha, dano]
- Data: 2026-09-27
- Decisão: "Raspão = dano de raspão da arma − Redução de raspão da armadura − Centelha do alvo, mínimo 0. O Vigor não entra. Armadura leve passa a ter Redução de raspão 1 (regras.json, quaseAcerto.porClasseArmadura.leve.reducao). Acerto: o dano líquido nunca é menor que o raspão daquele golpe."
- Origem: regra-quase-acerto-bancada-despacho.md:27-34 (item 2), commit 1b933b55
- Estado: substituída em parte pela Reforma (C-027: o raspão passa a somar a Centelha do atacante e subtrair a do alvo; Reduções 0/1/3/5)

### C-020 · Simultâneo: quem estava de pé na abertura do Tick solta todos os golpes [tags: tick, simultaneo, combate, motor]
- Data: 2026-09-27
- Decisão: "Regra correta: quem estava de pé na abertura do Tick solta todos os golpes daquele Tick, mesmo que caia nele (o mesmo retrato que já vale para o alvo desde 03/09). Corrija no Grid e no motor" (rotulado conserto de erro, não mudança de regra)
- Origem: regra-quase-acerto-bancada-despacho.md:40-44 (item 3), commits 1b933b55 e 99652358
- Estado: no ar (não conferido)

### C-021 · Vida negativa até o limite de morte M-21 [tags: vida, morte, pv, limite]
- Data: 2026-09-27
- Decisão: "A Vida desce abaixo de zero até o limite de morte (M-21: −PV máximo ÷ 2). O motor trava em zero ... confira o Grid e corrija onde travar. Na barra de vida, mostre 0; o valor negativo aparece só no painel de detalhes da criatura ou personagem." Item 4b (autor, 27/09): o piso de `jogador_dano` no servidor também vira o limite M-21 (migração 40).
- Origem: regra-quase-acerto-bancada-despacho.md:46-50 (item 4) e :122-130 (item 4b), commits 1b933b55 e caafa029 (migração 40 aplicada em produção com -ceil(pv_max/2) para todas as peças, sem coluna centelha)
- Estado: no ar (migração 40 rodou, mas sem o arredondamento por Centelha: caminho (a) da coluna `centelha` continua pendente, ver reforma-centelha-briga-revisao-despacho.md seção I)

### C-022 · Nota do livro: mesa presencial no Simultâneo [tags: simultaneo, tick, combate, mesa]
- Data: 2026-09-27
- Decisão: "Na mesa presencial, todos que agem no mesmo Tick rolam juntos; a ordem de resolução serve só para anotar."
- Origem: regra-quase-acerto-bancada-despacho.md:51-53 (item 5), commit ffbeee0a
- Estado: no ar (combate.md; não conferido)

### C-023 · Pendências de regra registradas, sem resolver (lote do Quase-Acerto) [tags: pendencia, habilidade, quase-acerto, armadura]
- Data: 2026-09-27
- Decisão: (resumo) registrar sem resolver: (a) Atributo sugerido por Habilidade secundária; (b) Redução de raspão com armaduras vestidas juntas; (c) Cura, Acerto Arcano e Energia Espiritual comparados por pacote na etapa das Artes; (d) novo escopo da Prestidigitação: "mãos hábeis sob os olhos dos outros" (furto e plantar objetos, trapaça em jogos, sabotagem discreta, truques de mão), Abrir Mecanismos fica com fechaduras e armadilhas; (e) Proeza de Quase-acerto com duas alavancas, dano do raspão e margem; (f) interface mostrando juntos os golpes de um Tick.
- Origem: regra-quase-acerto-bancada-despacho.md:66-77 (item 7)
- Estado: a implementar (registradas como pendência; (d) texto do livro por escrever)

### C-024 · Reforma da Centelha: 2 × mín(Centelha, Habilidade) em toda jogada e Defesa [tags: centelha, reforma, defesa, margem, habilidade]
- Data: 2026-09-28
- Decisão: "Bônus de Centelha em TODA jogada e em TODA Defesa: 2 × o menor entre Centelha e a Habilidade daquela jogada ou Defesa. ... Sem Habilidade, sem bônus. Jogadas só de Atributo (sem Habilidade): +1 × Centelha (provisório; registre como pendência). Isto substitui o +1 por ponto de Centelha no ataque e nas Defesas (centelhaMult em regras.json). A pendência D7 (+1 ou +2) fica resolvida por esta regra"
- Origem: reforma-centelha-briga-despacho.md:15-26 (Fase 1 itens 1), commit adfbb5d7; reafirmada em reforma-centelha-briga-revisao-despacho.md:14-19. Conferência prévia: energia e mana também têm `centelhaMult` mas o pedido não os cobre.
- Estado: no ar (centelha.md:44, 02/10: "2 × o menor entre a Centelha e a Habilidade"; o "Atributo puro" provisório foi refinado em C-051)

### C-025 · Resistência a efeito por Dificuldade: nível da Arte × 5 + 2 × mín [tags: artes, resistir, dificuldade, centelha]
- Data: 2026-09-28
- Decisão: "Dificuldade = nível da Arte × 5 + 2 × o menor entre a Centelha do conjurador e o nível da Arte. O alvo soma 2 × o menor entre a Centelha dele e a Habilidade da jogada."
- Origem: reforma-centelha-briga-despacho.md:27-29 (Fase 1 item 2), commit adfbb5d7
- Estado: SUBSTITUÍDA por D-060 (04/10/2026): a Dificuldade passa a "maior grau investido × 5"

### C-026 · Dano e Absorção: +1 por ponto de Centelha, sem limite, também em cada pulso [tags: dano, absorcao, centelha, artes]
- Data: 2026-09-28
- Decisão: "Dano: +1 por ponto de Centelha do atacante, sem limite, em armas, Artes e em cada pulso de dano contínuo." "Absorção: continua +1 por ponto de Centelha em todos os tipos, inclusive contra magia e em cada pulso."
- Origem: reforma-centelha-briga-despacho.md:30-33 (itens 3 e 4), commit adfbb5d7
- Estado: no ar (centelha.md:44 cita dano inteiro e sem teto)

### C-027 · Raspão com Centelha de atacante e de alvo; Reduções 0/1/3/5 [tags: quase-acerto, raspao, armadura, centelha]
- Data: 2026-09-28
- Decisão: "Raspão = dano de raspão da arma − Redução da armadura + Centelha do atacante − Centelha do alvo, mínimo 0. O piso continua: o acerto nunca causa menos que o raspão do golpe." "Redução de raspão por classe de armadura: Nenhuma 0, Leve 1, Média 3, Pesada 5 (Bônus de QA sem mudança: 0/1/2/3)."
- Origem: reforma-centelha-briga-despacho.md:34-37 (itens 5 e 6), commit adfbb5d7. Pendência aberta: o card fora de combate `quaseAcerto()` não tinha a Centelha do alvo (fonte única, resolvida em 82da902d).
- Estado: no ar (não conferido nos números de regras.json)

### C-028 · Escada de Dificuldade com 35, 40, 45+ e nota de alcance humano [tags: dificuldade, escala, mestre]
- Data: 2026-09-28
- Decisão: "acrescente 35 Lendário, 40 Mítico e 45 ou mais Semidivino, com a nota de que ficam fora do alcance de pessoas comuns (um mortal no máximo, sem Especialidade, praticamente não passa de 30)."
- Origem: reforma-centelha-briga-despacho.md:52-56 (Fase 2 item 2), commit 9270be6f
- Estado: no ar (não conferido)

### C-029 · Briga: desarmado com acerto +1 e Defesa da arma +1; punho como arma média em Proeza [tags: briga, desarmado, arma, proeza]
- Data: 2026-09-28
- Decisão: "Desarmado em armas.json: acerto +1 e Defesa da arma +1. Dano, tipo e Ticks continuam (1d6 − 2 + Força, Impacto, 5 Ticks)." E a pendência: "punho como arma média", nível 1 da árvore de Briga, "Transforma o punho em classe média por inteiro (1d6 + Força, QA de classe média, 6 Ticks). Não implemente agora."
- Origem: reforma-centelha-briga-despacho.md:57-62 (Fase 3), commit 7bbe593d
- Estado: SUBSTITUÍDA por D-057 para o desarmado (Punhos e Chutes, 04/10/2026); a Proeza "punho como arma média" continua a implementar

### C-030 · Pendências da Reforma, sem resolver [tags: pendencia, centelha, bestiario, habilidade, migracao]
- Data: 2026-09-28
- Decisão: (resumo) registrar sem resolver: jogadas só de Atributo com +1 × Centelha provisório; Proeza "punho como arma média"; custo das Habilidades a revisar depois da Parte B; recalibrar o bestiário com a regra nova; migração 40 com arredondamento exato pelo caminho (a), coluna centelha em combatentes, a aplicar à mão.
- Origem: reforma-centelha-briga-despacho.md:97-103
- Estado: a implementar (o "Atributo puro" foi decidido em C-051; as demais seguem pendentes)

### C-031 · Fichas de referência da bancada (Centelha 0 a 6) [tags: bancada, calibracao, centelha]
- Data: 2026-09-28
- Decisão: (resumo) substituir a grade de soma 6/8/12 por fichas de referência, Centelha 0 a 6, armadura nenhuma/gambeson/malha: típica espada, típica montante, especialista ofensivo, defensivo; medir duração entre iguais, degrau X+1 contra X, alavancas, espada contra montante, Briga contra Armas, 1 contra 2 e 3, e o erudito de Centelha 6 (esperado: perde sem treino, resiste com Armas 2 e Esquiva 2). Sem decisão de regra do jogo, é medição.
- Origem: reforma-centelha-briga-despacho.md:72-95 (Fase 5), commit de96fa77
- Estado: no ar (bancada; medição, não regra)

### C-032 · Padrão único 0 para Integridade ausente (bestiário) [tags: bestiario, defesa, mental, integridade]
- Data: 2026-09-28
- Decisão: (resumo) o despacho de revisão registra "Padrão único (0) para Integridade ausente, decisão do autor, com prova de concordância" (commit 56a15544); o texto da decisão não está colado.
- Origem: reforma-centelha-briga-revisao-despacho.md:108-109 (item 8 da lista de commits), commit 56a15544
- Estado: no ar (não conferido)

### C-033 · Bestiário: fixar criatura para comparar (UI, não regra) [tags: bestiario, ui, localstorage]
- Data: 2026-09-28
- Decisão: (resumo) fixar até 6 criaturas no topo, persistência em `localStorage`, aparecem mesmo com filtro; a sétima é recusada com aviso. Sem regra do jogo: decisão de interface do autor.
- Origem: bestiario-fixar-criatura-despacho.md:12-19, commit 815e0e6d
- Estado: no ar

### C-034 · Três consertos da bancada (não mudam regra) [tags: bancada, calibracao, tick]
- Data: 2026-09-28
- Decisão: (resumo) o ciclo da força por Tick passa a ser o da peça depois de ajustarAnatomia; volta a medir +1 Destreza com espada; confere se o teto da Pressão chega ao motor. O autor declara "Não mude regra". Sem decisão de regra.
- Origem: bancada-tres-consertos-despacho.md:10-27, commit de35d9c2
- Estado: no ar (bancada)

### C-035 · Fase 4 B14: CR da fonte e correções pontuais de fichas [tags: bestiario, desafio, cr]
- Data: 2026-09-28
- Decisão: "`fonte.cr` e `fonte.crConf` (confirmado/conhecido/estimado) em toda ficha, do JSON. Correções: Dragão Dourado Adulto 15, Filhote de Dragão Vermelho 6, Cão de Montaria 1, Tarrasca 25, Rato Gigante 1/3 ..., Soldado Veterano 2. mon-elefante vira Elefante (CR 7); o Mamute é o mon-mastodon que já existe."
- Origem: b14-cr-desafio-fase4-5-despacho.md:9-17 (Fase 4 item 1), commit c03eb27f
- Estado: no ar (não conferido)

### C-036 · A Centelha da criatura é eixo próprio, independente do desafio [tags: centelha, bestiario, desafio]
- Data: 2026-09-28
- Decisão: "A Centelha da criatura é eixo próprio, independente do desafio. Não recalcule Centelha a partir do CR. Mudanças pontuais: Worg 1; Orc fica com Força 5; Roper fica 5." Adendo 2 (29/09): "Girallon, Centelha 1", Tarn Linnorm com cerca de 36 m e 11 t.
- Origem: b14-cr-desafio-fase4-5-despacho.md:18-20 (item 2), :163-169 (Adendo 2)
- Estado: no ar (não conferido). Vetada a regra de Centelha-a-partir-do-CR (:90-91)

### C-037 · Poderes inatos com usos são naturais; Arte só para quem conjura como classe [tags: bestiario, poder-natural, arte, mana]
- Data: 2026-09-28
- Decisão: "toda habilidade inata com usos (Sp e Su da fonte) é poder natural, com os usos da fonte e sem portão de Centelha. Arte com Mana só para quem conjura como classe (dragões, Lich, Couatl, Ninfa, Planetar, Solar, Ghaele, Rakshasa, Naga). Isto revê a fase 3: as Artes gravadas das outras criaturas viram poderes naturais, com base e nível mantidos como parâmetro."
- Origem: b14-cr-desafio-fase4-5-despacho.md:21-26 (item 3), commits cb2381c3, a4d53bdc, 0cdc06db
- Estado: no ar (não conferido). Substitui parte da C-018 e da C-005
- Continua (D-274, R1, 03/11/2026): a Arte com Mana segue só para quem conjura como classe; o uso extra pago de um poder de criatura não é Arte.

### C-038 · Todo poder natural ganha descricao detalhada [tags: bestiario, poder-natural, texto]
- Data: 2026-09-28
- Decisão: "Todo poder natural ganha `descricao` detalhada, adaptada da fonte e escrita em texto próprio (não copiar), com o que o poder faz na ficção e nos números da fonte, mesmo quando ainda não há regra no sistema. O Mestre tem de conseguir usar só com ela."
- Origem: b14-cr-desafio-fase4-5-despacho.md:27-30 (item 4)
- Estado: no ar (não conferido)

### C-039 · Imunidade: dano zero do tipo; imunidade + fraqueza ao mesmo tipo = dano normal [tags: imunidade, fraqueza, resistencia, dano, bestiario]
- Data: 2026-09-28
- Decisão: "Imunidade: nova regra em regras.json, junto de fraqueza e resistência. Imunidade = dano zero daquele tipo; se imunidade e fraqueza ao mesmo tipo coexistirem (por efeito), o dano é normal."
- Origem: b14-cr-desafio-fase4-5-despacho.md:31-33 (item 5), commit c03eb27f
- Estado: no ar (regras.json:2125 `imunidade.nota`: "dano daquele tipo é ZERO, não metade como a resistência")

### C-040 · Constructo na Fase 4: mantém Vigor, sem teste de Vigor/Resistência/Virtude [tags: constructo, vigor, resistir, golem]
- Data: 2026-09-28
- Decisão: "Constructo: mantém Vigor; não faz teste de Vigor, Resistência nem Virtude. Golems seguem a tabela de lib-materiais.mjs como está."
- Origem: b14-cr-desafio-fase4-5-despacho.md:34-36 (item 6)
- Estado: a implementar (ver C-002: nenhum código lê `semVida`)

### C-041 · Fantasma e Sombra: dano é fenômeno, armadura não absorve [tags: dano, armadura, absorcao, incorporeo, centelha]
- Data: 2026-09-28
- Decisão: "Fantasma e Sombra: o dano é fenômeno (armadura não absorve, só a Centelha), como a regra das Artes já prevê."
- Origem: b14-cr-desafio-fase4-5-despacho.md:37-38 (item 7)
- Estado: no ar (não conferido)

### C-042 · Resistências novas por criatura: só pendência, sem palavra nova [tags: bestiario, resistencia, vocabulario]
- Data: 2026-09-28
- Decisão: "Resistências novas por criatura (ferro frio, adamantina, ácido): só anote em pendência, não crie palavra no vocabulário agora." As 67 decisões dos graves entram com os ajustes acima.
- Origem: b14-cr-desafio-fase4-5-despacho.md:39-41 (item 8)
- Estado: no ar (aplicada em 0cdc06db, B14 Fase 4) (pendência)

### C-044 · Fase 5: definição de desafio e âncoras do autor [tags: desafio, bancada, bestiario, ancora]
- Data: 2026-09-28
- Decisão: "o desafio de uma criatura (ou bando) é a Centelha X do grupo de referência de 4 que passa dificuldade para vencê-la (derrota do grupo = 2 dos 4 caídos; vitória do grupo em pelo menos 80%). Acima de 6, pelo número de personagens de Centelha 6 necessários: desafio = 6 + log_k(N/4)". Âncoras: 1 lobo não é desafio nem para C0, matilha é; 4 ou 5 worgs: desafio 2; Filhote de dragão vermelho 3 ou 4, jovens 5 ou 6, adultos 6 a 8, ancião 9; Balor, Diabo do Fosso, Solar, Kraken 6 a 8; Grande Wyrm 9 ou mais; Tarrasca 10.
- Origem: b14-cr-desafio-fase4-5-despacho.md:41-77 (Fase 5), commits 1ef85bb9 a 7993cffc
- Estado: no ar (bancada em `scripts/sim`; "Âncoras do autor = testes de aceitação", não alvo a forçar)

### C-045 · Grupo de referência: composição, Proezas matemáticas, Vontade [tags: bancada, desafio, proeza, vontade]
- Data: 2026-09-28
- Decisão: (resumo) Pers.1 corpo a corpo e Pers.2 distância com somas de ataque 9,10,11,12,12,12,12; Pers.3 suporte com Artes até nível Centelha + 2 (PROVISÓRIO, só na bancada); Pers.4 não combatente 5,6,6,8,8,9,10; Proezas como bônus matemático de 3 × Centelha pontos repartidos; "Vontade: +1d6 na jogada ou +4 numa Defesa, 1 por jogada"; cada criatura medida também sem armadura e de malha.
- Origem: b14-cr-desafio-fase4-5-despacho.md:49-65
- Estado: no ar (bancada, medição; pendência: Centelha 0 conjurando e o teto Centelha + 2 divergem do livro, ver C-076)

### C-043 · Arte exige só Centelha > 0; o portão "nível N exige Centelha ≥ N" é só das Técnicas de Proeza [tags: artes, centelha, proeza, tecnica, portao]
- Data: 2026-09-29
- Decisão: (resumo; o despacho cita que a distinção veio do autor e confirma no livro) o portão "nível N exige Centelha ≥ N" é só das Técnicas de Proeza (centelha.md, regras.json:639), e Arte só exige Centelha > 0, com profundidade paga por XP (criacao-de-personagem.md, artes/regras.astro:46). Feiticeiro Menor mantém Fogo N2; Mago de Batalha com Bola de Fogo (Fogo N4) e Escudo de Força (Forças N4) sem subir a Centelha. Teto "Arte até Centelha + 2" é só da bancada.
- Origem: b14-cr-desafio-fase4-5-despacho.md:113-154 (Adendo, itens 1 e 2a-c)
- Estado: substituída por decisão posterior em parte: em 02/10 o autor decidiu que o mortal (Centelha 0) tem Mana e conjura Arte (ver C-076), logo "exige Centelha > 0" para Arte caiu

### C-079 · Texto do /bestiario: Ameaça em recalibração [tags: bestiario, ameaca, desafio, ui]
- Data: 2026-09-29
- Decisão: (resumo) tirar "Ameaça... de 1 a 6" e "poderes traduzidos em Proezas e Feitiçarias" do topo de bestiario.astro: "os poderes são naturais (com usos) ou Artes; o desafio (Ameaça) está em recalibração, os losangos continuam mostrando o valor antigo até a bancada da Fase 5 medir de verdade"; locomoção e poderes naturais visíveis nos cards.
- Origem: b14-cr-desafio-fase4-5-despacho.md:174-199 (Adendo 3), commit 6ea979bc
- Estado: no ar (exibição; não conferido)

### B-027 · Reforma da Centelha: 2 × mín(Centelha, Habilidade) em jogada e Defesa; dano soma inteira [tags: centelha, reforma, jogada, defesa, dano]
- Data: 2026-10-01
- Decisão: "Reescrever pela Reforma: 2 × mín(Centelha, Habilidade) em toda jogada e Defesa; dano soma a Centelha inteira." Sai "a Centelha soma +1 por ponto dos dois lados de qualquer disputa" (coracao-do-sistema.md:91); varrer sobras do "+1 por ponto" (nota de regras.json:114 e centelhaMult, só texto; código lido registra como pendência).
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:10-22, commit ad426d63
- Estado: no ar (coracao-do-sistema.md:91)

### B-028 · Valor Passivo, fórmula única com a Reforma [tags: valor-passivo, centelha, especialidade, reforma, passiva]
- Data: 2026-10-01
- Decisão: "Valor Passivo = (Atributo + Habilidade) × 2 + 2 × mín(Centelha, Habilidade) + Especialidade (só quando o escopo dela se aplica, somada no momento do uso)", mesma redação em coracao-do-sistema.md, no exemplo do guarda e em acoes-e-sistema.md:121; calc.ts usa `centelhaNaJogada` e continua sem a Especialidade no número parado; guarda comum (Centelha 0) = (Percepção + Prontidão) × 2.
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:11-17 e :125-140, commit ad426d63
- Estado: no ar (acoes-e-sistema.md:123, coracao-do-sistema.md:89)

### B-029 · Jogada só de Atributo: +1 por ponto de Centelha, regra oficial; Centelha fora da Longa [tags: centelha, jogada, atributo, longa, d12]
- Data: 2026-10-01
- Decisão: "Jogada só de Atributo (sem Habilidade): +1 por ponto de Centelha. É regra oficial: tire de centelhaSoAtributo o rótulo de provisória/pendência, escreva a regra em centelha.md junto ao item 1 e feche a pendência correspondente (D12)." Confirmar que "A Centelha não entra na Longa" (acoes-e-sistema.md:107) segue valendo.
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:17-26, commit ad426d63
- Estado: no ar. Conferido na junta: centelha.md:44 traz a regra de Atributo puro (Centelha inteira, so quando o Mestre pede o Atributo sozinho), com o criterio do autor acrescentado em 4fca4a3f (02/10/2026). Ajustada pelo Adendo 1 da correcao da Reforma (ver C-049, cancelada, e o criterio de 02/10).

### B-030 · Recompensa v2: tabela de valor por desafio, ×4, soma de criaturas (substituída) [tags: economia, recompensa, caca, desafio, bestiario]
- Data: 2026-10-01
- Decisão: "Valor por criatura (por caçador, por semana), pela tabela de desafio, PROVISÓRIA até a bancada: 0 = 40, 1 = 95, 2 = 270, 3 = 910, 4 = 3.600, 5 = 14.500, 6 = 57.900, 7 = 231.700, 8 = 926.800, 9 = 3.707.300." "Bolsa = Valor do encontro × Semanas × Tarefa × Risco × 4. Saem o Degrau, o termo de Centelha e a regra de quantidade". "A partir do desafio 5, a bolsa é paga em terra, título, direito ou favor, no valor da tabela." Desafio digitado na calculadora, sem preencher fichas (autor aprovou); exemplos com lobo = 0.
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:27-44 e :120-123, commit ad426d63
- Estado: parcial: tabela e ×4 (depois "Pessoas") no ar; soma de criaturas e pagamento por bando substituídos por B-031 e B-032

### B-031 · Equivalentes e desafio do encontro (+1/2 por dobra), depois 2c [tags: economia, recompensa, magnitude, horda, desafio]
- Data: 2026-10-01
- Decisão: "cada desafio abaixo da mais forte divide por 4, sem piso"; "Desafio do encontro = desafio da mais forte + 1/2 a cada dobra dos equivalentes" (1: +0; 2-3: +1/2; 4-7: +1; 8-15: +1 1/2 ...), ligado à Magnitude da Regra de Horda; meio degrau = média geométrica, `arred`. Adendo 3: "+1/2 por dobra" fica PROVISÓRIO; worg = 0 (4 worgs = desafio 1, valor 95, bancada mediu 3); parte arredonda para baixo, sobra à mais forte; degrau na borda 127/128 aceito; fila B14: medir bando N = 1..32 com Horda e suspeita de Guarda sob pressão pesada com 2 a 4 atacantes.
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:142-197, commit ad426d63
- Estado: substituída por B-032 (parte e divisão por criatura saem); equivalentes seguem como "ajuda opcional" provisória

### B-037 · Pendência de preços do sobre-humano, poções e modificador regional [tags: economia, pendencia, pocoes, regional]
- Data: 2026-10-01
- Decisão: (resumo) anotar, sem executar: preços do sobre-humano (Centelha, Proezas, Magia), poções como estoque de emergência caro e o modificador regional.
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:51-52, commit ad426d63
- Estado: sem decisão do autor

### C-046 · Fase 5b: múltiplos ataques só pelas regras escritas; PV não cresce com a Centelha; nova base sem Proezas [tags: economia, acao, rajada, bestiario, pv, bancada]
- Data: 2026-10-01
- Decisão: "Múltiplos ataques só pelas regras escritas (combate.md: Rajada e empunhadura dupla). Fora disso, só por Poder Especial ou Proeza." "PV não cresce com a Centelha (só a Absorção). O PV fixo da bancada está certo." "Nova base da bancada: SEM o bônus de Proezas (atual célula B2). A célula B1 (com Proezas) fica como teste de sensibilidade." Adendo: base "SEM Proezas e COM Vontade (o traço Força de Vontade real)". Pers.2: "um disparo por ação, sem Rajada nem dupla". Bando: "N criaturas individuais".
- Origem: b14-fase5b-economia-de-acao-despacho.md:14-20, :82-103 (Adendos 1), commits 2e14b3f2, 3c9f9d59
- Estado: no ar (bancada)
- **Substituída em parte pela D-274** (R1, 03/11/2026): o "Poder Especial" sai do livro; o ataque extra de criatura vai ao multiataque (item 022, tema de combate, ainda não decidido).
- **"Poder Especial" substituído pela D-314** (R35, 05/11/2026): fora da Rajada e da empunhadura dupla, múltiplos ataques vêm do multiataque escrito na ficha (ou de Proeza). O resto da C-046 continua. O item 022 está decidido pela D-314.

### C-047 · Guarda sob pressão: leitura da Defesa final, feito + recebido, dupla conta 2 [tags: guarda, pressao, defesa, combate, tick]
- Data: 2026-10-01
- Decisão: "o −2 por ataque feito ou recebido cai na **Defesa final**, e não na Habilidade Esquiva, então **não reduz** o 2 × mín(Centelha, Esquiva). Acumula até a próxima ação de quem sofre e zera quando ele age, sem teto." Adendo 2: "vale `combate.md:405`. **−2 na Defesa final por ataque FEITO ou RECEBIDO** ... **a empunhadura dupla conta 2 ataques feitos**." Ação que não é ataque (cura, estabilizar) não conta.
- Origem: b14-fase5b-economia-de-acao-despacho.md:88-97 (Adendo 1 item 2), :105-125 (Adendo 2), :139-141 (Adendo 3 item 3), commit 8c7f941f
- Estado: no ar no livro (combate.md:405); o Grid ainda cobra só o recebido (pendência K37, `defesaPerdida` em combate-tempo.ts:696)

### C-048 · Penalidade de fase (Preparo −2, Golpe −4) só vale contra golpes no mesmo instante [tags: tick, preparo, golpe, simultaneo, combate]
- Data: 2026-10-01
- Decisão: "A penalidade de fase (Preparo −2, Golpe −4) **só vale contra golpes que caem no mesmo instante do gesto**, como o sistema Normal descreve ... Numa bancada por turnos, ela não liga quando o combatente age nem dura até a próxima ação. **Preparo e Golpe são duas penalidades distintas**: não juntar num −4 só."
- Origem: b14-fase5b-economia-de-acao-despacho.md:127-144 (Adendo 3), commit 86de43ff
- Estado: no ar (livro combate.md:378-382; bancada corrigida em 86de43ff)

### B-032 · Recompensa é o preço de UM TRABALHO (desafio do trabalho) [tags: economia, recompensa, trabalho, desafio, bestiario]
- Data: 2026-10-02
- Decisão: "Bolsa = Valor(desafio do trabalho) × Semanas × Tarefa × Risco × 4. O desafio do trabalho é o do pior confronto que o grupo precisa vencer." "Matar criaturas sem trabalho contratado não paga nada." "Cumprir parte do trabalho não paga parte, a não ser que o Mestre decida." Pagamento por peça fica na Tarefa "trazer parte". Saem: divisão por criatura, parte no contrato, sucesso parcial, empate, "solitária: tudo ou nada". Equivalentes viram ajuda opcional. Animal comum não tem desafio ("a ficha traz uma nota de quantos formam um desafio 0"). Worg é besta mágica com desafio próprio, lobo é animal comum; matilha de 4 worgs = desafio 3 (PROVISÓRIO; worg sozinho 0, dupla 2).
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:224-275, commit ad426d63
- Estado: no ar (custo-servicos.md:101, :115, :118); notas de ficha de animal comum: a implementar (B14/B18)

### B-033 · Desafio do trabalho é absoluto; Semanas é a duração contratada [tags: economia, recompensa, desafio, semanas, grupo-referencia]
- Data: 2026-10-02
- Decisão: "O desafio do trabalho é absoluto: é o da ameaça, medido contra o grupo de referência (4 personagens de Centelha igual ao desafio), e não muda conforme o grupo que aceita o trabalho." E: "Semanas é a duração prevista no contrato, combinada antes do trabalho. Terminar antes ou depois não muda a bolsa: quem contrata paga pelo resultado, e não pelo tempo gasto." Pendência G73: preço de partes de criatura precisa de teto próprio.
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:277-308, commit ad426d63
- Estado: no ar (custo-servicos.md:86 para Semanas; absoluto não conferido)

### B-034 · Trabalhos e recompensas: bolsa para qualquer trabalho pontual (Pessoas, Dificuldade, Tarefa) [tags: economia, recompensa, trabalho, pericia, dificuldade, servicos]
- Data: 2026-10-02
- Decisão: "Bolsa = Valor por pessoa × Semanas × Tarefa × Risco × Pessoas" (padrão de caça 4). Dois caminhos: confronto (tabela de desafio) e perícia (Dificuldade dos testes decisivos), "vale o maior". Frase obrigatória: "A bolsa é Livre: durante o trabalho, o custo de vida do personagem continua saindo dos Recursos dele. Contratar um profissional de fora, por diária, custa a renda dele, pela tabela de Serviços, e não a bolsa." Tarefas por tipo (Caçar com 5 variações; Escoltar, Proteger, Invadir, Roubar, Investigar, Entregar, Recuperar). É guia para o Mestre, não regra de mundo. Bolsa arredondada pela régua (matilha de worgs 3.600, torre do mago 7.300).
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:310-386, commit ad426d63
- Estado: no ar (custo-servicos.md:44 e :97)

### B-035 · Correções do Comerciante: Dif acima de 20, bolsa vs Serviços, Pessoas, tabela provisória [tags: economia, recompensa, dificuldade, servicos, pessoas]
- Data: 2026-10-02
- Decisão: A) acima de Dif 20, "desafio = (Dificuldade − 19) ÷ 2, arredondado para cima" (21 = desafio 1 ... 30-31 = desafio 6). B) "Se um profissional faria o trabalho como serviço comum do ofício dele ... o preço é o de Serviços. A bolsa é para o trabalho pontual fora da rotina de um ofício: com sigilo, ilegal, perigoso, recusado pelos profissionais, ou quando não há profissional ao alcance. Acima de Dificuldade 20 nunca há." C) "Pessoas é quantas o contratante decide pagar, combinado no contrato, como as Semanas." D) desafios 0 a 3 deixam de ser provisórios (vêm da escada de capacidade), de 4 em diante provisório até a G73.
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:388-444, commit ad426d63
- Estado: no ar (custo-servicos.md:97)

### B-036 · Interpolação geométrica de Dificuldade; piso e Dif 5/20 pela régua [tags: economia, recompensa, dificuldade, arredondamento]
- Data: 2026-10-02
- Decisão: "interpola geometricamente entre os degraus vizinhos, como o meio degrau de desafio, e arredonda pela régua"; fórmula segue até o desafio 9 (Dif 36-37) e recusa acima. Item 5b: Dif 5 = 13 (arred de 7 × 1,8) e Dif 20 = 65 (arred de 35 × 1,8), "Dif 20 deixa de ser o meio degrau 0,5"; piso 13 abaixo de Dif 5. Exemplos: espião 195, nobre 390. Frase única nos três lugares: "Os desafios 0 a 3 da tabela de valor não são provisórios ... Do desafio 4 em diante a tabela é provisória até a G73. O desafio de cada criatura segue provisório até a B14."
- Origem: docs/simulacao/caixa/fechamento-economia-reforma-despacho.md:420-464, commit ad426d63
- Estado: no ar (não conferido)

### C-049 · Correção da Reforma, "regra do maior" (proposta do assistente, depois cancelada) [tags: centelha, reforma, maior, sem-decisao-do-autor]
- Data: 2026-10-02
- Decisão: (resumo) o despacho original traz como "decisões do autor" que o bônus de Centelha é "o MAIOR entre +1 por ponto de Centelha e 2 × mín(Centelha, Habilidade)", com alcance "tudo" (jogada, Valor Passivo, três Defesas, Defesa parada). O Adendo 1 do mesmo arquivo diz: "a regra do maior (proposta do assistente, nunca decidida pelo autor)", e o relato deve registrar "a regra do maior entrou como decisão do autor pela resposta à pergunta de alcance, e o autor a cancelou: não era decisão dele".
- Origem: correcao-reforma-despacho.md:17-47 e :171-201; commits 4aaf0fce, 58869f2f, ae1889c9, 555abf60 (aplicações), 0ebc9917 e a5d66a27 (desfazem)
- Estado: sem decisão do autor (cancelada; revertida em 0ebc9917)

### C-050 · Correção da Reforma: Defesa parada com 2 × mín(Centelha, Sociabilidade) [tags: defesa, social, centelha, reforma, relacoes-sociais]
- Data: 2026-10-02
- Decisão: "Defesa parada = (Compostura + Sociabilidade) × multDefesa + 2 × menor(Centelha, Sociabilidade) + termo da régua. Motivo: o ataque social leva 2 × mín(C, Habilidade) pela Reforma, e entre Centelhas iguais o bônus tem de se cancelar". Adendo 1: "ataque social com 2 × mín, a frase do Tempo do passo restaurada". Registro obrigatório: "a troca do 8d1cbb79 foi decisão de regra tomada sem o autor, sob o nome de 'comentário desatualizado'; o resultado ficou certo, mas o caminho foi errado, e regra se pergunta."
- Origem: correcao-reforma-despacho.md:18-25, :198-199, commits ae1889c9 e a5d66a27 (relacoes-sociais.md:138, :182, :274-276; regras.json:2683)
- Estado: no ar (centelha.md:44 e a Defesa parada com 2 × mín)

### C-051 · Regra do bônus de Centelha, versão final do autor [tags: centelha, jogada, atributo-puro, habilidade, defesa, valor-passivo]
- Data: 2026-10-02
- Decisão: "1. Jogada de Atributo + Habilidade (o caso comum), Valor Passivo, as três Defesas e a Defesa parada: 2 × mín(Centelha, Habilidade). Sempre o menor. Habilidade 0 dá bônus 0. ... 2. Jogada de Atributo puro, quando o MESTRE pede só o Atributo (raro; por exemplo, "role Destreza"): + Centelha inteira. É a D12, que continua valendo. O texto precisa deixar claro que "jogada só de Atributo" é o TIPO de jogada pedida ... 3. Dano, Absorção, raspão, Energia, Mana e saltos continuam somando a Centelha inteira." Exemplo: Destreza 3, Centelha 3: "role Destreza" = 1d6 + 5; "Destreza + Atletismo" com Atletismo 0 = 1d6 + 2; com Atletismo 2 = 2d6 + 6.
- Origem: correcao-reforma-despacho.md:175-190 (Adendo 1), commits 0ebc9917, a5d66a27, 4fca4a3f
- Estado: no ar (centelha.md:44 traz exatamente estes exemplos)

### C-052 · Passivos do grupo na mesa seguem o Valor Passivo do livro [tags: valor-passivo, mesa, grupo, percepcao]
- Data: 2026-10-02
- Decisão: "O painel mostra o Valor Passivo do livro. Commit próprio, com a linha do que muda para quem joga hoje (Kael passa de 16 para 24)." Adendo 1: "Passivos do grupo na mesa seguindo o Valor Passivo do livro (Kael de 16 para 24)."
- Origem: correcao-reforma-despacho.md:42-44, :139-146 e :200, commit 555abf60
- Estado: no ar

### C-053 · Nota da B14 sobre bancada com regra antiga: cancelada [tags: desafio, bancada, bestiario, ancora]
- Data: 2026-10-02
- Decisão: "A nota da B14 sai: a bancada mediu com a regra certa, e as âncoras continuam válidas."
- Origem: correcao-reforma-despacho.md:201 (Adendo 1, item 5)
- Estado: no ar (nada a medir de novo por causa da regra do maior)

### C-054 · Proeza: nível N custa o preço total do nível N; subir paga a diferença [tags: proeza, tecnica, xp, custo, criacao]
- Data: 2026-10-02
- Decisão: "opção B. Mantém o código e o JSON: a Técnica no nível N custa o preço do nível N no total (5 + 5 × nível), e subir paga a diferença. Nenhum total de ficha muda. Corrija criacao-de-personagem.md:58 ... com uma frase explicando que a Proeza não acumula como Atributo e Habilidade porque o personagem compra muitas Técnicas, e não sobe uma trilha só. A recomendação "mesma convenção das Habilidades" foi do assistente, sem os números; não vale. O Efeito Especial fica como está."
- Origem: achados-duas-leituras-despacho.md:145 (Adendo 1), :11 (pedido original, item 1 superado), commit bd26f1b0
- Estado: no ar (texto); a "mesma convenção" do pedido original ficou superada pelo Adendo 1
- **Nota (15/11/2026, D-374, T2 do autor):** o "subir paga a diferença" sai; fica "a Técnica no nível N custa o preço do nível N no total". Cada Técnica é uma compra separada, e as de nível menor que o Requer exige continuam na ficha (C15a).

### C-055 · Onde a Centelha começa: o Mestre escolhe pela campanha [tags: centelha, criacao, campanha, mestre]
- Data: 2026-10-02
- Decisão: "Onde a Centelha começa: o Mestre escolhe pela campanha. Texto padrão: Centelha 0 para campanha mortal; de 1 a 3 para campanha heroica. Criação, capítulo da Centelha e Leitora F2 alinhados." (corrigido no Adendo 1: a Leitora certa é a F1)
- Origem: achados-duas-leituras-despacho.md:13, :147, commit bd26f1b0 e 08f9df52 (ponte em criacao:33)
- Estado: no ar (criacao-de-personagem.md:23 e :33)

### C-056 · Virtude: a Centelha NÃO entra em teste de Virtude [tags: virtude, centelha, teste]
- Data: 2026-10-02
- Decisão: "Virtude e Centelha: a Centelha NÃO entra em teste de Virtude. Fecha o achado 16 da 119."
- Origem: achados-duas-leituras-despacho.md:14, commit bd26f1b0
- Estado: no ar (aparencia-virtudes-vontade.md; não conferido)

### C-057 · Provocação do orc: Força de Vontade × 2 + 2 × mín(Centelha, Integridade) [tags: orc, racas, defesa, mental, centelha, provocacao]
- Data: 2026-10-02
- Decisão: "Provocação do orc (racas.md:169): Força de Vontade × 2 + 2 × mín(Centelha, Integridade), como na Defesa Mental."
- Origem: achados-duas-leituras-despacho.md:15, commit bd26f1b0
- Estado: no ar (não conferido)

### C-058 · D12: critério do Atributo puro é decisão do Mestre [tags: centelha, atributo-puro, mestre, d12]
- Data: 2026-10-02
- Decisão: "O Mestre pede uma jogada de Atributo puro só quando nenhuma Habilidade do livro cobre a ação. É sempre o Mestre quem decide, e não o jogador. Se existe Habilidade que cubra, ela é pedida, e quem não a tem leva bônus 0."
- Origem: achados-duas-leituras-despacho.md:16, commit 4fca4a3f (centelha.md:44) e bd26f1b0 (D-proezas-tecnicas.md)
- Estado: no ar (centelha.md:44)

### C-059 · Botão de Atributo puro: adiado (D15) [tags: centelha, atributo-puro, ficha, pendencia]
- Data: 2026-10-02
- Decisão: "Botão de Atributo puro: sem botão por enquanto; registre como pendência. O Mestre faz a conta à mão."
- Origem: achados-duas-leituras-despacho.md:34, :79-81 (D15 ADIADO), commit bd26f1b0
- Estado: a implementar (adiado; `centelhaSoAtributo` sem chamador)

### C-060 · Golpe no sistema Normal resolve na declaração [tags: tick, golpe, normal, declaracao, combate]
- Data: 2026-10-02
- Decisão: "Golpe no sistema Normal: resolve na declaração (rola-se ao declarar), como combate.md, 'Dois sistemas de tempo'. Leitora B1." O despacho detalha: "Escreva, no Normal, que se rola ao declarar, para Leve, Média e Distância."
- Origem: achados-duas-leituras-despacho.md:19, :84-87, commits ac3b197e e 08f9df52
- Estado: no ar. A restrição "Leve, Média e Distância" foi desfeita em 08f9df52 (CORRIGE A, combate.md:106, ver C-061)

### C-061 · "Para arma Leve, Média e de Distância": restrição não decidida pelo autor, desfeita [tags: tick, golpe, normal, sem-decisao-do-autor]
- Data: 2026-10-02
- Decisão: (resumo) o autor disse só "rola-se ao declarar"; a restrição a Leve, Média e Distância veio do despacho do Arquiteto (item 6) e foi aplicada em ac3b197e. A Revisora 122 a apontou, o autor aprovou "os três CORRIGE (A, B e C)" e a CORRIGE A mandou: "tirar 'para arma Leve, Média e de Distância'; vale para todo golpe no Normal."
- Origem: achados-duas-leituras-despacho.md:84-87 e :171; commits ac3b197e (introduz), 08f9df52 (desfaz)
- Estado: sem decisão do autor (restrição desfeita; Grep de "Leve, Média" em combate.md: 0)

### C-062 · Pressão: o golpe não desconta a si mesmo [tags: guarda, pressao, defesa, combate]
- Data: 2026-10-02
- Decisão: "Pressão: o primeiro golpe bate na Defesa cheia; o golpe não desconta a si mesmo."
- Origem: achados-duas-leituras-despacho.md:20, :88-91, commit ac3b197e
- Estado: no ar (combate.md:405; código do Grid não mexido, K37)

### C-063 · Armadura na Furtividade: Circunstância é o dobro da Penalidade [tags: armadura, furtividade, circunstancia, penalidade]
- Data: 2026-10-02
- Decisão: pedido 1: "a Circunstância é a própria Penalidade, sem cobrar duas vezes". Adendo 3: "opção A. A Circunstância da armadura na Furtividade é o dobro da Penalidade (+4 nas de −2, +6 nas de −3), para toda armadura com Penalidade. Alinhe armas-e-armaduras.md:131 e acoes-sentidos-e-engano.md:81."
- Origem: achados-duas-leituras-despacho.md:21, :186 e :196, commit ad632f3f
- Estado: no ar (armas-e-armaduras.md; Grep de "dobro da Penalidade" não achou literal, não conferido)

### C-064 · Corrida: ação de 3 Ticks; a seguinte continua na Velocidade de Corrida [tags: corrida, tick, deslocamento, combate]
- Data: 2026-10-02
- Decisão: pedido 1: "Corrida: ação de 3 Ticks que recomeça." Adendo 3: "opção B. A Corrida é ação de 3 Ticks; a seguinte, declarada sem parar, continua na Velocidade de Corrida. "Recomeça" vale para a declaração e o custo. Corrija combate.md:297 com o exemplo do Kael (6 no Arranque, 9 m por Tick na Corrida)."
- Origem: achados-duas-leituras-despacho.md:22, :187 e :197, commit ad632f3f
- Estado: no ar (combate.md:300: "declara-se outra Corrida sem parar: a declaração e o custo recomeçam, m...")

### C-065 · Margem na Acumulada é só a leitura do excedente [tags: margem, acumulada, acoes, progresso]
- Data: 2026-10-02
- Decisão: "Margem na Acumulada: é só a forma de ler o excedente; não soma por cima do progresso."
- Origem: achados-duas-leituras-despacho.md:25, :100-102, commit 711b7b82 (CORRIGE C em 08f9df52 para Nadar)
- Estado: no ar. Pendência G75 em G-acoes-sistema.md: rever de uma vez todo efeito da Margem dentro da Acumulada (congelar do Esgueirar, qualidade do Ofício)

### C-066 · Erro na Acumulada perde só o que passou da faixa de 6 [tags: acumulada, erro, quase-acerto, acoes]
- Data: 2026-10-02
- Decisão: "Erro na Acumulada: perde só o que passou da faixa de 6 (espelho do Quase-Acerto)." Clareza 1 (Adendo 2): errar por exatamente 6 perde 0.
- Origem: achados-duas-leituras-despacho.md:26, :103-104 e :174, commits 711b7b82 e 08f9df52
- Estado: no ar (acoes-e-sistema.md:84)

### C-067 · Soma do excedente de cada jogada [tags: acumulada, dificuldade, acoes, excedente]
- Data: 2026-10-02
- Decisão: ""Os resultados somam além da Dificuldade" (acoes:168): soma-se o excedente de cada jogada."
- Origem: achados-duas-leituras-despacho.md:27, :105, commit 711b7b82
- Estado: no ar (acoes-e-sistema.md:168; não conferido)

### C-068 · Cura acelera 10% por nível: o intervalo encurta [tags: cura, vida, tempo, ferimento]
- Data: 2026-10-02
- Decisão: "Cura acelera 10% por nível: o intervalo encurta. Leitora F3."
- Origem: achados-duas-leituras-despacho.md:28, :106-108, commit 711b7b82
- Estado: no ar (vida-ferimentos-cura.md:90; não conferido)

### C-069 · Vontade: máximo 1 ponto por jogada ou ação, inclusive para resistir [tags: vontade, resistir, social, defesa]
- Data: 2026-10-02
- Decisão: "Vontade: o máximo de 1 ponto por jogada ou ação vale para tudo, inclusive resistir; corrija a tabela social que contradiz. Leitora E8."
- Origem: achados-duas-leituras-despacho.md:29, :109-114; alinhado em ad632f3f (aparencia-virtudes-vontade.md:115, defesas.md:104)
- Estado: no ar (relacoes-sociais.md:149 "só 1: o máximo de 1 ponto por ação ou jogada vale também para resistir") NOTA de 03/10/2026: a parte 'inclusive para resistir' foi retirada por D-001 (resistir é pagamento, fora do limite).

### C-070 · Segurar firme custa 1 ponto de Vontade (substitui afb818cc) [tags: vontade, social, resistir, margem, relacoes-sociais]
- Data: 2026-10-02
- Decisão: "Item 14, pergunta 1: opção B. Segurar firme custa 1 ponto: na Margem 0 segura de vez; com Margem 1 ou mais o alvo cede, mas o pedido chega 1 nível abaixo. Corrija relacoes-sociais.md:148-156 e o resumo de :275."
- Origem: achados-duas-leituras-despacho.md:188 e :198, commit ad632f3f
- Estado: substituída por D-001 (03/10/2026).

### C-072 · Cortejo: intervalo de 8 dias ou mais não é uma ação [tags: social, cortejo, vontade, relacoes-sociais]
- Data: 2026-10-02
- Decisão: "Item 14, pergunta 2: opção B. O intervalo do cortejo (8 dias ou mais) não é uma ação; o custo atual fica, e o capítulo explica a exceção ao '1 por ação'."
- Origem: achados-duas-leituras-despacho.md:189 e :199, commit ad632f3f (relacoes-sociais.md:276, regras.json social.modoDevagar.resistencia)
- Estado: substituída pela D-017 (2ab7da2e, 1e r6)

### C-073 · Seguir alguém: Dificuldade é o Valor Passivo do alvo [tags: valor-passivo, percepcao, esgueirar, trabalho, dificuldade]
- Data: 2026-10-02
- Decisão: "Dificuldade de seguir alguém num trabalho: o Valor Passivo do alvo (Percepção Passiva) é a Dificuldade, na cena e no preço do trabalho." Adendo 2: "Na cena, a regra do Esgueirar: Direta contra o Valor Passivo do alvo; Acumulada contra 70% dele, com a suspeita medida contra o Passivo inteiro. O preço do trabalho usa o Passivo inteiro. Corrija acoes-sentidos-e-engano.md:52."
- Origem: achados-duas-leituras-despacho.md:30, :116-119, :167, commits 711b7b82 e 08f9df52
- Estado: no ar (não conferido)

### C-074 · Suspeita no Esgueirar: 70% na Acumulada, suspeita contra o Passivo inteiro [tags: esgueirar, acumulada, valor-passivo, suspeita]
- Data: 2026-10-02
- Decisão: "Item 16 (suspeita no Esgueirar): opção B. Na Acumulada, a Dificuldade é 70% do Valor Passivo do vigia, e a suspeita é medida contra o Valor Passivo inteiro: quem avança abaixo do Passivo progride e deixa rastro ao mesmo tempo. Ajuste acoes-sentidos-e-engano.md:50, :61 e :63 ... exemplo do guarda (Passivo 10, Dificuldade 7, jogada 8: avança e cai em 'abaixo por menos de 6')."
- Origem: achados-duas-leituras-despacho.md:146 (Adendo 1), :155-156, commit 711b7b82
- Estado: no ar (não conferido)

### C-075 · Congelar o intervalo da Margem na Acumulada: fica como está, pendência G75 [tags: margem, acumulada, esgueirar, oficio, pendencia]
- Data: 2026-10-02
- Decisão: "Pergunta 1 da Revisora, 'congelar um intervalo': opção C. Fica como está, anotado como pendência, até se rever de uma vez todo efeito da Margem dentro da Acumulada (o congelar do Esgueirar, a qualidade do Ofício e o que mais houver). Liste os casos na pendência."
- Origem: achados-duas-leituras-despacho.md:166 e :176, commit 08f9df52 (G-acoes-sistema.md, G75)
- Estado: substituída pela P-01 de 03/10/2026 ("o Mestre decide"), aplicada em e7c06baa (pendência G75 fechada)

### C-076 · Mortal (Centelha 0): tem Mana (a Força de Vontade) e conjura Arte; Energia não usada [tags: mortal, centelha, mana, energia, artes, vontade]
- Data: 2026-10-02
- Decisão: "Leitora F2, decidida pelo autor (reenvio): o mortal (Centelha 0) tem Mana e pode usá-la, então conjura Artes; a Mana dele é a Força de Vontade (fórmula atual, sem mudança). Pode ter Energia, mas não a usa, porque Energia serve às Proezas e Proeza exige Centelha. Corrija centelha.md:19 e :30 e os lugares que dizem que Arte exige Centelha maior que 0."
- Origem: achados-duas-leituras-despacho.md:168 e :178-179, commit 08f9df52
- Estado: no ar no texto; no código ainda não: três lugares bloqueiam Arte ou Mana em Centelha 0 (ficha-engine.ts:176, grid.astro:3329, combate.astro:1693). Parcialmente suspensa por C-077

### C-077 · Teto de Arte do mortal: não liberar no código antes de ver os números [tags: mortal, mana, artes, centelha, teto]
- Data: 2026-10-02
- Decisão: "F2 no código: opção D. Antes de liberar, meça onde a Mana do mortal entra ... Junto, meça o custo de Mana por nível de Arte contra a Mana de um mortal (Força de Vontade de 1 a 6)... Não libere nada antes de o autor ver os números e decidir o teto de Arte do mortal."
- Origem: achados-duas-leituras-despacho.md:190-191 e :202-205, commit ad632f3f (medição, sem código)
- Estado: cumprida pela D-006 (código liberado em 7e0d0bb7)

### C-078 · Escala do desafio: de 0 a 12, nada passa de 9 exceto a Tarrasca (10); ameaça 1-6 a ajustar [tags: desafio, escala, bestiario, ameaca]
- Data: 2026-10-02
- Decisão: "A escala do desafio já está decidida pelo autor: de 0 a 12, e nada passa de 9, exceto a Tarrasca (10). O campo ameaca de 1 a 6 é o que precisa se ajustar a isso. Registre na B14, sem executar agora." E: o REC_FATOR (1,75 contra 1,32) "era da regra de Degrau, que saiu no 2e ... Não é decisão aberta".
- Origem: achados-duas-leituras-despacho.md:37-38
- Estado: a implementar (registrado em B-bestiario.md pelo Arquiteto; não executado)

## Entradas posteriores (registradas pelo Arquiteto em 03/10/2026)

### D-001 · Resistir: 1 + Margem de Vontade, teto 4, pagamento fora do limite de 1 ponto [tags: vontade, resistir, social, mental, margem]
- Data: 2026-10-03
- Decisão: "Resistir (Cap. X, e valendo também para efeito mental): 1. Depois que o ataque passou da Defesa, resistir custa 1 + Margem de Força de Vontade, com teto de 4: nenhum efeito obriga o defensor a pagar mais de 4 para resistir. Ex.: Margem 6 pediria 7; o defensor pode pagar 4 e resiste. Proezas podem cobrar mais que 4. 2. Resistir é um PAGAMENTO e fica fora do limite de 1 ponto por ação. O limite de 1 ponto por ação ou jogada (C-011) vale só para melhorar uma ação ou uma Defesa. 3. Contra efeito mental vale o mesmo: 1 + Margem (teto 4) recusa o efeito. Além disso, com Margem 1 ou mais, o alvo pode pagar só 1 ponto, e o efeito pega, mas dura um grau a menos na régua de Duração." Item 5: a frase do cortejo (relacoes-sociais.md:246, "o intervalo não é uma ação") NÃO se mexe, o autor decide depois.
- Origem: mensagem do autor de 03/10/2026 via Arquiteto; despacho docs/simulacao/caixa/resistir-despacho.md
- Estado: no ar (aplicada em a7bec31c, despacho do Resistir). Substitui C-070 (e, por tabela, C-072 fica substituída pela D-017). Restringe C-011. Reaproxima C-071 (1 + Margem), agora com teto 4.

Os itens abaixo vieram da "lista do veterana-1c" e NÃO foram despachados; vão juntos com o documento da Veterana.

### D-002 · Mana do mortal: reserva própria, valor da Vontade, recupera 1 por dia (2 descansando) [tags: mana, mortal, centelha, arte]
- Data: 2026-10-03
- Decisão: "a reserva tem o mesmo valor da Força de Vontade, mas é separada (recuperar uma não recupera a outra). Recupera 1 de Mana por dia, 2 se estiver descansando."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (texto em 0aca9c99; o valor da Vontade na mesa desde 7e0d0bb7). Toca a F2 (mortal conjura, pendência A32) e a recuperação de Mana por hora (regras.json arcano.recuperacaoMana).

### D-003 · Meditação: 1 de Mana por hora, até o nível de Meditação por dia [tags: mana, meditacao]
- Data: 2026-10-03
- Decisão: "Meditação (Habilidade secundária): 1 de Mana por hora meditando, até o nível de Meditação por dia, para todos. Substitui o '2 × Centelha por hora em meditação'."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 0aca9c99, 1e r8). Substitui a regra atual de 2 × Centelha por hora (não localizada no registro; conferir regras.json arcano.recuperacaoMana).

### D-004 · Lugares de fluxo de energia: +1, +2, +3 de Mana por hora [tags: mana, lugares]
- Data: 2026-10-03
- Decisão: "+1 de Mana por hora (mediano), +2 (muito alto), +3 (enorme e preocupante)."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 0aca9c99, 1e r8)

### D-005 · A Arte Mana não usa Centelha no cálculo [tags: mana, arte, centelha]
- Data: 2026-10-03
- Decisão: "A Arte Mana não usa Centelha no cálculo."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 0aca9c99, 1e r8; a frase "a Arte Mana não usa a Centelha em conta nenhuma" entrou em 5e32204d, 1e r9)

### D-006 · Teto do nível de Arte por Centelha [tags: arte, centelha, teto]
- Data: 2026-10-03
- Decisão: "Centelha 0 → 2; 1 → 3; 2 → 4; 3 → 5; 4, 5 e 6 → 6."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em d8f693b1 e 7e0d0bb7, Bloco D de pendências). REFINA a recebida P-04 ("Centelha + 2", provisório): a tabela é Centelha + 2 com teto 6.
- Nota do autor (04/10/2026): o mago de pouca Centelha se destaca pela AMPLITUDE (muitas Artes, rituais, preparo), e não pela profundidade; ver a D-035.
- Nota do autor (03/10/2026): o teto do nível de ARTE é Centelha + 2 (a tabela acima). O teto do nível de PROEZA continua Centelha: o portão "nível N exige Centelha >= N" (regras.json notaEscalaCentelha) vale só para Proeza. Não há conflito.

### D-007 · Tratar (0 PV ou menos) [tags: cura, tratar, estabilizar, pv]
- Data: 2026-10-03
- Decisão: "X = PV negativo, arredondando sempre para cima: superar X/2 recupera o Vigor (até 1 PV); superar X/4 segura (nada muda); igual ou abaixo de X/4 piora 1d6 PV. O nome do teste é Tratar; Estabilizar continua sendo só o do Sangramento."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 5598adeb, 1d r2)

### D-008 · Cura: identificar é Inteligência + Cura; tratamento com a mão é Raciocínio + Cura [tags: cura, inteligencia, raciocinio]
- Data: 2026-10-03
- Decisão: "identificar o mal é Inteligência + Cura (o Mestre decide se é preciso rolar). O tratamento que exige mão (sutura, osso, cirurgia, administração intravenosa) é Raciocínio + Cura. Dar um remédio para beber não pede teste. Isso substitui a decisão anterior de que todo teste de Cura é com Inteligência."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 5598adeb, 1d r2). Substitui decisão anterior, não localizada: "todo teste de Cura é com Inteligência" foi dita pelo autor e pode não estar em despacho nenhum (não consta nas partes A, B, C).

### D-009 · Arte no Tratar: +3 por nível da Arte de Cura ou +1 por nível da Vida [tags: cura, arte, mana, tratar]
- Data: 2026-10-03
- Decisão: "+3 por nível da Arte de Cura, ou +1 por nível da Vida (não somam; vale o maior). Paga-se a Mana do nível escolhido, com o desconto da Centelha (pode sair de graça). Um Efeito específico vale o que ele disser."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 5598adeb, 1d r2)

### D-010 · Ganho bruto fora das linhas de Serviços [tags: economia, renda, livre]
- Data: 2026-10-03
- Decisão: "o Livre é o da linha de Serviços com renda mais próxima; acima de 670, bruto × 35 ÷ 670."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: a implementar

### D-011 · Preço de peças: o catálogo fica; tempo × preço vai para a reconciliação de preços [tags: economia, precos, pecas]
- Data: 2026-10-03
- Decisão: "o catálogo fica; a conta tempo × preço vai para a reconciliação de preços prometida no site."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 028213ac, 1e r7 parte 1)

### D-012 · Arte dentro da Longa [tags: arte, longa, acumulada]
- Data: 2026-10-03
- Decisão: "o Efeito só conta se durar o intervalo inteiro, ou se for relançado sem falha, pagando a Mana a cada vez. Nova rolagem e bônus atado a uma rolagem só não valem na Longa."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: no ar (aplicada em 61bf02fe, 1d r3)

### D-013 · Manobra: empurrão, pegada, agarrar e dois estados [tags: manobra, agarrar, combate]
- Data: 2026-10-03
- Decisão: "empurrão de 1 m + 1 m por Margem; +3 na pegada por Margem; levantar e escapar com Velocidade 3. Para manter o agarrão, o agarrador gasta uma ação de Velocidade 6 a cada lance, ou o alvo se solta. Dois estados: Agarrado (não se desloca, mas age; é o que a rede e a Arte de prender causam) e Imobilizado (não age, só tenta escapar; só a Técnica causa)."
- Origem: conversa do autor, 03/10, lista do veterana-1c
- Estado: SUBSTITUÍDA pela D-019 (04/10/2026: o modelo novo chegou nas decisões 20 a 27 do veterana-1d). O texto acima é o antigo e não vale mais; os acréscimos abaixo foram absorvidos pela D-019.
- Acréscimos do autor (03/10/2026), para quando a Manobra vier: errar a primeira tentativa de agarrar é um erro comum de ataque, e a inversão de controle só vale com o agarrão já formado; não existe Rajada de agarrão; uma Proeza pode transformar um soco que acerta em agarrão.

### D-014 · Resistir a efeito mental: "um grau a menos" usa a régua de Duração do próprio efeito [tags: resistir, mental, duracao]
- Data: 2026-10-03
- Decisão: o autor escolheu a opção A do ponto 7 do despacho do Resistir (D-001, item 3): o "um grau a menos" conta na régua de Duração do próprio efeito (a da Arte ou a da Proeza).
- Origem: mensagem do autor via Arquiteto, 03/10/2026
- Complemento do autor (03/10/2026): se o efeito já está no menor grau da sua régua de Duração, pagar 1 ponto ANULA o efeito. Texto completo do ponto 7: com Margem 1 ou mais, pagar 1 faz o efeito mental durar um grau a menos na régua do próprio efeito (Arte Breve/Longa ou Proeza); no menor grau, anula.
- Estado: no ar (aplicada em 03c1d711, Bloco A de pendências) (despacho de 03/10/2026, junto da D-015). Complementa D-001.
- **Leitura para os poderes de criatura, pela D-349** (L7, autor, 05/11/2026): no Dominado de um poder de criatura, a régua é a de Duração da Arte da base do poder (L4), e o grau a menos é do domínio, não da ordem; a ordem instantânea paga com 1 é cumprida. Num poder sem base, o Mestre decide.

### D-015 · Teto 4 do Resistir fora do cortejo; cortejo em discussão [tags: resistir, cortejo, social, teto]
- Data: 2026-10-03
- Decisão: ESCALA 2, opção B: "Tire o tetoCusto (e a tetoCustoNota) do bloco social.modoDevagar.resistencia: o teto 4 vale para o Combate Social e para o efeito mental, e o cortejo fica como estava até o autor decidir o cortejo."
- Origem: mensagem do autor via Arquiteto, 03/10/2026 (resposta à ESCALA 2 da rodada 125)
- Estado: SUBSTITUÍDA pela D-017 (04/10/2026): o autor decidiu o cortejo, e o "tirar do cortejo" do commit 03c1d711 era provisório. Foi aplicada em 03c1d711 e será desfeita na rodada 6.

### D-016 · Fôlego: sai o motor e a condição; texto do jogador corrigido; Técnicas ocultas e armas ficam [tags: folego, tecnicas, efeitos, condicoes]
- Data: 2026-10-03
- Decisão: "Bloco C (Fôlego): variante da C. 1. Sai o motor inteiro, como a Executora mapeou (capítulo, derivados, calc.ts, ficha, mesa-ficha, Grid, módulo, site.ts, coluna de equipamentos, testes). A ficha ignora o campo velho ao carregar. 2. Sai a condição "sem-folego" (condicoes.json:166). 3. Corrigir só o que o jogador vê: Efeito do afogamento (efeitos.json:5586): em vez de perder Fôlego, remete à regra de Sufocamento do capítulo Resistir ("Janela de socorro = Vigor × 20 Ticks"). Efeito "Inverno" (efeitos.json:4372): "perde Fôlego de 6 em 6 Ticks" vira "−1d6 nas ações físicas enquanto exposto". As 2 Técnicas visíveis que citam o Fôlego (segundo-folego, fechar-feridas) perdem só a frase do Fôlego. 4. As 9 Técnicas ocultas da Coração Incansável e o campo "folego" das armas e dos schemas FICAM como estão, ocultos e inertes. Registre uma pendência: decidir o destino das 9 Técnicas da Coração Incansável e do campo folego das armas (recalibração das Proezas)."
- Origem: mensagem do autor via Arquiteto, 03/10/2026 (resposta ao escopo do Bloco C, achado da Executora)
- Estado: no ar (aplicada em 66497997, Bloco C de pendências) (Bloco C do despacho da rodada). Detalha P-02.

## Recebidas em 03/10/2026 (confirmadas pelo autor no mesmo dia; ver estado de cada uma)

Rodada de pendencias abertas, texto do autor via Arquiteto. Aguardam a confirmacao do autor sobre a leitura do Arquiteto. Antes de aplicar, conferir contra as entradas acima.

- P-01 · Margem na Acumulada: "o Mestre decide"; congelar intervalo (Esgueirar) e subir qualidade (Oficio) viram exemplos. Contradiz em parte a leitura da Executora do item 10 (achados de duas leituras) e a pendencia G75. Estado: CONFIRMADA em 03/10/2026, despachada.
- P-02 · Folego: "remover direto". Autor confirmou em 03/10/2026: remover do livro e do código (a reserva inteira); a ficha IGNORA o campo velho ao carregar, para nenhuma ficha salva quebrar; avisar no commit. Estado: despachada.
- P-03 · Ataques das 38 criaturas da lista levantada: corrigir. Estado: aprovada, despachada em 03/10/2026.
- P-04 · Teto de Arte: "Nivel maximo da Arte e Centelha + 2", provisorio, para todos; mortal chega ao nivel 2; commit F2 (Mana do mortal) junto. Pode conflitar com o portao de Proeza (nivel N exige Centelha >= N, regras.json notaEscalaCentelha) e com o texto atual da Arte. Estado: CONFIRMADA e refinada pela D-006 (tabela 0→2 ... 4 a 6→6; o teto de Proeza continua Centelha, sem conflito). Despachada.
- P-05 · Recompensa: exemplo da matilha de worgs passa a DESAFIO 1. Estado: CONFIRMADA, despachada.
- P-06 · Guarda sob pressao: adiada ate fechar o combate; lacuna da renovacao da guarda para quem nao age. Estado: adiada. Relacionada a C-011 e ao item 7 dos achados de duas leituras.
- P-07 · Ataque total: "Nao existe Ataque Total no sistema. Cada ataque e separado." Estado: CONFIRMADA, despachada.
- P-08 · Dragoes: deixar como estao. Estado: sem acao.
- P-09 · Comportamento das criaturas na bancada (9a a 9f). Estado: despachada (a traducao em politica de bancada e da Executora, com tabela no relato).
- P-10 · lore/economia/ fora do repositorio publico: **bloqueado**, o build e a validacao leem de la (scripts/copiar-economia.mjs, gen-cap-economia.mjs, validate-data.mjs:922). Autor escolheu a opcao A em 03/10/2026: tirar do git so o que o build nao le; ficam a v2/ e o .procedencia.json. Despachada.
- Adiados: K37 (Grid cobra pressao pelo ataque feito e recebido), B16 (vocabulario de resistencias), topo da tabela de recompensa (desafio 4+).

## Decisões do veterana-1d (conversa do autor, 03/10, veterana-1d; e 04/10/2026)

O autor decidiu a Parte B do veterana-1c e mais alguns pontos novos. As 37 decisões estão na tabela do topo de `tmp/veterana/veterana-1d.md` (numeração do despacho da Missão 1d, citada aqui como "decisão N do 1d"). O texto final de cada ponto está na Parte A do 1d e o plano de rodadas na Parte D. Estado de todas: **a implementar**, por rodada (a numeração das rodadas é a da Parte D do 1d). Origem: conversa do autor, 03/10, veterana-1d, salvo onde está escrito 04/10.

### Decisões que repetem entradas já registradas (ligadas, sem duplicar)

| Decisão do 1d | Entrada registrada | Observação |
|---|---|---|
| 1 e 2 (Resistir 1 + Margem, teto 4, fora do limite de 1 ponto; o limite vale só para o +1d6 e o +4) | D-001 (itens 1 e 2) | no ar desde 99e97b2; o texto do Cap. III é da rodada 2 |
| 3 (efeito mental: 1 + Margem recusa; com Margem 1 ou mais paga 1 e o efeito dura um grau a menos) | D-001 (item 3) e D-014 | a parte da Proeza espera o veterana-1e (B·RESISTIR-PROEZA) |
| 5 (Mana do mortal) | D-002 | rodada 8 |
| 6 (Meditação) | D-003 | rodada 8 |
| 7 (lugares de fluxo) | D-004 | rodada 8 |
| 8 (Arte Mana sem Centelha) | D-005 | rodada 9 |
| 9 (teto de Arte) | D-006 e P-04 | no ar; sem a palavra "provisório" (rodada 8) |
| 14 (Tratar X, X/2, X/4; recupera, segura, piora) | D-007 | rodada 2 |
| 15 (identificar é Inteligência + Cura; a mão é Raciocínio + Cura) | D-008 | rodada 2 |
| 16 (Arte no Tratar) | D-009 | rodadas 2 e 9 |
| 17 (ganho bruto fora das linhas) | D-010 | rodada 7 |
| 18 (preços de peças) | D-011 | o catálogo fica; tempo x preço vai para a reconciliação de preços |
| 19 (Arte dentro da Longa) | D-012 | rodada 3 |

### D-017 · Cortejo: o teto 4 vale também por intervalo do cortejo [tags: resistir, cortejo, social, teto]
- Data: 2026-10-04
- Decisão (decisão 4 do 1d, verbatim): "Cortejo: o teto 4 vale também por intervalo do cortejo. A frase do relacoes-sociais.md:246 ("o intervalo do cortejo não é uma ação...") passa a remeter ao Resistir." Resposta do autor ao CONFLITO·CORTEJO do 1d, 04/10/2026: o "tirar do cortejo" do commit 03c1d711 era provisório. Recolocar o `tetoCusto` em `social.modoDevagar.resistencia` (regras.json), e as linhas 242 e 246 de relacoes-sociais.md passam a remeter ao Resistir. O texto final do lado A está no CONFLITO·CORTEJO do 1d (quatro trocas: fórmula, parágrafo seguinte, frase final da Vontade presa, Folha de referência).
- Origem: conversa do autor, 03/10, veterana-1d (decisão 4); confirmada em 04/10/2026
- Estado: no ar (aplicada em 2ab7da2e, 1e r6) na rodada 6. SUBSTITUI a D-015 e o item 5 da D-001. A C-072 ("o intervalo do cortejo não é uma ação") fica substituída. O `vontadePresa` não muda (a Vontade presa continua somando de um intervalo para o outro, sem teto).

### D-018 · Régua de Duração das Proezas: publicar no capítulo das Proezas [tags: proeza, duracao, regua, resistir]
- Data: 2026-10-04
- Decisão: publicar no capítulo das Proezas a régua de Duração das Proezas (`escalasProeza.parametros.duracao`, regras.json).
- Origem: conversa do autor, 04/10/2026
- Estado: no ar (aplicada em 0aca9c99, 1e r8, antes da rodada 11 prevista). Relacionada à D-014 (o "um grau a menos" do efeito mental de Proeza usa essa régua) e ao B·RESISTIR-PROEZA do 1d.

### D-019 · Manobra: o modelo novo (agarrar, manter, dano, estados) [tags: manobra, agarrar, combate, imobilizado]
- Data: 2026-10-03
- Decisão (decisões 20 a 27 do 1d, resumo da tabela): 20. Agarrar é jogada de ataque contra a Defesa de agarrão passiva; não existe Rajada de agarrão. 21. Manter o agarrão: a cada 6 Ticks; superou, igual, abaixo. 22. Dano do agarrão: 2 x Força + Centelha, Impacto, +1d6 por Margem; a Absorção conta. 23. O agarrado não age; Defesas e penalidades do agarrão. 24. Pegada de Ferro: +3 na jogada de quem controla (sem "+3 por Margem"). 25. Três estados: Preso, Agarrado, Imobilizado. 26. Deslocamento durante o agarrão: só descrição. 27. Empurrão (1 m + 1 m por Margem) e levantar-se (Velocidade 3). Acréscimos do autor de 03/10 (da D-013), absorvidos: errar a primeira tentativa de agarrar é um erro comum de ataque, e a inversão de controle só vale com o agarrão já formado; uma Proeza pode transformar um soco que acerta em agarrão.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 3dc09c71, 1e r5) (as respostas do autor sobre Imobilizado e sobre as Técnicas do Agarrão do Urso vieram: D-043 e D-045). SUBSTITUI a D-013. O ITEM 23 foi PARCIALMENTE substituído pela D-081 (corrigida em 10/10/2026), em duas partes só: (1) o "−2 contra quem ataca de fora" vira Esquiva −8 e Bloqueio −4, só contra quem está de fora; (2) o Imobilizado, que na tabela do 1e r5 era Defesa −4, passa a ter as Defesas zeradas. **Continua valendo, no item 23: o agarrado não age, não rola, e só se solta quando quem controla erra** (nada de jogada, Tick ou custo novo para o agarrado), e entre os dois do agarrão não há penalidade de ataque nem de Defesa. Os demais itens seguem.
- **Item 26 mudado pela D-333** (item 024, 05/11/2026): quem mantém o agarrão se desloca com a presa à metade do Deslocamento de Batalha, se ela couber no peso que arrasta, sem teste de escape novo.

### D-020 · Artes de mente sem projétil: Influência + Habilidade social [tags: arte, mente, social, defesa]
- Data: 2026-10-03
- Decisão (decisão 10 do 1d): Artes de mente sem projétil rolam Influência + Habilidade social do Efeito, contra a Defesa que o Efeito nomeia (17 Efeitos de controle mental); com projétil, Percepção + Acerto Arcano contra a Defesa Mental. A Habilidade social de cada um dos 17 Efeitos e o ajuste da ficha de Bram são "escolha da Veterana" (o autor aceitou).
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 0aca9c99 e 189ddfcb, 1e r8) na rodada 8 (a linha de Artes de Bram espera o veterana-1e).

### D-021 · Sustentado de Duração 1: só presença, 6 Ticks [tags: arte, sustentado, duracao]
- Data: 2026-10-03
- Decisão (decisão 11 do 1d): o Sustentado de Duração 1 vale só enquanto o conjurador mantém a presença, 6 Ticks, e fere quem estiver nela no fim.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 0aca9c99, 1e r8) na rodada 8

### D-022 · Chão Traiçoeiro [tags: arte, chao, deslocamento]
- Data: 2026-10-03
- Decisão (decisão 12 do 1d): grau x 5 para quem corre, cavalga ou luta; a metade (para cima) para quem só anda.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 5e32204d, 1e r9) na rodada 9

### D-023 · Efeitos com Ataque e uma linha de Dificuldade: frase geral [tags: arte, efeitos, dificuldade]
- Data: 2026-10-03
- Decisão (decisão 13 do 1d): frase geral nas Artes dizendo como se lê a Dificuldade dos Efeitos que têm Ataque.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 0aca9c99, 1e r8) na rodada 8

### D-024 · Quatro regras sociais: Ameaça, Chantagem, Ruptura, Rumor [tags: social, ameaca, chantagem, ruptura, rumor]
- Data: 2026-10-03
- Decisão (decisão 28 do 1d): as quatro regras entram no Cap. X; as menções soltas remetem a elas.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 2ab7da2e, 1e r6) na rodada 6

### D-025 · Controle percebido: linha na tabela de atos [tags: social, controle, ressentimento]
- Data: 2026-10-03
- Decisão (decisão 29 do 1d): linha nova na tabela de atos, "Ter sido controlado e perceber | -2"; a "inimizade" vira "ressentimento".
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 2ab7da2e, 1e r6)

### D-026 · Interrogar fica como decidido [tags: social, interrogar]
- Data: 2026-10-03
- Decisão (decisão 30 do 1d): Influência + Interrogatório contra a Defesa Social; alcance pela relação; o prisioneiro hostil só fala sob tortura (Convicção), por ato ou diante de um interrogador muito forte.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 2ab7da2e, 1e r6) na rodada 6

### D-027 · Traços do Antecedente descontam na régua pela metade, para baixo [tags: antecedente, regua, reputacao, contato, posicao, refugio]
- Data: 2026-10-03
- Decisão (decisão 31 do 1d): Reputação, Contato, Posição e Refúgio entram na régua pela metade, para baixo; vale a metade do maior traço; só o nível 6 chega a 3 passos. Sem "teto de +6" nem "+3" soltos.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em eaca41a0, 1d r1) na rodada 1. REVISA em parte A-004 ("Nível N tira N dos 3 passos") e A-005 ("mantém o teto de +6"), que estão no ar. Não substitui A-003 (o Antecedente mexe no ponto de partida da régua).

### D-028 · Máximo de cada Atributo vem da raça e vale na criação [tags: raca, atributo, criacao]
- Data: 2026-10-03
- Decisão (decisão 32 do 1d): o máximo racial de Atributo vale já na criação (elfo com Destreza 7 sem gastar o pico). Escrito em Atributos, em Centelha e em Criação.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em eaca41a0, 1d r1) na rodada 1 (a rodada 10 só confere o exemplo)

### D-029 · Elfo e Meio-Elfo: o texto da Resiliência Mental fica [tags: raca, elfo, resiliencia]
- Data: 2026-10-03
- Decisão (decisão 33 do 1d): o texto da Resiliência Mental fica como está; só a Aparência muda (A·ELFO). Portes: Anão, Meio-Elfo, Meio-Orc e Orc são Médio.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em eaca41a0, 1d r1) na rodada 1

### D-030 · Números da Quebra-Muralhas (D43) e da Esquiva Impossível (D49) [tags: proeza, d43, d49]
- Data: 2026-10-03
- Decisão (decisão 34 do 1d): valem os números da Veterana (D43: linhas 35 e 40 do Romper e a trilha de Bônus por nível; D49: Esquiva Impossível +6).
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 8704232a, 1e r11) na rodada 11

### D-031 · Engenharia é ofício de obra; só pedra é Alvenaria [tags: oficio, engenharia, alvenaria]
- Data: 2026-10-03
- Decisão (decisão 35 do 1d): Engenharia é ofício de obra (muralha, ponte, comporta); o que é só pedra (casa, torre) é Alvenaria.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 028213ac, 1e r7 parte 1) na rodada 7

### D-032 · Técnicas das fichas de exemplo: a contagem ao que existe no catálogo [tags: exemplos, tecnicas, xp]
- Data: 2026-10-03
- Decisão (decisão 36 do 1d): totais de XP dos exemplos: Kael 1065, Sora 1323, Veil 1864, Bram 1726 (o do Bram supõe cinco Artes no nível 5, que o teto da D-006 proíbe com Centelha 1: B·BRAM-TETO, espera o veterana-1e). Nota do 1d: três Técnicas das fichas pedem como pré-requisito uma Técnica que a ficha não tem (B·REQUER-EXEMPLOS).
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: substituída pela D-059 (exemplos de criação) e, no Bram, pela D-044

### D-033 · Rajada: a penalidade cresce golpe a golpe [tags: rajada, combate, defesa]
- Data: 2026-10-03
- Decisão (decisão 37 do 1d): 1º golpe sem penalidade, 2º a -1d6, 3º a -2d6; a Defesa cai 2 por golpe; a frase da Guarda sob pressão concorda.
- Origem: conversa do autor, 03/10, veterana-1d
- Estado: no ar (aplicada em 3dc09c71, 1e r5) na rodada 5. Conferir contra C-046 (múltiplos ataques só pelas regras escritas), C-047 e C-048 antes de despachar.

### Respostas do autor que chegam no veterana-1e (NÃO aplicar antes)

Imobilizado, Bram, Técnicas do Agarrão do Urso, Energia Espiritual, Vida 1, Mago de Batalha e moinho. A Veterana está montando o `veterana-1e.md`. Chegaram no 1e em 04/10 e estão registradas abaixo (D-042 a D-052). Sem registro de texto aqui por isso.

### D-034 · Decisões da Missão 1c aplicadas pelo 1d, sem texto verbatim no registro [tags: veterana, 1c, longa, iniciativa]
- Data: 2026-10-04
- Decisão: o veterana-1c aplicou 25 decisões do autor dadas na Missão 1c, e o 1d as herda ("decisão herdada", "decisão N da 1c"). O registro não tem o texto verbatim delas. As que as rodadas 1 a 3 aplicam: Longa a 3 por dado (o site e a memória do Arquiteto dizem 3,5), Especialidade +2 por nível na Longa, o Mestre escolhe entre Longa e Acumulada, a Longa gera Margem e ferimento/Desgaste só entram se durarem o intervalo inteiro, Iniciativa sem Centelha, Acelerar 10% não vale abaixo de 0 nem na linha "por dia".
- Origem: veterana-1c.md (Missão 1c, 03/10/2026) e veterana-1d.md
- Estado: no ar (Longa a 3 por dado em 61bf02fe, 1d r3; o bloco gerado de Ganhar a vida segue a 3,5, pendência G77). Longa a 3 por dado CONFIRMADA pelo autor em 04/10/2026: decisão dele de 02/10, reconfirmada em 03/10, com os efeitos aceitos (espada Comum do oficial em 11 dias, cota de malha em 14 semanas, Lamelar fechada ao oficial). Substitui a regra de 3,5 por dado (memória do Arquiteto, site de hoje). Antes de mexer em código que lê a média, a Executora me avisa. As demais decisões da 1c seguem sem verbatim.

### D-035 · O mago de Centelha mínima se destaca pela amplitude, não pela profundidade [tags: arte, teto, arquetipo, arcano, bram]
- Data: 2026-10-04
- Decisão: "arcano.astro:63, o arquétipo do mago de Centelha mínima: reescrever. O mago de pouca Centelha se destaca pela AMPLITUDE (muitas Artes, rituais, preparo), e não pela profundidade, porque o teto do nível de Arte é Centelha + 2 (Centelha 0 chega ao nível 2; Centelha 1, ao 3). Tire a promessa de Artes "tão fundas quanto as de um grande herói". Bram já foi resolvido do mesmo jeito (Artes no nível 3, total 1401), e isso chega no veterana-1e.md."
- Origem: conversa do autor, 04/10/2026
- Estado: no ar (aplicada em 2aa30250, antes da 1d r1) (commit pequeno antes da rodada 1 do veterana-1d). Consequência direta da D-006. O Bram (Artes no nível 3, total 1401) chega no veterana-1e; não aplicar antes.

### D-036 · K5a: as faixas de Vida arredondam a porcentagem para baixo [tags: vida, ferimentos, k5a]
- Data: 2026-10-04
- Decisão: "K5a (faixas de Vida): opção B. O texto passa a dizer o que o código já faz: 'arredonde a porcentagem para baixo'. Nenhum código muda."
- Origem: conversa do autor, 04/10/2026
- Estado: no ar (aplicada em 7ab6c733) (Executora, texto de Vida/ferimentos). Código (regras.json ferimentos, mesa-core.ts) intocado.

### D-037 · Morrendo vira só um marcador [tags: condicoes, morrendo, sangrando, tratar]
- Data: 2026-10-04
- Decisão: "Condição Morrendo (condicoes.json:181): opção A. Vira só um marcador ('0 PV ou menos, entre a vida e a morte; ver Tratar'). Tire o porSeisTicks; a perda de PV fica só na condição Sangrando."
- Origem: conversa do autor, 04/10/2026
- Estado: no ar (aplicada em d3ad7ca7) (Executora). Se código ou teste ler o porSeisTicks de Morrendo, parar e avisar o Arquiteto antes.

### D-038 · O mortal-tocado se destaca pela amplitude, não pela profundidade [tags: arte, teto, arquetipo, criacao, d-035]
- Data: 2026-10-04
- Decisão: "criacao-de-personagem.md:149 (mortal-tocado): reescrever como o arcano.astro:63. O mortal-tocado se destaca pela amplitude, e não pela profundidade (D-035). O Bram (:153) continua esperando o veterana-1e."
- Origem: conversa do autor, 04/10/2026
- Estado: no ar (aplicada em 5df8c7d5) (Executora). Estende a D-035 e a D-006. O Bram não se toca.

### D-039 · Arquivos sem dono: AGENTS.md, .agents/, inventario-limites.md, comerciante.md [tags: repositorio, agents, codex]
- Data: 2026-10-04
- Decisão: "AGENTS.md e .agents/: troque o AGENTS.md por duas linhas que mandam ler o CLAUDE.md, ponha o AGENTS.md no .gitignore e apague as cópias de .agents/. O autor usa o ChatGPT desktop com acesso às pastas, e ele pode ler esse arquivo. Commite o docs/calibracao/discussao/inventario-limites.md e o .claude/commands/comerciante.md onde estão."
- Origem: conversa do autor, 04/10/2026
- Estado: aplicada pelo Arquiteto em 04/10/2026.

### D-040 · Limite de criação: não existe limite próprio, e o "pico" deixa de existir [tags: criacao, limite, pico, ficha, atributo]
- Data: 2026-10-04
- Decisão: "Limite de criação (nova regra, substitui 'Atributo máximo 5, Habilidade máxima 4, com um pico de Atributo em 6 e um de Habilidade em 5'): Na criação não existe limite próprio. Valem os máximos normais da ficha: quase tudo vai até 6, e alguns traços vão até 12 (Força de Vontade, Aparência). Depois entram os ajustes raciais, para cima ou para baixo (o Atributo racial chega a 7 com +1, ou fica em 5 com −1). O 'pico' deixa de existir. A ficha fica toda desbloqueada, sem modo de criação limitante. Ajuste o texto da Criação (Passo a passo e Limites na criação) e tudo o que citar o pico ou o teto 5/4: capítulos, regras.json, glossário, e os pontos do 1d e do 1e que falam em 'pico' (o RACIAL-7, por exemplo). Confira se os quatro exemplos de criação continuam válidos."
- Origem: conversa do autor, 04/10/2026
- Estado: no ar (aplicada em 58b22ce4, antes da rodada 4) (commit próprio da Executora, antes da rodada 4). SUBSTITUI as regras anteriores de teto de criação 5/4 com pico (regras.json picoAtributo, picoHabilidade, picoQuantidade, notaPico). Consistente com a D-028 (máximo racial vale já na criação). Se código ou teste ler esses campos, parar e avisar o Arquiteto antes de mudar.

### D-041 · As "38 criaturas com ataques a corrigir": item cancelado [tags: bestiario, ataques, b14, pendencias]
- Data: 2026-10-04
- Decisão: "As '38 criaturas com ataques a corrigir' (item 3 da rodada de pendências): ninguém sabe de onde veio a lista. Cancele o item. A correção de ataques entra na revisão das criaturas da B14, que já prevê 'garras ou presas em criaturas sem braços ou presas'."
- Origem: conversa do autor, 04/10/2026
- Estado: item 3 da rodada de pendências CANCELADO; a correção de ataques fica dentro da B14.

### Decisões 38 a 48 do veterana-1e (respostas do autor entregues em 04/10/2026)

Origem de todas: "conversa do autor, 03/10 e 04/10, veterana-1e" (numeração do 1e, depois das 37 do 1d). Tabela do 1e: `tmp/veterana/veterana-1e.md`, "Decisões 38 a 48". O 1e foi conferido contra o deploy 03d5c00.

### D-042 · Cortejo fechado: vale a decisão 4 (D-017) [tags: cortejo, resistir, veterana-1e]
- Data: 2026-10-04
- Decisão (decisão 38 do 1e): CONFLITO·CORTEJO fechado: vale a decisão 4 (teto 4 por intervalo do cortejo).
- Estado: no ar (aplicada em 2ab7da2e, 1e r6) na rodada 6. Idêntica à D-017.

### D-043 · Imobilizado [tags: imobilizado, manobra, escapismo, agarrar]
- Data: 2026-10-04
- Decisão (decisão 39 do 1e): Imobilizado não age, nem com Firula; a penalidade grande só vale sem agarrão; a ordem dos estados é Preso, Agarrado, Imobilizado.
- Estado: no ar (aplicada em 3dc09c71, 1e r5, e 8704232a, 1e r11) nas rodadas 5 (ESCAPISMO-CAT, MANOBRA, ESCAPISMO, RAJADA) e 11. Complementa a D-019.

### D-044 · Bram: Artes no nível 3, total 1401 [tags: bram, arte, teto, criacao]
- Data: 2026-10-04
- Decisão (decisão 40 do 1e): Bram com as Artes no nível 3, total 1401. Já adiantada pelo autor na D-035.
- Estado: a implementar na rodada 10 (ART-26, BRAM). Aplica a D-006 e a D-035. **Substituída pela D-524 (08/12/2026, T158 e T161) no total e nas Artes: o Bram passa a Centelha 2 e fecha em 1551, com cinco Artes no nível 4 e duas no 3.**

### D-045 · Prensa Crescente, Esmagar nos Braços e Abraço do Titã vão para a calibração [tags: proezas, tecnicas, calibracao, agarrao]
- Data: 2026-10-04
- Decisão (decisão 41 do 1e): as três Técnicas do Agarrão do Urso saem do texto de A·a4-1 e vão para a calibração das Proezas (D54, D55, D56).
- Estado: no ar (aplicada em 8704232a, 1e r11, só o texto de a4-1) na rodada 11 (só o texto de a4-1); as três não se tocam.

### D-046 · Régua de Duração das Proezas publicada no capítulo das Proezas [tags: proezas, duracao, regua]
- Data: 2026-10-04
- Decisão (decisão 42 do 1e): a régua de Duração das Proezas (escalasProeza.parametros.duracao) é publicada no capítulo das Proezas; a Proeza Resistir mental usa essa régua. É a decisão que o autor deu em 04/10 e o despacho anterior marcava para a rodada 11.
- Estado: no ar (aplicada em 0aca9c99, 1e r8) na rodada 8 (DURACAO-PROEZA antes de RESISTIR-MENTE) e na calibração.

### D-047 · Exemplos de criação: trocar as Técnicas sem pré-requisito, mantendo o XP [tags: criacao, exemplos, tecnicas, requer]
- Data: 2026-10-04
- Decisão (decisão 43 do 1e, corrigida pelo autor em 04/10): só entra Técnica SEM pré-requisito nenhum. "Se não houver equivalente, entra outra ou fica sem, e o XP é recalculado, seja qual for o total. Não some a Técnica de nível 1 que a nova pediria." Os totais "1075, 1333, 1874" que o despacho anterior citou foram erro de repasse, NÃO valem.
- Estado: regra geral C15a no ar (bf8bf608); a troca das três Técnicas ficou com a D-059 (fichas só no fim da revisão, D-053). Era: só a troca das três Técnicas (Encontrão Relâmpago, Comando Inspirador, Investida Devastadora) e o recálculo do XP. Ver D-053: o resto das fichas de exemplo não entra em rodada.
- **Nota (15/11/2026, D-374, T2 do autor):** a C15a fica como regra do preço ("Preço: fica a C15a"), e a frase que a contradizia sai do `xp.tecnica.nota`.

### D-048 · Manobra: as três leituras ficam [tags: manobra, agarrar, empate, derrubar]
- Data: 2026-10-04
- Decisão (decisão 44 do 1e): as três leituras da Manobra ficam (empate, Derrubar e Empurrar, primeiro acerto). Confirmação do autor em 04/10: "manter o agarrão é a ação de quem controla, rolada no Tick do Golpe" é a regra que o autor deu.
- Estado: no ar (aplicada em 3dc09c71, 1e r5) na rodada 5 (MANOBRA). Complementa a D-019.

### D-049 · Energia Espiritual fica como está, sem número [tags: energia-espiritual, meditacao, mana]
- Data: 2026-10-04
- Decisão (decisão 45 do 1e): a Energia Espiritual fica como está, sem número; sai a remissão de A·ART-41.
- Estado: no ar (aplicada em 0aca9c99, 1e r8) na rodada 8 (MEDITACAO, ART-41).

### D-050 · Vida 1 no catálogo [tags: vida, catalogo, arte, desgaste]
- Data: 2026-10-04
- Decisão (decisão 46 do 1e): Vida 1 no catálogo: "aliviar o cansaço: tira uma penalidade de Desgaste".
- Estado: no ar (aplicada em 5e32204d, 1e r9) na rodada 9 (VIDA-1).

### D-051 · Mago de Batalha: Fogo nível 4 [tags: bestiario, mago-de-batalha, b14]
- Data: 2026-10-04
- Decisão (decisão 47 do 1e): Mago de Batalha com Fogo no nível 4; nota de revisão na B14 (Parte C do 1e).
- Estado: a implementar com a revisão das criaturas (B14), fora da Parte A.

### D-052 · Moinho passa para Engenharia na tabela de obras [tags: oficio, engenharia, moinho, longa]
- Data: 2026-10-04
- Decisão (decisão 48 do 1e): o moinho passa para Engenharia na tabela de obras. Resposta do autor em 04/10: "o Requisito 3 fica".
- Estado: no ar (aplicada em 028213ac, 1e r7 parte 1) na rodada 7 (ENGENHARIA, MOINHO, T3b, LONGA-2).

### D-053 · Fichas de exemplo: só direcionamento, revisão ao fim do sistema [tags: criacao, exemplos, kael, sora, veil, bram]
- Data: 2026-10-04
- Decisao: "as fichas de exemplo (Kael, Sora, Veil, Bram) sao so um direcionamento. Depois desta correcao, nao gaste mais rodada nelas. Ficam como estiverem ate o fim da revisao do sistema, quando o autor volta a elas. Registre como pendencia (revisar as fichas de exemplo ao fim) e, se algum ponto do 1e mexer nelas alem disso, pule e anote."
- Origem: conversa do autor, 04/10/2026
- Estado: em vigor. Vale na rodada 10: so a troca das Tecnicas da D-047; os demais pontos sobre as fichas (totais de XP, Bram em 1401, contagens) sao pulados e anotados. Pendencia "revisar as fichas de exemplo ao fim" no Pendencias.md (pasta docs/pendencias). **Substituída em parte pela D-524 (08/12/2026, T157): o autor voltou às fichas e mandou refazer as quatro agora; a D-053 deixa de valer para elas.**
- Item 134 de `99-sem-decisao.md` (05/11/2026): o exemplo de Bram fica congelado até o recálculo do orçamento (R54, pendência D19).
- Teto do Veil (06/11/2026, D-352): a nota "o teto de criação é Centelha 3" (`criacao-de-personagem.md`, Veil) contradiz a D-055, e fica como está até o fim da revisão, por esta decisão.

### Respostas do autor às 12 dúvidas do veterana-1e (04/10/2026)

Origem de todas: "conversa do autor, 04/10/2026, respostas às 12 dúvidas da entrega final do veterana-1e". A dúvida e a letra escolhida vão em cada entrada.

### D-054 · Regra geral: o Grid fica congelado; o livro manda e o Grid se ajusta depois [tags: grid, congelado, pendencias, regra-geral]
- Data: 2026-10-04
- Decisão: "O Grid fica congelado. Nada no Grid muda até fecharmos todas as regras, Proezas, magias, criaturas etc. Toda divergência entre livro e Grid vai para uma lista única de pendências do Grid (crie, se não existir). O livro manda; o Grid se ajusta depois, numa passada só."
- Origem: regra geral nova do autor, 04/10/2026. Cobre a dúvida 11 (ART-35, ART-33, ART-11, ART-36 e ART-42 entram na lista).
- Estado: em vigor. Lista única: docs/pendencias/N-grid-pendencias.md. Vale para toda rodada daqui em diante: o que tocar o Grid se aplica só fora dele e se anota na lista.
- **Exceção escrita pela L17** (autor, 06/11/2026; D-354): as duas frases do Correndo no Grid ("até a sua próxima ação começar", em `combate-tempo.ts` e `grid.astro`) e o comentário do `mesa-core.ts` (Retardado e Acelerado ±1) entram num commit só, por serem texto, sem número do motor. O resto do N23 fica para a passada única do Grid.

- Nota de 02/12/2026 (T53, D-423): o Grid só será refeito no site em Rust, junto com o resto; o Grid do site atual não é remontado.

### D-055 · Dúvida 1 (A): o teto 3 da Centelha cai na criação [tags: criacao, centelha, teto, mestre]
- Data: 2026-10-04
- Decisão: "Cai. A ficha básica não tem restrição; quem informa as restrições da campanha aos jogadores é o Mestre. Deixe isso dito no texto da Criação."
- Origem: conversa do autor, 04/10/2026, dúvida 1, opção A
- Estado: no ar (aplicada em bd041499, r12). Estende a D-040 (sem limite próprio na criação).

### D-056 · Dúvida 2 (A): cai o teto 3 de Recursos e Artefato nos Antecedentes [tags: antecedentes, recursos, artefato, teto, ficha]
- Data: 2026-10-04
- Decisão: "Cai o campo 'tetoCriacao', o aviso da ficha (ficha-engine.ts:2410-2418) e os três trechos do texto. Mesmo princípio da 1: quem limita é o Mestre."
- Origem: conversa do autor, 04/10/2026, dúvida 2, opção A
- Estado: no ar (aplicada em bd041499, r12). Estende a D-040.

### D-057 · Dúvida 3: Desarmado vira duas armas, Punhos e Chutes [tags: desarmado, punhos, chutes, armas, defesa, k4a]
- Data: 2026-10-04
- Decisão: "A linha 'Desarmado' é substituída por duas armas. Punhos: arma leve (Velocidade 5), P 0 / G 1 / R 4. Acerto +1, Defesa +1, dano 1d6−2 + Força. Chutes: arma média (Velocidade 6), P 1 / G 1 / R 3. Acerto +0, Defesa −1, dano 1d6 + Força. Defesa: o jogador escolhe com que arma defende (pernas, mãos, objeto ou arma que tenha nas mãos). Pode chutar e depois defender com as mãos, ou o contrário. Defender com as pernas é mais difícil (o −1). Mão nua contra arma cortante ou perfurante: não defende. Se tentar, toma o dano inteiro mesmo com a defesa bem-sucedida. Contra contundente e contra ataque desarmado, defende normalmente."
- Origem: conversa do autor, 04/10/2026, dúvida 3 (resposta livre, nem A nem B nem C)
- Estado: no ar (aplicada em 2dc330a2, r13; os Chutes como arma foram substituídos pela D-067 na rodada 14), DEPOIS do relato das três conferências que o autor pediu (as outras armas somam Força ao dano; o livro já tem regra de escolher com que arma defender; existe esquiva separada da defesa com arma). SUBSTITUI a C-029 (+1/+1) e o +0/+0 do 1e (K4a, item e). A Proeza "punho como arma média" da C-029 continua a implementar à parte. A mesa lê armas.json: aplicar só fora do Grid e anotar a pendência. Complementada pela D-065 (05/10/2026): ids, lâmina contra qualquer parte do corpo e escolha da arma no Bloqueio. O P/G/R dos Punhos (P 0 / G 1 / R 4) foi SUBSTITUÍDO pela D-082 (10/10/2026): 1/1/3. A frase "Mão nua contra arma cortante ou perfurante: não defende... Contra contundente e contra ataque desarmado, defende normalmente" foi SUBSTITUÍDA pela D-088 (10/10/2026, decisão final do autor): a mão nua não bloqueia o dano de nenhuma arma (cortante, perfurante ou contundente), só tira a Margem; contra ataque desarmado o Bloqueio com as mãos continua parando tudo.

### D-058 · Dúvida 4 (C): Ganhar a vida fica como está até decidir o modelo de economia [tags: economia, renda, servicos, modelo]
- Data: 2026-10-04
- Decisão: "Fica como está até decidir o modelo de economia."
- Origem: conversa do autor, 04/10/2026, dúvida 4, opção C
- Estado: **atualizada em 26/11/2026 pela D-386** (o modelo foi decidido: Forma 1). Antes: em vigor; a parte 2 da rodada 7 (SERVICOS, REQUISITO-FAIXA, RENDA-1, GANHO-BRUTO, TETO) ficava segurada. Consistente com a D-010 e a D-011.

### D-386 · Modelo de economia: Forma 1, o pacote da Veterana só em Ganhar a vida; Serviços congelado [tags: economia, renda, servicos, ganhar-a-vida, longa, d-034, d-058, t23]
- Data: 2026-11-26
- Decisão (coordenador, por delegação do autor, T22; `DECISOES-AUTOR.md`, T23, resposta 087): o pacote da Veterana (`veterana-1e.md`, linhas 374 a 439) só em Ganhar a vida, a Forma 1 da proposta. Base dita pelo autor em 02/10/2026, na conversa das regras (uma das decisões da 1c que a D-034 diz ficarem sem verbatim): "Com a Longa a 3 por dado, a tabela de Serviços não muda: só os valores por ponto de 'Ganhar a vida' são reajustados."
- Muda (e só isto): a média a 3 por dado (D-034) no cálculo de Ganhar a vida; o valor por ponto de Dificuldade 26 / 47 / 96 pc (faixas de Dificuldade 4, 7 e 11); o Requisito de Habilidade 1 / 3 / 5 nas faixas; o 20 fixo de `salario_x20` vira V4 (26), para o Oficial seguir em 130 (sem isso voltam 18 mercadorias e 4 pacotes); a tabela do capítulo (média 9 / 14 / 18, ganho 130 / 330 / 670 iguais aos de hoje, Livre por semana 12 / 22 / 35, Requisito, valor por ponto), as frases RENDA-1 e GANHO-BRUTO e a sugestão ao Mestre (D-087).
- Não muda, byte a byte: custo-de-vida, mercadorias, montarias-veiculos, pacotes-equipamento, recompensas, servicos e viagens, e a curva por soma, as tarifas, as aulas, os criados e os tetos (100 / 300 / 1.000 / sem teto, em bruto). A curva por soma e as tarifas saem de uma tabela publicada fixa (`RENDA_PUBLICADA`, em `lore/economia/v2/base.py`), travada por `scripts/test-economia-servicos-congelados.mjs`.
- Forma 2 (o pacote da Veterana inteiro: 11 serviços, 5 aulas, 1 recompensa, até −20%) fica como passo seguinte possível, sem data. O TETO em Livre (Aldeia 12, Vila 22, Cidade 35, da Veterana) NÃO se aplica: é mudança de efeito (com 100 de teto bruto a Aldeia limita até o oficial; com 12 em Livre ele rende inteiro), pendência.
- Origem: `../tmp/arquiteto/economia/proposta.md` e `conta-media3.md`; `../tmp/ponte/para-arquiteto/lidas/087-regras.md`.
- Estado: aplicada no ramo `economia-longa3` (7ed7c327); no ar com o merge dele.
- Nota (01/12/2026): confirmada pelo autor (T45, D-414).

### D-387 · G72: o Atributo de cada Habilidade secundária sai da descrição da ação, sem campo no dado [tags: habilidades-secundarias, atributo, g72, varredura]
- Data: 2026-11-26
- Decisão (registro da varredura, a partir do texto publicado com PROCEDE): "As Secundárias não trazem o parêntese da inclinação: o Atributo sai da descrição da ação, como em Quem escolhe o par" (`src/content/chapters/habilidades-secundarias.md:21`, revisão de textos, `f70f4482`, 17/11/2026). `habilidades-secundarias.json` não tem campo de Atributo.
- Contexto: a pendência G72 perguntava qual Atributo sugerir para cada Habilidade secundária (C-023 (a), "registrar sem resolver"); o texto publicado a responde, e não havia D- própria. Reversível: se o autor quiser o campo de Atributo, é decisão nova.
- Origem: `G-acoes-sistema.md` (G72) e a varredura de 26/11/2026 (relatório do coordenador 097 a 101).
- Estado: no ar (texto publicado); registrada em 26/11/2026.

### D-388 · L26: o dado é rolado na mão pelos jogadores e pelo mestre, e o que chega ao Grid é o total [tags: grid, dado, rolada, l26, varredura]
- Data: 2026-11-26
- Decisão (autor, "DECIDIDO PELO HUMANO em 12/09/2026", registrada na varredura, com a linha do tema): "o dado é rolado pelos jogadores e pelo mestre, e o que chega ao Grid é o TOTAL" (`docs/pendencias/L-simulacao-simultaneo.md:1107-1111`). Recusa as duas formas que o Arquiteto pôs na mesa: a folha aceitando as faces (o mecanismo `roladaManual` deixa de ser a direção) e o site rolando com a mesa confirmando. O dado na mão fica, e somar é da mesa.
- Contexto: a pergunta 2 do item (a frequência do efeito de chão) era medição da segunda bateria, que não acontece (`ESTADO.md:1125`). O resíduo "quem digita o total" fica no L29, para a fase 5 (a experiência do jogador).
- Origem: `docs/pendencias/L-simulacao-simultaneo.md` (L26), conversa do autor de 12/09/2026.
- Estado: decidida pelo autor em 12/09/2026; registrada em 26/11/2026 (o registro de decisões não a tinha).

### D-389 · L71: o modelo de voz corrompido fica com o prazo, e a troca do Worker não se faz [tags: voz, grid, prazo, l71, varredura]
- Data: 2026-11-26
- Decisão (autor, "DECIDIDO PELO HUMANO EM 11/09/2026", registrada na varredura, com a linha do tema): "fica a (a), o prazo, e a (b) NÃO se faz" (`docs/pendencias/L-simulacao-simultaneo.md:3734-3737`). O prazo (`src/lib/comando-voz.ts`, `prazoMs ?? 20_000`) já está construído e provado ao vivo contra um `model.tar.gz` corrompido; trocar o Worker vendorizado é trabalho de outra ordem. O contra aceito: o prazo não distingue modelo corrompido de rede lenta, e o caminho de conserto, se isso aparecer na bancada dele, é a (b).
- Contexto: o registro de decisões não tinha entrada sobre voz; a decisão só constava no tema L. O item fica fechado quanto à decisão.
- Origem: `docs/pendencias/L-simulacao-simultaneo.md` (L71), conversa do autor de 11/09/2026.
- Estado: decidida pelo autor em 11/09/2026; registrada em 26/11/2026.

### D-390 · C-72: o "como define o Atributo" fica escrito uma vez, com link, e não nos 24 verbetes [tags: habilidades, atributo, editorial, c-72, varredura]
- Data: 2026-11-26
- Decisão (decisão editorial do coordenador, pela regra do autor para a revisão de textos (12/11/2026, paráfrase e não citação literal: as incoerências se resolvem pela solução recomendada e ficam anotadas para ele revisar no fim); reversível): a regra "o como define o Atributo" está escrita uma vez, com link (`src/content/chapters/habilidades.md:24`: "você diz **como** está fazendo, e o **como** define o Atributo. A regra inteira está em Quem escolhe o par"). Repeti-la nos 24 verbetes não acrescenta nada; fica como está.
- Contexto: o conserto C-72 do jogador novo foi recusado pela Executora por ser edição grande sem ganho; não havia decisão do autor.
- Origem: a varredura de 26/11/2026 (`itens-OUTRAS1.md` da varredura; `jogador-novo-consertos.md:1019`). A regra de 12/11/2026 não tem D- própria no registro (conferido por palavra-chave: "solução recomendada", "revisar no fim", "revisão de textos"); está aplicada em `tmp/revisao-textos/contradicoes.md` (o cabeçalho dá a ordem de autoridade e o status SEM DECISÃO ANTERIOR, e o caso do Preparo cita a conferência do glossário de 12/11/2026) e o autor revisou as escolhas feitas por ela na T11 (24/11/2026).
- Estado: registrada em 26/11/2026; nada a aplicar.

### D-391 · G25: a peça de dois ofícios vale a linha da tabela com o Acúmulo inteiro [tags: acoes, oficios, mestre, g25, d-087, varredura]
- Data: 2026-11-26
- Decisão (coordenador, decidido pelo coordenador por delegação (o autor mandou, na revisão econômica, "trazer soluções prontas e só perguntar ao usuário sobre fatos do sistema, não decisões de design"); reversível): "Peça de dois ofícios (a lança com cabeça de ferro e haste de madeira; o navio, Carpintaria e Alvenaria): vale a linha da tabela com o Acúmulo dela inteiro, cada ofício trabalha na sua parte, e o Requisito é o de quem faz a parte. O Mestre divide o Acúmulo entre as partes pelo que cada uma pesa." A frase está em o `mestre.md` da varredura de 26/11/2026 (`tmp/arquiteto/varredura-26-11/mestre.md`).
- Contexto: o arco e a besta já passaram a um ofício só (`acoes-oficio-e-mundo.md:181`); resta "Navio de guerra, catedral" com "Carpintaria, Alvenaria" (`:208`). Caso de borda de uma linha. Caso de borda que o bom senso do Mestre resolve (D-087): no máximo uma frase no livro, com exemplo.
- Origem: `itens-G1.md` e `mestre.md` da varredura de 26/11/2026 (a frase proposta, linha de G25).
- Estado: registrada em 26/11/2026; a frase vai ao livro num lote próprio, depois da conferência do coordenador.

### D-392 · G26: o que é "arma marcial" [tags: acoes, oficios, mestre, g26, d-087, varredura]
- Data: 2026-11-26
- Decisão (coordenador, decidido pelo coordenador por delegação (o autor mandou, na revisão econômica, "trazer soluções prontas e só perguntar ao usuário sobre fatos do sistema, não decisões de design"); reversível): "Arma marcial é a arma de guerra de metal de classe média ou pesada (espada, machado, maça, martelo, picareta de guerra, a cabeça da alabarda). O que não couber, o Mestre põe na linha que mais se parece em Acúmulo." A frase está em o `mestre.md` da varredura de 26/11/2026 (`tmp/arquiteto/varredura-26-11/mestre.md`).
- Contexto: `acoes-oficio-e-mundo.md:180` é o único uso da palavra; nenhum capítulo nem `armas.json` a define; a A-034 já tratou espada, maça, martelo e picareta como a mesma linha de preço. Caso de borda que o bom senso do Mestre resolve (D-087): no máximo uma frase no livro, com exemplo.
- Origem: `itens-G1.md` e `mestre.md` da varredura de 26/11/2026 (a frase proposta, linha de G26).
- Estado: registrada em 26/11/2026; a frase vai ao livro num lote próprio, depois da conferência do coordenador.

### D-393 · G27: o machado da linha "Faca, machado, ponta de lança" [tags: acoes, oficios, mestre, g27, d-087, varredura]
- Data: 2026-11-26
- Decisão (coordenador, decidido pelo coordenador por delegação (o autor mandou, na revisão econômica, "trazer soluções prontas e só perguntar ao usuário sobre fatos do sistema, não decisões de design"); reversível): "Na linha 'Faca, machado, ponta de lança', o machado é a ferramenta de uma mão (Machadinha, Machado de Arremesso); o Machado e o Machado Pesado são armas de guerra e entram na linha da espada." A frase está em o `mestre.md` da varredura de 26/11/2026 (`tmp/arquiteto/varredura-26-11/mestre.md`).
- Contexto: `armas.json` tem Machadinha (80 pc, leve), Machado (300) e Machado Pesado (650); a linha (`acoes-oficio-e-mundo.md:177`, Req 2, Dif 4) é a do machado de ferramenta. O preço do Machado é o G39. Caso de borda que o bom senso do Mestre resolve (D-087): no máximo uma frase no livro, com exemplo.
- Origem: `itens-G1.md` e `mestre.md` da varredura de 26/11/2026 (a frase proposta, linha de G27).
- Estado: registrada em 26/11/2026; a frase vai ao livro num lote próprio, depois da conferência do coordenador.

### D-394 · G31: a cerca é obra [tags: acoes, oficios, mestre, g31, d-087, varredura]
- Data: 2026-11-26
- Decisão (coordenador, decidido pelo coordenador por delegação (o autor mandou, na revisão econômica, "trazer soluções prontas e só perguntar ao usuário sobre fatos do sistema, não decisões de design"); reversível): "A cerca de vinte metros é fixa no lugar e conta como obra. Como a linha dela já é de Dificuldade 4, o ajudante sem ofício trabalha contra 4 de qualquer modo, e a única diferença é o limite de dez por supervisor." A frase está em o `mestre.md` da varredura de 26/11/2026 (`tmp/arquiteto/varredura-26-11/mestre.md`).
- Contexto: a A-032 lista "casa, celeiro, forja, moinho, muralha, ponte, catedral"; a cerca está em `acoes-oficio-e-mundo.md:174` com Dificuldade 4, a mesma da direção. Não muda número. Caso de borda que o bom senso do Mestre resolve (D-087): no máximo uma frase no livro, com exemplo.
- Origem: `itens-G1.md` e `mestre.md` da varredura de 26/11/2026 (a frase proposta, linha de G31).
- Estado: registrada em 26/11/2026; a frase vai ao livro num lote próprio, depois da conferência do coordenador.

### D-395 · G34: "jogada estendida" vira "ação indivisível que se estende por intervalos" [tags: acoes, oficios, mestre, g34, d-087, varredura]
- Data: 2026-11-26
- Decisão (coordenador, decidido pelo coordenador por delegação (o autor mandou, na revisão econômica, "trazer soluções prontas e só perguntar ao usuário sobre fatos do sistema, não decisões de design"); reversível): trocar a frase "Numa jogada estendida, pode-se usar a média do ajudante ..." (`acoes-e-sistema.md:204`) por: "Numa ação indivisível que se estende por intervalos (a cirurgia longa, a aula), o ajudante pode usar a média dele (3 por dado, como na Longa) em vez de rolar a cada intervalo." A frase está em o `mestre.md` da varredura de 26/11/2026 (`tmp/arquiteto/varredura-26-11/mestre.md`).
- Contexto: `acoes-e-sistema.md:202-204` abre com "apoio numa jogada única, numa ação que não se divide" e o parágrafo seguinte diz "jogada estendida"; pela A-033 o divisível é da condução e da direção. Caso de borda que o bom senso do Mestre resolve (D-087): no máximo uma frase no livro, com exemplo.
- Origem: `itens-G1.md` e `mestre.md` da varredura de 26/11/2026 (a frase proposta, linha de G34).
- Estado: registrada em 26/11/2026; a frase vai ao livro num lote próprio, depois da conferência do coordenador.

### D-396 · T26 (A3): a fonte do elemento soma +1 com uma condição especial, teto +2; a estação entra por Firula [tags: artes, fonte, elemento, mana, firula, a3, t26]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 11:31): "Vamos com opção 2" (a condição especial soma +1 além da fonte comum, teto +2). (11:34): "sempre é um critério a crivo do mestre, mas que o comum é lugar sagrado, pacto, fonte muito abundante do elemento ou algum lugar que toca um plano do elemento. A estação vai entrar com alguma Firula específica e com a aprovação do Mestre." (11:35): "Recomendado" (a Firula que usa a estação, aceita pelo Mestre, vale o +1 da condição especial em vez do bônus de jogada, em conjuração rolada ou não, e não devolve Mana).
- Contexto: `regras.json` (`arcano.fonteElemental.pendencias`) guardava a pergunta "Se o desconto pode um dia passar de +1 sob alguma condição especial". Com fonte comum presente, a condição especial dá +1 a mais (total +2 sobre a Centelha); várias condições não passam de +2; sem fonte comum não vale. O +2 entra antes da multiplicação do Ritual, como o +1. `desconto` segue 1 (o da fonte comum; o Grid pode ler o campo, T21). Nada no Grid.
- Origem: T26 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; prompt 106-decisoes.
- Estado: aplicada no ramo `decisoes-t26-t28` (`regras.json` bloco `condicaoEspecial`, `/artes/regras#fonte`, a Firula em `habilidades.md`); A3 fechada. A ficha não tem seletor de fonte: virou a A36.

### D-397 · T27 (E8): no cortejo cada intervalo rende 1 + o gesto; a Firula Infeliz pode derrubar um passo [tags: social, cortejo, gesto, firula, e8, t27]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 11:42): "Recomendado" (cada intervalo rende 1 ponto mais o gesto daquele intervalo; o passo fecha quando o saldo alcança o que falta; intervalos = (Defesa parada − Ataque parado) ÷ (1 + gesto), arredondado para cima; continua um gesto por intervalo; some a conta ao contrário). (11:44): "Opção 3" (a Firula Infeliz pode deixar o saldo do passo abaixo de zero e derrubar um degrau na régua). (11:45): "Recomendado" (na queda, o passo de baixo recomeça do zero e o excesso se perde; um gesto derruba no máximo um passo).
- Contexto: a trava de um gesto por intervalo dava 3 intervalos para um passo de 15 pontos e 6 para um de 14, com gestos de +4. A conta nova é monotônica; com gestos de +1 o resultado é igual ao antigo (81 e 42 do Nêmesis ficam); o 25 (gestos de +4) passa a 19 (passos de 16, 15, 14, 13, 12 e 11 pontos: 4, 3, 3, 3, 3 e 3 intervalos). Valem o teto de vidro ±2 (a queda não passa de −2) e a posição guardada do Neutro. Nada no Grid.
- Origem: T27 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; E8 em `docs/pendencias/E-social-mental-antecedentes.md`; prompt 107-decisoes.
- Estado: aplicada no ramo `decisoes-t26-t28` (`relacoes-sociais.md`, `regras.json` `modoDevagar.nota`); E8 fechada. A fórmula do custo de Força de Vontade para segurar ficou para o autor e foi fechada pela T30 (abaixo).
- Complemento (T30, autor, 30/11/2026, 15:29, prompt 112-decisoes), sobre a palavra "gestos" em `Custo por intervalo = 1 + [ máx(0, Ataque parado + gestos − Defesa parada) ÷ 6 ]`, entre o gesto daquele intervalo, a soma dos gestos do passo até ali, ou tirar o gesto da fórmula: "Recomendado" (a leitura recomendada: é o gesto dado naquele intervalo). A fórmula passa a dizer "gesto do intervalo", no texto e no resumo de `relacoes-sociais.md`; nenhum número muda, e a Firula Infeliz só baixa a folga (o custo mínimo segue 1, pelo `máx(0, …)`). `regras.json` não repete essa fórmula.

### D-398 · T28 (A5): o Clarão Cegante fica sem teste, com a Penalidade nas ações de visão; o Cego pede recalibragem [tags: artes, clarao, cego, condicoes, a5, t28]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 11:49): "pelo visto o que temos que recalibrar é o "Cego" que dá apenas -1d6. No momento vamos com a opção 1" (opção 1: o Clarão continua sem teste, e o texto passa a dizer em que jogadas a Penalidade vale).
- Contexto: o Clarão (`efeitos.json`, `clarao`) estava sem Dificuldade. Com Arte 4 ou mais, a Penalidade −(nível da Arte), sem teste, atrapalha mais que a condição Cego (−1d6); o Grid aplica Ofuscado (−2). O texto do Efeito passa a dizer que a Penalidade vale nas ações que dependem da visão, o ataque incluído. O bloco `grid` não se toca (T21).
- Origem: T28 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; A5 em `docs/pendencias/A-arcano-artes.md`; prompt 108-decisoes.
- Estado: aplicada no ramo `decisoes-t26-t28` (`efeitos.json`); A5 fechada. Abertas a A37 (recalibrar o Cego, regra do autor) e a N36 (o Grid aplica Ofuscado −2, para a passada do Grid).

### D-399 · T29 (A26): o improviso nasce no corpo; fica a trava "área nunca colocada" [tags: artes, improviso, area, grid, a26, t29]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 15:28), entre manter a trava, deixar o improviso nascer num ponto até o Alcance, ou nascer num ponto pagando como parâmetro a mais: "Recomendado" (a opção recomendada: fica a trava do livro, "Área nunca é posta num ponto escolhido do mapa. Ou ela nasce no corpo do conjurador, ou ela viaja em linha reta a partir dele. Escolher um ponto a X metros e pôr uma área lá é Efeito Especial."; o afrouxamento `ondeNasce`, que só o Grid lê, sai quando o Grid for refeito).
- Contexto: `arcano.improviso.combinacoes.areaNuncaColocada` contra o afrouxamento provisório `arcano.improviso.manifestacao.numeros.ondeNasce` ("Por ora o arco pode começar em QUALQUER LUGAR ..."). Nada muda no livro nem nos dados; até o Grid ser refeito não se mexe em `ondeNasce` nem em `src/lib/artes-grid.ts` (T21). A "Bola de Fogo" da pergunta antiga é só o nome do nível 4 da Arte do Fogo; o exemplo de Efeito que põe área à distância é a Chuva de Fogo.
- Origem: T29 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; A26 em `docs/pendencias/A-arcano-artes.md`; prompt 111-decisoes.
- Estado: registrada; sem mudança de texto. A26 fechada; a diferença do Grid ficou como a N37 (`docs/pendencias/N-grid-pendencias.md`).

### D-400 · Carrossel do bestiário: a legenda não aparece escrita, fica só como texto alternativo [tags: bestiario, carrossel, imagens, legenda, alt, 056-imagens]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 15:30): "Não sei se gostei muito da legenda." Levadas três opções (tirar da tela e manter só o alt; mostrar só na tela cheia; manter e escrever as 178 que faltam), escolheu a recomendada (15:32): tirar a legenda da tela e manter só o texto alternativo.
- Contexto: substitui, nessa parte, a decisão 5 do prompt 056-imagens ("A legenda vira o alt da imagem e aparece pequena embaixo do quadro"). A legenda continua no índice `src/data/bestiario-imagens.json` e continua sendo o `alt` de cada imagem (grande e tela cheia), mas não aparece escrita em lugar nenhum: nem embaixo do quadro, nem na tela cheia (que mostra só o nome da criatura), nem na galeria "Ver todas". O elemento foi removido, e não escondido por CSS, para o leitor de tela não ler duas vezes. O índice, as imagens e o `sync-bestiario-imagens.mjs` não mudam.
- Origem: prompt 113-regras; decisão 5 do 056-imagens.
- Estado: aplicada no ramo `bestiario-sem-legenda` (`bestiario.astro`, `galeria-criatura.ts`, `test-galeria-bestiario.mjs`); no ar com o merge dele. Nenhuma pendência citava a legenda visível.

### D-401 · T31 (C1): a Tradição é como a Arte é ensinada ou se manifesta, sem número por ora; o papel dela será revisto [tags: tradicao, feiticaria, artes, c1, t31, adiado]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 15:42), entre confirmar o livro, Habilidade de conjuração por Tradição, ou foco de Especialidade: "Coloque que a tradição é como a Arte é ensinada ou se manifesta. Mas que vamos revisar isso no futuro".
- Contexto: hoje a Tradição não muda número; ela é como a Arte é ensinada ou como se manifesta. O texto do /arcano ganha o "ensinada"; o "não vai haver" do mapa Arte × Tradição deixa de ser definitivo; o item "conjuração por Tradição" de "Em revisão" (/artes/regras) passa a dizer que o papel da Tradição será revisto. A revisão fica ADIADA pela frase do autor (C1 vira ADIADO; C3 segue ADIADO desde a rodada 96). `Trilhas_Feiticaria.md` (proposta de 28/07) não é marcado como substituído: fica como material para a revisão. Nada no Grid.
- Origem: T31 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; C1 em `docs/pendencias/C-trilhas-feiticaria.md`; prompt 114-decisoes.
- Estado: aplicada no ramo `decisoes-t31-t32` (`arcano.astro`, `artes/regras.astro`, `regras.json` `aRevisar` da concentração, `Trilhas_Feiticaria.md`); C1 ADIADO.

### D-402 · T32 (E3): a relação abandonada esfria sempre rumo ao Neutro, e não ao repouso do par [tags: relacoes, regua, decaimento, povos, neutro, e3, t32]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 15:45), entre o repouso do par, sempre o Neutro, ou o repouso do par mudando com a história vivida: "Opção 2" (a relação abandonada esfria sempre rumo ao Neutro, não ao repouso do par).
- Contexto: sem contato, favores ou atos por uma estação, a relação escorrega um passo rumo ao Neutro (o centro), dos dois lados, e para lá. O ponto de partida entre povos (página de Raças) continua valendo para o primeiro encontro, mas deixa de ser repouso: a velha desconfiança também se apaga com o tempo. Ficam os três passos do Neutro e a posição guardada (T5, D-378). Antes: `relacoes-sociais.md` dizia "de volta em direção ao repouso natural daquela relação" e "O ódio herdado é o repouso, não uma sentença". Substitui essa parte do texto; os documentos de trabalho `Regua_Relacao.md` e `Relacoes.md` ainda trazem o modelo antigo e não são o livro.
- Origem: T32 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; E3 em `docs/pendencias/E-social-mental-antecedentes.md`; prompt 115-decisoes.
- Estado: aplicada no ramo `decisoes-t31-t32` (`relacoes-sociais.md`, `regras.json` `social.regua.esfriaNota`); E3 fechada. Muda regra no livro: o merge depende do OK do coordenador das Decisões.

### D-403 · T33 (K9): Mirar é aumentar o Preparo, +2 de Acerto por Tick a mais até 3 Ticks; a Mira Firme chega ao máximo um Tick antes [tags: combate, mirar, preparo, acerto, mira-firme, k9, t33]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026): (21:54) "é possível 'gastar mais tempo' para melhorar um ataque. Isso se chama "Mirar" o ataque. Aumenta o tempo de Preparação para ganhar mais Acerto." (22:03), entre +2 por Tick até 3, +1 por Tick até 3, ou +2 por Tick sem teto: "recomendada" (+2 de Acerto por Tick de Preparo a mais, até 3 Ticks, +6). (22:06), sobre a Técnica Mira Firme: "reduz em 1 tick para ganhar o bônus máximo. então fica: 1 tick = +2 / 2 ticks = +6".
- Contexto: o livro dizia "Mirar (gasta uma ação preparando o golpe) | −2" na tabela de vantagem tática (`combate.md`); a bancada mediu cerca de +2 por Tick de Preparo comprado. Agora: Mirar = aumentar o Preparo; 1 Tick +2, 2 Ticks +4, 3 Ticks +6 (teto), só no primeiro golpe de uma Rajada. Mira Firme (ataque à distância): 1 Tick +2, 2 Ticks +6, sem o +3 separado; o campo `efeito` passou de "bonus" para "estado" para a página das Técnicas não mostrar o selo "+3" do nível 1 (nem a ficha nem o Grid leem esse campo). `regras.json` (`combateTatico.modificadores`, "Mirar" −2) e `condicoes.json` ("mirando", ataque 2) NÃO foram tocados, porque a mesa e o Grid os leem (T21/D-054): a diferença é a pendência N38. Fica para pergunta própria se o Mirar vale para as Artes miradas.
- Origem: T33 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; K9 em `docs/pendencias/K-combate-linha-do-tempo.md`; prompt 118-decisoes.
- Estado: aplicada no ramo `decisoes-t33` (`combate.md`, `tecnicas.json`); K9 fechada; Grid pendente (N38). Muda regra no livro: o merge depende do OK do coordenador das Decisões.

### D-404 · T34: o Mirar vale para as Artes miradas e não soma com o esticar [tags: combate, mirar, artes, esticar, acerto-arcano, t34]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 22:09), entre valer igual sem somar com o esticar, não valer, ou valer somando com o esticar: "Recomendada" (vale igual, e não soma com o esticar).
- Contexto: pergunta aberta pela T33 (D-403). Nas Artes miradas (as que rolam Percepção + Acerto Arcano), cada Tick de Preparo a mais dá +2 de Acerto, até 3 Ticks (+6), como o Mirar das armas. Na mesma conjuração não se mira e se estica: o tempo a mais paga uma coisa (Acerto) ou a outra (desconto de Mana do esticar). A Mira Firme continua só para ataque à distância de arma. O Grid fica para depois (T21): a N38 passou a citar a Arte mirada.
- Origem: T34 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; prompt 119-decisoes.
- Estado: aplicada no ramo `decisoes-t33` (`artes/regras.astro`, `combate.md`); sem dado novo (nenhum JSON guarda a rolagem do efeito mirado como número do Mirar). Muda regra: o merge depende do OK do coordenador das Decisões, junto com o da T33.

### D-405 · T35 (K6): o sinal do golpe não pede jogada; a Finta e o ataque surpresa não escondem o ataque; o ataque despercebido é regra nova pedida [tags: combate, preparo, sinal, finta, surpresa, k6, k39, t35]
- Data: 2026-11-30
- Decisão (autor, 30/11/2026, 23:48): "No geral o golpe é telegrafado (não precisa de fazer jogada para notar), especialmente no meio do combate. Não é preciso fazer teste para entender que é uma Preparação de ataque. A Finta é para dificultar a defesa de um golpe, mas não serve para evitar que o ataque seja percebido. O ataque surpresa faz com que o ataque pegue o alvo desprevenido, mas não evita que as pessoas (nem o alvo) notem que um ataque foi feito no tick do Golpe em diante. É diferente de um ataque que ninguém notou que foi feito (às vezes nem o alvo)."
- Contexto: sem jogada de leitura do golpe (nem a §8 de `Combate_Tempo.md`, nem finta mecânica nova); a Técnica Finta não muda. Mesma mensagem do autor, item novo: uma regra para o ataque que ninguém nota (tamanho da arma, atenção de quem está em volta, talvez bônus para o alvo, penalidade de acerto e dano em menos Xd6; a adaga na multidão passa, a marreta e o arco não), que evita que as pessoas percebam e rolem iniciativa. É diretriz de julgamento, a regra se desenha em perguntas próprias: item K39.
- Origem: T35 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; K6 em `docs/pendencias/K-combate-linha-do-tempo.md`; prompt 121-decisoes.
- Estado: aplicada no ramo `decisoes-t35` (`combate.md`, nota na §8 do `Combate_Tempo.md`); K6 fechada; K39 aberta.

### D-406 · T37 (K39): Golpe Velado, o ataque que ninguém percebe [tags: combate, golpe-velado, furtividade, iniciativa, surpresa, k39, t37]
- Data: 2026-12-01
- Decisão (autor): (01/12/2026, 00:39) "o jogador que escolhe fazer esse ataque faz um teste de Destreza + Furtividade (pode ser outra habilidade de acordo com o Mestre, normalmente Prestidigitação ...) a penalidade nessa jogada é relacionada à arma utilizada, quanto maior ou mais desengonçada a arma, maior a penalidade. A dificuldade é relacionada à quantidade de pessoas ao redor [...] o ataque sofre uma penalidade de acerto, por ter que disfarçar. para o golpe não ser percebido, há uma penalidade no dano. um grupo pequeno a dificuldade é a maior Percepção Passiva dentre as pessoas [...] A partir de uma certa quantidade de gente [...] podemos pegar um valor médio de Percepção Passiva. eu quero que na regra a pessoa possa ganhar mais penalidade no Acerto e/ou Dano para conseguir diminuir a penalidade no teste de Furtividade." (09:37) "Golpe Velado. Jogada é Compostura + Furtividade (ou outra habilidade de acordo com a Firula). Dificuldade para não ser percebido é 3x (Percepção + Prontidão) [...] Tem um bônus de atenção de acordo com a situação. Se for um ambiente tranquilo é +0. Podendo chegar até +6 em situações de muita atenção (estar em território muito perigoso). Penalidades entre 0 e -10 [...] Desarmado, Agulha, hidden Blade, armas feitas para assassinato: -0; Armas leves e pequenas, adagas, etc: -2; armas médias, espadas, martelo, bestas pequenas, etc: -4; armas pesadas, marretas, foice, etc: -6; armas de haste, arco curto: -8; arco longo, besta média: -10. Redução de dano da arma -1d6." (09:50) Arremesso leve -4, médio -6, pesado -8; a Centelha entra na fórmula da Dificuldade; os três resultados pela Percepção Passiva do alvo ou do grupo; "o Golpe Velado é para ser desferido contra alvos mais fracos, não alvos do mesmo nível. O 3x parece que encaixou bem." (09:58) "Recomendado" (Acerto -2 fixo; a troca só pelo Dano). (10:02) "Recomendado" (a atenção soma na Dificuldade e na Percepção Passiva). (10:07) "1. Mirar como você propôs 2. Não vamos falar nada sobre [dano] mínimo agora. No momento o golpe pode não causar dano."
- Contexto: regra nova aberta pela T35 (K39). Jogada Compostura + Furtividade; penalidade da arma de 0 a -10; Dificuldade 3 × (Percepção + Prontidão) + 2 × mín(Centelha, Prontidão) de cada pessoa com ângulo (até 5, a maior; de 6 em diante, a média arredondada para cima); atenção de +0 a +6 na Dificuldade e na Percepção Passiva; preço de -2 no Acerto e -1d6 no Dano, com a troca de -1d6 a mais por 2 de penalidade; Mirar soma +2 na Dificuldade por Tick; três resultados (surpresa sem iniciativa, surpresa com iniciativa ao resolver, iniciativa de todos que notaram). Nada sobre dano mínimo. No capítulo, as classes de arma usam os nomes do livro e do catálogo (Leve, Média, Pesada, Hastes, Arco Curto, Arco Longo e Composto, Besta Pequena e Média, Arremesso leve, médio e pesado); Besta Grande, Funda e Azagaia com atlatl ficaram sem linha, pois o autor não as classificou. O exemplo foi corrigido: 3d6 + 4 - 2, média 12,5 (o "+2" do rascunho não existe, a soma 6 é par). O Grid fica para depois (T21).
- Origem: T37 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; K39 em `docs/pendencias/K-combate-linha-do-tempo.md`; prompt 124-decisoes.
- Estado: aplicada no ramo `decisoes-t37` (`combate.md`, `acoes-sentidos-e-engano.md`); K39 fechada; Grid pendente (N39). Regra nova: o merge depende do OK do coordenador das Decisões.

### D-407 · T38 (D21): a ficha não calcula Técnica de Proeza por ora; vai calcular no site em Rust [tags: ficha, tecnicas, proezas, rust, d21, t38, adiado]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:14), entre ficar como texto, calcular só a Investida, ou as duas: "Recomendado, mas anotado que vamos colocar a ficha para calcular automaticamente no futuro, quando finalizarmos o site em Rust".
- Contexto: hoje a ficha só escolhe, cobra e mostra as Técnicas; não calcula o efeito de nenhuma (a Rajada e a Investida em `ficha-pgr.ts` e `ficha-engine.ts` não aplicam Técnica); o Frenesi e a Investida Devastadora valem como texto, como todas as Técnicas. Fica assim. ADIADO pelo autor: a ficha vai calcular as Técnicas automaticamente quando o site em Rust estiver finalizado. Nada no livro, nos dados nem no código.
- Origem: T38 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; D21 em `docs/pendencias/D-proezas-tecnicas.md`; prompt 125-decisoes.
- Estado: registrada; D21 passou a ADIADO. Só documentos.

### D-408 · T39 (V-1e-D12): "um nível de penalidade de ferimento" é um degrau da tabela de Vida [tags: tecnicas, ferimento, degrau, vida, v-1e-d12, t39]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:15), entre um degrau da tabela de Vida, um ponto ou um dado: "Recomendado".
- Contexto: a unidade é o degrau da tabela de Limiares de Ferimento (`vida-ferimentos-cura.md`): Crítico vira Grave, Grave vira Machucado, Machucado vira Saudável, nas ações físicas e na Defesa Física. O texto das Técnicas troca "um nível", "um ferimento" e "em 1" por "um degrau": Ignorar Ferimentos, Fúria Redobrada, Ignorar a Dor, Teimosia, Pele de Pedra e Pele Adamantina (que cita a redução da Pele de Pedra). Não mudam: Cerrar os Dentes (ignora a penalidade inteira), Aguentar Firme e Aguentar o Tranco (já falam do estado Machucado), Vontade de Viver, Segurar o Baque, e os poderes de criatura (daeodon, javali e zumbi-humano já dizem "em um degrau"; o Frenesi de racas.json ignora as penalidades até Incapacitado). Nenhum número novo; nada na ficha nem no Grid. O item V-1e-D12 era da varredura de 26/11 e não tinha linha em `docs/pendencias/`.
- Origem: T39 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; prompt 126-decisoes.
- Estado: aplicada no ramo `decisoes-t39` (`tecnicas.json`, `vida-ferimentos-cura.md`).

### D-409 · T40 (V-1e-D31): Sentidos Apurados e Percepção Aguçada valem nas jogadas de notar, não no tiro [tags: tecnicas, percepcao, prontidao, investigacao, v-1e-d31, t40]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:17), entre as jogadas de notar, toda jogada de Percepção (tiro incluído), ou notar mais Empatia e Sobrevivência: "Recomendado".
- Contexto: o bônus das duas Técnicas vale em Prontidão, Investigação e na Percepção Passiva; não vale no ataque com arco ou besta nem nas outras Habilidades de Percepção. O texto passa a nomear as Habilidades. Sentidos Apurados: "+3 em Prontidão, Investigação e na Percepção Passiva (as jogadas de notar; não no ataque com arco ou besta); nunca é pego totalmente de surpresa." Percepção Aguçada: o "+4 em Percepção" nomeia as mesmas jogadas, com o resto do texto e a frase de substituição. A soma de +7 citada na varredura não vale mais: a Percepção Aguçada substitui a Sentidos Apurados (os +4 não somam com o +3). O campo `efeito` ("bonus") não muda: o selo "+3" e o "+4" de /tecnicas seguem valendo. Nenhum código da ficha, da mesa ou do Grid lê as duas Técnicas. A águia gigante (`bestiario/aguia-gigante.json`) traz "Sentidos Apurados (Técnica): +3 na Percepção", que não foi mudado (fica para consulta). Aberto em seguida: se o bônus pesa na Dificuldade do Golpe Velado (T37). O item V-1e-D31 era da varredura de 26/11 e não tinha linha em `docs/pendencias/`.
- Origem: T40 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; prompt 127-decisoes.
- Estado: aplicada no ramo `decisoes-t39` (`tecnicas.json`).
- Nota (01/12/2026): a águia gigante (`src/data/bestiario/aguia-gigante.json`) passou a seguir a T40: "Sentidos Apurados (Técnica): +3 em Prontidão, Investigação e na Percepção Passiva". Aplicado pelo `aplica-alteracoes.mjs`; `monsters.json` regerado (só o texto); nenhum número calculado mudou.

### D-410 · T41: Sentidos Apurados e Percepção Aguçada somam uma vez na Dificuldade do Golpe Velado [tags: combate, golpe-velado, tecnicas, percepcao, t41, d-406]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:23), entre somar uma vez, somar uma vez e meia, ou não somar: "Recomendado".
- Contexto: completa a D-406 e a D-409. Quem tem Sentidos Apurados (+3) ou Percepção Aguçada (+4) soma esse bônus uma vez na própria Dificuldade do Golpe Velado (3 × (Percepção + Prontidão) + 2 × mín(Centelha, Prontidão)), como bônus fixo, além de já somar na Percepção Passiva (T40). Uma frase no parágrafo da Dificuldade de `combate.md`, com remissão às duas Técnicas; nenhum número da regra muda.
- Origem: T41 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; prompt 129-decisoes.
- Estado: aplicada no ramo `decisoes-t41` (`combate.md`).

### D-411 · T42: Golpe Velado, Foice Grande −8, Besta Grande −10, Funda −8 [tags: combate, golpe-velado, armas, t42, d-406]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:24), entre Foice Grande −8/Besta Grande −10/Funda −8, Foice Grande −6 como exceção/Besta Grande −10/Funda −6, ou Foice Grande −8 com Besta Grande e Funda proibidas: "Recomendado".
- Contexto: completa a D-406, que deixou Besta Grande, Funda e Azagaia com atlatl sem linha. A Foice Grande segue a classe dela (Haste de Guerra, −8) e entra como exemplo na linha das hastes; a Besta Grande fica em −10, com o Arco Longo e Composto e a Besta Média; a Funda fica em −8. Nenhuma outra linha da tabela muda. A Azagaia com atlatl continua sem linha (não foi decidida). Nada que o capítulo diga da Funda ou da Besta Grande em outra tabela (as classes de Preparo) contradiz as novas linhas.
- Origem: T42 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; observações da Revisora na consulta 046; prompt 130-decisoes.
- Estado: aplicada no ramo `decisoes-t41` (`combate.md`, tabela do Golpe Velado).
- Nota (01/12/2026): as linhas de arremesso da tabela do Golpe Velado ganharam exemplos do catálogo, pela classe do capítulo de Armas: leve (Shuriken, Mini-faca, Kunai), médio (Adaga de Arremesso, Plumbata) e pesado (Machado de Arremesso, Azagaia, Pilum). Só exemplos, sem número novo.

### D-412 · T43 (G2): o custo da Especialidade vai para a revisão dos custos de XP; ela continua com o que representa [tags: especialidade, xp, custos, g2, t43, adiado]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:35): "O custo de Especialidade vai ser recalculado junto com os outros custos, mas continua com o que ele representa".
- Contexto: o preço da Especialidade é recalculado na revisão dos custos de XP (T25, antes do orçamento de XP, D19 e M-43; o custo de Habilidades é o D14); até lá, nenhum número muda. O que a Especialidade é (treino concentrado num escopo nomeado de uma Habilidade) não muda. A G2 passa a ADIADA, com o desequilíbrio medido como dado para a revisão: secundária 4 custa 18 XP e dá +4 fixo; Especialidade de 2 níveis custa 28 XP e dá cerca de +2,4. Nada no livro, nos dados nem na ficha.
- Origem: T43 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; G2 em `docs/pendencias/G-acoes-sistema.md`; prompt 131-decisoes.
- Estado: registrada; G2 ADIADA. Só documentos.

### D-413 · T44 (G41): as três bestas ficam com o preço de catálogo (300, 550 e 950 pc), marcadas como provisórias [tags: bestas, precos, catalogo, g41, t44]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:36), entre manter o preço de catálogo com aviso, três linhas de fabricação, ou preço único (~310): "Recomendado".
- Contexto: Besta Pequena 300, Média 550 e Grande 950 pc (`armas.json`; capítulo `custo-qualidade-e-equipamento.md`), como preço de catálogo. As bestas ficaram fora da conta da A-034 ("custo = tempo da tabela de fabricação × salário do produtor; preço = 1,2 × custo base"): a tabela de fabricação (`acoes-oficio-e-mundo.md`) tem uma linha só, "Arco longo, besta". O aviso "Provisório" do capítulo diz que o preço das bestas é de catálogo, sem conta de fabricação, e que a Grande é peça de arsenal. Nenhum preço muda. A G41 fecha como decidida e volta junto da reconciliação de preços (G25, G36 a G39).
- Origem: T44 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; G41 em `docs/pendencias/G-acoes-sistema.md`; prompt 132-decisoes.
- Estado: aplicada no ramo `decisoes-t41` (`custo-qualidade-e-equipamento.md`); G41 fechada.
- Nota (01/12/2026): a G41 cita também a G40 (preços provisórios de baixa confiança, sem linha de fabricação) na ligação com a reconciliação de preços.

### D-414 · T45 (G80): o teto de renda do lugar fica no ganho bruto, com a Forma 1 [tags: economia, renda, teto, servicos, forma-1, g80, t45]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:40), entre manter o teto em bruto e a Forma 1 com uma linha de efeito, teto em Livre, ou Forma 2 inteira: "Recomendado".
- Contexto: o teto continua em bruto (Aldeia 100, Vila 300, Cidade 1.000, Capital sem teto) e vale a Forma 1 (D-386, confirmada pelo autor); o teto em Livre da Veterana (12 / 22 / 35) e a Forma 2 não se aplicam. Entra no capítulo `acoes-oficio-e-mundo.md` uma linha de efeito, escrita à mão fora do bloco gerado: na aldeia o teto limita até o oficial (o ganho bruto de 130 pc cai para 100 pc). Os Serviços seguem congelados. A conferência da tabela `custo_qualidade` do lore contra `armas.json` e `armaduras.json` continua pendente e não depende do autor.
- Origem: T45 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; G80 em `docs/pendencias/G-acoes-sistema.md`; prompt 133-decisoes.
- Estado: aplicada no ramo `decisoes-t45` (`acoes-oficio-e-mundo.md`); G80 passa a parcial (resta a conferência do `custo_qualidade`).

### D-415 · T46 (K28): não há ataque de oportunidade nem zona de controle, por desenho [tags: combate, deslocamento, oportunidade, zona-de-controle, k28, t46]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:52), entre registrar a ausência como desenho, ataque de oportunidade só para haste, ou zona de controle de 1 m: "Recomendado".
- Contexto: o Centelha não tem ataque de oportunidade nem zona de controle, de propósito: sair do alcance já custa Ticks e deixa o atacante com o golpe no ar. Nenhum dos dois existia no livro, nos dados nem no registro; o papel é feito pelo tempo (o desvio de emergência, a 1 Tick por metro, e a saída do alcance, decisões de 21/08). Uma frase no capítulo de Combate, na seção do Deslocamento, e esta entrada. Nada contradiz o capítulo: o passo de graça do primeiro Tick, o desvio de emergência e a Rajada sem alvo ao alcance (os golpes se perdem e a Recuperação começa) já dizem a mesma coisa. Nada no Grid.
- Origem: T46 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; K28 em `docs/pendencias/K-combate-linha-do-tempo.md`; prompt 134-decisoes.
- Estado: aplicada no ramo `decisoes-t46` (`combate.md`); K28 fechada.

### D-416 · T47 (K21): armas versáteis, vale a decisão de 20/08, aplicada por etapas [tags: armas, versatil, duas-maos, espada-longa, k21, t47]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:55), entre aplicar 20/08 inteira já (com custo da forma de duas mãos), aposentar 20/08 e ficar com o catálogo, ou aplicar 20/08 por etapas: "Recomendado" (por etapas).
- O texto de 20/08/2026 (que só estava na pendência K21 e nunca entrou no registro): "a arma versátil pode ser usada com uma mão (Força ×1) ou com as duas (Força ×2). A exceção segue sendo a haste de estocada, que fere por alcance e não soma o dobro. A espada longa NÃO é versátil: é arma de duas mãos, a versão grande da espada." E: "A lista das versáteis: machado, espada (a comum, não a curta nem a longa), maça, picareta, lança, martelo (o de uma mão), porrete, espada serrilhada. As versões grandes dessas armas são armas de duas mãos."
- Contexto: a regra e a lista entram no livro (`armas-e-armaduras.md`: a tag Versátil, o exemplo "Lendo uma arma" agora com o Machado, a linha da Espada Longa) e no registro. Os dados (`armas.json`) NÃO mudam: `src/lib/motor.ts` lê a tag `versátil` (linhas 624, 912 e 939) e serve a ficha, a mesa e o Grid; marcar machado, maça, picareta de guerra e espada serrilhada, ou tirar a tag da espada longa, mudaria o dano em jogo e a empunhadura da ficha (T21). A Investida em `combate.md` já diz "a versátil empunhada com as duas" e não precisou mudar. Divergência conhecida até o Rust: o livro diz duas mãos para a espada longa, a ficha e o catálogo, uma (a coluna Mãos do capítulo segue o catálogo). Pendências: K40 (dados e site em Rust: espada longa a duas mãos, a tag nas quatro armas e a lança, e as armas que faltam, com preço pela conta da A-034), K41 (o custo da forma de duas mãos, hoje upgrade grátis, 72,9% em 20/08; candidatos +1 de Velocidade, Força ×1,5, dado sem Margem; liga-se à K14), K42 (a divergência da espada longa).
- Origem: T47 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; K21 em `docs/pendencias/K-combate-linha-do-tempo.md`; prompt 135-decisoes.
- Estado: aplicada no ramo `decisoes-t47` (`armas-e-armaduras.md`); K21 fechada. Muda regra no livro: o merge depende do OK do coordenador das Decisões.
- Nota (01/12/2026): o commit seguinte completou a redação do livro (a frase de que o catálogo e a ficha ainda não marcam as armas versáteis), sem decisão nova.

### D-417 · T48 (L1): ordem de declaração do Simultâneo, fica a régua de 02/09, escrita no livro [tags: combate, simultaneo, declaracao, iniciativa, l1, t48]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 10:58), entre deixar para o Grid, a régua de 02/09 no livro agora, ou a frase de 10/09 (Velocidade da ação anterior): "Opção 2".
- Contexto: vale a régua de 02/09 (`docs/simulacao/02-projeto-harness.md` §0.46, N4 e N5): nos Ticks de entrada declara primeiro a menor iniciativa rolada; depois, Raciocínio + Prontidão crescente (desempate: Raciocínio, Destreza, iniciativa, sorteio); a regra da entrada vale só na primeira declaração de cada peça; a resolução é na ordem inversa da declaração e só decide o que se narra primeiro. Entra em `combate.md`, na descrição da variante Simultâneo, em duas frases. A frase do autor de 10/09, "quem é mais devagar declara primeiro", fica registrada como SUBSTITUÍDA por esta decisão. A mesa presencial continua como está ("todos que agem no mesmo Tick rolam juntos; a ordem de resolução serve só para anotar"). O Grid implementa depois (T21): N40.
- Origem: T48 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; L1 em `docs/pendencias/L-simulacao-simultaneo.md`; prompt 136-decisoes.
- Estado: aplicada no ramo `decisoes-t47` (`combate.md`); L1 passa a parcial (a discordância da ordem está decidida; ficam a implementação e as outras duas discordâncias). Escreve regra no livro: o merge depende do OK do coordenador das Decisões.
- Nota (01/12/2026): o commit seguinte completou a redação do livro com as duas ressalvas do §0.46 (quem ainda está entrando declara antes, no Tick misto; a dependência entre ações vence a ordem), sem decisão nova.

### D-418 · T50 (A1): guardar um feitiço, o Passivo acumula, o Ativo fica fixo, o teto é Raciocínio − 1 e não vence [tags: artes, guardar, raciocinio, a1, t50]
- Data: 2026-12-01
- Decisão (autor, 01/12/2026, 11:10), entre acumular no Passivo com teto natural, teto fixo sem acumular, ou acumular nos dois com vencimento no fim da cena: "Recomendado".
- Contexto: cada feitiço guardado tira mais um nível de Raciocínio no Passivo (Iniciativa, Defesa Mental e afins); o −1d6 do Ativo (rolagens que usam Raciocínio) é um só, quantos forem os feitiços; o Raciocínio não cai abaixo de 1, então o máximo é (Raciocínio − 1) feitiços guardados (com Raciocínio 3, até 2; com os dois guardados o Raciocínio conta como 1 no Passivo e o Ativo continua −1d6); o feitiço guardado não vence com o tempo (o Mana já foi pago, e a atenção presa é o preço). Antes: "Passivo: o Raciocínio conta como um nível mais baixo ... Ativo: −1d6", e em revisão "se a penalidade acumula por feitiço guardado, e se há teto". Escrito em `/artes/regras` e em `regras.json` `arcano.guardar` (saiu o `aRevisar`; entraram `teto` e `vencimento`). Nenhum código lê `arcano.guardar`. A condição "Feitiço guardado" de `condicoes.json` (lida pela mesa) diz "Raciocínio conta um nível abaixo" e não acumula: fica como está até o Grid ser refeito (T21); a ficha e o Grid não calculam isso hoje.
- Origem: T50 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; A1 em `docs/pendencias/A-arcano-artes.md`; prompt 138-decisoes.
- Estado: aplicada no ramo `decisoes-t50` (`artes/regras.astro`, `regras.json`); A1 fechada.

### D-419 · T49: o livro manda e o Grid só representa; o P/G/R é a regra básica do combate e o Normal vira a versão simplificada [tags: combate, tempo, pgr, normal, grid, k5, t49]
- Data: 2026-12-01
- Decisão (autor): (01/12/2026, 11:03) "O Grid é uma representação do combate do jogo. O RPG não precisa do Grid para ser jogado, ele apenas facilita para o Mestre controlar os ticks. A regra básica é com o P/G/R e temos uma regra alternativa simplificada, que conta cada ação apenas com a Velocidade (a soma de P + G + R)." (11:07), entre trocar os papéis sem mudar número, trocar e simplificar a alternativa, ou deixar só o P/G/R com a alternativa numa caixa: "Recomendado" (trocar os papéis).
- Contexto: as regras de tempo do combate se decidem agora e se escrevem no livro; o Grid refeito implementa o que o livro disser (o código do Grid fica para o fim, T21). Em `combate.md` a seção passa a se chamar "Dois sistemas de tempo: o P/G/R e a versão simplificada": o P/G/R é a regra básica (a jogada rola no Golpe, há tempo de voo, a dupla de Velocidades diferentes dá 7) e o antigo Normal, como estava escrito (a ação custa a Velocidade inteira e rola ao declarar, com as marcas de Defesa de sempre, a dupla em 6, sem tempo de voo), é a versão simplificada. Nenhum número muda: a reescrita troca os papéis e reordena as explicações e os exemplos (o do Bram passa a P/G/R). A frase da mesa presencial ("todos que agem no mesmo Tick rolam juntos") fica; o Simultâneo segue como a variante do tabuleiro digital. Fora do capítulo: `condicoes.md` (duas frases) e `artes/regras.astro` (uma). `regras.json`, `condicoes.json` e o código (`combate-tempo.ts`, `mesa-tempo-ui.ts`, `ficha-engine.ts`) ficam intactos (T21). A D-096 ganhou a nota.
- Origem: T49 em `tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`; prompts 137 e 139-decisoes; plano em `tmp/executora/plano-t49.md`.
- Estado: aplicada no ramo `decisoes-t49` (`combate.md`, `condicoes.md`, `artes/regras.astro`); a K5 passa a parcial (fase 4 fechada; resta o código do Grid).
- Nota (01/12/2026): a frase visível de `regras.json` `arcano.tempoDaArte.ultimoTick.regra` passou a "versão simplificada"; as notas internas do bloco `combate` ficam com o nome antigo até o Grid refeito (T21).

### D-420 · O íncubo e o sereiano ganham ficha própria; a súcubo volta às 27 imagens; o merfolk entra no carrossel; a T36 fica substituída [tags: bestiario, incubo, sereiano, sucubo, merfolk, imagens, fichas, t36]
- Data: 2026-12-02
- Decisão (autor, 02/12/2026, ao Arquiteto): "crie as fichas. vamos separar a ficha do Incubo e Sucubo." E, sobre o merfolk (02/12): as duas imagens dele entram no carrossel, mulher primeiro e depois homem, com a arte antiga como reserva.
- Contexto: substitui a T36 (01/12: "O incubo vai usar a ficha da Sucubos", com o sereiano na ficha do merfolk). Fica: duas fichas novas em `src/data/bestiario/`, criadas pelo editor B3 (`aplica-alteracoes.mjs`, formato "novas"): `incubo.json`, derivada da súcubo (mesma categoria, papel, ameaça e números, texto no masculino, sem nenhuma Arte nova), e `sereiano.json`, derivada do merfolk (atributos, Habilidades, ataques, Anfíbio e deslocamento na água) com o corpo e o deslocamento em terra do camponês assustado, porque o corpo do merfolk tem cauda de peixe e o sereiano não (nome de trabalho; o texto traz só o que o autor disse: humanoides anfíbios de pele azul e barbatana no lugar da orelha). As duas nascem com `revisao` dizendo "ficha provisória", para o autor ou a Bestiarista ajustarem números e lore (B36). As imagens do íncubo (antes sucubo_28 a _37) viram incubo_01 a _10; a súcubo volta às 27 dela; o sereiano entra com 49 (mulher_01, homem_01 e assim por diante até acabarem os 17 homens, depois as 32 mulheres); o merfolk entra com 2 (mulher, homem). O script da Curadora (`tmp/curadora/scripts/bestiario_index.py`) perdeu o ANEXAR e a exclusão do merfolk. Índice: 324 criaturas e 582 imagens (eram 321 e 531); 61 webp grandes e 61 minis novos, 20 apagados (a súcubo), 0 trocados. Fichas: 326 (eram 324); o `esperado` do fixture das duas novas é o que o motor calcula e foi conferido pela Revisora em 03/12/2026 sobre faaad460. Nenhum número da súcubo nem do merfolk muda.
- Origem: pedido direto do autor ao Arquiteto, 02/12/2026; `tmp/arquiteto/tarefa-fichas-incubo-sereiano.md`. Gravada pelas Decisões como **T97** em DECISOES-AUTOR.md (03/12/2026): fichas próprias do íncubo e do sereiano, provisórias até a Bestiarista ajustar números e lore; as imagens do merfolk entram no carrossel; a T36 fica substituída nessas duas criaturas.
- Estado: aplicada no ramo `fichas-incubo-sereiano`. Escreve nos dados (novas criaturas): o merge depende do OK do coordenador das Decisões. **Substituída em parte pela D-526 (09/12/2026): o íncubo e o sereiano foram refeitos pelos lotes 45 e 46.**

### D-421 · T51: cobertura e desvio de área se multiplicam, um quarto do dano [tags: arcano, area, desvio, cobertura, a23, t51]
- Data: 2026-12-01
- Decisão (autor): (01/12/2026, 21:39), entre valer a melhor das duas (metade), multiplicar (um quarto), ou quem está meio coberto não rolar o desvio: "opção 2".
- Contexto: A23, ponta (a). Quem está parcialmente coberto (metade do dano) e passa no desvio sofre metade da metade: um quarto do dano. Em `/artes/regras`, depois da tabela do desvio, uma frase com a regra e o exemplo (fogo de 12, só as pernas na faixa: 6 pela cobertura, 3 passando no desvio); dado novo `arcano.tempoDaArte.area.desvio.coberturaEDesvio` em `regras.json` (só texto; o Grid e a mesa leem `desvio.numeros`, que não muda). A linha do `aRevisar` que sugeria "valer a melhor das duas" saiu, e com ela o item da caixa "Em revisão" (a caixa lê o `aRevisar`). A A23 segue com a ponta (c) em aberto no que resta.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, T51; prompt 144-decisoes.
- Estado: aplicada no ramo `decisoes-t51-t53`. O Grid não calcula cobertura (nenhuma ocorrência em `artes-grid.ts` nem em `artes-grid-mesa.ts`): nenhuma pendência do Grid nova.

### D-422 · T52: Dificuldade de identificar um feitiço = 5 + 2 × os Ticks que faltam para o Golpe [tags: arcano, identificar, dificuldade, a23, t52]
- Data: 2026-12-01
- Decisão (autor): (01/12/2026, 23:31), entre 5 + 2 × Ticks que faltam, três degraus (15/10/5), ou a Dificuldade do Efeito menos 2 por Tick: "recomendado".
- Contexto: A23, ponta (b). Em "Ler o sinal: identificar o que está sendo conjurado" (`regras.json`, `arcano.tempoDaArte.identificar`), a Dificuldade passa de "uma Dificuldade que CAI a cada Tick" para `5 + 2 × os Ticks que faltam para o Golpe` (cai a cada Tick, por consequência), com o exemplo em `identificar.exemplo`: Arte de Velocidade 6, Golpe no Tick 5: 15 ao declarar, 11 no meio, 7 no último Tick antes do Golpe. Vale também para a conjuração esticada, que começa mais difícil. "Um teste por efeito" e a leitura grátis para quem conhece a Arte ficam. A linha do `aRevisar` sobre a Dificuldade da identificação saiu, e com ela o item da caixa "Em revisão".
- Origem: DECISOES-AUTOR.md, T52; prompt 145-decisoes.
- Estado: aplicada no ramo `decisoes-t51-t53`. Nada do Grid lê `identificar`. A A23 fica com só o que resta da ponta (c).

### D-423 · T53: o Grid só é remontado junto com o site em Rust [tags: grid, rust, t53, t21]
- Data: 2026-12-02
- Decisão (autor): (02/12/2026, 01:08) "só vamos remontar o Grid quando formos fazer tudo com o Rust".
- Contexto: o Grid do site atual não é refeito. As pendências do Grid e da mesa (o que o livro diz e o tabuleiro ainda não faz, as regras do Simultâneo, a mesa em tempo real) passam a ser da frente Rust e entram no pacote que vai para lá quando as decisões terminarem. Até lá, nada de código do Grid (T21 e D-054 continuam). A D-054, que registra o congelamento, ganha a nota. Como marcar as pendências: proposta em consulta, esperando o OK (nada marcado ainda).
- Origem: DECISOES-AUTOR.md, T53; prompt 146-decisoes.
- Estado: registrada; a marcação das pendências espera o OK das Decisões.

### D-424 · T57: os dez Efeitos que "medem corpo" usam o molde da forma que declaram; o Volume fica só para matéria que fica e se pega [tags: arcano, efeitos, moldes, volume, area, a13, t57]
- Data: 2026-12-02
- Decisão (autor): (02/12/2026, 14:02, pelo site do GitLab) "recomendado".
- Contexto: A13 (Área × Volume). Lascas e Sopro do Norte: Leque. Clarão Cegante: Aura. Sarçal, Aurora e Erguer a Montanha: Explosão. Escudo de Força: Muralha. Onda, Maremoto e Tromba (andam e não têm molde): Explosão, como a região que varrem. Cada um no mesmo grau do Efeito (a régua do molde indexada pelo grau); o custo em pontos não muda. Em `efeitos.json`, a Área de cada um continua `padrao` (é assim que o Grid a lê, e o Grid não se toca, T21) e ganha o campo `molde` (que entra no schema de `src/content.config.ts`, senão o Astro o descarta) e uma `nota` com a régua do molde, que o `valorPar` (`src/lib/artes-fmt.ts`) e a página dos Efeitos passam a mostrar no lugar de "normal" (o texto do Escudo de Força deixa de dizer "do tamanho da Área" e diz "do comprimento da Muralha do grau"); Erguer a Montanha, Maremoto e Tromba ganham a frase "Em região maior que a Explosão do grau 6, o tamanho fica com o Mestre." (a mesma das sete zonas grandes). A nota do Volume (`notaAreaOuVolume`, `notaVolume`) passa a dizer que ele mede só a matéria que o Efeito cria e que fica e se pega, e o chão é molde; sai da caixa "Em revisão" a frase "Dez deles nem chão medem, medem corpo...". O bloco `grid` dos Efeitos não foi tocado, e o Grid desenha o que desenhava (a forma declarada já escolhia o molde).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, T57; prompt 151-decisoes.
- Estado: aplicada no ramo `decisoes-t57-t58`. A A13 fecha. Pendência para a frente Rust (T53): N41, a figura de Onda, Maremoto e Tromba no Grid novo.

### D-425 · T58: as zonas usam a Explosão e as auras a Aura, no mesmo grau do Efeito; o livro passa a dizer 3,5 m no grau 3 [tags: arcano, efeitos, moldes, zona, aura, n33, a24, t58]
- Data: 2026-12-02
- Decisão (autor): (02/12/2026, 14:02, pelo site do GitLab) "recomendado".
- Contexto: N33 e A24 (a mesma decisão). As zonas usam a Explosão ("0,5 m · 1 m · 2 m · 3,5 m · 5 m · 6,5 m · 8 m" de diâmetro) e as auras a Aura ("0,25 m · 0,5 m · 1 m · 1,5 m · 2 m · 2,5 m · 3 m" de raio), no mesmo grau do Efeito; Terremoto e Fenda vão para a Explosão, com a Linha como opção escrita no verbete ("um Efeito, um molde", T20). Aplicado a 27 Efeitos distintos em `efeitos.json` (mesmo formato da D-424: Área com `molde` e `nota`; as 18 zonas, as 8 auras e o Terremoto, sem o Inverno, que é de arena inteira): 17 zonas (Chão Traiçoeiro, Brasa Retardada, Mordaça, Semente Adormecida, Mortalha, Pavor, Ver o Fio, Bolha Temporal, Círculo, Chuva de Fogo, Tempestade, Mãos sobre a Multidão, Coração Verde, Santuário, Imagem Viva, Praga, Barreira), a Fenda (com a Linha escrita na nota) 8 auras (Facho Revelador, Campo de Alívio, Vendaval, Dia, Noite, Ninguém Passou por Aqui, A Mata Levanta, Devorar a Luz) e o Terremoto (com a Linha escrita na nota). Custo em pontos não muda. A nota da régua de Área em `/artes/regras` passa a dizer que só os sete sem forma e os dois de arena inteira (Inverno e Semear o Ermo) ainda a usam, e a caixa "Em revisão" diminuiu para isso.
- O **Terremoto** segue a T58 no livro (página dos Efeitos: Explosão, com a Linha como opção), mas o parâmetro dele continua `substitui` com a `escala` em m × m (`molde` e `nota` entram só para a página): é essa escala que o Grid lê e desenha (nível 6 cobre 25 m²) e que o `scripts/test-artes-grid.mjs` fixa. O Grid segue com a escala própria até ser refeito (T21, N42).
- Fica de fora: o **Inverno** e o **Semear o Ermo** (arena inteira, `grid.arenaInteira`), que continuam na régua velha da Área; pergunta ao autor em N44. Os sete sem forma (N34) também ficam como estavam.
- Origem: DECISOES-AUTOR.md, T58; prompt 152-decisoes.
- Estado: aplicada no ramo `decisoes-t57-t58`, menos o Inverno e o Semear o Ermo (N44). N33 e A24 fecham.

### D-426 · T59: Cego dá −2d6, com o piso de 1d6 [tags: condicoes, cego, a37, t59]
- Data: 2026-12-02
- Decisão (autor): (02/12/2026, 13:48, pelo site do GitLab), entre −2d6 com piso de 1d6 (recomendada), −3d6 ou −6 em pontos: "recomendado".
- Contexto: A37. O Cego dá −2d6 no ataque e em toda ação que dependa da visão, e o pool nunca desce abaixo de 1d6 (a mesma trava do Ferimento e do Desgaste, agora escrita também no Cego). O resto fica: as Defesas da tabela, o "saber onde o alvo está", o Mestre julgando, Cego e Ofuscado que não somam. Trocados: `condicoes.md` (as duas frases, o ataque e o corpo a corpo "onde acha que o alvo está", mais o piso), a nota do Cego em `condicoes.json`, e a frase "Cego aplica −1d6 nas ações de visão" de capa-sombria, marid, ninfa e rastejador-sombrio (pelo editor B3, com o "antes" e o dry-run; as quatro são mudança de número, listada à parte; `monsters.json` regerado). Aurora, Dia, Noite e Devorar a Luz não citam o número (aplicam a condição) e ficam mais fortes pelo mesmo nível. O campo `dados: -1` do Cego em `condicoes.json` NÃO mudou: a mesa o lê (`mesa-core.ts`) e aplica −1d6 até ser refeita (T21, N43).
- Origem: DECISOES-AUTOR.md, T59; prompt 153-decisoes.
- Estado: aplicada no ramo `decisoes-t59-t61`. A A37 fecha.

### D-427 · T60: a "Margem alta" do Enigma Vivo é uma Margem ou mais [tags: tecnicas, porte-inabalavel, enigma-vivo, d20, t60]
- Data: 2026-12-02
- Decisão (autor): (02/12/2026, 13:49, pelo site do GitLab), entre uma Margem ou mais (recomendada), duas Margens ou mais ou sem definição: "recomendado".
- Contexto: Em `tecnicas.json`, o Enigma Vivo (Porte Inabalável, nível 4) passa a dizer "falham salvo com uma Margem ou mais (6 acima da Defesa Social)", e a segunda frase, "o −6 das Águas Profundas e a Margem exigida daqui valem juntos". Nada na ficha nem no Grid.
- Origem: DECISOES-AUTOR.md, T60; prompt 154-decisoes.
- Estado: aplicada no ramo `decisoes-t59-t61`. O D20 fecha (o último resíduo da recalibração das Proezas).

### D-428 · T61: a Técnica Punho como Arma Média, no Caminho Punho de Ferro, nível 1 [tags: tecnicas, punho-de-ferro, briga, desarmado, d13, c-029, t61]
- Data: 2026-12-02
- Decisão (autor): (02/12/2026, 14:01, pelo site do GitLab), entre fazer a Técnica como a C-029 descreve (recomendada), guardar para um Caminho novo de Briga ou descartar: "recomendado".
- Contexto: D13 e a C-029 ("punho como arma média... Transforma o punho em classe média por inteiro (1d6 + Força, QA de classe média, 6 Ticks)"). Nova Técnica passiva `punho-como-arma-media` ("Punho como Arma Média", o nome que a C-029 dá; a C-029 não traz outro) em `tecnicas.json`, Punho de Ferro, nível 1, sem pré-requisito: os Punhos passam a 1d6 + Força, Quase-Acerto de classe média, Velocidade 6 (Preparo 2, Golpe 1, Recuperação 3); o Acerto e a Defesa de arma ficam os dos Punhos (+1 e +1); substitui a linha dos Punhos e soma com Golpe Pesado e Mão de Ferro. A ficha não calcula Técnicas (T38) e segue mostrando os Punhos leves; `armas.json` e as regras de par não mudam.
- Em aberto: se dois punhos médios ainda fazem par como as leves (pergunta 34, lote 03 do GitLab). Nada foi escrito sobre o par.
- Origem: DECISOES-AUTOR.md, T61; prompt 155-decisoes.
- Estado: aplicada no ramo `decisoes-t59-t61`. O D13 fecha, com a ponta do par em aberto.

### D-429 · A etiqueta [FRENTE RUST] nos itens que são só código do Grid ou da mesa [tags: pendencias, grid, rust, t53, frente-rust]
- Data: 2026-12-03
- Decisão: registro da marcação que a T53 (D-423: "só vamos remontar o Grid quando formos fazer tudo com o Rust") pediu e que as Decisões aprovaram (prompt 161, ponto 2, à consulta 054). Sem decisão nova do autor.
- Contexto: `[FRENTE RUST: código do Grid ou da mesa, T53 e D-423]` entra depois do `[GRID-CÓDIGO]` em 66 itens abertos ou parciais (N 34, L 16, I 9, K 4, B 1, H 1, J 1; com o K40, que já tinha a marca, são 67 e o K é 5, como o gerador conta; os 67 da proposta, menos quatro, mais N41, N42 e N43, abertos depois dela com a mesma natureza); o K40 já tinha a marca (T47). Os quatro que saíram, por terem decisão de regra pendente do autor (perguntas das Decisões): I11 (mira e forma travadas: quem se move escapa ou não), I12 (a fonte do alcance máximo do arremesso), K36 (o dano fenômeno: campo `fenomeno` ou dano físico comum em Fantasma e Sombra) e K27 (quanto custa o atacante acompanhar o alvo que se moveu). O K37 passa de [DECIDIR] a [FAZER] (o autor o encaminhou em 03/10: o Grid cobra a pressão pelo ataque feito e pelo recebido) e mantém a marca. O H7 mantém a marca, mas o código é do harness de calibração (`scripts/sim`), não do Grid; I15 e I8 também (interface). `scripts/gen-pendencias.mjs` passa a ler a marca (como lê o `[ADIADO]`: a outra etiqueta segue sendo a de tipo), a lista mostra "FRENTE RUST" na coluna do estado, e a contagem ganha uma linha com o total e os temas; a linha de explicação entra em "As marcas dos temas" do `Pendencias.md`. Os itens seguem abertos e contados. Ficam sem a marca: os itens de decisão de regra e os LIVRO-NO-GRID (N33, N34, K8, K20, L34, L83, L84, L94, I5, I9 têm o livro decidido nas T58 e T65 e nas T88 a T96, e só o tabuleiro leva a marca depois que o texto entra; L1 e A25, ver o relatório).
- Origem: prompt 161-decisoes, ponto 2; consulta 054.
- Estado: aplicada no ramo `decisoes-frente-rust`.

### D-430 · T64: o improviso das Artes universais não tem chão; age por Alvos e Alcance [tags: arcano, improviso, universais, area, a25, t64]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 08:47, pelo site do GitLab) "recomendado".
- Contexto: A25. A regra que a Cura já tem vale para as dezesseis universais: o improviso vai a alvos escolhidos, dentro do Alcance, e o que pega "todos que estiverem num pedaço de chão" é Efeito Especial. Sentir à distância é lido pelo Alcance (uma frase no livro). Aplicado em `regras.json` (`combinacoes.escopo`, `manifestacao.escopo`, a frase da tabela dos graus: "as universais", não mais as cinco; `notaArea`), em `/artes/regras` (a frase da tabela dos parâmetros e a caixa "Em revisão") e nas descrições de nível das universais que falavam em área no improviso, relidas (da pergunta: "exemplos e descrições de nível das universais que falem em área no improviso precisam ser relidos"), em `artes.json`: Morte 5 (efeito e exemplo), Fascinação 3 (exemplo), Forças 5 (exemplo), Matéria 6 (exemplo), Tempo 4 (efeito), Proteção 4 (efeito), trocando "numa área" por "nos alvos escolhidos" ou equivalente; as de Natureza que dizem "região" (sentido de lugar, não geometria) ficaram. A Área fica na tabela dos parâmetros enquanto o Inverno e o Semear o Ermo a usarem (N44, pergunta 91).
- Origem: DECISOES-AUTOR.md, T64; prompt 163-decisoes; pergunta 35, lote 04.
- Estado: aplicada no ramo `decisoes-artes`. A A25 fecha.

### D-431 · T65: os sete Efeitos sem forma: Explosão onde o Efeito é uma região; a Área sai onde o Alvos já conta [tags: arcano, efeitos, moldes, area, alvos, n34, t65]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 08:48, pelo site do GitLab) "recomendado".
- Contexto: N34. Onde É Embaixo, Hoste e Eco do Lugar usam a Explosão no mesmo grau, custo igual (mesmo formato da D-424: Área `padrao` com `molde` e `nota`). Sentir o Ermo perde a Área e o Alcance, que era fixo "em você", passa a ser comprado (até onde a região responde), custo igual. Empurrão, Dissipar e Legião perdem a Área; o Alvos conta corpos, feitiços (um por grau da régua de Alvos) e cadáveres (3 por grau), e o custo cai pelo grau que iria na Área. O Dissipar apaga pelo maior grau investido (D-060; da pergunta, o texto passa a dizer "ao maior grau que você investiu"); o texto da Legião passa a dizer "os cadáveres dentro do Alcance, até 3 por grau de Alvos". `escala`, `substitui` e o bloco `grid` não mudam (T21); o que o Grid lê diferente do livro é a N45.
- Origem: DECISOES-AUTOR.md, T65; prompt 164-decisoes; pergunta 36, lote 04.
- Estado: aplicada no ramo `decisoes-artes`. A N34 fecha.

### D-432 · T66: no cortejo, a folga da leitura diz até onde o olho alcança, em intervalos [tags: social, cortejo, leitura, e5, t66]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 08:51, pelo site do GitLab) "recomendado".
- Contexto: E5. No capítulo de Relações sociais (a leitura, em "Influência Estendida") e na folha de referência: "No sucesso você sabe se o passo já caiu. Com 6 de folga, o Mestre diz também se o passo fecha no próximo intervalo, com o gesto que você disser que vai dar; a cada 6 a mais, o olho alcança um intervalo mais longe (com 12, se fecha em até dois; com 18, em até três)." Da proposta da pergunta (implicações): se o jogador der um gesto diferente do anunciado, a resposta deixa de valer, dito no capítulo; a folha traz o resumo da regra.
- Origem: DECISOES-AUTOR.md, T66; prompt 165-decisoes; pergunta 37, lote 04.
- Estado: aplicada no ramo `decisoes-social`. A E5 fecha.

### D-433 · T67: Voz de Mel: Coração nas Mãos vale como o ato de +3, uma vez por alvo; as Palavras valem por uma cena [tags: social, voz-de-mel, tecnicas, regua, atos, t67]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 08:53, pelo site do GitLab) "recomendado".
- Contexto: Coração nas Mãos entra na tabela de atos com +3, jogada contra a Defesa Social, uma vez por alvo, e "de forma duradoura" sai da Técnica (`tecnicas.json`: "Altera a disposição e a lealdade de alguém: Ataque Social contra a Defesa Social do alvo e, se passar, vale como o ato de +3 na relação, uma vez por alvo."); o capítulo ganha a linha na tabela de atos e um parágrafo que diz que essa jogada move a régua. Palavra Calmante e Palavra que Acalma: "Por uma cena, baixa um nível a hostilidade de alguém (ou grupo) ainda não violento: ele age como se a relação estivesse um nível acima, sem passar do Neutro"; a régua fica onde estava. Desarmar, Encantamento e Voz que Move Multidões não mudam. A relação esfria como qualquer outra (T32). Da proposta da pergunta: o "uma vez por alvo" não volta depois de uma traição, e o "ter sido controlado e perceber" (−2) não vale quando o alvo descobre, porque a jogada passa pelo juízo dele. As frases que diziam em categórico que a conversa e a cena com dados não movem a régua ganharam a oração "(a única exceção é o Coração nas Mãos, da Voz de Mel...)": `relacoes-sociais.md` (o resumo, a abertura, "Conversa compra a cena", o subtítulo da Influência Estendida e a folha de referência), `qual-sistema.md` (duas), `regras.json` (`social`) e a página do Mestre. É consequência editorial da T67, pela proposta da própria pergunta 38 ("o capítulo ganha uma linha ... dizendo isso"; a pergunta avisa que a jogada contradiz a A-001), para o autor ver; nenhum número muda. A Técnica mantém "Altera a disposição e a lealdade de alguém" e só perde "de forma duradoura". A V-1e-D53 (item dos documentos da Veterana, sem linha no `docs/pendencias`) fecha.
- Origem: DECISOES-AUTOR.md, T67; prompt 166-decisoes; pergunta 38, lote 04.
- Estado: aplicada no ramo `decisoes-social`.

### D-434 · T68: as árvores novas de Proezas entram pelos buracos, uma por vez, e o que repete fica de fora [tags: proezas, tecnicas, arvores, d5, t68]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 09:01, pelo site do GitLab) "recomendado".
- Contexto: só registro, sem árvore agora. Entram, nesta ordem, como proposta Técnica por Técnica que o autor aprova antes (como na T18), com o número de `escalasProeza.trilhas` e o "aumenta ou substitui" da T2: as três de Perspicácia, Arremesso, Vigarista e Confessor. Força de Guerra não entra (Punho de Ferro continua Caminho, T61; Técnica que faltar vai para Punho de Ferro). Presença Aterradora e Salto ficam como referência. Confidente e Confessor esbarram na régua de Relação e seguem a T67 (Voz de Mel). O custo em XP segue a revisão da T25. As árvores voltam ao autor uma a uma.
- Origem: DECISOES-AUTOR.md, T68; prompt 167-decisoes; pergunta 40, lote 05.
- Estado: registrada no ramo `decisoes-social`. A D5 fecha como decisão.

### D-435 · T63: o par de punhos com a Técnica Punho como Arma Média: os dois ficam médios e fazem par, no ciclo 7 [tags: combate, punhos, par, tecnicas, d13, t63]
- Data: 2026-12-02
- Decisão (autor): (02/12/2026, 15:43, pelo site do GitLab) "opção 2" (contra a recomendada, sabendo do contra escrito na pergunta: o desarmado com a Técnica vira a melhor dupla do jogo, de graça).
- Contexto: com a Técnica (T61), cada mão bate 1d6 + Força e a dupla de punhos usa o ciclo 7 da arma mais lenta. Em `combate.md`, a tabela da dupla ganha a linha "Par de médias (só os Punhos com a Técnica Punho como Arma Média)" com 2 | 2 | 3 | 7 (a mesma divisão da "arma média na mão hábil", que também fecha em 7: o ciclo 7 é o decidido, a divisão é a conta da tabela existente), e o parágrafo "Dois Punhos contam como duas armas leves" ganha a frase do par de médias; a Técnica em `tecnicas.json` diz o mesmo. A decisão não diz o que acontece com a Rajada (o teto de 3 golpes é o da classe leve) nem com o Bloqueio quando os Punhos são médios: ficam como estão no texto dos Punhos leves, e isso não foi mexido. O nome da Técnica segue "Punho como Arma Média" (pergunta 92).
- Origem: DECISOES-AUTOR.md, T63; prompt 162-decisoes; pergunta 34, lote 03.
- Estado: aplicada no ramo `decisoes-proezas-1`. O D13 fecha.

### D-436 · T71: Agarrão do Urso: uma régua para as sete Técnicas [tags: proezas, tecnicas, agarrao-do-urso, agarrar, t71]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 09:54, pelo site do GitLab) "recomendado".
- Contexto: Projeção: solta e empurra pela regra do Empurrar (1 m mais 1 m por Margem da manutenção), com o dano do agarrão daquela manutenção. Prensa Crescente: a manutenção que supera soma +1d6; sai "o preso age com −1". Esmagar nos Braços: o dano base cai também no Igual. Escudo de Carne: contra quem ataca de fora, cobertura parcial (+2), e o golpe que erra você por até 2 acerta o agarrado. Dominar: a manutenção que supera soma +3d6; sai "quebra membros". Aperto Esmagador: a manutenção que supera parte a arma ou o escudo do agarrado (o objeto pelo Romper, pela T72) e ignora a Absorção da armadura dele. Abraço do Titã: o Abaixo conta como Igual; sai "nada escapa" e fica o tamanho "qualquer" da trilha. Em `tecnicas.json`; os textos vêm da pergunta (a proposta da Veterana, e a proposta da pergunta nos quatro marcados com asterisco). O Escudo de Carne mexe no Grid quando ele for refeito (T53); hoje é só texto.
- Origem: DECISOES-AUTOR.md, T71; prompt 168-decisoes; pergunta 43a, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-1`. Fecha o V-1e-D16 (D16, D54, D55, D56 e parte da V-1e-CAL1-f, itens dos documentos da Veterana, sem linha em `docs/pendencias`).

### D-437 · T72: Esmagamento pela Veterana; o Terremoto da Técnica é o Efeito de mesmo nome, no grau do nível [tags: proezas, tecnicas, esmagamento, terremoto, t72, t58]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 09:55, pelo site do GitLab) "recomendado".
- Contexto: Esmagamento (Atlas, nível 3): "Agarra um objeto e o esmaga: um Romper com +6 (trilha de Bônus, nível 3), sem gastar ação à parte. Contra o membro de alguém, é o dano comum de um golpe, sem localização." Terremoto (Quebra-Muralhas, nível 5): bate o chão e todos na área do Efeito Terremoto no grau 5 ficam Caídos, sem jogada, como no Efeito; aliados também; as fendas são descrição. A pergunta citava 4 x 4 m (a escala própria antiga do Efeito); o livro já passou o Terremoto para a Explosão (T58), então o texto diz a área do Efeito no grau 5 e a conta: a Explosão do grau 5, 6,5 m de diâmetro (da nota do prompt, que manda valer o tamanho do livro).
- Origem: DECISOES-AUTOR.md, T72; prompt 169-decisoes; pergunta 43b, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-1`. Fecha D18 (já fechada) e a ponta do Terremoto na V-1e-CAL1-f.

### D-438 · T73: o punhado de cura: o Segundo Fôlego cura o Vigor; o Estancar cura o dobro do Vigor [tags: proezas, tecnicas, cerne-vital, cura, t73]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 09:57, pelo site do GitLab) "recomendado".
- Contexto: Segundo Fôlego: "Recupera PV igual ao seu Vigor numa ação". Estancar: "Fecha um sangramento e recupera PV igual ao dobro do seu Vigor numa ação". As duas somam com a Regeneração (o texto dela passa a listar também o Estancar). Valem só em si pela T85 (prompt 179, outro ramo). Da pergunta: falta dizer se valem em outra pessoa; não foi escrito (a Veterana recomenda que sim; fica para a T85).
- Origem: DECISOES-AUTOR.md, T73; prompt 170-decisoes; pergunta 43c, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-1`. Fecha a ponta do V-1e-D21 (o número do punhado).

### D-439 · T74: ações extras e ação mental: cota única, e cada Técnica diz o que é [tags: proezas, tecnicas, acao-extra, acao-mental, cota, t74]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:04, pelo site do GitLab) "recomendado".
- Contexto: fica a trava do Cap. IX (uma ação extra a cada 6 Ticks). "Ação mental" ganha uma linha em `combate.md` (o que não move o corpo nem pede fala: lembrar, calcular, decidir, ler a situação). Em `tecnicas.json`: Coordenar (o próximo Preparo de um aliado custa −2 Ticks, mín. 1; saem "concede uma reação" e "reposiciona a iniciativa", que o desconto de Ticks substitui), Duplo Tempo (reflexiva: uma ação mental junto da física, fora da vez, sem Ticks), Pensar e Agir (a mesma, na sua vez), Maestria de Campo (o −2 do Coordenar para até 10 aliados), Mil Dedos (várias ações manuais finas numa ação só, de Velocidade 4), Pensamento Acelerado (por uma cena, as ações mentais não custam Ticks), Mente Acelerada (uma ação extra, que conta na cota). Da pergunta: as marcadas com asterisco (Coordenar, Maestria de Campo, Pensamento Acelerado) são proposta da pergunta, adotada. A ficha não calcula Técnicas (T38); o Grid lê a cota quando for refeito (T53).
- Origem: DECISOES-AUTOR.md, T74; prompt 171-decisoes; pergunta 44a, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-2`. Fecha a V-1e-D4 (com a T76; item dos documentos da Veterana, sem linha em `docs/pendencias`). **Em 07/12/2026 a D-519 (T151, "opção 2") substitui só o "de Velocidade 4" do Mil Dedos: passa à Velocidade 6; o resto desta decisão fica.**

### D-440 · T75: Velocidade Divina: a próxima ação cabe num Tick, sem ação extra [tags: proezas, tecnicas, vento, velocidade-divina, t75]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:25, pelo site do GitLab) "recomendado".
- Contexto: "O tempo parece congelar: a sua próxima ação inteira (Preparo, Golpe e Recuperação) acontece num só Tick. Ninguém vê o sinal, ninguém a interrompe e ninguém responde a ela com uma Reflexiva." Da proposta da pergunta: só ações de Velocidade até 7, 1 vez por cena, custo de hoje (6 de Energia e 1 de Vontade); soma com o Ataque Relâmpago sem quebrar a cota. Em `tecnicas.json`.
- Origem: DECISOES-AUTOR.md, T75; prompt 172-decisoes; pergunta 44b, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-2`. A V-1e-D51 fecha (item dos documentos da Veterana).

### D-441 · T76: os "reduzidos" ganham número pela régua que cada Técnica imita [tags: proezas, tecnicas, ticks, rajada, t76]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:30, pelo site do GitLab) "recomendado".
- Contexto: Tiro Rápido (o saque não custa os 3 Ticks; entra no Preparo do tiro). Disparo Múltiplo (um disparo na Velocidade da arma contra dois alvos a até 2 m um do outro; rola o acerto uma vez e compara com a Defesa de cada um, com −1d6 nos dois, sem o +2 de Velocidade). Ataque Relâmpago (o ataque extra ocupa só o Tick do Golpe, sem Preparo nem Recuperação; continua a ação extra da cota). Mil Cortes (na Rajada, cada golpe extra custa +1 de Velocidade em vez de +2; o −1d6 acumulado continua). Os números são propostas da pergunta, adotadas. Em `tecnicas.json`.
- Origem: DECISOES-AUTOR.md, T76; prompt 173-decisoes; pergunta 44c, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-2`. Fecha a parte de V-1e-D10 e a parte de Ticks de V-1e-D6 (itens dos documentos da Veterana).

### D-442 · T79: "contra a Proeza X" é disputa de nível; contra quem não tem a Proeza, vale a Defesa [tags: proezas, tecnicas, social, disputa, t79]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:43, pelo site do GitLab) "recomendado".
- Contexto: frase no "Como ler" de `/caminhos`: quando uma Técnica diz "contra" uma Proeza ou uma Arte, vale contra quem usa uma Técnica daquela Proeza ou um Efeito daquela Arte, e a disputa é de nível (o efeito só cede a nível efetivamente maior); contra quem não usa nada disso, vale a Defesa da regra comum. Mentira de Olhos (só a percebe Técnica do Olho da Verdade de nível maior que 1), Mentira Perfeita (Defesa Social contra leitura comum; contra o Olho da Verdade, só a Verdade Nua, nível 4, ou acima), Desmascarar (revela disfarce ou mentira de Técnica do Camaleão ou da Máscara de nível 1 e 2; "mundana" saiu do texto, pela T82), Fortaleza Mental (barra Comando, Marionete e Efeitos de Fascinação de nível até 4; os de 5 e 6 passam). Fascinação compara pelo nível do Efeito. A Fortaleza Mental é forte (quase imunidade a Comando e Marionete abaixo do 5).
- Origem: DECISOES-AUTOR.md, T79; prompt 174-decisoes; pergunta 45a, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-3`. Fecha a V-1e-D14 (com a T80; item da Veterana).

### D-443 · T80: Comando e Marionete: Defesa Social ou Mental, Técnica por Técnica, pelo verbo do texto (opção 2) [tags: proezas, tecnicas, comando, marionete, defesa, t80]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:54, pelo site do GitLab) "opção 2", contra a recomendada (o corte da Veterana).
- Contexto: Sugestão passa a Mental (contra a Defesa Mental). Ordem Curta, que rola Intimidação, passa a Social. Ordem que Pesa ("por reflexo") e Voz de Comando ficam Mental, e o resto de Comando também. A Ordem Curta fica a única de Comando contra a Social, ao lado do Tom de Autoridade. Em `tecnicas.json`.
- Origem: DECISOES-AUTOR.md, T80; prompt 175-decisoes; pergunta 45b, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-3`. Fecha V-1e-D30, o resto de V-1e-D22 e o item 23 de V-1e-CAL1-e (itens da Veterana).

### D-444 · T81: duração das Técnicas: o degrau escrito nas 16, pela tabela da pergunta [tags: proezas, tecnicas, duracao, comando, marionete, t81]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:58, pelo site do GitLab) "recomendado".
- Contexto: as 16 Técnicas ganham o degrau da tabela da pergunta 46: Sugestão e Empurrão Sutil 1 ação; Ordem que Pesa e Impulso Plantado 6 Ticks; Submissão, Compulsão, Campo Emocional e Titereiro 1 cena; Comando Irresistível e Aterrorizar várias cenas; Quebrar o Espírito e Purgar o Veneno horas; Reescrever Desejos, Palavra de Lei, Marionete e Corpo Inóspito 1 dia ou mais. Reparo Veloz faz a tarefa um degrau mais rápido na escada de intervalo do Cap. VIII. O "vários pontos" da Palavra de Lei vira "a recusa custa 2 + Margem de Força de Vontade, com teto de 6", e o "Como ler" ganha essa exceção ao teto de 4. Os degraus são propostas da pergunta, adotadas. A Carne de Granito e a Pele de Pedra não estão na tabela: ficam sem degrau escrito.
- Origem: DECISOES-AUTOR.md, T81; prompt 176-decisoes; pergunta 46, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-3`. Fecha V-1e-D6 e V-1e-D57 (itens da Veterana).

### D-445 · T82: mundano, para as Técnicas: o que não vem de Técnica, Arte, feitiçaria, poder de criatura nem item Nomeado [tags: proezas, tecnicas, mundano, t82]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:58, pelo site do GitLab) "recomendado".
- Contexto: frase no "Como ler" de `/caminhos`: "Mundano é o que não vem de Técnica, de Efeito de Arte, de feitiçaria, de poder de criatura nem de item Nomeado. A Centelha de quem age, sozinha, não tira o mundano: o soco de quem tem Centelha 3 é mundano, o Golpe do Titã não é." A Fortaleza Viva troca "não-mágico" por "mundano". Inescrutável e Imunidade deixam de proteger contra Técnica pela própria definição (a leitura por Técnica cai na T79): os textos delas já dizem "mundano" e não mudam. A 47c (gate de Perfuração) segue aberta, não foi tocada.
- Origem: DECISOES-AUTOR.md, T82; prompt 177-decisoes; pergunta 47a, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-3`. Fecha a parte de definição da V-1e-D37 (item da Veterana).

### D-446 · T83: Carne de Granito: +6 de Absorção contra Cortante e Perfurante [tags: proezas, tecnicas, pele-de-pedra, carne-de-granito, absorcao, t83]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 10:59, pelo site do GitLab) "recomendado".
- Contexto: "+6 de Absorção contra Cortante e Perfurante (golpes mundanos). Enquanto ativa, substitui a Pele de Pedra nesses dois tipos: a Absorção não soma." O "cortes leves" saiu, e a palavra "imune" também. O número é o da trilha de Absorção no nível 4, então o `efeito` da Técnica passa de `estado` a `soak` (a página mostra o selo +6). A duração não foi escrita: a tabela da T81 não cobre a Carne de Granito nem a Pele de Pedra.
- Origem: DECISOES-AUTOR.md, T83; prompt 178-decisoes; pergunta 47b, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-3`. Fecha a parte de número da V-1e-D37 (item da Veterana).

### D-447 · T85: as Técnicas de 0 PV: os textos da Veterana, Segurar o Baque até Crítico, e "estabilizar" no sentido do livro [tags: proezas, tecnicas, zero-pv, carne-teimosa, cerne-vital, t85]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:26, pelo site do GitLab) "recomendado".
- Contexto: Não Vou Cair ("Ao chegar a 0 PV ou menos, fica de pé por mais 6 Ticks; o dano continua contando para o limite de morte; ao fim, desmaia no PV em que estiver"; soma com o Segurar o Baque em sequência), Inquebrantável ("Golpe de Impacto deixa você em 0 PV, desmaiado, e PARA ali: só dano de outro tipo leva você abaixo do zero"), Não Sentir Dor ("Em fúria, continua lutando abaixo de 0 PV até o limite de morte; ao fim da cena, desmaia"), Vontade de Viver ("Por uma cena, age normalmente até Crítico"), Segurar o Baque (até Crítico; cair a 0 fica com o Não Vou Cair), Recuperação Acelerada (o Sangramento para sozinho ao chegar a 0 PV ou menos, sem a jogada do Estabilizar; no Tratar, o "recupera" dá 2 × Vigor em vez do Vigor, ainda até no máximo 1 PV), Segundo Fôlego e Estancar só em si. Em `tecnicas.json`.
- Origem: DECISOES-AUTOR.md, T85; prompt 179-decisoes; pergunta 48a, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-4`. Fecha os itens 1, 2, 5, 7, 8, 9 e 12 da CAL-3 D.2.2 (documentos da Veterana).

### D-448 · T86: Recusa à Morte segura a cena inteira; Imortalidade Tênue devolve da morte uma vez por dia [tags: proezas, tecnicas, carne-teimosa, cerne-vital, t86]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:26, pelo site do GitLab) "recomendado".
- Contexto: as duas viram reflexivas (o campo `tipo` passa de `ativa` a `reflexiva`; o custo não muda). Recusa à Morte: "Reflexiva, ao chegar a 0 PV ou menos. Até o fim da cena você não desmaia e não morre, qualquer que seja o PV, e age normalmente. No fim da cena, se o PV estiver no limite de morte ou abaixo, você morre; se não, desmaia." Imortalidade Tênue: "Reflexiva, quando um golpe levaria você ao limite de morte. Em vez de morrer, você fica 1 PV acima do limite, desmaiado, e depois de uma hora volta a 1 PV e acorda. Uma vez por dia. Só a destruição do corpo (queimado até as cinzas, desfeito, esmagado sob uma muralha) mata você." "Regenera membros" saiu. Os textos são propostas da pergunta, adotadas. O Tarrasque cita a Imortalidade Tênue por id e não muda.
- Origem: DECISOES-AUTOR.md, T86; prompt 180-decisoes; pergunta 48b, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-4`. Fecha os itens 4 e 11 da CAL-3 D.2.2; com a T85, a V-1e-CAL3-1 fecha.

### D-449 · T87: Mão de Ferro conta como arma no nível 1; atravessar o zero do Inquebrantável sobe para o Quebra-Montanhas [tags: proezas, tecnicas, punho-de-ferro, mao-de-ferro, inquebrantavel, t87]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:28, pelo site do GitLab) "recomendado".
- Contexto: Mão de Ferro: "Golpes desarmados contam como arma." (saem "(sem penalidade contra armados)" e a cláusula do zero). Quebra-Montanhas (nível 5): "O golpe também atravessa o zero do Inquebrantável." A descrição dos Punhos em `armas.json` e o `combate-tempo-bench.html` (gerado a partir dela) acompanham: "com a Técnica Mão de Ferro ele conta como arma; atravessar o zero do Inquebrantável é do Quebra-Montanhas".
- Origem: DECISOES-AUTOR.md, T87; prompt 181-decisoes; pergunta 48c, lote 05.
- Estado: aplicada no ramo `decisoes-proezas-4`. A V-1e-D42 fecha.

### D-450 · T88: o livro escreve o que se faz na Recuperação e fora da vez, como o Grid faz, com três acertos [tags: combate, pgr, recuperacao, fora-de-hora, divida, t88, k20, k8]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:28, pelo site do GitLab) "recomendado".
- Contexto: em `combate.md`, subseção nova "Três fases: o que se faz no Preparo e na Recuperação" (depois de "Dois sistemas de tempo"): na Recuperação, uma ação fora de hora, paga em dívida, com a guarda travada e uma por ação, pelo catálogo; uma Reflexiva; andar a 1 Tick por metro; testes de ação a −1d6, menos o ataque fora de hora, que rola sem penalidade. Entram as quatro travas, a borda 6 (uma Reflexiva e uma ação fora de hora no mesmo gatilho cabem as duas) e a borda 8 (a dívida acaba com a cena). Falar, largar um item e olhar em volta ficam com o Mestre. Os três acertos: sair da área vale no Tick do Golpe; levantar-se fora da vez custa 3 (a Velocidade do livro, e não os 2 do catálogo do Grid); o teste de Virtude para "levar o golpe adiante" não entra. O −1d6 não soma à escada do desvio de área. A pergunta 50 não traz frase entre aspas; a redação é da Executora, sobre as soluções da pergunta e o contexto dela.
- Origem: DECISOES-AUTOR.md, T88; prompt 182-decisoes; pergunta 50, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. A K20 fecha (com a T91). Para a frente Rust (N46): o catálogo do Grid cobra 2 para levantar-se, e os dados guardam o teste de Virtude de "levar o golpe adiante".

### D-451 · T89: o espelho da ação fora de hora continua e soma com o teste do golpe no Preparo (T62) [tags: combate, pgr, espelho, interrupcao, t89, t62, k8]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:31, pelo site do GitLab) "recomendado".
- Contexto: o ataque fora de hora que acerta alguém no Preparo atrasa a ação dele pelo espelho (tantos Ticks quantos o atacante pagou); se ainda causar dano, o alvo faz o teste da T62: falhando, perde a ação; passando, segue com a ação atrasada. O livro ganha a frase do espelho (em "Três fases", depois do que se faz na Recuperação), e o espelho vale quando o golpe acerta (como no §4.4), não só quando fere. A regra do teste da T62 (o limiar) ainda não fechou (pergunta 33e): o livro diz que o teste é o de quem recebe dano no Preparo, sem números. A frase da Rajada fica como está.
- Origem: DECISOES-AUTOR.md, T89; prompt 183-decisoes; pergunta 51, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. A borda 9 do K8 fecha.

### D-452 · T90: duas áreas na mesma janela: o desvio de área não conta na trava de uma por ação, mas soma a dívida [tags: combate, pgr, area, desvio, divida, t90, k8]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:31, pelo site do GitLab) "recomendado".
- Contexto: cada área que pega o personagem pode ser desviada, pagando os Ticks de novo, que se somam à dívida; o desvio não conta como a ação fora de hora da trava. O texto do desvio (em "Contra área") ganha a frase "O desvio não conta na trava de uma por ação; os Ticks se somam.", e a subseção "Três fases" repete a regra. Da pergunta (trava 2): a exceção vale também para quem ainda não entrou na luta.
- Origem: DECISOES-AUTOR.md, T90; prompt 184-decisoes; pergunta 52, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. Com a T88 e a T89, o K8 fecha.

### D-453 · T91: o abortar do Preparo entra no livro como o Grid faz; desviar é o desvio de área; a recarga perde tudo [tags: combate, pgr, abortar, desviar, recarga, t91, l34, k20]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:32, pelo site do GitLab) "recomendado".
- Contexto: parágrafo "Desistir no Preparo" na subseção "Três fases": quem desiste fica livre no Tick de agora e perde os Ticks e o que já pagou (T55, T62); desiste-se só para mover (1 Tick por metro), desviar de uma área (o desvio de emergência, com a jogada) ou se interpor (T92), nunca para atacar. A linha em aberto da Recarga fecha: mexer-se na recarga é desistir dela, e os Ticks de manivela se perdem. Da pergunta: no Golpe não se desiste.
- Origem: DECISOES-AUTOR.md, T91; prompt 185-decisoes; pergunta 53a, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. A L34 (Abortar e Desviar; já marcada fechada em 07/09/2026 pelo tabuleiro) e a K20 fecham pelo livro.

### D-454 · T92: o Interpor entra no livro com os seis pontos do Grid [tags: combate, pgr, interpor, t92, l34]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:32, pelo site do GitLab) "recomendado".
- Contexto: parágrafo na subseção "Três fases", depois do desistir, com os seis pontos (quem leva o dano, sem teste, alcance, o escudo não entra, um golpe só, duas portas e dois preços) e um exemplo curto; à distância, "na linha entre o atirador e o aliado", sem casas, e o Mestre julga a linha na mesa presencial. O livro separa o Interpor da linha "aliado à frente" da Vantagem tática (a nota é um parágrafo abaixo da tabela). Das implicações da pergunta, adotadas: o Interpor não vale contra área, e o golpe que já saiu com tempo de voo cai na frase do Mestre que o livro já tem; quem está livre e quer se interpor não tem porta própria no texto (a pergunta deixa a dúvida: pela régua de sair da área, pagaria o próprio Deslocamento; não escrevi isso).
- Origem: DECISOES-AUTOR.md, T92; prompt 186-decisoes; pergunta 53b, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. Com a T91, a L34 fecha.

### D-455 · T93: atravessar o espaço de outra criatura: aliado e caído deixam passar; inimigo barra; pular e esgueirar com o Mestre [tags: combate, movimento, espaco, t93, l94]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:32, pelo site do GitLab) "recomendado".
- Contexto: parágrafo em "Movimento: Deslocamento, Corrida e Salto": atravessa-se o espaço de aliado e de quem está no chão, sem terminar o movimento nele, salvo sobre o caído; o inimigo de pé barra (passar é derrubar, empurrar, atropelar ou contornar); pular por cima ou passar por baixo fica com o Mestre (D-087), com Atletismo ou Ginástica contra Dificuldade pelo tamanho, e quem falha para antes. Das implicações, adotadas: quem não quer barrar não barra, e o aliado que não quer deixar passar barra.
- Origem: DECISOES-AUTOR.md, T93; prompt 187-decisoes; pergunta 54, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. A L94 fecha.

### D-456 · T94: o empurrão que joga um corpo em cima de outro: o modelo do autor, com quem empurrou rolando pelo corpo e quatro freios [tags: combate, manobras, empurrar, colisao, t94, l83]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:33, pelo site do GitLab) "recomendado".
- Contexto: parágrafo depois do Empurrar, com os seis pontos da pergunta 55 (sair da frente; disputa de (Força ou Destreza) + Briga com as Massas; quem é atingido vence ou empata e segura, com 1d6 de Impacto e cai uma casa antes; quem empurrou vence e os dois ficam Caídos no mesmo lugar, e vencendo por 6 ou mais seguem o resto do recuo; uma colisão por empurrão; a criatura grande bate na primeira que toca). Os Efeitos de Arte que empurram ficam no interino (bate e cai uma casa antes) até uma pergunta própria ao autor. Pela T62, o 1d6 de quem bate é dano e pede o teste se ele estava no Preparo; quem é derrubado no Preparo não testa (da pergunta, não escrito no capítulo).
- Origem: DECISOES-AUTOR.md, T94; prompt 188-decisoes; pergunta 55, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. A L83 fecha.

### D-457 · T95: levantar do chão com alguém em cima: o desenho do autor, com o −2 só na disputa [tags: combate, manobras, derrubar, levantar, t95, l84]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:34, pelo site do GitLab) "recomendado".
- Contexto: depois do Derrubar: "Quem está Caído age normalmente, e levantar-se é uma ação de Velocidade 3. Se alguém está de pé no mesmo lugar, quem levanta vai para uma casa vizinha livre, pelo mesmo preço. Se não houver casa livre, ou se quiser ficar, disputa com quem está em cima: (Força ou Destreza) + Briga dos dois, −2 para quem está deitado, e o empate fica com quem está em cima. Perdendo, continua no chão e gastou a ação." O Caído continua sem penalidade nas outras jogadas. Da pergunta: um aliado em cima não disputa, sai (o Mestre resolve).
- Origem: DECISOES-AUTOR.md, T95; prompt 189-decisoes; pergunta 56, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. A L84 fecha.

### D-458 · T96: terreno difícil corta o movimento pela metade; linha de visão, altura e face ficam com o Mestre [tags: combate, movimento, terreno, visao, altura, t96, i5, i9]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 11:34, pelo site do GitLab) "recomendado".
- Contexto: frase em Movimento: "Em terreno difícil (lama, escombros, gelo, mato fechado, água pela cintura) o Deslocamento de Batalha, a Corrida e os Saltos caem pela metade. O que ele faz com a luta já está na tabela de restrição." As ações não custam Tick a mais. Linha de visão com o Mestre, sem traçado (D-087); altura na linha que já existe (terreno alto, −2); quem está de costas o Mestre diz. O desvio de emergência continua a 1 Tick por metro. O painel da mesa perde o "+1 Tick" (frente Rust, T53: N46).
- Origem: DECISOES-AUTOR.md, T96; prompt 190-decisoes; pergunta 57, lote 06.
- Estado: aplicada no ramo `decisoes-combate`. As decisões de regra do I5 e do I9 (terreno por hexágono, altura, face, linha de visão) fecham; o editor de cenário e o resto do caderno são código do Grid refeito.

### D-459 · T98: armadura sob armadura no raspão: soma os Bônus de Quase-Acerto e vale a maior Redução [tags: quase-acerto, armadura, empilhar, t98, k33]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 15:35, pelo site do GitLab) "recomendado".
- Contexto: em `/regras/quase-acerto`, ao lado do quadro Empilhar: "Quem veste uma armadura por baixo de outra (uma camisa de malha sob uma placa) soma os Bônus de Quase-Acerto das duas e usa a maior Redução do raspão; a peça de baixo não acrescenta mais nada ao raspão. Se a peça de baixo não couber sob a outra, o Mestre diz." Exemplo da camisa de malha (Bônus +1, Redução 1) sob a placa completa (Bônus +3, Redução 5): Bônus +4, Redução 5. Nenhum número muda.
- Origem: DECISOES-AUTOR.md, T98; prompt 191-decisoes; pergunta 58, lote 07.
- Estado: aplicada no ramo `decisoes-quase-acerto-armas`. A K33 fecha.

### D-460 · T99: a Técnica reflexiva de Defesa se declara quando o golpe é visto, antes de o atacante rolar [tags: combate, tecnicas, reflexiva, defesa, t99, v-1e-d11]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 15:35, pelo site do GitLab) "recomendado".
- Contexto: em `combate.md`, junto da tabela das Técnicas: "A Técnica reflexiva de Defesa se declara depois que o golpe é visto e antes de o atacante rolar, e soma ao número fixo da Defesa. No P/G/R, isso é do Preparo do atacante até o Tick do Golpe; na versão simplificada, que rola ao declarar, é junto da declaração do golpe." Das implicações da pergunta, adotadas: na Rajada decide-se golpe a golpe; no tiro com tempo de voo, antes do Golpe; contra ataque surpresa e Golpe Velado (T37) não se declara.
- Origem: DECISOES-AUTOR.md, T99; prompt 192-decisoes; pergunta 59, lote 07.
- Estado: aplicada no ramo `decisoes-quase-acerto-armas`. A V-1e-D11 fecha (item da Veterana, sem linha em `docs/pendencias`; as Técnicas de Quase-Acerto estão em pergunta ao autor).

### D-461 · T100: penalidades de fontes diferentes somam quando fazem sentido para a ação; o Mestre julga [tags: vida, desgaste, ferimento, penalidade, t100, g12]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 15:45, pelo site do GitLab) "todos as penalidades que fazem sentido, somam. ferimento + cansaço + veneno + doença + cegueira + etc e claro, é para uma atividade que faça sentido. vamos deixar para julgamento do mestre o que acumula dependendo da ação do personagem."
- Contexto: o autor foi além da opção 1 da pergunta. Em `/regras/vida-ferimentos-cura`, depois do quadro "As duas moedas": "O teto de 4 é só do Desgaste. O ferimento soma por cima, do mesmo pool, e só o piso de 1d6 segura o personagem: quem está em Desgaste 3 e leva um golpe Grave perde 4d6, e quem não tem tantos dados rola 1d6" (a frase da opção 1) e a frase geral "Penalidades de fontes diferentes somam quando todas pesam na ação; o Mestre diz quais pesam", com a lista do autor e o Cego da T59 (soma por fora, com o mesmo piso). A frase geral é a leitura da pergunta, da frase do autor.
- Origem: DECISOES-AUTOR.md, T100; prompt 193-decisoes; pergunta 60, lote 07.
- Estado: aplicada no ramo `decisoes-quase-acerto-armas`. A G12 fecha.

### D-462 · T101: arma leve no tier mortal: nenhuma regra nova; uma frase diz o que ela rende [tags: combate, armas, leve, t101, l56]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 15:47, pelo site do GitLab) "recomendado".
- Contexto: uma frase em `combate.md`, junto de "Armas leves agem mais vezes e defendem melhor": a leve acerta mais (Acerto +2), guarda melhor (+1 no Bloqueio), expõe menos (1 Tick de Preparo) e perde contra armadura de propósito. Nenhum número muda. A implicação da pergunta sobre a T62 (a leve quase não interrompe) espera o limiar da pergunta 33e e não foi escrita.
- Origem: DECISOES-AUTOR.md, T101; prompt 194-decisoes; pergunta 61, lote 07.
- Estado: aplicada no ramo `decisoes-quase-acerto-armas`. A L56 fecha.

### D-463 · T102: o Quase-Acerto é regra opcional; o Mestre decide se usa [tags: quase-acerto, combate, opcional, t102, l57]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:01, pelo site do GitLab) "a regra de Quase-Acerto é opcional, o Mestre que decide usá-la ou não. Quando passarmos para a parte do Grid vamos tentar simplificar ao máximo para o jogador (e também para o Mestre) de modo que a maior parte do cálculo já seja feito automático. Então o jogador vai apenas rolar o Acerto, inserir no sistema, e automaticamente já será calculado o Quase-Acerto."
- Contexto: o autor não escolheu nenhuma das três opções; a regra é a frase dele. O capítulo do Quase-Acerto e o de Combate dizem, no começo, que a regra é opcional (o Mestre decide se a mesa a usa, e o que o livro diz de raspão vale quando ela usa); a seção "Quase-Acerto" do Combate também. A tabela pronta de arma por armadura (opção 1) não foi pedida e não foi feita. A automação é da frente Rust (T53). As Técnicas de Quase-Acerto (V-1e-D11) estão em pergunta ao autor e não foram tocadas.
- Origem: DECISOES-AUTOR.md, T102; prompt 195-decisoes; pergunta 62, lote 07.
- Estado: aplicada no ramo `decisoes-quase-acerto-armas`. A L57 fecha.

### D-464 · T103: faixa de peso de arma pela Força: até P ÷ 20 com as duas mãos, até P ÷ 40 com uma [tags: armas, forca, peso, t103, b25]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:21, pelo site do GitLab) "recomendado".
- Contexto: em `armas-e-armaduras.md` ("Quem empunha"), no lugar de "Além da Pesada, o Mestre julga se o personagem consegue usá-la": "Quem empunha usa uma arma de até um vigésimo do seu peso máximo P (Levantar Peso) com as duas mãos, e de até um quadragésimo com uma. A classe da arma diz quantas mãos ela pede; o peso diz se você consegue usá-la." Exemplo: humano de Força 3 (P 123 kg), 6,2 kg com as duas mãos e 3,1 kg com uma. O que a arma vira além da Pesada continua com o Mestre. A ficha mostrar o limite fica para o site em Rust.
- Origem: DECISOES-AUTOR.md, T103; prompt 196-decisoes; pergunta 63a, lote 07.
- Estado: aplicada no ramo `decisoes-quase-acerto-armas`. Com a T104, a B25 fecha.

### D-465 · T104: o peso da arma de outro tamanho: o dobro por categoria acima de Médio, a metade por categoria abaixo [tags: armas, tamanho, peso, t104, b25]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:21, pelo site do GitLab) "recomendado".
- Contexto: em "Armas de outro tamanho" (`armas-e-armaduras.md`): "O peso também muda: o dobro por categoria acima de Médio e a metade por categoria abaixo. O montante de um Grande pesa 5,6 kg; o de um Enorme, 11,2 kg." (o montante do catálogo pesa 2,8 kg). Uma arma Enorme pesa ×4, e uma Colossal ×16 (da pergunta). O peso da arma da criatura sai do catálogo, sem campo novo.
- Origem: DECISOES-AUTOR.md, T104; prompt 197-decisoes; pergunta 63b, lote 07.
- Estado: aplicada no ramo `decisoes-quase-acerto-armas`. Com a T103, a B25 fecha.

### D-466 · T105: a Brigandina do catálogo já é o conjunto sobre a malha; vai haver também a Brigandina sem a malha [tags: armaduras, brigandina, precos, t105, g36]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:29, pelo site do GitLab) "opção 1. a brigantina já vem com a cota de malha, podemos colocar uma versão sem a cota de malha, com valores mais condizentes de absorção. a cota de malha costuma ser mais cara porque ela é o que as pessoas usam por baixo da armadura, para aumentar a proteção."
- Contexto: só a opção 1: a Brigandina do catálogo passa a contar a Camisa de malha por baixo. Em `armaduras.json`: preço 680 para 1.600 pc e peso 9 para 16 kg (680 + 900 = 1.580, arredondado pela regra da A-034; 9 + 7 = 16), a descrição diz que a peça vem com a camisa de malha e perde o "Melhor custo-benefício do período"; Absorções e Penalidade ficam. O catálogo de `custo-qualidade-e-equipamento.md` é gerado de `armaduras.json` (`gen-cap-itens.mjs`) e acompanha, como o `combate-tempo-bench.html` (gerado). A Brigandina sem a malha (peça nova, com valores próprios de Absorção) está em pergunta ao autor (65b) e não foi feita. **Fichas de jogador guardam cópia da peça (`src/lib/equip.ts`): nada foi migrado**, e quem já comprou a Brigandina fica com 9 kg e 680 pc até trocar a peça. Nenhuma ficha do bestiário usa a Brigandina.
- Origem: DECISOES-AUTOR.md, T105; prompt 198-decisoes; pergunta 65, lote 08.
- Estado: aplicada no ramo `decisoes-precos-armaduras`. A G36 fecha (a dominância entre as médias acaba).

### D-467 · T106: a Placa articulada sobe para 2.300 pc [tags: armaduras, placa-articulada, precos, t106, g37]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:42, pelo site do GitLab) "recomendado".
- Contexto: só preço: em `armaduras.json` e no catálogo de `custo-qualidade-e-equipamento.md`, a Placa articulada passa de 1.400 a 2.300 pc (1.894 × 1,2, a conta da A-034 pela família da transição); Absorção, Penalidade e peso não mudam. Ela vira a melhor e a mais cara das pesadas abaixo da completa. Nenhuma ficha do bestiário usa a articulada. Da pergunta: a reconciliação com a base 3 por dado ("a reconciliação final vem depois") move todas as pesadas juntas.
- Origem: DECISOES-AUTOR.md, T106; prompt 199-decisoes; pergunta 66, lote 08.
- Estado: aplicada no ramo `decisoes-precos-armaduras`. A G37 fecha.

### D-468 · T107: escudos grandes: uma escada contra projétil, Kite +1 e Scutum +2 [tags: escudos, kite, scutum, paves, projetil, t107, g38]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:42, pelo site do GitLab) "recomendado".
- Contexto: o Kite ganha +1 e o Scutum +2 contra projéteis rápidos, como o Pavês já tem (+3); preços e Penalidades ficam. Heater leve e barato, Kite cobre mais, Scutum cobre quase tudo, Pavês é a parede. **Número de combate: no livro agora** (a tabela de escudos e um parágrafo de `armas-e-armaduras.md`); **no dado só com o site em Rust** (T21, como na T47): `escudos.json` guarda hoje `vsProjetilRapido.bonus` 3 no Pavês e 0 no Kite e no Scutum, e a mesa e o motor o leem; não foi mexido (N47). Da pergunta: o Scutum chega a +5 contra flecha com −3, perto do Pavês (+6 com −4), e é 1,5 kg mais pesado que ele.
- Origem: DECISOES-AUTOR.md, T107; prompt 200-decisoes; pergunta 67, lote 08.
- Estado: aplicada no ramo `decisoes-precos-armaduras`, só no livro. A G38 fecha.

### D-469 · T109: colheita e extração: tirar o material do mundo é trabalho como outro qualquer [tags: oficios, extracao, colheita, material, t109, g13]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:55, pelo site do GitLab) "recomendado".
- Contexto: em "Oficina, material e ajuda" de `acoes-oficio-e-mundo.md`, sem tabela nova: "Tirar o material do mundo (caçar e abater, cortar lenha, colher erva, minerar) é trabalho como outro: para vender, é Ganhar a vida com a Habilidade que cobre o trabalho (Sobrevivência, Herbologia, Agricultura, Couraria para curtir; quem minera sem ofício trabalha na faixa de serviço simples); para usar na própria peça, o que se tira vale o preço da mercadoria e substitui o material. O Mestre põe Requisito e Dificuldade pela linha da tabela que mais se parecer. Exemplo: uma semana de caça rende as peles que o curtidor transforma em couro, e o couro vale o preço do catálogo." Minerar fica sem Habilidade própria. A parte de venenos do G13 segue na pergunta 69c e o catálogo de venenos não foi tocado.
- Origem: DECISOES-AUTOR.md, T109; prompt 201-decisoes; pergunta 69a, lote 08.
- Estado: aplicada no ramo `decisoes-precos-armaduras`. A G13 segue aberta (só a colheita e a extração fecham).

### D-470 · T111: o preço do gesto do cortejo: uma tabela em pc pelo nível de vida do alvo (opção 2); o ⚑ sai [tags: social, cortejo, gesto, preco, t111, e6]
- Data: 2026-12-03
- Decisão (autor): (03/12/2026, 16:57, pelo site do GitLab) "opção 2" (contra a recomendada).
- Contexto: em `relacoes-sociais.md`, o ⚑ sai da frase do preço do gesto, que passa a dizer: nível 1 custa um dia do custo de vida do alvo, nível 2 dois dias, nível 3 quatro dias (arredondado), com a tabela da pergunta 70 (de Miserável, 12 pc por semana, a Aristocrata, 1.500 pc: de 2 a 6 pc até 190, 380 e 750 pc), e a frase de que o nível vem da descrição, e não do dinheiro. Número de economia novo num capítulo social; o `custo-de-vida.json` e os arquivos que a D-386 congelou não foram tocados. A implicação escrita na pergunta (o nível de vida do alvo precisa aparecer nas fichas de NPC, o que hoje não acontece) virou a pendência E13; as fichas não foram preenchidas.
- Origem: DECISOES-AUTOR.md, T111; prompt 202-decisoes; pergunta 70, lote 08.
- Estado: aplicada no ramo `decisoes-precos-armaduras`. A E6 fecha.

### D-471 · Prompt 203: I11 (a parte da Arte), I12 e K36 já estavam decididos; saem como frente Rust, e duas pontas de texto viram pergunta [tags: pendencias, grid, rust, i11, i12, k36, d-072, d-084, c-041]
- Data: 2026-12-03
- Decisão: registro, sem decisão nova do autor (prompt 203 das Decisões). I11, a parte da Arte: decidida no livro (`regras.json`, `arcano.tempoDaArte`, D-084: "Na declaração se compra o tamanho, no Tick do Golpe se dá a forma e a mira"); só o Grid diverge, e o item leva `[FRENTE RUST]`; a parte do golpe de arma foi ao autor com o K27 (pergunta 96). I12: decidido na D-072 (a Máxima do arremesso vem do FAA e do peso); o dado (`distMax` das armas de arremesso em `armas.json`, `combate.alcance.faixas` em `regras.json`) NÃO foi mexido, porque a mesa o lê (`grid.astro` importa `src/lib/alcance.ts`): a parte do dado e do código leva `[FRENTE RUST]`. K36: decidido (C-041, R21); o campo `tipoDano: "fenomeno"` já existe nas fichas de Fantasma, Sombra, Espectro e Assombração e no schema; o texto da K36, que dizia que não havia campo, foi corrigido, e falta o Grid ler o valor (`[FRENTE RUST]`). Duas pendências [DECIDIR] novas, sem mudar texto: D22 (a Fortaleza Mental não diz quanto dura) e D23 (a última frase da Imortalidade Tênue pode valer também depois do uso do dia).
- Origem: prompt 203-decisoes.
- Estado: aplicada no ramo `decisoes-frente-rust-2`.

### D-472 · T62: a regra inteira do golpe no Preparo (limiar, par e teste), uma só para toda ação; substitui os prompts 148 a 150 (T54 a T56) [tags: combate, pgr, preparo, interrupcao, concentracao, limiar, t62, t54, t55, t56, a23]
- Data: 2026-12-04
- Decisão (autor): 02/12 a 04/12/2026 (perguntas 32a a 32e, 33a a 33d e 33e, esta "recomendado" em 04/12, 12:06; blocos T54 a T56 e T62 de DECISOES-AUTOR.md): ao sofrer dano no Preparo de qualquer ação (a Arte inclusive) ou ao sustentar uma Arte, o personagem compara o dano sofrido (o que passou da Absorção) com o limiar = (Atributo + Habilidade) × 2 + 2 × mín(Centelha, Habilidade), com o par livre (o maior entre Vigor, Compostura e Raciocínio; o maior entre Resistência e Concentração). Até o limiar, sem teste; acima, teste do mesmo par contra Dificuldade igual ao dano; passa quem supera, empatar é falhar; a Força de Vontade entra como +1d6 antes da jogada (T54). Falhando, a ação cai e perde os Ticks e o que já foi pago; o que só seria pago depois não se perde; na Arte o Mana sai na declaração e se perde, desistir no Preparo também o perde, no sustentado nada volta, e o Ritual segue a regra (T55). Só o dano pede o teste, o atordoamento se resolve antes, dano no Tick do Golpe não desfaz a ação, e o Mestre pode não usar a regra ou mudar o limiar. As T54 a T56 viram casos desta regra; o "sem piso" da T56 é trocado pelo limiar.
- Contexto: em `combate.md`, subseção "Três fases", o parágrafo "O golpe no Preparo", com os exemplos da pergunta 33e (limiar 6, 16, 22 e 30) e um exemplo meu (o médio que leva 9 ou 19); o espelho da T89 (D-451) passa a citar o limiar e o teste. Artes: `regras.json` (`arcano.concentracao.aoSofrerDano` remete à regra geral; o `aRevisar` fica só com a Habilidade definitiva da concentração, T31, ADIADO; a linha do Preparo e do Mana saiu da caixa "Em revisão"), `condicoes.json` (a nota do Efeito sustentado) e `/artes/regras` (o sustentar, o Preparo da conjuração, o esticar e o Ritual). Na pendência 14 do `Arcano_revisao.md`, a marca de decidida. O limiar como número na ficha fica para o site em Rust (T53); a ficha de hoje não mostra nada da concentração. **Não criei manobras de interrupção** (o autor quer pensar nelas depois). Os prompts 148, 149 e 150 foram SUBSTITUÍDOS pelo 204.
- Origem: DECISOES-AUTOR.md, T62; prompt 204-decisoes.
- Estado: aplicada no ramo `decisoes-combate-t62`. A A23 fecha de vez (pontas a, b e c: T51, T52, T54 a T56, T62).

### D-473 · T131: o Tick é um instante só: o que nasce num Tick só vale do Tick seguinte em diante [tags: combate, pgr, tick, simultaneo, t131, l1]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 12:05, pelo site do GitLab) "recomendado".
- Contexto: três frases em "Golpes no mesmo instante" de `combate.md`: tudo o que sai no mesmo Tick é lido como o mundo estava quando as declarações terminaram; ferimento, condição, queda, posição e Guarda sob pressão que nascem no Tick só valem do Tick seguinte; quem é derrubado ou morto num Tick ainda dá o golpe que saía naquele Tick (a morte dos dois é possível), e o que estava agendado para depois morre com ele. Exceções que o livro já tem: a interposição e o desvio de área no Tick do Golpe. Das implicações, adotadas: a versão simplificada não muda; o teste de quem sofre dano no Preparo (T62) rola sem a penalidade do ferimento que aquele mesmo golpe abriu.
- Correção da Revisora (26b2e6c1): a frase "o segundo já pega −2" do quadro "Guarda sob pressão" em `combate.md` ganhou a ressalva da pergunta: desde que não caia no mesmo Tick, porque a Guarda sob pressão que nasce num Tick só vale do Tick seguinte.
- Origem: DECISOES-AUTOR.md, T131; prompt 223-decisoes; pergunta 95, lote 12.
- Estado: aplicada no ramo `decisoes-combate-t62`. A L1 fecha pelo livro (a parte do Grid é frente Rust: N49).

### D-474 · T132: o golpe acompanha o alvo que se afastou: anda no Preparo; quem não alcança troca de alvo ou perde o golpe [tags: combate, pgr, movimento, preparo, investida, t132, k27, i11]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 12:06, pelo site do GitLab) "recomendado".
- Contexto: nos Ticks de Preparo que faltam, quem ataca anda atrás do alvo um Deslocamento de Batalha por Tick, sem custo novo (o "Preparo andando" da Investida; correndo, é a própria Investida). No Tick do Golpe o golpe cai no alvo declarado se ele estiver ao alcance; se não, em outro ao alcance (corpo a corpo, junto de você; arremesso e tiro, no alcance da arma), como na Rajada; sem ninguém, sai no ar e a Recuperação vem inteira. Em `combate.md`: o parágrafo "Acompanhar o alvo que se afastou", antes de "Como toda arma tem ao menos 1 Tick de Preparo", e a frase do Movimento ("O primeiro Tick é de graça") ganha a ressalva de que no P/G/R o Preparo pode ser andado inteiro, com a Investida como remissão: é a ressalva da opção que casa as duas frases do livro. Das implicações, adotadas: a posição que vale no Tick do Golpe é a do começo dele (T131), e o Mestre diz se a surpresa vale para o novo alvo.
- Origem: DECISOES-AUTOR.md, T132; prompt 224-decisoes; pergunta 96, lote 12.
- Estado: aplicada no ramo `decisoes-combate-t62`. A K27 fecha, com a metade de golpe de arma do I11.

### D-475 · T112: a Brigandina sem malha: peça leve nova; sobre a camisa, vale a linha do conjunto [tags: armaduras, brigandina, precos, t112, t105, g36]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 11:29, pelo site do GitLab) "recomendado".
- Contexto: o catálogo passa a ter duas peças: a **Brigandina sobre malha** (a da T105, mesmo id `brigandina`, 1.600 pc, 16 kg, classe média; o nome em `armaduras.json` passa a "Brigandina sobre malha / coat of plates") e a **Brigandina sem malha**, nova: classe leve (Bônus QA +1, Redução 1), Impacto 4, Corte 5, Perfuração 2 com N0, Penalidade −1, 9 kg, 680 pc, acesso 6. No livro (`armas-e-armaduras.md`): a linha nova na tabela de armaduras, a descrição ("Placas pequenas rebitadas em tecido. Ponto fraco nas frestas: a ponta fina acha o vão") e a frase "A Brigandina sem malha vestida sobre a Camisa de malha é a Brigandina sobre malha: use a linha dela, e não a conta do Empilhar. A malha fecha as frestas das placas." **Número de combate de peça nova: no livro agora, no `armaduras.json` só com o site em Rust (T21, como na T107)**: por isso o catálogo de preços gerado (`gen-cap-itens.mjs`) ainda não lista a peça nova (N50). Das implicações da pergunta, adotadas só no que o prompt manda: o "Melhor custo-benefício do período" já tinha saído na T105 e não voltou. Sobre a Cota de malha e sobre o gambeson a pergunta deixa ao Mestre (D-087): não escrevi nada. Fichas salvas guardam cópia da peça (`src/lib/equip.ts`): nada foi migrado. A G81 (a linha de ofício da Brigandina) segue [DECIDIR] e não foi tocada.
- Origem: DECISOES-AUTOR.md, T112; prompt 205-decisoes; pergunta 65b, lote 12.
- Estado: aplicada no ramo `decisoes-armas-precos`. Completa a T105 (a G36 já estava fechada).

### D-476 · T142: o preço dos machados: o menor perto de 50% da espada, o maior a 75%; hastes fora [tags: armas, machado, precos, t142, t108, g39]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:46, pelo site do GitLab) "recomendado".
- Contexto: completa a T108 (o autor: "vamos colocar de 50% a 75% do valor da espada, dependendo do tamanho do machado"): leve 50%, média 62,5%, pesada 75%. Em `armas.json`: Machadinha 80 para 75 pc, Machado de Arremesso 80 para 75 pc, Machado 300 para 160 pc, Machado Pesado 650 para 530 pc. Alabarda e Glaive ficam. O catálogo do capítulo de custo e o `combate-tempo-bench.html` são gerados e acompanharam. A frase entra no capítulo de custo, junto do preço base do catálogo: "O machado custa de metade a três quartos da espada do mesmo tamanho: a espada pede mais técnica, mais trabalho e metal melhor. Quanto menor o machado, mais perto da metade." O exemplo de qualidade foi refeito com a base 160 (Sucata 25, Tosco 55, Bom 800, Ótimo 4.800, Excelente 11.200, Relíquia 16.000, da pergunta). Da pergunta, não aplicado: a linha do Machado na escala de dias do Ofício (11 dias, o tempo da espada) pede uma frase ou sai, e isso mexe na D-393; nada foi mudado lá. O Machado de lenhador (35 pc) e a Machadinha de ferramenta (25 pc) das mercadorias ficam fora (ferramentas). Fichas salvas guardam cópia da peça: nada migrado.
- Origem: DECISOES-AUTOR.md, T142; prompt 233-decisoes; pergunta 68b, lote 12.
- Estado: aplicada no ramo `decisoes-armas-precos`. A G39 fecha.

### D-477 · T143: venenos: tabela completa, veneno por veneno, com custo na origem e Dificuldade perto e longe; a lei com o Mestre [tags: venenos, precos, obtencao, t143, t110, g13]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:46, pelo site do GitLab) "recomendado".
- Contexto: completa a T110 ("o mais completo possível, vamos colocar o custo, dificuldade de obtenção perto de onde é extraído a base do veneno e a dificuldade quando é longe"). Em `venenos.json`, cada veneno ganha `base`, `ondeSeAcha`, `custoNaOrigem` (pc) e `dificuldadeObter` (perto e longe); em `acoes-resistir.md`, depois da tabela de venenos, a tabela e o texto "Obter um veneno" da opção 1, palavra por palavra; em `custo-de-servico-e-itens.md`, a frase que deixa "a diferença de preço entre regiões" para depois ganha a exceção dos venenos. Os números são os da tabela da pergunta (7, 15, 30, 30, 170 e 4.300 pc; Dificuldades 5 a 20 perto, 10 a 25 longe). **Provisórios, como a própria pergunta diz:** as doses por caçada (a jararaca rende 2 doses por dia de caça, o pote de curare 4 doses em 2 dias, a aranha gigante 4 doses no corpo, o basilisco 2) e o custo do basilisco (Ameaça 4 provisória, tabela de desafio do desafio 4 provisória, e o preço do sobre-humano adiado, G73); não vão para o livro, só para a pendência G85. A ficha do basilisco não tem hálito: anotado, não criei. O catálogo de venenos não é o catálogo gerado de equipamento (esse não foi tocado).
- Origem: DECISOES-AUTOR.md, T143; prompt 234-decisoes; pergunta 69c, lote 12.
- Estado: aplicada no ramo `decisoes-armas-precos`. A G13 fecha (com a T109).

### D-478 · T144: arremesso com uma ou duas mãos: exemplos em três famílias, P/8 pede as duas, e duas mãos no que sai de uma vão à metade [tags: arremesso, maos, faa, t144, t117, h3]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 14:15, pelo site do GitLab) "recomendado".
- Contexto: completa a T117 (o autor recusou a pegada de 13 cm: "tanto o formato quanto o peso influenciam se vai ser jogado com uma ou duas mãos... vamos dar alguns exemplos de formatos que são jogados com uma mão, outros que são jogados com duas mãos. Vamos deixar claro que a Firula (descrição do jogador) pode mudar como um objeto é lançado, mas a palavra final é do Mestre"). Em `acoes-corpo-e-movimento.md`, depois do FAA e da tabela da Máxima: o quadro da opção 1, palavra por palavra (o que sai de uma mão, o que sai com as duas, o peso depois do formato, a descrição que muda a mão, lançar com as duas o que sairia de uma vai à metade da Máxima). Das implicações, adotada: quem lança com as duas não segura escudo nem arma naquele golpe. O dano do objeto lançado fica na B26; a telecinese fica fora.
- Origem: DECISOES-AUTOR.md, T144 (e T117); prompt 236-decisoes; pergunta 77b, lote 13.
- Estado: aplicada no ramo `decisoes-armas-precos`. A H3 fecha.

### D-479 · T114: o morto-vivo que cria outro: o criador comanda no máximo tantas crias quanto a sua Centelha [tags: bestiario, mortos-vivos, crias, centelha, t114, rp-24]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:07, pelo site do GitLab) "recomendado".
- Contexto: as fichas ficam como estão (a cria serve até o criador ser destruído e depois fica livre), com uma frase a mais, pelo editor B3 (com o "antes" e o dry-run; mudança de texto, nenhum número calculado): o criador comanda no máximo tantas crias quanto a Centelha dele, e passado o teto a vítima não se ergue. Sombra (Centelha 2) e wight (2): 2; assombração (3): 3; espectro (4) e mohrg (4): 4. **A sombra** diz "presa ao mesmo destino", sem dizer que obedece; entrou no teto como as outras crias, pela leitura da opção (a frase dela diz "A sombra mantém no máximo 2 crias"); a fonte não diz que ela não obedece. O servo do mohrg ("sob o comando dele", sem "até ser destruído") ficou como estava: a opção só sugere alinhá-lo à base (Servo de Ossos), e isso não foi decidido.
- Origem: DECISOES-AUTOR.md, T114; prompt 207-decisoes; pergunta 74, lote 09.
- Estado: aplicada no ramo `decisoes-bestiario-regras`. A RP-24 (item dos documentos de poderes, sem linha em `docs/pendencias`) fecha.

### D-480 · T115: a Habilidade de criatura acima de 6: uma Habilidade por ponto de Centelha acima de 6, até a Centelha [tags: bestiario, habilidade, centelha, teto, t115, c10]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:13, pelo site do GitLab) "não entendi porque o teto de habilidade das criaturas está 5 e não 6. no momento podemos considerar que as habilidades são limitadas pela Centelha. Então quem tem Centelha acima de 6 pode ter habilidades acima de 6. vamos considerar que para cada ponto acima de 6 a criatura pode ter 1 habilidade até o nível da Centelha. então com Centelha 7, 1 habilidade, até nível 7. Centelha 8, até duas habilidades nível 8. centelha 9, até 3 habilidades nível 9. Etc."
- Contexto: o autor não escolheu opção; a regra é a frase dele. Em `centelha.md` (o quadro "O teto do jogador é 6") e em `regras.json` (`notaEscalaCentelha`), a frase "Do 7 para cima ela só engorda ataque, as Defesas, Energia e Mana" passa a dizer que vale também nas Habilidades que passam de 6 pela regra do bestiário, e a regra entra por extenso; o personagem segue com o teto 6. **Conferi as 326 fichas** (as `habilidades` e as `habilidadesSec`; uma Habilidade acima de 6 só vale se não passa da Centelha, e não pode haver mais delas que a Centelha menos 6): só sete passavam, todas na Integridade, e baixaram ao teto, pelo editor B3 (com o "antes" e o dry-run): **Diabo Chifrudo 7 para 6, Fênix 7 para 6, Ghaele Azata 7 para 6, Linnorm do Gelo 7 para 6, Linnorm dos Lagos 8 para 6, Unicórnio 7 para 6 e Planetar 8 para 7**. Número calculado que muda (o motor): a Defesa Mental cai 1 em cada uma (35 para 34, 37 para 36, 36 para 35, 33 para 32, 29 para 28 e 41 para 40) e 2 no Linnorm dos Lagos (36 para 34); nenhum outro derivado muda. **`scripts/fixtures/criaturas-esperado.json`**: a entrada das sete segue o site, e o `--atualiza-esperado` regravou o esperado inteiro (entraram também as três `jogada` acrescentadas ao fixture: Diabo Chifrudo 25, Ghaele Azata 21, Planetar 24); esperado conferido por a Revisora (b10fea1d). O Desafio das fichas que mudaram fica para a recalibração do bestiário: anotado na pendência B38, não medido. Correção da Revisora: as frases de crias da D-479 foram separadas com ". " pelo editor B3.
- Origem: DECISOES-AUTOR.md, T115; prompt 208-decisoes; pergunta 75, lote 09.
- Estado: aplicada no ramo `decisoes-bestiario-regras`. A V-1e-C10 (item dos documentos da Veterana, sem linha em `docs/pendencias`) fecha.

### D-481 · T116: "Em pânico" vira estado completo: −4 em todas as jogadas (não nas Defesas), e só age para fugir [tags: condicoes, panico, t116, rp-60]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:14, pelo site do GitLab) "opção 2", contra a recomendada.
- Contexto: uma entrada em `/regras/condicoes`, depois do Amedrontado: "**Em pânico.** −4 em todas as jogadas (não nas Defesas), e só age para fugir." A nota da condição em `condicoes.json` deixa de dizer "sem regra no livro" e diz a regra; o campo `acao: -4` (que o painel lê) já era −4 e **não mudou**. O painel da mesa e o Grid conferem com o livro quando forem refeitos no Rust (T53): N51.
- Origem: DECISOES-AUTOR.md, T116; prompt 209-decisoes; pergunta 76, lote 09.
- Estado: aplicada no ramo `decisoes-bestiario-regras`. A RP-60 (item dos documentos de poderes, sem linha em `docs/pendencias`) fecha.

### D-483 · T118: domínio e hospedagem escolhidos só quando tudo estiver pronto; o site hospedado é o do Rust [tags: hospedagem, dominio, rust, j2, t118]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:23, pelo site do GitLab) "dominio e hospedagem que vamos escolher quando tudo estiver pronto, o site que vai ser hospedado é o feito em Rust, então não temos que nos preocupar com o feito em REact".
- Contexto: a opção 3 da pergunta ("Escolher só quando o Rust estiver pronto"): a pergunta volta na fase final do Rust (a do aceite e do domínio, R7), com os planos dos hospedeiros conferidos naquele dia. O J2 passa a ESPERA, ligado ao R7. Só registro: nada de configuração, DNS ou hospedagem agora.
- Origem: DECISOES-AUTOR.md, T118; prompt 210-decisoes; pergunta 79, lote 09.
- Estado: aplicada no ramo `decisoes-glossario-nomes`. O J2 segue aberto, como ESPERA.

### D-484 · T119: "esquiva" sai dos apelidos da Defesa no glossário, e a Margem de Quase-Acerto ganha verbete [tags: glossario, autolink, esquiva, quase-acerto, t119, j12, j14]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:24, pelo site do GitLab) "recomendado".
- Contexto: "bloqueio" fica como apelido da Defesa; "esquiva" sai (os links errados caem, e os 8 certos, onde ela é a Defesa, deixam de existir). O verbete novo "Margem de Quase-Acerto" (id `margem-qa`) liga só pelo nome inteiro e por "Margem de QA"; a definição vem do capítulo do Quase-Acerto (Bônus QA da arma + Bônus QA da armadura do alvo; erro menor ou igual a ela é raspão; regra opcional, D-463). Os outros apelidos que erram (Ticks por "velocidade", Valor Passivo por "passiva", Técnica por "poder", Firula por "manobra") ficam para outra pergunta (J20).
- Origem: DECISOES-AUTOR.md, T119; prompt 211-decisoes; pergunta 80a, lote 09.
- Estado: aplicada no ramo `decisoes-glossario-nomes`. J12 e J14 fecham.

### D-485 · T120: o verbete "Nível" do glossário vira "Nível de Técnica" [tags: glossario, autolink, nivel, t120, j15, j16]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:24, pelo site do GitLab) "recomendado".
- Contexto: o verbete `banda` passa a ter o termo "Nível de Técnica" e liga só pelo nome inteiro, como o "Nível de Perfuração" da A-029; a palavra "nível" solta deixa de ser link (os 125 links errados do J16 e os 202 do J15 caem de uma vez). O "nível da Arte" fica sem link. Os apelidos antigos do verbete ("faixa de poder", "banda") não foram tocados. Conferi os capítulos, as páginas e os dados em busca de texto que cite "Nível" como termo do glossário: não há.
- Origem: DECISOES-AUTOR.md, T120; prompt 212-decisoes; pergunta 80b, lote 09.
- Estado: aplicada no ramo `decisoes-glossario-nomes`. J15 e J16 fecham.

### D-486 · T122: os nomes dos degraus 7 a 12 da Centelha: Ascendido, Patrono, Potestade, Titã, Divindade, Primordial [tags: centelha, degraus, nomes, t122, m-08b]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:27, pelo site do GitLab) "7 Ascendido,8 Patrono,9 Potestade,10 Titã,11 Divindade,12 Primordial.".
- Contexto: os nomes do autor trocam o "Divino · a nomear" em `regras.json` (`escalaCentelha`, e a marca `provisorio` dos seis degraus sai, e a nota `notaEscalaCentelha` deixa de dizer que são provisórios) e em `/regras/centelha` (o quadro "O teto do jogador é 6": a frase "ainda não foram escolhidos" diz os seis nomes). A mesa (`/mesa/referencia`) lê o mesmo `rotulo` e mostra os nomes novos sozinha. Conferi onde mais o degrau aparece: a ficha e o bestiário não gravam o rótulo.
- Origem: DECISOES-AUTOR.md, T122; prompt 214-decisoes; pergunta 83, lote 10.
- Estado: aplicada no ramo `decisoes-glossario-nomes`. A M-08b (item dos documentos do Jogador novo, sem linha em `docs/pendencias`) fecha.

### D-487 · T123: três Técnicas com nome de termo do livro: Centelha vira Fole, Proeza do Destino vira Tente novamente, Porte vira Envergadura [tags: tecnicas, nomes, t123, v-1e-d19]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 09:09, pelo site do GitLab) "Centelha -> Fole Proeza do Destino -> Tente novamente Porte -> Envergadura".
- Contexto: em `tecnicas.json`, o `nome` da Técnica Centelha (Brasa 1) passa a Fole; o de Proeza do Destino (Presságio 5), a Tente novamente (grafia do autor, com n minúsculo); o de Porte (Semblante 1), a Envergadura. Os `id` ficam (`centelha`, `caminho-do-destino`, `porte`), e por isso o "Requer" das Técnicas que as exigem (Incitar, Inflamar, Discurso Ardente e Atear o Ânimo; Olho do Oráculo; Olhar Severo, Imponência, Aura de Comando e Olhar que Cala) se atualiza sozinho, pelo nome. Frases à mão: "Soma com a Proeza do Destino" (Reflexos Premonitórios e Olho do Oráculo) passa a "Soma com Tente novamente". Conferi os capítulos, as páginas e os dados: nenhum outro texto cita essas Técnicas pelo nome velho.
- Origem: DECISOES-AUTOR.md, T123; prompt 215-decisoes; pergunta 84a, lote 10.
- Estado: aplicada no ramo `decisoes-tecnicas-nomes`. V-1e-D19 (com D40 e D46 da Veterana, sem linha em `docs/pendencias`) fecha.

### D-488 · T124: as três Técnicas de nome repetido da proposta 1: Leitor de Almas vira Conhecer por Inteiro, Disfarce vira Caracterização, Imobilizar vira Chave de Braço [tags: tecnicas, nomes, t124, v-1e-d15]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 09:16, pelo site do GitLab) "opção 2" (contra a recomendada).
- Contexto: a opção 2 inclui as três da proposta 1 e as sete com o nome da própria Proeza; este registro aplica **só as três** (as sete são a T145, D-491). Em `tecnicas.json`, o `nome` de Leitor de Almas (Leitura Fria 6) passa a Conhecer por Inteiro, o de Disfarce (Camaleão 1), a Caracterização, e o de Imobilizar (Agarrão do Urso 1), a Chave de Braço; os `id` ficam, e o "Requer" (Identidade Falsa não, que exige Disfarce Rápido; Mudar de Cara, Misturar-se, Segunda Pele e Sumir na Multidão; Escudo de Carne e Dominar) se atualiza pelo nome. Frases à mão em `combate.md` ("a Técnica Chave de Braço e as parecidas", "A Chave de Braço cobra a manutenção"). A Habilidade Disfarce, a Proeza Leitor de Almas (Perspicácia) e o estado Imobilizado não mudam. Correção da Revisora (d7758b29): a nota do estado Imobilizado em `condicoes.json` citava a Técnica pelo nome velho e passou a "Chave de Braço, amarrado, preso em gelo: ..." (só o texto). Os pares quase iguais ficam.
- Origem: DECISOES-AUTOR.md, T124; prompt 216-decisoes; pergunta 84b, lote 10.
- Estado: aplicada no ramo `decisoes-tecnicas-nomes`. A V-1e-D15 fecha com a T145. Os nomes dos poderes de criatura que citam a Técnica Imobilizar (Besta Deslocadora, Corujurso, Salamandra) trocam no mesmo commit, pelo editor B3.

### D-489 · T128: a Técnica do punho médio se chama Punhos Temperados [tags: tecnicas, nomes, t128, t61]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 11:55, pelo site do GitLab) "recomendado".
- Contexto: a Técnica "Punho como Arma Média" (Punho de Ferro 1, T61) passa a Punhos Temperados (o plural da proposta, porque são as duas mãos). O `id` fica (`punho-como-arma-media`); as duas frases de `combate.md` que a citam (a linha "Par de médias" da tabela e o parágrafo do par) trocam à mão; a mensagem de um teste que citava o nome velho também.
- Origem: DECISOES-AUTOR.md, T128; prompt 220-decisoes; pergunta 92, lote 11.
- Estado: aplicada no ramo `decisoes-tecnicas-nomes`. O item T61 (dos documentos da Veterana, sem linha em `docs/pendencias`) fecha. O prompt 225 (ramo 18) usa o nome novo.

### D-490 · T129: oito Técnicas e três Efeitos fortes entram na lista da recalibração das Proezas, e nada muda no livro agora [tags: recalibracao, proezas, tecnicas, efeitos, t129, d22, d23]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 11:58, pelo site do GitLab) "recomendado".
- Contexto: a opção 1 da pergunta 93: as oito Técnicas (Escudo de Carne, Aperto Esmagador, Velocidade Divina, Ataque Relâmpago sem Preparo, Disparo Múltiplo, Fortaleza Mental, Recusa à Morte, Imortalidade Tênue) entram na lista da recalibração das Proezas, cada uma com a linha da pergunta, e Empurrão, Dissipar e Legião entram na mesma etapa numa linha à parte; a recalibração previa só as Proezas, e os Efeitos ganham a etapa. A lista está na pendência D24. As duas pontas de texto (a Fortaleza Mental sem duração, D22; a frase da Imortalidade Tênue, D23) ficam [DECIDIR] e vão junto; até lá o Mestre as lê (D-087).
- Origem: DECISOES-AUTOR.md, T129; prompt 221-decisoes; pergunta 93, lote 12.
- Estado: aplicada no ramo `decisoes-tecnicas-nomes`, só em pendências. Os itens T71, T65, T75, T76, T79 e T86 (dos documentos da Veterana, sem linha em `docs/pendencias`) fecham.

### D-491 · T145: os sete nomes novos: Céu nas Costas, Bastidores, Fantoche, Derrubar Torres, Voz dos Espíritos, Casca Grossa, Indireta [tags: tecnicas, nomes, t145, v-1e-d15]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 14:16, pelo site do GitLab) "recomendado".
- Contexto: completa a T124 (D-488). Em `tecnicas.json`, o `nome` de Atlas (Atlas 6) passa a Céu nas Costas; Teia (Teia 6), a Bastidores; Marionete (Marionete 6), a Fantoche; Quebra-Muralhas (Quebra-Muralhas 6), a Derrubar Torres; Comunhão (Comunhão 4), a Voz dos Espíritos; Pele de Pedra (Pele de Pedra 3), a Casca Grossa; Sussurro (Sussurro 1), a Indireta. Os `id` ficam, e o "Requer" se atualiza pelo nome (Carne de Granito exige Casca Grossa; Semear Dúvida, Inquietar, Paranoia e Semear Suspeita exigem Indireta; Olhar Além exige Voz dos Espíritos). Frases à mão: nas Técnicas Carne de Granito e Pele Adamantina (três citações da Pele de Pedra) e a nota da Proeza Quebra-Muralhas em `caminhos.json` ("Derrubar Torres somam um bônus ao Romper"); o poder "Pele de Pedra" do Elemental da Terra (Grande) troca de nome pelo editor B3. Os Caminhos (Proezas) Atlas, Teia, Marionete, Quebra-Muralhas, Comunhão, Pele de Pedra e Sussurro **não mudam de nome**. A Técnica Romper não entrou na troca (o autor não a pôs): fica.
- Origem: DECISOES-AUTOR.md, T145; prompt 237-decisoes; pergunta 84c, lote 13.
- Estado: aplicada no ramo `decisoes-tecnicas-nomes`. A V-1e-D15 fecha.

### D-492 · T121: a data afinada vale +1 de desconto de Mana na noite fina, −1 no véu grosso, +1 a mais na cicatriz do tema [tags: arcano, calendario, mana, datas, t121, f10]
- Data: 2026-12-04
- Decisão (autor): (03/12/2026, 17:25, pelo site do GitLab) "recomendado".
- Contexto: a opção 1 da pergunta 81. Em `/artes/regras` (`src/pages/artes/regras.astro`), depois da condição especial e da estação da fonte do elemento, o quadro "Noite fina e véu grosso": nas noites marcadas do céu (o compasso de 48 dias, as soleiras e as oito noites) cada região tem um sinal; onde a noite é fina, toda conjuração ganha +1 de desconto, somado à Centelha; onde é grossa, o desconto cai 1; numa data de cicatriz, as Artes do tema dela ganham mais +1; o pulso do mês fica na ficção. Da pergunta entram também, como a opção as traz: vale em conjuração rolada ou não, Proezas e criaturas ficam de fora, uma linha por região, e a frase que separa "a noite da soleira" (calendário) de "a estação" (Firula), para a mesma noite não pagar duas vezes (a proposta das implicações). **Não escrevi nada sobre o teto +2 da fonte do elemento (T26):** o desconto do calendário está dito só como "somado à Centelha"; se ele divide o teto +2 com a fonte e a condição especial, ou tem teto próprio (sem teto comum a conta chega a +3 numa conjuração de fonte, condição e cicatriz), é pergunta ao autor. Os +2 nas oito noites (o "pico do ano") não foram pedidos e não entram. Os nomes das datas (pergunta 86) ficam com o lore.
- Origem: DECISOES-AUTOR.md, T121; prompt 213-decisoes; pergunta 81, lote 09.
- Estado: aplicada no ramo `decisoes-artes-2`. A parte mecânica do F10 fecha; o lore (`lore/Lore_Centelha.md`, §9) não foi tocado.
- Nota (06/12/2026, D-510): o teto que esta entrada deixou em aberto está dito: o desconto do calendário tem teto próprio de +2, acima e separado do teto +2 da fonte do elemento e da condição especial (T26); o véu grosso segue como −1 no desconto, fora desse teto; os acréscimos de desconto (fonte, condição e calendário) chegam a no máximo +4, além da Centelha.

### D-493 · T125: seis Efeitos de zona ganham teto: a Explosão vai até o grau igual ao nível do Efeito [tags: arcano, efeitos, moldes, explosao, teto, t125, t58]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 11:38, pelo site do GitLab) "recomendado".
- Contexto: em `efeitos.json`, o verbete da Barreira passa a dizer "A Explosão vai até o grau 3 (3,5 m)"; os de Aurora, Bolha Temporal, Mortalha, Círculo e Fenda, "A Explosão vai até o grau 4 (5 m)", na forma de frase que o Parar já usa na Duração (a frase entra no texto do Efeito e na nota da Área, que é o que a página dos Efeitos e a ficha mostram). Na Fenda o teto vale também para a Linha (grau 4 = 12 m). Os outros parâmetros continuam indo até o nível da Arte; o custo por grau não muda; a lista, e não uma regra geral, porque a mesma frase prenderia o Chão Traiçoeiro (nível 1) a 1 m e o Sarçal (nível 2) a 2 m. O bloco `grid` não foi tocado: o Grid de hoje desenha a Explosão do grau comprado, sem o teto, e o Grid do Rust precisa ler o teto (T53): N52.
- Origem: DECISOES-AUTOR.md, T125; prompt 217-decisoes; pergunta 90a, lote 11.
- Estado: aplicada no ramo `decisoes-artes-2`. O item T58 ("Se algum Efeito de zona ficar forte demais pelo nível, ele vira pergunta própria", dos documentos, sem linha em `docs/pendencias`) fecha.

### D-494 · T126: Dia, Noite, Devorar a Luz e A Mata Levanta passam à Explosão, nascida onde quem conjura está [tags: arcano, efeitos, moldes, explosao, aura, t126, t58, t57]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 11:54, pelo site do GitLab) "recomendado".
- Contexto: em `efeitos.json`, a Área dos quatro passa de `molde: aura` a `molde: explosao`, no mesmo grau do Efeito, como o Parar: a região nasce onde você está ao conjurar e fica parada ali (a frase entra no texto do Efeito e na nota da Área; 8 m no grau 6). A Mata Levanta ganha a frase do Mestre das regiões grandes ("Em região maior que a Explosão do grau 6, o tamanho fica com o Mestre."). Vendaval e as outras auras ficam na Aura. Os quatro saem da regra da T57 ("o molde da forma que declaram"): declaram aura e passam a se comportar como zona. O bloco `grid` deles (forma `aura`, âncora no conjurador) não foi tocado: o Grid de hoje os desenha como aura que anda com o corpo, e o do Rust desenha uma zona ancorada no ponto de quem conjura (T53): N52.
- Origem: DECISOES-AUTOR.md, T126; prompt 218-decisoes; pergunta 90b, lote 11.
- Estado: aplicada no ramo `decisoes-artes-2`. O item T58 (a lista da Executora, a parte dos que parecem fracos; dos documentos, sem linha em `docs/pendencias`) fecha.

### D-495 · T127: Inverno e Semear o Ermo passam à Explosão no mesmo grau, com a frase do Mestre; a Área sai da tabela dos parâmetros [tags: arcano, efeitos, moldes, explosao, area, t127, n44, t64]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 11:55, pelo site do GitLab) "recomendado".
- Contexto: em `efeitos.json`, a Área do Inverno e a do Semear o Ermo ganham `molde: explosao` e a nota da régua da Explosão, no mesmo grau do Efeito; o Inverno mantém a frase do Mestre que já tinha (`notas`); o Semear o Ermo ganha "Em região maior que a Explosão do grau 6, o tamanho fica com o Mestre." e perde a nota "um nível acima da Área". Nenhum Efeito usa mais a Área: a linha dela sai da tabela dos graus em `/artes/regras` (o que a T64 deixou esperando a N44), a `notaArea` em `regras.json` diz isso, e a caixa "Em revisão" perde o item "Dois Efeitos ainda declaram Área" (a pergunta dizia "nove"; no site eram dois, depois da T65). A régua `improviso.graus.area` ficou nos dados, sem Efeito que a declare. O bloco `grid` não foi tocado (`arenaInteira` segue verdadeiro): o Grid de hoje cobre a arena inteira e o livro manda (T49); o Grid do Rust desenha a Explosão (T53): N52. No grau 1 o Semear o Ermo fica um pouco menor que a régua velha (1 m contra 1,5 m).
- Correção da Revisora (8cfe60c8): o parágrafo da tabela dos graus em `/artes/regras` ainda dizia que a Área seguia por causa do Inverno e do Semear o Ermo; o trecho saiu.
- Origem: DECISOES-AUTOR.md, T127; prompt 219-decisoes; pergunta 91, lote 11.
- Estado: aplicada no ramo `decisoes-artes-2`. A N44 fecha.

### D-496 · T130: Proteção 3 aponta o Efeito Barreira, e o exemplo da Fascinação 4 vai aos alvos escolhidos [tags: arcano, artes, texto, a15, t130]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 12:02, pelo site do GitLab) "recomendado".
- Contexto: dois textos em `artes.json`, nenhum número. Proteção 3 (Barreira), efeito: "campo protetor contra ataques (o Efeito Barreira); no improviso, protege os alvos escolhidos". Fascinação 4 (Comando), o exemplo "calar uma multidão" vira "calar os que escolher numa discussão" (a pergunta dizia "algo como", no molde do "acalmar as pessoas que escolher na sala" da Fascinação 3). Os outros textos parecidos que a pergunta aponta (Proteção 2 "dissipa magia de baixo nível ao redor", Fascinação 6 "virar uma cidade a seu favor") **não foram trocados**: o prompt aplica os dois textos, e esses dois dependem de redação que a decisão não escreveu; ficam na A38.
- Origem: DECISOES-AUTOR.md, T130; prompt 222-decisoes; pergunta 94, lote 12.
- Estado: aplicada no ramo `decisoes-artes-2`. A parte do A15 que a T64 pôs nesta decisão (Fascinação 4 e Proteção 3) fecha.

### D-497 · T133: com a Técnica, os Punhos médios usam o tempo da média em tudo: Rajada 6, 8 e 10, par em 2 | 2 | 3 [tags: combate, punhos, tecnicas, t133, t63, d13]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:40, pelo site do GitLab) "recomendado".
- Contexto: seguimento da T63 (D-435). Em `combate.md`, o parágrafo dos Punhos diz agora, depois de "o da classe leve", "(com a Técnica Punhos Temperados, o da classe média: 6, 8 e 10)" (o nome novo da T128, D-489). O par de médias fica como estava (Preparo 2, Golpes 2, Recuperação 3). O Golpe Pesado soma em cada golpe da Rajada e do par, como já soma na Espada Longa: nada muda aí. Nenhum número novo: o Punho médio fica igual à Espada Longa em tudo. A frase na própria Técnica, que a pergunta oferecia "se quiser", não foi escrita.
- Origem: DECISOES-AUTOR.md, T133; prompt 225-decisoes; pergunta 34b, lote 12.
- Estado: aplicada no ramo `decisoes-proezas-5`, que se apoia no ramo `decisoes-tecnicas-nomes` (o nome Punhos Temperados). A D13 (já fechada, com o seguimento escrito nela) fecha de vez.

### D-498 · T134: as Técnicas de Quase-Acerto num Caminho próprio, com o raspão que sangra e o que conta como acerto; a defesa vai para Dança da Lâmina [tags: tecnicas, quase-acerto, caminho, danca-da-lamina, t134, t69, d11]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:40, pelo site do GitLab) "recomendado".
- Contexto: completa a T69 com a T135 (D-499). Um Caminho novo de Destreza, âncora Armas / Atirador, `fio-da-navalha`: **o nome, o id e as onze Técnicas têm nome PROVISÓRIO** (a decisão diz "nome a escolher"; o texto de `caminhos.json` diz "nome provisório"). Duas raízes que não pedem uma à outra: a linha da Margem (níveis 1, 3 e 4: Folga no Erro, Folga Larga, Folga Total) e a do raspão (níveis 1 a 6: Arranhão, Arranhão Fundo, Cruel, Duro, Brutal, Mortal); no nível 3, a passiva que faz o raspão sangrar (Arranhão que Sangra: raspão de Corte ou Perfuração abre Sangramento 1, e raspões seus no mesmo alvo não somam); no nível 5, a reflexiva de 5 de Energia que faz o raspão contar como acerto (Arranhão que Conta: acerto de Margem 0, vale o maior entre o dano do golpe e o raspão, dispara o que pede acerto). Em Dança da Lâmina entra a passiva de nível 4, **Guarda Fechada** (nome provisório), "Raspões contra você não causam dano, salvo os de quem tem Técnica de raspão de nível maior que 4", com Requer Postura Fluida (a decisão não diz o Requer; escolhi a raiz, como a Ambidestria). O capítulo do Quase-Acerto ganha a seção "O Caminho do raspão" e a ressalva da nota do fim ("salvo as Técnicas do Caminho Fio da Navalha"); o capítulo de Vida ganha a exceção do raspão na frase do Sangramento por Técnica. O Quase-Acerto é regra opcional (T102): o Caminho vale quando a mesa usa a regra. Lore do Caminho: só a linha da descrição. Todas as Técnicas novas com `efeito: estado` (sem selo numérico na página: a trilha de Absorção mostraria um selo errado). A ficha não calcula Técnicas (T38): entram como texto.
- Correção da Revisora (3d0ebf51): **todos os Requer do Caminho são PROPOSTOS por mim e vão ao autor com os nomes**, porque a decisão não os diz: a cadeia de cada linha (cada degrau exige o anterior), o Arranhão que Sangra (nível 3) exigindo o Arranhão (nível 1, pulando o 2), o Arranhão que Conta (nível 5) exigindo o Arranhão Duro (nível 4), a Folga Larga exigindo a Folga no Erro (a linha pula o nível 2) e a Guarda Fechada exigindo Postura Fluida. As Técnicas novas ficam sem selo de rascunho: a marca de provisório está no registro.
- Origem: DECISOES-AUTOR.md, T134; prompt 226-decisoes; pergunta 41b, lote 11.
- Estado: aplicada no ramo `decisoes-proezas-5`. A pergunta que a decisão deixa, se o raspão inocula veneno (a lâmina envenenada inocula "quando o golpe causa pelo menos 1 PV depois da Absorção", e o raspão ignora a Absorção), ficou como pendência D26, sem decidir.

### D-499 · T135: a Margem em três degraus (+3, +6, +9) e o raspão em seis pela trilha de Absorção (+2, +3, +4, +6, +9, +12) [tags: tecnicas, quase-acerto, margem, raspao, t135, d11]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:40, pelo site do GitLab) "recomendado".
- Contexto: os números das Técnicas da D-498. A Margem usa a trilha de Bônus e para no +9: +3 no nível 1, +6 no 3, +9 no 4 (pula o 2, como o Romper do Quebra-Muralhas). O raspão tem um degrau por nível, "Seu raspão soma +N": +2, +3, +4, +6, +9, +12, e cada degrau substitui o anterior (T14). O raspão ignora a Absorção, inclusive a de Proeza (um raspão de 21 passa inteiro pela Pele Adamantina), e o capítulo só dá Redução do raspão à armadura vestida (um dragão sem armadura sofre o raspão inteiro, menos a Centelha dele): as duas implicações da pergunta não mudam o texto.
- Origem: DECISOES-AUTOR.md, T135; prompt 227-decisoes; pergunta 41c, lote 11.
- Estado: aplicada no ramo `decisoes-proezas-5`. Com a T134, a D11 fecha.

### D-500 · T136: o Companheiro imbui o Aliado Animal de Centelha pela cena; a obediência vai para o Antecedente; a Matilha imbui um bando [tags: tecnicas, companheiro, matilha, aliado-animal, antecedente, t136, t70]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:41, pelo site do GitLab) "recomendado".
- Contexto: seguimento da T70. Em `tecnicas.json`, o Companheiro (Vínculo Animal 3, ativa, 3 de Energia) passa a dizer "Imbui o seu Aliado Animal de Centelha até o fim da cena: ele tem a sua Centelha em tudo que a Centelha soma (ataque, Defesas, dano, Absorção, raspão, massa)", vale no animal do seu Aliado Animal a até 8 m, dura a cena sem sustentar, e quem tem mais de uma instância do Antecedente escolhe uma por uso (a Velocidade 5 é a regra geral das ativas de nível 1 a 3). O "obedece comandos simples" sai da Técnica e vai para o Antecedente Aliado Animal (`antecedentes.json`, e o capítulo de Antecedentes, gerado): "O animal vinculado obedece comandos simples como um animal adestrado; truque novo se ensina com Adestramento." A Matilha (nível 4, 4 de Energia, Velocidade 6 pela regra geral): "Imbui de Centelha até 10 animais de Ameaça até 2 que estejam com você (os do Chamado, os que você acalmou), até o fim da cena; eles lutam como um esquadrão, pela Regra de Horda." Que animal cabe em cada nível do Aliado Animal segue aberto (T137, pergunta 42d): a tabela de níveis do Antecedente não foi tocada.
- Origem: DECISOES-AUTOR.md, T136; prompt 228-decisoes; pergunta 42b, lote 11.
- Estado: aplicada no ramo `decisoes-proezas-5`. Os itens V-1e-C9c e V-1e-D52 (dos documentos da Veterana, sem linha em `docs/pendencias`) fecham. **Substituída em parte pela D-520 (07/12/2026, T146): a Matilha deixa de dizer "animais de Ameaça até 2" e passa a "animais até o nível 2 do Aliado Animal". E a lista de que animal cabe em cada nível do Aliado Animal, que o Contexto desta decisão dá como aberta (T137, pergunta 42d), foi decidida na D-520 (T146, que completa a T70 e a T137): a tabela de níveis do Antecedente foi refeita.**

### D-501 · T138: Reflexos de Raio dá +6 na Iniciativa, e bônus de Iniciativa de Proezas diferentes não somam: vale o maior [tags: tecnicas, iniciativa, reflexos-de-raio, empilhar, t138, t77, d44]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:44, pelo site do GitLab) "recomendado".
- Contexto: completa a T77 com a T139 (D-502). Em `tecnicas.json`, Reflexos de Raio (Reflexo Mental 3): "**+6 na Iniciativa**; pensa e reage antes dos outros. Substitui a Técnica Mente Rápida (os +6 não somam com o +3)." Em `combate.md`, "Empilhar Proezas" passa de quatro a cinco travas, a quinta "**Iniciativa** de Proeza não soma entre Técnicas: vale o **maior** bônus." Em `centelha.md` (Cap. V), a frase do bônus de Iniciativa por Proeza diz que soma na rolagem e que, havendo dois, vale o maior; a lista da frase ganha Reflexos de Raio. Muda um caso de hoje: Mente Rápida (+3) e Reflexos Premonitórios (+6) somavam +9 e passam a valer +6. Vigilância (Sentinela 1, "+3 em Prontidão") não nomeia a Iniciativa e segue fora dela. A proposta das implicações (o +6 vale só na Iniciativa física, como o Premonitórios, que também não fala da social) não entrou no texto: a frase do Cap. V já é da Iniciativa de combate.
- Origem: DECISOES-AUTOR.md, T138; prompt 229-decisoes; pergunta 44f, lote 11.
- Estado: aplicada no ramo `decisoes-proezas-6`, que se apoia nos ramos `decisoes-proezas-5` e `decisoes-tecnicas-nomes`. Com a T139, a V-1e-D44 (dos documentos, sem linha em `docs/pendencias`) fecha.

### D-502 · T139: duas passivas novas na Sentinela contra o contrapé: um degrau a menos no nível 2, nenhum no nível 4 [tags: tecnicas, sentinela, contrape, aprumo, prumo-perfeito, t139, t77, d44]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:44, pelo site do GitLab) "recomendado".
- Contexto: completa a T77. Em `tecnicas.json`, duas Técnicas novas da Sentinela (Percepção), passivas e sem custo: **Aprumo** (nível 2, Requer Vigilância): "Você sofre um degrau de contrapé a menos: quem entraria no Tick 2 com −1d6 entra inteiro, e no Tick 3, com −1d6. O Tick de entrada não muda."; **Prumo Perfeito** (nível 4, Requer Aprumo): "Você não sofre contrapé, entre no Tick que entrar. Substitui a Técnica Aprumo." **Os nomes são PROVISÓRIOS** (a decisão diz que ficam assim até o autor dizer outro). Não são bônus de Iniciativa, e a trava da T138 não as alcança. A proposta das implicações de que as duas valham só no combate (a Iniciativa social não fala em contrapé) não entrou no texto. Efeito `estado` (sem selo na página); a Sentinela passa de 9 para 11 Técnicas.
- Origem: DECISOES-AUTOR.md, T139; prompt 230-decisoes; pergunta 44g, lote 11.
- Estado: aplicada no ramo `decisoes-proezas-6`. A V-1e-D44 fecha com a T138. Nomes provisórios na pendência D27.

### D-503 · T140: a Fúria copia só a duração e o fim da fúria do orc; a Sede de Sangue tira o teste da queda e desce uma banda [tags: tecnicas, furia, sede-de-sangue, frenesi, t140, t78, d45]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:44, pelo site do GitLab) "recomendado".
- Contexto: completa a T78. Em `tecnicas.json`, a Fúria e a Sede de Sangue levam os textos da opção 1, palavra por palavra (a Fúria: +1d6 de dano corpo a corpo e −1 em Esquiva e em Bloqueio, a cena enquanto alimentada, pela regra do Frenesi em Raças "Quanto dura"; a Sede de Sangue: 1 de Energia por inimigo levado a 0 PV em fúria, a queda não obriga ao teste, o próximo teste desce uma banda, mínimo 5). Em `racas.md`, depois do parágrafo "O Frenesi racial não é a fúria do Caminho Sangue Fervente", o orc com a Técnica pode estar nas duas fúrias ao mesmo tempo: os efeitos somam (−3 em Esquiva e em Bloqueio), um teste só serve às duas, na banda mais alta, falhar encerra as duas, e a ressaca é só a do Frenesi. As implicações da pergunta (a fúria não ocupa vaga de postura, Não Sentir Dor depende da fúria, Ignorar Ferimentos e Fúria Redobrada não acrescentam ao orc em Frenesi) não pedem texto e não foram escritas.
- Origem: DECISOES-AUTOR.md, T140; prompt 231-decisoes; pergunta 44h, lote 11.
- Estado: aplicada no ramo `decisoes-proezas-6`. A V-1e-D45 (dos documentos, sem linha em `docs/pendencias`) fecha.

### D-504 · T141: Técnicas sobem o Nível de Perfuração: +1 no nível 2 e +2 no nível 4, teto 3, em Olho de Águia e Dança da Lâmina [tags: tecnicas, perfuracao, gate, olho-de-aguia, danca-da-lamina, t141, t84, d33]
- Data: 2026-12-04
- Decisão (autor): (04/12/2026, 13:45, pelo site do GitLab) "recomendado".
- Contexto: completa a T84. Em `tecnicas.json`, quatro Técnicas novas, **com nome PROVISÓRIO** (a decisão diz "nomes a escolher"): em Olho de Águia, **Disparo Penetrante** (nível 2, passiva, Requer Mira Firme: "Seus disparos Perfurantes têm +1 de Nível de Perfuração (até 3).") e **Disparo Rompe-Placa** (nível 4, ativa, 4 de Energia, Requer a de nível 2: "Num disparo, +2 de Nível de Perfuração (até 3). Substitui a Técnica Disparo Penetrante nesse disparo."); em Dança da Lâmina, **Estocada Penetrante** e **Estocada Rompe-Placa**, as mesmas para golpes Perfurantes corpo a corpo (a estocada do florete, da lança, da adaga, o modo Perfurante das espadas), Requer Postura Fluida. A Lâmina Perfeita passa a "ignora a armadura (o Nível de Perfuração dela também) e a Absorção natural do alvo (Penetração)". Em `combate.md` (Cap. IX), "é à prova de qualquer golpe Perfurante" ganha "sem Técnica"; no glossário (`perfuracao`), o Nível "sobe só por Técnica que diga isso". A Penetração segue sem mexer no gate. Efeito `estado` (sem selo). A picareta, a Técnica de Arremesso e a gêmea de Quebra-Muralhas, que a pergunta cita nas implicações, não foram escritas.
- Correção da Revisora (8b6892f8): Disparo Penetrante e Disparo Rompe-Placa foram gravados com atributo percepcao; passaram a destreza, como o Caminho Olho de Águia (só o dado).
- Origem: DECISOES-AUTOR.md, T141; prompt 232-decisoes; pergunta 47d, lote 11.
- Estado: aplicada no ramo `decisoes-proezas-6`. A V-1e-D33 (dos documentos, sem linha em `docs/pendencias`) fecha. Nomes provisórios na pendência D27.

### D-505 · Lote de texto: seis pendências FAZER fechadas com decisão já registrada ou pelo Princípio do Mestre [tags: texto, acoes, oficios, antecedentes, relacoes-sociais, g27, g34, g23, g35, g42, e7, e12, d-087]
- Data: 2026-12-05
- Decisão (coordenador, a partir da triagem da Executora de 05/12/2026): aplicar as frases já registradas (D-393, G27; D-395, G34) e consertos de texto que não mudam número nem regra (D-087).
- Contexto: G27, a frase da D-393 em `acoes-oficio-e-mundo.md`, abaixo da tabela de fabricação. G34, a frase da D-395 em `acoes-e-sistema.md` ("Numa ação indivisível que se estende por intervalos (a cirurgia longa, a aula), o ajudante pode usar a média dele..."). G42, a frase acima do catálogo em `custo-qualidade-e-equipamento.md`: Flechas e Virotes em maços de 10, os demais por unidade. G23, só a escada de intervalos do capítulo ("a sela e o arreio" no lugar de "forjar a espada" na linha Semana); fica PARCIAL, com o exemplo do §3.3 de `Acoes_Sistema.md` pendente da conta do §7. G35, nota em `Acoes_Catalogo.md`. E7, alternativa: os dois exemplos Nêmesis de `relacoes-sociais.md` abrem com "Numa campanha em que Lírio a ofendeu" (nome de personagem é lore do autor, nenhum nome novo). E12, os documentos versionados sem custo de XP em Antecedente (`Antecedentes.md`, inclusive as cinco linhas que ainda diziam que o XP volta como crédito ou que tudo custa ×3 por ponto, `docs/MAPA.md`, `Arcano_revisao.md`, D-385); o arquivo `lore/economia/etapas-abc/revisao-economica-etapas-abc.md` é ignorado pelo git e não foi tocado. Ficam fora: G30 (muda quando o braçal soma, é regra) e G43 (nome do autor).
- Origem: `tmp/ponte/para-decisoes/executora-triagem-fazer-texto-0512.md`; pedido do Arquiteto de 05/12/2026.
- Estado: aplicada no ramo `texto-fazer-0512`. Nenhum número do motor, da ficha ou do Grid muda.

### D-506 · Lote da Leitora de 05/12: a Área sai dos textos que a citavam, a placa fica "sem Técnica" no Armas, o raspão inocula sempre, o Tosco fica 55 e o Machado ganha a frase do Ofício [tags: texto, arcano, armas, venenos, quase-acerto, oficios, k1, k2, k6, d26, b39, g84, d-087]
- Data: 2026-12-06
- Decisão: respostas diretas do autor de 05/12/2026 (arquivo `tmp/ponte/para-decisoes/decisoes-do-autor-com-o-arquiteto-05-12-b.md`): D26, "Inocula sempre"; B39, "Manter 55, arredondar de 5 em 5"; G84, a frase "o machado de guerra leva de metade a três quartos do tempo da espada", com o Machado na linha da espada. O resto é consequência de decisão já registrada, achado da Leitora-novata sobre o main de 04/12 (`tmp/leitora/relatorio-0412-depois-dos-merges.md`).
- Contexto: (1) K1, a Área saiu da tabela (T127, D-495) e três lugares ainda a citavam: `regras.astro` ("Alvos, Área, Duração" vira "Alvos, Alcance, Volume, Duração"; "Área × Volume está em revisão" vira "O Volume está em revisão"; o rótulo do quadro vira "Volume ou molde, nunca os dois") e `regras.json` (`notaAreaOuVolume`, a abertura deixa de dizer que Área e Volume são duas réguas do mesmo parâmetro). A chave `notaAreaOuVolume` não foi renomeada. (2) K2, a placa completa "à prova de qualquer golpe Perfurante sem Técnica" (D-504) em `armas-e-armaduras.md` (a linha da placa e a Besta Grande) e na descrição da Besta Grande em `armas.json`: "salvo Técnica que suba o Nível". (3) B39: a tabela de Qualidade diz "até ⅓× (arredondado para cima ao múltiplo de 5)", o Tosco do Machado fica em 55. (4) K6: "o adulto de 70 kg passa do teto de qualquer humano sem Proeza" era falso com Halterofilismo (Habilidade, não Proeza); pelo mesmo gerador da tabela (`M.pesoErguido`), Força 6 com Halterofilismo 4 dá P 287,6 kg e P/4 71,9 kg (3 dá 67,3 kg, 0 dá 55,3 kg): a frase passa a "só sai das duas mãos de um humano de Força 6 com Halterofilismo 4 ou mais". (5) D26: o raspão inocula a lâmina envenenada; `acoes-resistir.md` ("Quando o veneno entra") e `quase-acerto.md` dizem isso. Dose e custo do veneno não mudam; a calibragem fica na pendência D28. (6) G84: a frase do machado de guerra entra em `acoes-oficio-e-mundo.md` depois da escala; a linha continua em 11 dias.
- Fora: K7 e K8 da Leitora (a Rajada dos Punhos Temperados e a Rajada de um Punho só ou das duas mãos) são leitura de regra e viraram as pendências K47 e K48, com opções. K3 e K5 (Brigandina sem malha e Machado versátil nos dados) seguem como já registrados (D-475 e D-416). C16 (os termos do calendário e o teto do desconto) fica com a D-492 e a pergunta 86.
- Origem: resposta do autor ao Arquiteto, 05/12/2026; relatório da Leitora-novata; triagem `tmp/ponte/para-decisoes/executora-triagem-leitora-0612.md`.
- Estado: aplicada no ramo `texto-leitora-0612`. Fecham D26, B39 e G84; abrem D28, K47 e K48. Só texto: nenhum número do motor, da ficha ou do Grid muda.

### D-507 · K45: o empurrado em linha por Arte: quem resiste testa Força + Briga contra 10 vezes a razão das massas mais 2 por metro [tags: combate, manobras, empurrar, artes, colisao, k45, t94, d-456]
- Data: 2026-12-06
- Decisão (autor, 05/12/2026, conversa com o Arquiteto; arquivo `tmp/ponte/para-decisoes/decisoes-do-autor-com-o-arquiteto-05-12.md`): "Quero que leve em consideração a massa de quem está sendo arremessado e a distância que foi interrompida. Isso é uma dificuldade que quem for resistir tem que passar em um teste de atributo + habilidade." "(massa de quem está sendo arremessa)/(massa do alvo) x 10 + (distância que falta percorrer)x2" "Quem resiste, tem que ser com Força". Aprovou a proposta final do Arquiteto com "ok": (1) Dificuldade = 10 vezes a razão entre a massa de quem voa e a do alvo, mais 2 por metro que faltava; (2) testa Força + Briga, empate falha; (3) passou: o alvo segura e quem voa para ali; (4) falhou: o alvo é empurrado junto e a distância que faltava continua para os dois; (5) razão acima de 4: ninguém segura, passa por cima; (6) tabela por razão no livro (até ¼ = 3, até ½ = 5, até 1 = 10, até 2 = 20, até 4 = 40), e o Mestre soma os 2 por metro; (7) vale só para o empurrão por Arte, a disputa com as mãos fica como está.
- Contexto: entra em `combate.md`, no lugar da frase "por enquanto o corpo atirado bate e cai uma casa antes" da D-456 (que deixou os Efeitos de Arte no interino), como o parágrafo "Empurrado em linha por Arte", com a tabela e o exemplo do ogro de 200 kg contra o soldado de 80 kg (razão 2,5 = 25, mais 8 = 33). **Ponto que o texto aprovado deixa:** a tabela dá o TETO da faixa (razão 2,5 cai em "até 4" = 40), e a conta exata dá 25; no exemplo o livro mostra as duas leituras (33 pela conta, 48 pela tabela) e diz que a tabela arredonda a razão para o teto da faixa, sem escolher uma. Se o autor quiser a tabela como valor da faixa ou só a conta, é pergunta nova. A T58 (Terremoto) não muda: nenhum Efeito, `substitui`, `escala`, `molde` ou o Grid foi tocado (T21, T53); o Grid fica como [FRENTE RUST] na N53.
- Origem: conversa do autor com o Arquiteto, 05/12/2026; K45 (T94, D-456).
- Estado: aplicada no ramo `empurrao-linha-0612`, que parte do `texto-leitora-0612` (D-506). Fecha a K45; abre a N53. Muda regra no livro: o merge depende do PROCEDE da Revisora.

### D-508 · Os textos explicativos do Bestiário passam para uma página secundária, /bestiario/guia/ [tags: bestiario, pagina, texto, navegacao]
- Data: 2026-12-06
- Decisão (autor, 06/12/2026, pelo Arquiteto): "mude os textos da página do Bestiário para uma página secundária, para que a página do bestiário já comece com os filtros e criaturas".
- Contexto: a abertura de `src/pages/bestiario.astro` (o parágrafo de introdução e os sete quadros: Informações, Poderes, Dano, Sopro e área, Valores médios, Fraqueza & Resistência, Regra de Horda) foi movida, sem reescrever uma palavra, para `src/pages/bestiario/guia.astro` (URL `/bestiario/guia/`, título "Como ler as fichas do Bestiário", com link de volta nas duas pontas). A página `/bestiario/` abre com o título, um link pequeno "Como ler as fichas" e logo o campo de busca e os filtros. A contagem das criaturas com fraqueza ou resistência continua calculada do dado a cada build (agora no guia). Nenhuma âncora de capítulo, glossário ou `ref-index.json` apontava para o texto movido (os links do livro vão para `/bestiario`, sem âncora); `scripts/test-fase5.mjs` passou a ler os quadros Dano e Sopro e área no guia; duas citações de `bestiario.astro:878` (`L-simulacao-simultaneo.md`, `Migracao_Dominio.md`) foram reapontadas. O menu não ganhou item: o guia se chega pelo link da página. Nenhum dado de criatura mudou.
- Origem: pedido direto do autor ao Arquiteto, 06/12/2026.
- Estado: aplicada no ramo `bestiario-pagina-guia-0612`. A Leitora-novata e o Codex revêem a redação depois.

### D-509 · Lote da segunda leitura da Leitora de 06/12: Área só como rótulo do molde, Defesa do dardo, 51 Proezas, filtro de Centelha pelo dado e outros acertos de texto [tags: texto, arcano, artes, caminhos, bestiario, centelha, racas, k1, k2, k3, k15, k16, k17, k31, k32, c23, c26, d-087]
- Data: 2026-12-06
- Decisão: consequência de decisões já registradas e Princípio do Mestre (D-087), sem número nem regra nova. Fonte: relatório `tmp/leitora/relatorio-0612-artes-proezas-racas-bestiario.md` e a triagem `tmp/ponte/para-decisoes/executora-triagem-leitora-0612-b.md`.
- Contexto: (1) K-1, `regras.astro`: o projétil de Arte rola Percepção + Acerto Arcano, e a Defesa depende do Efeito (D-020 e a tabela da própria página: dano contra a Defesa Física; o projétil que impõe algo à mente contra a Defesa Mental). (2) K-2, T127 e D-495: a Área saiu da tabela de graus, mas os 43 Efeitos ainda chamam o molde de "Área"; `notaArea` e o "a Área é jurisdição" de `volumePorEstado` dizem isso. A Neblina ("um nível acima da Área") continua na pendência A39. (3) K-3: na `notaAreaOuVolume`, a lista de moldes de chão ganha a Aura e diz que a Cadeia é molde de alvos. (4) P-10 e C-12: o título de Sustentar ("custa a ação a cada 6 Ticks") e a origem do +2 do exemplo da Veil (soma ímpar, Cap. I). (5) K-15 e K-16: a descrição de `/caminhos` não diz mais "50 Proezas" (são 51) e "um Proeza" vira "uma Proeza". (6) K-17: o Fio da Navalha tem duas linhas e dois ramos, e não "duas raízes". (7) K-31: o filtro de Centelha do Bestiário sai dos valores do dado (o Tarrasque tem 10, e o filtro ia a 9). (8) K-32: o teto 6 dos Atributos é do personagem; na criatura a Força e o Vigor passam de 6 pela física (D-143). (9) C-23: uma frase em `armas-e-armaduras.md` separa a Penetração (trilha de Absorção ignorada) do Nível de Perfuração (D-504). (10) C-26: legenda de T1 a T6 na matriz da fúria. (11) K-6: a pendência N54 [FRENTE RUST] registra o que o Grid ainda lê e o livro não usa (Ticks do Efeito, `custo.mana` fixo por nível, `atributo_conjuracao`).
- Fora, por serem do autor (perguntas em `tmp/ponte/para-decisoes/executora-perguntas-b-0612.md`): o nome "Arremesso de Forças" (K-8), K-5, K-18, P-19, K-16 (Proeza, Caminho e Trilha), P-20, K-21, K-25, C-24, C-27, P-33, K-34, K-35 e K-4 (289 litros).
- Origem: segunda leitura da Leitora-novata, 06/12/2026; triagem da Executora.
- Estado: aplicada no ramo `texto-leitora-0612-b`, que parte do `bestiario-pagina-guia-0612` (D-508). Só texto e uma lista de opções do filtro; nenhum número do motor, da ficha ou do Grid muda.

### D-510 · Respostas do autor de 06/12: o teto do calendário, os nomes das armaduras, os nomes das Técnicas e o braçal com material corrente [tags: texto, arcano, calendario, armaduras, nomes, tecnicas, oficios, t121, g43, d25, d27, g30]
- Data: 2026-12-06
- Decisão (autor, 06/12/2026, conversa com o Arquiteto): T121, "Teto próprio, acima da fonte"; G43, "Gibão acolchoado" e "Brigandina sobre malha"; D25 e D27, "Aceitar tudo como está"; G30, "Acrescentar com material corrente".
- Contexto: (1) T121/F10: em `/artes/regras` o quadro "Noite fina e véu grosso" diz que o desconto do calendário tem teto próprio de +2 (noite fina +1, cicatriz +1), separado e acima do teto +2 da fonte do elemento e da condição especial (T26); o véu grosso segue como −1 no desconto, fora desse teto; os acréscimos de desconto (fonte, condição e calendário) chegam a no máximo +4, além da Centelha; a D-492 ganhou a nota. (2) G43: em `armaduras.json` só o `nome` mudou, para "Gibão acolchoado" e "Brigandina sobre malha" (os ids `gambeson` e `brigandina` não mudam, então fichas salvas e RENOMES não são tocados); o gambeson ganha "também dito gambeson" na descrição, porque o catálogo não tem campo de apelido; o catálogo gerado e o capítulo acompanham, o aviso "Provisório" de `custo-qualidade-e-equipamento.md` deixa de falar dos dois nomes, e a Brigandina sem malha do capítulo passa a se chamar "Brigandina" (nenhum número). (3) D25 e D27: os nomes do Fio da Navalha e das 11 Técnicas, da Guarda Fechada, de Aprumo, Prumo Perfeito, Disparo Penetrante, Disparo Rompe-Placa, Estocada Penetrante e Estocada Rompe-Placa, e os pré-requisitos propostos, ficam definitivos; a marca "(nome provisório)" sai de `caminhos.json` e `quase-acerto.md`. (4) G30: `acoes-oficio-e-mundo.md` diz "em nenhuma oficina com material corrente"; a regra da G29 segue. Nenhum número muda.
- Origem: respostas do autor ao Arquiteto, 06/12/2026.
- Estado: aplicada no ramo `autor-respostas-0612`. Fecham T121 (parte do teto), G43, D25, D27 e G30.

### D-511 · T113: os sete elementais entram por interpolação dos Pequenos, provisórios, e o Grande da Terra é corrigido ao SRD [tags: bestiario, elementais, interpolacao, srd, t113, b33, b40, b36]
- Data: 2026-12-06
- Decisão (autor, 06/12/2026, conversa com o Arquiteto): os sete elementais que faltavam (Médio da Água, do Ar, do Fogo e da Terra; Grande da Água, do Ar e do Fogo) saem por INTERPOLAÇÃO a partir dos Pequenos que o site já tem, e não pelo SRD (a T113 e a consulta 057 deixaram a escolha: a fonte não dava os blocos). O Elemental Grande da Terra existente é corrigido ao SRD: Força 24, Constituição 17 e velocidade 20 ft com escavação 20 ft (eram 26, 21 e 30 ft).
- Contexto: (1) Sete JSON novos em `src/data/bestiario/` (criaturas novas do editor B3, `novas`), cada um a cópia do Pequeno do mesmo elemento com: tamanho pela razão do Pequeno (1,2 m) ao Grande da Terra (3 m): altura × 1,5811 no Médio e × 2,5 no Grande, área × 2,5 e × 6,25, massa ou volume pelo cubo; Força, Vigor e Destreza pelo delta do SRD entre os tamanhos vezes a taxa do par Pequeno e Grande da Terra (Força 0,625 por ponto, Vigor 1,0, Destreza 1/3 com teto 6); Briga 4 e 5, Vontade 7 e 8, Centelha 2 e 3, Ameaça 3 e 4; ataque na classe do tamanho (Média no Médio, Pesada no Grande, D-241 estendida pela T113); deslocamento do Pequeno (o SRD dá a mesma velocidade nos três tamanhos). O segundo Tamanho de Água e Ar só vale no Médio. Os poderes não foram escalados. Todas levam `revisao` "ficha provisória", como a D-420, e nenhuma tem imagem. (2) O Grande da Terra: `fontes-criaturas.json` corrigido (Str 24, Con 17, 20 ft de fonte) e o deslocamento em terra passa de 3, 5, 7 para 2, 3, 5 pela conta de ft ÷ 10 dos Pequenos; a Força 10 (posta pelo teste de ordem, que não depende do 26) e o Vigor 7 (que veio da Constituição 21) ficam até a Bestiarista refazer o teste de ordem. O motor dá o mesmo PV, Defesa Mental e Energia (nenhum Atributo mudou), e o `esperado` do fixture do Grande da Terra não muda. (3) As contagens de 326 passam a 333 nos portões; `ids-antigos.json` ganha os sete `mon-medium-...` e `mon-large-...`; o fixture ganha as sete entradas, com o esperado do motor A CONFERIR pela Revisora. (4) O SRD do Pathfinder 1e (d20pfsrd.com) está copiado sem conversão em `tmp/executora/fonte-elementais-bestiary1.md` só para conferir a ordem de grandeza.
- Muda número: o deslocamento em terra do Grande da Terra (3, 5, 7 para 2, 3, 5), e as sete criaturas novas. O Desafio delas não foi medido (T23) e o teste de ordem do Passo 6 não foi feito: o pedido à Bestiarista está em `tmp/bestiarista-fichas/PEDIDO-elementais-0612.md` (pendência B40).
- Origem: T113 (prompt 206), consulta 057, decisão do autor de 06/12/2026 ao Arquiteto.
- Estado: aplicada no ramo `elementais-0612`; o `esperado` das sete e o deslocamento do Grande da Terra pedem a conferência da Revisora. B33 parcial, B40 aberta; a B36 (íncubo e sereiano) não muda. **Substituída em parte pela D-526 (09/12/2026): o lote 45 da Bestiarista fez o teste de ordem e refez as seis fichas médias e grandes; os números provisórios acima mudaram.**

### D-512 · O autor responde com a opção recomendada: texto de Técnicas, Artes, Raças e Combate, sem número de dado [tags: texto, tecnicas, artes, combate, interpor, d22, d23, a38, d28, k47, k48, k43, leitora]
- Data: 2026-12-06
- Decisão (autor, 06/12/2026, conversa com o Arquiteto): "Vamos tudo com a opção recomendada até o final"; D22 = uma cena; D23 = gasto o uso do dia, a morte comum volta; A38 = a Executora reescreve e o Arquiteto confere depois. A lista das perguntas e das opções está em `tmp/ponte/para-decisoes/executora-perguntas-b-0612.md`.
- Contexto (só texto de livro, nenhum número de dado muda): (1) D22 e D23: a Fortaleza Mental dura uma cena; a Imortalidade Tênue vale "enquanto o uso do dia durar", e gasto o uso volta a morte comum. (2) A38: Fogo 3 (o leque sustentado), Fogo 4 (explosão de fogo ou leque largo; sem "quatro inimigos", sem parede), Proteção 2 (sobre um alvo) e Fascinação 6 (dez pessoas, e não uma cidade) em `artes.json`. (3) K-8: `/artes/regras` diz "Arremesso", o nome do dado. K-5: no empate do grau 4 da Área com o passo de 4 m, quem resiste perde. K-18: a Guarda Fechada anula o dano e o Sangramento dos raspões de nível até 4, e o raspão de nível 5 (Arranhão que Conta) a fura. P-19: a página das Proezas escreve a regra do custo em Energia (nível; +1 de Vontade no 5, +2 no 6) e as 17 exceções deliberadas, cada uma com o seu custo. P-20: vale o que a página diz (D-087) e a regra de recusa cita também Campo Emocional, Encanto Irresistível, Coro de Sussurros e Semblante de Deus. K-21: "Substitui" quer dizer que o bônus da nova toma o lugar do da antiga na hora de somar, e o custo em Energia é o da Técnica que se ativa. C-27: o +4 do elfo soma na Defesa Mental contra efeito de mente e o +1d6 vale só onde há rolagem de resistir, o Meio-Elfo igual com +2 (`racas.md` e `racas.json`). K-34: "esquiva" num poder de área é a jogada de sair, com a Dificuldade da ficha. K-35: a troca de Sociabilidade por Sobrevivência vale para a Inteligência 1 e para a Inteligência 2 dos animais (o corvo, o elefante, o gigantopiteco, o golfinho, o gorila, o macaco, a orca, o polvo e o polvo-gigante; o motor troca quando a Inteligência é 1 ou a categoria é Animal), e não para as outras criaturas de Inteligência 2 (são 73): o goblin, o orc e as cinco bestas mágicas (águia-gigante, lobo-do-inverno, manticora, pégaso e unicórnio) seguem com a Sociabilidade. K-4: o "289 litros" sai. C-24: nada. (4) K-16, com um desvio do Arquiteto: em vez de trocar "Caminho" por "Proeza" nos capítulos (a recomendada), o glossário ganha "Caminho" como o mesmo que Proeza e a Trilha (Corpo, Mente, Voz) como o grupo da Proeza, porque o autor usa "Caminho" nas decisões (T145, D-498). (5) D28: fica como está. K47: "Na Rajada, o teto dos Punhos é o da classe média: 6, 8 e 10 Ticks" na Técnica Punhos Temperados. K48: a Rajada de Punhos é de um Punho só (`combate.md`). (6) Empurrado em linha por Arte (D-507): a conta manda e a tabela é só atalho de mesa (quem a usa acerta pelo teto da faixa); no empurrado por Arte não vale o 1d6 de Impacto da disputa com as mãos. (7) Sucata: a tabela de Qualidade diz "até ⅙× (arredondado para baixo ao múltiplo de 5)". (8) K43: o Interpor de quem está livre (sem teste: paga em Ticks a distância até o aliado, 1 por metro, no mínimo 2; se os Ticks que sobram antes do golpe cair não bastam, o Interpor não acontece), escrito em `combate.md`; o Grid vai pela N55. G85: nada, continua provisório.
- Origem: respostas do autor ao Arquiteto, 06/12/2026.
- Estado: aplicada no ramo `texto-autor-0612`. Fecham D22, D23, D28, A38, K43, K47 e K48; abre a N55. A redação de A38 e dos pontos acima é da Executora e pede a conferência do Arquiteto.

### D-513 · A longevidade do Meio-Elfo e a marca "sem regra ainda" à vista na ficha da criatura [tags: racas, meio-elfo, bestiario, interface, k25, p33, leitora]
- Data: 2026-12-06
- Decisão (autor, 06/12/2026, "a opção recomendada"): K-25, o texto vale: o Meio-Elfo vive até 200 anos (`racas.md`), e `racas.json` passa de `longevidade: "padrao"` para `"longa"` (nenhum código lê o campo; conferido em `src/`). P-33: a ficha da criatura marca "sem regra ainda" nos poderes de classe `sem regra ainda`.
- Contexto: a ficha já escrevia " (sem regra ainda)" em texto corrido no fim do poder (76 ocorrências no `/bestiario` gerado, para os 66 poderes das 56 criaturas e as formas); passou a ser uma etiqueta à vista (`<span class="sem-regra">`, borda tracejada e dica "Este poder ainda não tem regra escrita: o Mestre decide como ele funciona."), em `BestaCard.astro`, `FormaCriatura.astro` e `bestiario.astro`. Nenhum dado de criatura mudou, e nenhum poder foi escondido.
- Origem: segunda leitura da Leitora-novata (K-25, P-33), resposta do autor ao Arquiteto, 06/12/2026.
- Estado: aplicada no ramo `dados-autor-0612`. Só a interface do Bestiário muda: a etiqueta está em `BestaCard.astro` e em `FormaCriatura.astro` (os poderes e os Sentidos, na ficha principal e nas formas), as duas lidas pela página `/bestiario/`; a mesa tem outros renderizadores e não foi tocada.

### D-514 · G85: as doses dos venenos, o custo por dose, o hálito do basilisco e o frasco arremessado, pelo parecer da Veterana [tags: venenos, doses, basilisco, aranha, frasco, arremesso, g85, t143, d-477, d-478]
- Data: 2026-12-06
- Decisão (autor, 06/12/2026, "peça para a Veterana decidir"; parecer em `tmp/veterana/veterana-g85-0612.md`, que leu só o site publicado): itens 1 a 7 do parecer, conferidos aqui contra o repositório.
- Contexto: em `acoes-resistir.md`, depois de "Obter um veneno", um parágrafo "Doses por obtenção": (1) peçonha de víbora, uma jogada de Sobrevivência por dia na Dificuldade da tabela, 1 dose por sucesso e mais 1 por Margem; (2) curare, a mesma conta com Herbologia, e o preparo leva o tempo da linha "Emplastro, tintura, tinta" (o "2 dias" da pergunta 69c cai); (3) aranha gigante, o corpo guarda 3 doses, como a ficha publicada (as "4 doses" da 69c ficam descartadas), e a carcaça rende o saldo, extraído com Sobrevivência ou Cura contra a Dificuldade 15 da tabela; (4) basilisco, o corpo guarda 1 dose e produz 1 por dia, e a carcaça rende o saldo; (5) custo por dose, a bolsa da caçada (calculadora de recompensa, no desafio da criatura) dividida pelas doses que o corpo rende, e com 1 dose o hálito fica nos 4.300 pc, provisórios (G73); (6) o hálito é uma glândula colhida da carcaça e o basilisco vivo não o usa em luta (nenhuma mudança de desafio nem de ataque). Em `poderes-das-criaturas.md`, a frase "O corpo morto guarda o saldo: a carcaça rende as doses que sobraram". As fichas, pelo editor B3 (dry-run com o "antes"; nenhuma mudança de número, de Defesa, PV nem Energia): a Peçonha da aranha-gigante ganha, no limite de uso, a frase da carcaça (Dificuldade 15), e o basilisco ganha o poder "Glândula de hálito" (substância produzida: 1 dose e 1 por dia, carcaça rende o saldo, o vivo não usa), que não é ataque nem muda o desafio. (7) Frasco de veneno arremessado, em `acoes-resistir.md`, o texto do parecer conferido contra o livro: Arremesso leve tem Velocidade 4 e Efetiva de 8 a 10 m (`armas-e-armaduras.md`), arremessar vai por Força ou Destreza à escolha (`atributos.md`), a Dificuldade 10 é a Média da tabela e o "frasco" é exemplo do Arremesso (`habilidades.md`); os números sem apoio no livro (1 m em volta, o Tick e o seguinte, 1d6 m, "6 ou mais", prender a respiração antes de quebrar) são do parecer e entram como estão, pela decisão do autor. Mudei só "antes do quebrar" para "antes de o frasco quebrar".
- Não feito, e dito: o custo de 170 pc da peçonha da aranha não foi refeito pela divisão (com 3 doses a conta daria outro número, mas a bolsa depende de trabalho, risco e pessoas e não é uma só); fica como está até alguém decidir. A G85 fica PARCIAL no que depende da G73.
- Origem: pergunta 69c (lote 12), G85, parecer da Veterana de 06/12/2026.
- Estado: aplicada no ramo `venenos-g85-0612`. Relato à parte das notas de desenvolvimento publicadas na ficha: `tmp/ponte/para-decisoes/executora-notas-de-desenvolvimento-publicadas.md`.
### D-515 · A leitura completa de Proezas e Artes da Leitora: 13 acertos de texto e 12 opções recomendadas [tags: texto, tecnicas, proezas, artes, leitora, d-087, d-374, d-493, d23]
- Data: 2026-12-06
- Decisão: os 13 itens A da triagem (`tmp/ponte/para-decisoes/executora-triagem-leitora-0612-c.md`), consequência de decisões registradas ou do Princípio do Mestre (D-087); e 12 itens B pela opção RECOMENDADA, porque o autor disse "tudo com a opção recomendada até o final" (06/12/2026, ao Arquiteto), nenhum deles mudando número nem nome. Ficam de fora a B5 (os termos do calendário esperam o lore, pergunta 86) e a B12 ("Encarar a Morte" é nome do autor: o nome e o texto ficam). O C (números) vai como pergunta ao autor em `tmp/ponte/para-decisoes/executora-perguntas-c-0612.md`.
- Contexto (A): (A1) a página das Proezas diz o que "Substitui" quer dizer e que ele não cria pré-requisito: a Técnica pede o que está no Requer dela, e quando a antiga não está lá, quem não a tem usa a nova sem nada a substituir (D-374, D-512; em 17 das 63 Técnicas com "Substitui" a antiga está no Requer da nova, por isso a regra não é "a nova nunca pede a antiga"). (A2) a tabela de `/artes/regras` tira a paralisia de Vigor + Resistência e a põe entre dano e projéteis (ataque que se esquiva e não se bloqueia). (A3) a `notaArea` lista os seis Efeitos com teto da Explosão (Barreira no grau 3, Aurora, Bolha Temporal, Mortalha, Círculo e Fenda no grau 4), pela D-493. (A4) a Imortalidade Tênue diz "gasto o uso do dia, a morte comum volta até o dia seguinte" (D23) e perde a frase ambígua que a D-512 pôs. (A5) o Avatar da Carnificina fala em Esquiva e Bloqueio. (A6) a Dança entre Lâminas diz "Guarda sob pressão". (A7) remissões de uma frase: Inquebrantável, cota, Igual e Abaixo, contrapé e Tente novamente. (A8) o teto de +6 dos bônus de Defesa na página das Proezas (`combate.md`). (A9) Fogo 2 perde o "mais forte". (A10) "A escolha dos moldes está fechada". (A11) os exemplos de Morte 4, Adivinhação 5, Fortuna 4 e 5, Tempo 3 e 4, Matéria 4 e 5, Forças 3, 5 e 6, Terra 5 e 6 e Vida 2, 3 e 4 reescritos ou movidos para o nível que o nome e o efeito descrevem, sem número novo (a redação é da Executora e pede a conferência do Arquiteto, como na A38). (A12) o Companheiro remete ao Antecedente Aliado Animal e diz a massa nas Manobras. (A13) sai a tag HTML do Farejar a Mentira.
- Contexto (B, recomendada aplicada porque o autor mandou): (B1) a Conjuração é deslocar e chamar: o resumo em `arcano.astro` e os exemplos dos seis níveis mudam, o nome da Arte fica; e a Natureza ganha o resumo dos seus níveis ("O ermo: passar sem rastro e sem ser sentido, chamar o bicho, falar com a mata"). (B2) a Ordem Curta vai contra a Defesa Mental, como as ordens seguintes, para o −3 do Tom de Autoridade valer desde a primeira. (B3) Encarar, Submissão, Plantar Ideia, Empurrão Sutil, Veneno na Mente, Majestade, Presença Avassaladora e Aura Avassaladora ganham "contra a Defesa Mental", e Pacto Inquebrável e Beleza Inebriante "contra a Defesa Social"; a regra da recusa passa a valer para toda Técnica que impõe algo à mente. (B4) Técnicas de Proezas diferentes que dão o mesmo efeito não somam, vale a maior. (B6) a Fortaleza Mental barra pela regra de nível (as Técnicas que impõem algo à mente de nível até 4). (B7) na Fenda, a Linha sai do ponto do toque e vai até o comprimento que o grau compra (sai o "até o alvo"). (B8) a âncora da Carne Teimosa passa de "Resistência / Convicção" para "Resistência": conferido que só a página da Proeza (`caminhos/[id].astro`) e o esquema (`content.config.ts`) leem `habilidade_ancora`, e nenhuma Técnica da Proeza rola "contra"; ficha salva nenhuma depende. (B9) a Máscara Sustentada soma à Defesa Social contra a Perspicácia de quem lê, e o Inabalável fala em "superar sua Defesa Social por 6+". (B10) a Matilha diz que a Ameaça é a do Bestiário, em recalibração. (B11) a página diz que a Defesa Mental vale também para a sorte imposta ao alvo (Azar Marcado, Destino Torto). (B13) a Cura dos níveis 1 a 4 diz os PV da régua (2, 1d6, 1d6+2, 2d6) em vez de "leve, moderado e grave".
- **B14, aplicada só em parte, por escolha minha, e dita:** a recomendada era mover a Corrente para o Raio 3 e tirar "1d6 por nível". Tirei o "(1d6 por nível)", que o Efeito não tem, mas não movi a Corrente: o Efeito Corrente é de nível 3 e o Raio 3 já é o Relâmpago; um Efeito de nível 3 está ao alcance de quem tem o Raio 4, e o catálogo é "exemplo de alocação típica, não regra" (A38). Se o autor quiser o movimento, é pergunta à parte.
- Origem: relatório `tmp/leitora/relatorio-0612-proezas-artes-completo.md` da Leitora-novata, triagem da Executora, e a mensagem do Arquiteto de 06/12/2026.
- Do veredito da Revisora sobre a D-514, incluído neste ramo: em `acoes-resistir.md`, uma frase dizendo que a peçonha da aranha segue nos 170 pc da tabela até a conta ser refeita, e uma que separa o limite de "uma jogada por lugar e por semana" (achar quem venda) do de "uma jogada por dia de colheita" (colher a base). Sem número novo.
- Estado: aplicada no ramo `texto-leitora-0612-c`, a partir do main 31effeed. Nenhum número muda. Os exemplos reescritos (A11 e B1) e as 10 Técnicas com "contra" (B2 e B3) pedem a conferência do Arquiteto.

### D-516 · Revisão 001 do Codex: "O Coração do Sistema" em frases curtas, sem mudar informação [tags: texto, codex, coracao-do-sistema, leitura, d-087]
- Data: 2026-12-06
- Decisão (Arquiteto, pelo relatório do Codex `D:\Codex\ponte-claude\codex\de-codex\rev-001-20261206-200333.md` e o veredito da Revisora `tmp/revisora/veredito-codex-001.txt`): aplicar as propostas do Codex das sete seções do capítulo `coracao-do-sistema.md`, com os ajustes da Revisora. A regra de avaliação é a R0 (`tmp/codex/REGRAS-DE-AVALIACAO.md`): a informação não muda; o objetivo é leitura fácil para quem começa.
- Contexto: as sete seções (a abertura, Montando o Pool, Quem escolhe o par, Sucesso e Dificuldade, Margem, Rolagens Opostas e Valores Passivos, Ações Acumuladas e Longas) ficam em frases mais curtas, com as definições antes do uso, e as três explicações em passos (o exemplo do Kael, o do ladrão e o da espada) viram um `<div class="callout exemplo">` com parágrafo e lista numerada, olhado no navegador (Edge headless, os três temas e 360 px, sem rolagem lateral). Ajustes da Revisora aplicados: "A saída não é mexer nesta fórmula, que sustenta ataque, Defesa, Habilidade e o bestiário inteiro"; "e não um defeito" e o "porque" do "para em 12" repostos; o fato "a descrição pode pedir um Atributo fora da inclinação quando a ficção o sustenta"; "rola-se Inteligência + Briga ... porque ali o personagem lê e deduz"; "A regra pede que o Mestre não recuse um par que a descrição sustenta só porque ele está fora da inclinação publicada"; a negação do último parágrafo ("'Só o Atributo' é a jogada que o Mestre pede, e não o caso de quem nunca treinou a Habilidade..."); a frase da ameaça passa a "troca de Habilidade e, quando se rola Força, também de Atributo" (achado de coerência: a tabela deixa Força ou Influência + Intimidação); na seção Sucesso e Dificuldade, a abertura e a nota do "cara-ou-coroa" ficam como estavam; na Margem, "Passar raspando é diferente de passar com sobra" volta e a frase "A Margem mede quanto sobrou" não entra; "são os modos" e "um Intervalo de tempo" ficam, sem definição nova de Intervalo. Pergunta 9 do Codex: "status quo" ganha "(o estado em que as coisas já estavam)". Nenhum número, fórmula, linha de tabela, link ou nome mudou (as quatro tabelas conferidas linha a linha contra o original).
- Um portão acompanhou o texto: `scripts/test-capitulo-armas.mjs` (a guarda de "Habilidade, e não Perícia") conferia a frase "ela sustenta ataque, Defesa, Habilidade e o bestiário inteiro" do capítulo; passa a conferir "que sustenta ataque, Defesa, Habilidade e o bestiário inteiro", a redação da Revisora, e o resto da guarda não mudou.
- Não aplicado: as perguntas 6 e 10 do Codex (a Margem antes da definição no exemplo do Kael; o que acontece na Longa quando média − Dificuldade dá zero ou negativo) viraram perguntas ao autor em `tmp/ponte/para-decisoes/executora-perguntas-codex-001.md`. As demais perguntas do Codex não têm ação (veredito da Revisora).
- Origem: revisão de texto 001 do Codex, 06/12/2026.
- Estado: aplicada no ramo `codex-coracao-0612`. Nenhuma regra muda.

### D-517 · Revisão 002 do Codex: "Atributos" em frases curtas, sem mudar informação [tags: texto, codex, atributos, leitura, d-087]
- Data: 2026-12-07
- Decisão (Arquiteto, pelo relatório do Codex `D:\Codex\ponte-claude\codex\de-codex\rev-002-20261207-015154.md` e o veredito da Revisora `tmp/revisora/veredito-codex-002.txt`): aplicar as propostas do Codex nas oito seções do capítulo `atributos.md`, com os ajustes da Revisora. Regra de avaliação R0 (`tmp/codex/REGRAS-DE-AVALIACAO.md`): a informação não muda; o objetivo é leitura fácil para quem começa.
- Contexto: as frases longas das oito seções (a abertura, Como ler os verbetes, Os Nove Atributos, Físicos, Sociais, Mentais, Acima de 6 e A Aparência) foram divididas. Pontos que a Revisora ajustou e foram aplicados: o separador "·" fica nos três subtítulos e nos nove verbetes (a cópia do Codex mostrava a entidade de travessão, que nunca entrou); os verbetes abrem com "**Nome** · ..." (o `scripts/test-fase5.mjs`, linhas 231 e 280, os lê por esse marcador); a abertura mantém a ordem do original e o exemplo do lenhador e do mestre de armas vira `<div class="callout exemplo">` com o rótulo "Exemplo" e parágrafos, olhado no navegador; "Os Atributos são a matéria-prima do personagem: o que o corpo, o trato social e a mente conseguem fazer, antes de qualquer treino"; "Não confunda com Vigor:" e "Não confunda com Raciocínio:" repostos; os dois pontos da definição de Destreza ficam, sem "Inclui"; em Acima de 6, "por exemplo, a força que dobra portões de ferro ou os sentidos que leem uma cidade num relance" e "que leva um Atributo a 7"; "tier de poder" passa a "nível de poder" (o glossário define a Centelha como "o nível de poder pessoal"). Como as Sociais e as Mentais foram aprovadas como propostas, "Inclui postura, tom..." e "Com ela, você pode convencer..." entram. Pergunta 1 do Codex: a frase da abertura passa a dizer "rolando os dados que essa soma dá" (a soma 5 dá 2d6 + 2, e não cinco dados). As demais perguntas do Codex não têm ação (a 6, a Absorção natural que o Vigor define, e a 8, o "passar despercebido" da Aparência, são só sinalizações da Revisora). Nenhum número, tabela, link, âncora ou nome mudou (as duas tabelas e os sete links conferidos contra o original).
- Origem: revisão de texto 002 do Codex, 07/12/2026.
- Estado: aplicada no ramo `codex-atributos-0612`. Nenhuma regra muda.

### D-518 · A divisão do trabalho entre o rpg-system e o site em Rust: o código de tela daqui só corrige, e a tela nova é do Rust [tags: rust, divisao, frente-rust, grid, copia, tela, d-054, d-423, d-483, d-407]
- Data: 2026-12-07
- Decisão (autor, 07/12/2026, sobre o plano 008 do Arquiteto-RS, com a diretriz "Não preciso de nada jogável. É melhor termos algo bem feito do que algo apressado"): "Está tudo aprovado. Siga as ordens de Arquiteto-RS."
- Contexto, nos termos do plano: (a) o rpg-system segue como a fonte do conteúdo, das regras e do motor em TypeScript (`src/lib` acompanha as regras: é a referência contra a qual o Rust é conferido). (b) Código de tela do site atual: só correção de defeito, o mínimo para um conteúdo novo aparecer, motor e dados que acompanham uma regra, e scripts e testes de validação; função nova, página, redesenho, ilha, desempenho e qualquer coisa do Grid e da mesa não entram, e o item recebe a marca `[FRENTE RUST]` com um texto curto: o que é, por que, e como saber que ficou certo. (c) O Grid é especificado aqui e construído só no Rust, sem pressa e sem nada jogável antes: regras do tabuleiro e do combate no tabuleiro (no livro e nos dados, decididas com o autor), os poderes das criaturas e as Artes no chão com regra escrita, cenários de aceite em JSON dentro de `src/data` (estado inicial, ações e resultado esperado conferido pela Revisora; o `test-espelho` atual continua para o Grid de hoje), e a lista em texto do que o Mestre e o jogador precisam fazer no tabuleiro, em `docs/`. As fases 4 (terreno) e 5 (experiência do jogador) do PLANO viram esse trabalho de especificação. (d) As cópias para o Rust acontecem em marcos. O plano 008 (seção 6, item 1, e seção 8) dizia que o fim da revisão de textos do Codex marcava a primeira cópia; a decisão posterior do autor SUBSTITUI essa regra: na mesma sessão de 07/12/2026, depois de lhe apresentarem a proposta do Arquiteto-RS de a primeira cópia sair do main no dia em que a fatia 4 do bestiário fechasse no Rust, sem esperar a revisão do Codex, o autor respondeu "Está tudo aprovado. Siga as ordens de Arquiteto-RS". A primeira cópia saiu em 07/12/2026 do sha 0f0c6e3e (`src/content`, `src/data` e `public`; `docs/` e `lore/` não vão), que já traz as revisões 001 e 002 do Codex; os capítulos revisados depois da 0f0c6e3e chegam nas cópias seguintes. Fica a regra dos marcos seguintes: no máximo uma cópia por semana, salvo correção urgente pedida pelo autor, e o main todo commitado nos caminhos copiados, porque a cópia recusa mudança não commitada. (e) Renomear ou remover função exportada dos módulos de `src/lib` que o Rust usa (`ficha-engine`, `ficha-pgr`, `ficha-formato`, `ficha-migra`, `motor`, `data`, `equip`, `defesa-vestida`, `forca-empurrao`, `quase-acerto`, `acaso`, `besta-card`, `bestia-editor`, `bestiario-imagens`, `artes-grid`, `artes-fmt`, `mesa-core`, `mesa-ficha`, `mesa-revelacao`, `combate-tempo`), ou mudar o formato de um JSON (campo renomeado ou removido), se faz quando precisar, mas registrado numa D com o nome antigo e o novo. (f) Ficam adiados como estão: D-407 e T38 (o cálculo das Técnicas na ficha) e K40 e K42 (as armas versáteis com a espada longa). (g) A Revisora confere o critério do item (b) em commit que toque `src/components`, `src/pages`, `src/layouts` ou `src/styles`; fora do critério, é ESCALA. (h) O que a Veterana achar: texto, regra e conteúdo ficam aqui; leiaute e experiência de uso viram `[FRENTE RUST]`, salvo defeito que atrapalhe a leitura. Estende a D-054 e a D-423 (o Grid é refeito no Rust), a D-483 (o site hospedado vai ser o do Rust) e a D-407 (o que ficou adiado), sem substituir nenhuma.
- Triagem dos itens de tela abertos, pelo critério (b): G78 e o campo `desafio` misturam as duas coisas e foram divididos (o dado fica aqui; a tela virou G86 e B41, com `[FRENTE RUST]`); J13 e M-01 são função nova ou desempenho de tela e ganharam `[FRENTE RUST]`; C-85, J17 e J19 são defeito ou teste e ficam aqui, sem marca (o C-85 só se faz como um link ou uma frase numa página que já existe: o `/artes/catalogo` não tem o quadro "Como ler", e um bloco novo seria tela nova).
- Origem: plano 008 do Arquiteto-RS (07/12/2026) e a aprovação do autor.
- Estado: aplicada no ramo `rust-divisao-0712`, só em documentos; nada em `src/`. A linha do `CLAUDE.md` diz o essencial.

### D-519 · O lote 15 das Técnicas: as três que ferem ganham dano e molde, Esquiva Profética 1×/cena, três bônus ao valor da trilha, Mil Dedos na Velocidade 6, e os Efeitos sem número esperam a recalibração [tags: tecnicas, trilha, molde, velocidade, recalibracao, t147, t148, t149, t150, t151]
- Data: 2026-12-07
- Decisão (autor, 07/12/2026, pelo site do GitLab, commit 35aa090): pergunta 97 (T147), "recomendado": Onda de Choque soma +4d6 (nível 5) e Punho do Cataclismo e Chuva de Mil Flechas somam +6d6 (nível 6), com o molde da Linha ou da Explosão no grau do nível, e Esquiva Profética ganha "1×/cena"; as de multidão e de "resistem melhor" ficam como capacidade (D-087). Pergunta 98 (T148), "opção 3": Tiro Certeiro com 3 de Penetração, Formar Fileira com +4 de Defesa e Tiro Perfurante com +2d6 que substitui o +1d6 do Tiro Certeiro e não soma. Pergunta 99 (T149), "recomendado": os sete Efeitos que prometem número esperam a recalibração das Artes (A7). Pergunta 100 (T150), "opção 2": Meio Corpo, Fera de Guerra e Asas ganham parâmetro e número novos na recalibração (A7 e A34). Pergunta 101 (T151), "opção 2": Mil Dedos passa da Velocidade 4 à Velocidade 6 da tabela.
- Aplicação: `tecnicas.json`. Onda de Choque: "+4d6 de dano no golpe", área "a Linha do grau 5 (16 m de comprimento, 1 m de largura) ou a Explosão do grau 5 (6,5 m de diâmetro), à escolha de quem usa". Punho do Cataclismo: "+6d6", Explosão do grau 6 (8 m). Chuva de Mil Flechas: "+6d6", Explosão do grau 6 (8 m). O grau do molde é o do nível (nível 5, grau 5; nível 6, grau 6), como o Terremoto já faz; as escalas são as de `regras.json` (moldes). O campo `efeito` das três passa a `dano` (a árvore mostra a faixa da trilha) e o da Formar Fileira a `bonus`. Esquiva Profética: "(1×/cena)". Tiro Certeiro: "+3 de Penetração". Tiro Perfurante: "+2d6 ... substitui o +1d6 do Tiro Certeiro e não soma com ele; a Penetração de +4 substitui a dele". Formar Fileira: "+4 de Defesa"; Formação: "o +6 toma o lugar do +4". Mil Dedos: "de Velocidade 6". T149 e T150: nada muda nos dados; a frase entrou no A7 e no A34.
- Substitui, só nos pontos dados: o "de Velocidade 4" do Mil Dedos (D-439, T74, texto do Mil Dedos); o "o dano soma com o do Tiro Certeiro (o total é +2d6)" do Tiro Perfurante (P27, na recalibração das Proezas de 25/11/2026, `docs/pendencias/D-proezas-tecnicas.md`, D20); e o "+2 de Defesa" da Formar Fileira (P45, mesma recalibração). O SUBSTITUI da Formação sobre a Formar Fileira (P45) continua, com o número trocado.
- Cruzamento com a T141 (D-504): as Técnicas que sobem o Nível de Perfuração (Disparo Penetrante, Disparo Rompe-Placa, Estocada Penetrante, Estocada Rompe-Placa) mexem no gate, não na Penetração (Absorção ignorada) do Tiro Certeiro e do Tiro Perfurante; não há conflito.
- Origem: DECISOES-AUTOR.md, T147 a T151 (T149 e T150 registradas só como espera); perguntas 97 a 101 do lote 15.
- Estado: aplicada no ramo `lote15-tecnicas-0712`.

### D-520 · O lote 15 de texto: a régua do Aliado Animal (Porte e Força), a remissão da Margem no exemplo do Kael, e a justificativa do ataque fora do Bestiário [tags: antecedentes, aliado-animal, matilha, texto, kael, margem, bestiario, justificativa, t146, t152, t153]
- Data: 2026-12-07
- Decisão (autor, 07/12/2026, pelo site do GitLab, commit 35aa090): pergunta 42d (T146), "recomendado" (opção 1): o nível do Aliado Animal é o maior entre o degrau do Porte e o da Força da ficha, o animal não cresce e quem cresce é o Companheiro, o capítulo publica a lista, e a Matilha passa de "animais de Ameaça até 2" a "até o nível 2". Pergunta 102 (T152), "recomendado": o exemplo do Kael fica, com a remissão "(a Margem está explicada na seção seguinte)". Pergunta 103 (T153), "recomendado": a justificativa do ataque some do Bestiário que o jogador vê e fica só no Escudo do Mestre e no editor.
- Aplicação: (T146) `antecedentes.json` (e o capítulo, gerado): a descrição traz a regra, as duas réguas de degrau (Porte: até Pequeno 1, Médio 2, Grande 3, Enorme 4, Imenso 5; Força: até 2, 3 e 4, 5 a 7, 8 e 9, 10 e 11, 12 ou mais, de 1 a 6), a nota de que o Mestre mede o bicho fora da lista pela mesma regra e pode subir ou descer um degrau pela ficha (T24), e que o animal não cresce; os seis níveis ganham exemplos da tabela por nível da pergunta (os que só vivem na água, com "só em campanha de mar ou de rio"); o 5 e o 6 com os textos da pergunta ("Um colosso: um elefante, um roc, um triceratops", "Um titã: um tiranossauro, um mamute, um braquiossauro"). Saem o espírito e o familiar da descrição e a montaria comum do nível 1, como as implicações da opção dizem (a T70 pede Centelha 0). Matilha em `tecnicas.json`: "até o nível 2 do Aliado Animal (pelo Porte e pela Força do bicho)". (T152) `coracao-do-sistema.md`, passo 3 do exemplo do Kael: "(a Margem está explicada na seção seguinte)"; a seção "Margem: graus de sucesso" vem logo depois. (T153) `BestaCard.astro` e `FormaCriatura.astro` deixam de escrever `justificativaDosAtaques` e a regra de estilo `.atk-just` sai; nenhum dado muda (`monsters.json` e os JSON das criaturas seguem com o campo, que o editor e a conferência leem). O Escudo do Mestre não mostrava o campo e não muda.
- Substitui, só nos pontos dados: a Matilha da D-500 (T136), o texto de hoje do Aliado Animal em `antecedentes.json` (completa a T70 e a T137, ambas parciais) e a "forma final" que a D-357 deixava para a revisão de layout.
- Origem: DECISOES-AUTOR.md, T146, T152 e T153; perguntas 42d (lote 14), 102 e 103 (lote 15).
- Estado: aplicada no ramo `lote15-texto-0712`.

### D-521 · T154: o Punho do Cataclismo deixa só a medida, sem "raio enorme" [tags: tecnicas, punho-do-cataclismo, molde, explosao, t154, t147]
- Data: 2026-12-07
- Decisão (autor, 07/12/2026, no chat do Arquiteto, pergunta 104 do lote 16): "Tirar \"raio enorme\" (Recomendada)".
- Aplicação: `tecnicas.json`, Punho do Cataclismo: "Racha o chão; devasta a área e remodela o terreno: **+6d6** de dano no golpe, a todos na Explosão do grau 6 (8 m de diâmetro)." Nenhum número muda; o Punho e a Chuva de Mil Flechas ficam iguais em área. Só o Punho tinha a expressão nos dados e nos capítulos (conferido; a cópia em `legacy/` é histórico e não se toca).
- Completa a D-519 (T147): o "raio enorme" que a D-519 manteve no texto, com o juízo de que cabia nos 8 m da Explosão do grau 6, sai.
- Origem: DECISOES-AUTOR.md, T154; pergunta 104 (lote 16).
- Estado: aplicada no ramo `lote16-punho-0712`.

### D-522 · A ficha do jogador deixa de ter o `defSpec`: a Especialidade situacional de Defesa sai, sem migração de valor e sem devolução de XP [tags: ficha, defspec, defesas, especialidade, xp, formato, rust, d-232, d-235]
- Data: 2026-12-07
- Decisão: nenhuma nova. Aplica o que o autor já decidiu em 24/10/2026: D-232, "A «Especialidade situacional» das Defesas (defSpec) não existe no jogo: é só Habilidade e Especialidade. O campo sai.", e D-235, "Não há bônus situacional de Defesa (defSpec) em nenhuma ficha salva; o campo só sai." Os dois Estados diziam "a implementar" e nunca foram aplicados na ficha do jogador. O livro já diz o mesmo (`defesas.md`: "a Defesa não tem Especialidade própria").
- Por que agora: o Arquiteto-RS mediu (nota 012) que a ficha CONTAVA no XP as quatro listas de Defesa e não as gravava: o XP gasto caía ao recarregar (969 para 929 na ficha de exemplo do Rust, 40 XP de duas especialidades que a ficha de exemplo do Rust traz). A causa era contar o que a gravação já descartava.
- Aplicação (`src/lib/ficha-engine.ts` e `src/lib/ficha-formato.ts`): (1) a conta de XP deixa de somar as quatro listas; (2) o ouvinte do modal "Especialidade situacional" (`data-defspec-add` e `data-defspec-del`) e o modal saem (nenhum botão os acionava desde o `42799d5b`, 18/07/2026), e o `uiFormulario` sem uso sai do import; (3) `fresh()` deixa de criar `defSpec` e `normalize` o apaga se vier no estado; (4) `fichaParaGravar` e `fichaParaLeitura` ignoram a chave `defSpec` de um arquivo ou link antigo, sem erro e sem contar XP; (5) `scripts/fixtures/kael.json` perde a chave (estava vazia) e o `test-ficha-formato.mjs` ganha o caso da ficha antiga com `defSpec` preenchido; (6) o G87 fecha a metade das Defesas e segue aberto no 🎲 das Habilidades.
- **Muda o formato que o Rust lê (D-518):** nome antigo, a chave `defSpec` (lista `antigos` do `fichaParaGravar`, que já a descartava na gravação, e o objeto `{ esquiva, bloqueio, social, mental }` do estado de leitura); nome novo, nenhum: a chave sai do estado e passa a ser ignorada na leitura de qualquer ficha. A referência `character-write.json` do Rust muda de acordo (a lista de chaves de leitura perde `defSpec`, e o XP gasto não soma mais as quatro listas).
- Completa a D-232 e a D-235; o estado das duas passa a "aplicada na D-522".
- Origem: nota 012 do Arquiteto-RS (07/12/2026) e os registros D-232 e D-235.
- Estado: aplicada no ramo `ficha-defspec-0712`.

### D-523 · Revisão 003 do Codex: "Criação de Personagem" em frases curtas, sem mudar informação, fora das quatro fichas de exemplo [tags: texto, codex, criacao, leitura, d-087, d-332, d-053]
- Data: 2026-12-07
- Decisão (Arquiteto, pelo relatório do Codex `D:\Codex\ponte-claude\codex\de-codex\rev-003-20261207-205155.md` e o veredito da Revisora `tmp/revisora/veredito-codex-003.txt`): aplicar as propostas do Codex nas seções 0 a 6 do veredito do capítulo `criacao-de-personagem.md` (a abertura, o Passo a passo, Pisos e princípios, Custos de XP, Limites na criação, Traços derivados e a abertura dos exemplos), com os ajustes da Revisora. Regra de avaliação R0 (`tmp/codex/REGRAS-DE-AVALIACAO.md`): a informação não muda; o objetivo é leitura fácil para quem começa.
- Contexto: 21 linhas do capítulo dividiram frases e trocaram pontuação. Pontos que a Revisora ajustou e foram aplicados: o ponto e vírgula da faixa de Centelha fica no passo 8 e nos Pisos ("mortal; de 1 a 3", a D-332 chama a faixa de texto do autor); ", e o custo em Energia é o da Técnica que se ativa" fica dentro da definição de "Substitui" (a frase solta passaria a valer para toda Técnica); e a linha da Mana diz "A Mana é uma reserva própria que não se mistura com a Força de Vontade" (o "É" solto era ambíguo). Nenhum número, tabela, título, âncora, link ou numeração de passo mudou (`test-exemplos-criacao` e `test-antecedente-gratis` leem isso).
- **Fica de fora, de propósito:** as trocas dentro das quatro fichas de exemplo (Kael, Sora, Veil e Bram: itens 7, 8 e 9 do veredito, a linha do mortal-tocado e a nota do Bram), porque o autor decidiu refazer as quatro fichas (T157); as dívidas da D17 (Bram, Técnicas, a Exceção de Veil e "os três acima") seguem como estão.
- Origem: revisão de texto 003 do Codex, 07/12/2026.
- Estado: aplicada no ramo `codex-criacao-0712`. Nenhuma regra muda.

### D-524 · As quatro fichas de exemplo da Criação de personagem são refeitas pelo catálogo de hoje: Kael 1060, Sora 1318, Veil 1854 e Bram com Centelha 2, 1551 [tags: criacao, exemplos, kael, sora, veil, bram, tecnicas, d17, t157, t158, t159, t160, t161]
- Data: 2026-12-08
- Decisão (autor, 07 e 08/12/2026, no chat do Arquiteto): T157, "Refazer as quatro agora (Recomendada)"; T158, "Dar Centelha 2 ao Bram" (não a recomendada); T159, "Corrigir para só o Veil (Recomendada)"; T160, "Reescrever a Exceção sem número"; T161, "Cinco no 4, duas no 3 (Recomendada)".
- Aplicação (`criacao-de-personagem.md`, `scripts/cost-examples.mjs`, `scripts/test-fichas-exemplo-tecnicas.mjs`):
  - **Técnicas** (D-047, D-059): a linha de cada ficha passa a ser uma regra conferível pelo catálogo, "todas as de A, B e C até o nível K, menos a que pede uma Técnica de outra Proeza". Pelo catálogo de HOJE: Kael 19 Técnicas, 280 XP (sai o Encontrão Relâmpago), Sora 19, 265 XP (sai o Comando Inspirador), Veil 23, 365 XP (sai a Investida Devastadora), Bram 6, 60 XP. Os totais da D-059 (1045, 1303, 1844) estavam superados: o catálogo cresceu desde 04/10/2026 (as Técnicas de Nível de Perfuração da T141, entre outras), e os totais mudam por isso, não por mudança de regra.
  - **Totais:** Kael 1230 para 1060 (71% de 1500); Sora 1643 para 1318 (66% de 2000); Veil 2104 para 1854 (71% de 2600). Os derivados e as outras linhas já conferiam e não mudam.
  - **Bram** (T158, T161, C20a): Centelha 2 (grátis; teto de Arte 4, D-006); Atributos 415, Habilidades 208 (Cura e Ciências secundárias), Secundárias 66 (duas em 3, Acerto Arcano e Alquimia, e seis em 2), Especialidades 48 (duas primárias e quatro secundárias, a única composição de seis que dá 48), Virtudes 74, Vontade 90, Aparência 20, Artes 570 (Adivinhação, Forças, Proteção, Cura e Fogo no 4; Fascinação e Conjuração no 3), Técnicas 60. Total **1551** (78% de 2000). Derivados: Energia 12, Mana 13, Defesa 16, Def. Social 12; Def. Mental 12, PV 34 e Iniciativa iguais. A abertura diz "nível 4 com Centelha 2" e "a mesma profundidade que Veil" (Veil chega ao 4 em Fogo e Forças; o Bram tem sete Artes contra as seis de Veil); o fecho, "Mana é só 13 (a de Veil é 16)". "Mínima" virou "pequena" na abertura.
  - **Apelido:** "Erudito-tocado" fica, e a legenda da tabela passa a "(Desperto)", o degrau 2 da Centelha (D-087): a D-035 e a D-038 falam do mortal de Centelha baixa que se destaca pela amplitude, e o Bram segue sendo o exemplo entre o mortal e Veil; o texto da D-038 não muda.
  - **Texto:** T159, a linha da seção do mortal-tocado passa a "Veil sobe a Centelha junto com a magia" e a dizer que Kael e Sora são guerreiros de Proeza, sem Arte. T160, a Exceção declarada de Veil perde "o teto de criação é Centelha 3" e diz, sem número, que a campanha dele declara o limite e que Veil está acima do padrão (Veil segue em Centelha 4). N1, a Sociabilidade entra entre as oito Habilidades em 3 de Veil. ART-25, o Acerto Arcano entra nas Secundárias de Veil e de Bram, sem mudar o XP. "Nenhum traço racial" sai (o Humano tem o traço "Sem inimizades naturais"); "Conhecimentos" vira "Conhecimentos Gerais"; "Fecha no orçamento" vira "Cabe no orçamento, com folga"; a nota Pendente fala em "quatro exemplos"; sai o aviso de que o total do Bram não se confere.
  - **Testes:** `cost-examples.mjs` passa a ser portão (sai com 1 se uma linha divergir da régua) e entra no `validate`; o teste novo `test-fichas-exemplo-tecnicas.mjs` confere a linha de Técnicas das quatro fichas contra `tecnicas.json`.
- **Substitui:** a D-053 (as fichas ficam como estão) e a D-044 (Bram com as Artes no nível 3, total 1401), no que foi dito; completa a D-047 e a D-059 (as Técnicas), a D-006, a D-035 e a D-038 (a profundidade e a amplitude). A pendência D17 fecha.
- Origem: DECISOES-AUTOR.md, T157 a T161; a revisão 003 do Codex e o veredito da Revisora; o estudo `tmp/executora/estudo-d17-fichas.md` e a proposta `tmp/executora/proposta-bram-centelha2.md`.
- Estado: aplicada no ramo `fichas-exemplo-0712` (Kael, Sora e Veil no primeiro commit, o Bram e o resto no segundo).

### D-525 · Revisão 004 do Codex: "As Três Defesas" em frases curtas, sem mudar informação [tags: texto, codex, defesas, leitura, d-087, d-523]
- Data: 2026-12-09
- Decisão (Arquiteto, pelo relatório do Codex `D:\Codex\ponte-claude\codex\de-codex\rev-004-20261209-015304.md` e a conferência da Revisora `tmp/revisora/conferencia-codex-004.md`): aplicar as 13 propostas do Codex no capítulo `defesas.md`, no molde da D-523: 6 ACEITA como o Codex propôs e 7 ACEITA COM AJUSTE como a Revisora disse. Regra de avaliação R0 (`tmp/codex/REGRAS-DE-AVALIACAO.md`): a informação não muda; o objetivo é leitura fácil para quem começa.
- Contexto: as 13 propostas dividem frases e trocam pontuação em todas as seções, sem mudar regra, número, fórmula, tabela, link, título nem âncora. Pontos que a Revisora ajustou e foram aplicados: a abertura mantém o parágrafo "Metade da regra é saber qual muralha um ataque testa..." (não abre com "Este capítulo explica", que usaria "muralha" antes de defini-la); "simplesmente" fica em "quem simplesmente tenta te ler"; os dois pontos ficam nas listas da Defesa Mental e da Defesa Física; "O que importa é:" fica na última frase de "Social ou Mental?"; "fica a régua fechada" fica nos três medos (é o nome com que `acoes-resistir.md` aponta para a seção); "e usa a que couber" fica na Defesa Física; "Ela é um foco estreito" e o rótulo "Regra do \"quando\":" ficam na Especialidade; e o último parágrafo da Folha de referência volta a "é assunto do capítulo Relações Sociais" (o capítulo vizinho não usa a palavra "desgasta", então "explica" afirmaria mais do que ele mostra). O exemplo do Kael (20, 4 e 10) só se divide em parágrafos dentro do mesmo `<div class="callout exemplo">`.
- Duas decisões do Arquiteto sobre perguntas do Codex, aplicadas em commits à parte do mesmo ramo, sem mudar regra: (a) pergunta 8, o Bloqueio e os projéteis rápidos: a seção Defesa Física passa a dizer a restrição que o glossário (verbete Defesa), `habilidades.json` (Bloqueio) e `combate.md` ("Projéteis rápidos: só Esquiva ou escudo") já trazem, com a remissão à seção do Combate; é consequência direta do registro; (b) pergunta 3, a leitura de pensamentos e "tira ou substitui a escolha": o item da Defesa Mental passa a "Quando o efeito impõe algo, ele tira ou substitui a sua escolha", na redação do Codex, porque a leitura de pensamentos é Mental pelo canal direto mas não tira nem substitui escolha nenhuma.
- Fica como está, só anotado: "se desgasta numa disputa longa" (Folha de referência), redação antiga do original que o capítulo Relações Sociais não repete; o título "Uma dúzia de casos" com 13 linhas (idiomático; trocá-lo mudaria a âncora); e as perguntas 1, 2, 4 a 7 e 9 a 14 do Codex, que já têm resposta no repositório ou não se aplicam (conferência da Revisora).
- Origem: revisão de texto 004 do Codex, 09/12/2026.
- Estado: aplicada no ramo `defesas-codex-0912`. Nenhuma regra muda.

### D-526 · Os lotes 45 e 46 da Bestiarista entram nos dados do site: os sete elementais interpolados, o íncubo e o sereiano [tags: bestiario, elementais, incubo, sereiano, t162, t163, d-511, d-420, b36, b40]
- Data: 2026-12-09
- Decisão (autor): T162, "Manter lança e besta do merfolk" (o sereiano mantém o tridente e a besta, sem Soco); T163, "PdM do bestiário agora; raça depois (Recomendada)" (o sereiano é personagem do Mestre, capanga, Ameaça 1, Centelha 1; a raça jogável fica para o capítulo de raças, à parte). Os números e a lore são da Bestiarista (lote 45: oito fichas e um ajuste; lote 46: o sereiano), pelos pedidos `PEDIDO-elementais-0612.md` e `PEDIDO-incubo-sereiano-04-12.md`.
- Aplicação: pelo editor B3, com o "antes" exigido: o arquivo de alterações (116 mudanças em 10 criaturas) saiu da comparação das fichas convertidas (`conversor-criatura.mjs`) com os JSON do site, e `aplica-alteracoes.mjs` o aplicou (dry-run antes), com `gen-bestiario`, `gen-monsters` e o `validate`. A entrada automática e o `fichas-v3` não foram usados. Os `idAntigo` do site ficam (o conversor não os conhece).
- **Números que mudaram (antes e depois; PV e Absorção pelo motor):** terra média Vigor 7 para 5 (PV 58 para 50, Energia 13 para 12, Absorção Impacto 14 para 12); água grande Vigor 7 para 6 (PV 58 para 54); ar grande Vigor 7 para 6 (PV 58 para 54); fogo grande Vigor 6 para 5 (PV 54 para 50, Energia 15 para 14); fogo médio Força 2 para 3, Destreza 4 para 5, Vigor 6 para 4 (PV 43 para 37, Esquiva 12 para 14, dano 7,5 para 8,5); água e ar médios Força 4 para 5 (dano 9,5 para 10,5); íncubo (demônio do sono): 1,85 m e 87 kg (era 1,75 m e 59 kg), Força 3 para 4, Destreza 5 para 4, Influência 8 para 7, Aparência 9 para 8, Esquiva 14 para 12, Bloqueio 10 para 8, Defesa Social 28 para 24, Garras 8,5 para 9,5, sai o Beijo dreno e o Teleporte, entram o Sono e o Peso no peito (PV 43 e Energia 21 não mudam); sereiano: Navegação 2, Ofícios Gerais 2, Sociabilidade 1, Atletismo 1, Aparência 4 para 6, Defesa Social 4 para 8. O que o motor calcula a mais (CORRIGE da Revisora): Absorção do Impacto do fogo médio 8 para 6 e do fogo grande 9 para 8 (e a da água grande e do ar grande, 10 para 9); peso erguido da água média 212,59 para 258,82, do ar médio 175,56 para 213,74, da terra média 1034,32 para 1034,29 e do íncubo 135,49 para 250,29; no sereiano sai a Especialidade de Armas +1 ("tridente, debaixo d'água") e entra a de Sobrevivência +1 ("pesca"). O Grande da Terra mantém Força 10 e Vigor 7 (teste de ordem pela massa e pelo material); só a fonte e o nome de um poder mudam.
- **O esperado do fixture** (`scripts/fixtures/criaturas-esperado.json`) ficou com o que a ficha da Bestiarista escreve (conferidor dela, independente do motor), e o motor, sobre a entrada do site, dá esse esperado em toda criatura (`test-fonte-criaturas`). Exceção, R49 (Absorção com a couraça somada): o conferidor dela é anterior à R49 e as duas fichas da terra trazem a Absorção no formato antigo; no esperado entraram os números da R49 que a própria Justificativa dá (terra grande 15/12/12, que não muda, e terra média 12/11/11). A Revisora confere.
- **Adaptações ao que o site exige** (a ficha da Bestiarista foi feita no conferidor dela): o ataque do sereiano segue `tridente` (os mesmos números da lança em `armas.json`: Haste média, duas mãos, Velocidade 6, Acerto +1, Defesa +2, N1; a ficha dela marcava `lanca` porque o catálogo do conferidor não tem o tridente), e a Justificativa foi ajustada a isso; terreno e clima do sereiano vão no vocabulário fechado (`validate-data.mjs`): terreno `aquático` e `litoral` (o que o site já tinha, que cobre costa, mar, rio e lago) e clima `frio`, `temperado` e `tropical` (do gelo ao recife tropical; "qualquer" não está na lista de clima). O terreno ganha também `pântano` (a ficha cita mangue e brejo salgado, que são pântano no vocabulário) e o `nomeIngles` do sereiano é nulo (não tem), como o da jararaca, para o cartão não mostrar "Sereiano (não tem)".
- A marca "ficha provisória" sai da `revisao` das oito fichas (as notas de observação da Bestiarista a substituem, e dizem o que é provisório: as Ameaças 3 e 4, os alcances dos poderes ao tamanho, a lore do íncubo). Para a pendência não se perder, cada um dos sete elementais e o íncubo ganha na `revisao` a nota {campo: "ameaca", motivo: "Ameaça sem medição do Desafio na bancada (T23, B40)"}. O Desafio dos elementais continua sem medição na bancada (T23): fica na B40. A B36 fecha; nascem a B42 (a raça jogável do sereiano) e a B43 (os poderes "sem regra ainda").
- Origem: DECISOES-AUTOR.md, T162 e T163; relatos `relato-lote-45.md` e `relato-lote-46.md` da Bestiarista.
- Estado: aplicada no ramo `bestiario-lotes-45-46-0812`. A Revisora confere os números antes de qualquer push.

### D-527 · O livro não conta casas: Derrubar e Empurrar em lugar e em metros, e o enxame sem "quadrado" [tags: livro, derrubar, empurrar, enxame, t168, t166, d-458]
- Data: 2026-12-10
- Decisão (autor, T168, 09/12/2026): "de onde saiu essa regra de alcance do golpe contado em hexagonos? não existe contagem de hexagonos nas regras normais". O livro nunca mediu o corpo a corpo em hexágonos, e a "casa" que sobrou nos textos é lacuna a limpar, não regra a proteger.
- Aplicação (`combate.md`): em Derrubar, quem levanta vai "para um lugar livre ao lado" (era "uma casa vizinha livre"), e sem lugar livre disputa como antes; em Empurrar um corpo contra outro, o ponto 3 diz que o corpo "cai ali mesmo, junto de quem o segurou" (era "cai uma casa antes"). O enxame deixa de ser contado em "quadrados": a porção que enche o espaço de uma criatura Média conta como Médio, cada golpe atinge uma porção, e o ataque de área aplica o dano inteiro a cada porção que cobre; a nota do enxame em `regras.json` acompanha. Nenhum número muda.
- Não entra neste lote, de propósito: a tag Alcance ("uma casa", `armas-e-armaduras.md`), o "colado", o exemplo do Kael, Interpor-se e o campo `ataques[].alcance` esperam a tabela de alcance por Tamanho e arma (T166, T167). As fichas de enxame do Bestiário (`enxame-de-aranhas`, `-de-caranguejos`, `-de-centopeias` e outras) ainda dizem "quadrado" na descrição da criatura; é texto de dado, vai pelo editor B3 depois.
- Origem: DECISOES-AUTOR.md, T168 (consequência da T166); `tmp/leitora-novata/levantamento-grid-sem-casas.md`.
- Estado: aplicada no ramo `livro-parte1-1012`. A D-458 segue valendo no livro (face, altura e linha de visão com o Mestre).

### D-528 · Flanco e costas são do Mestre no livro, em todo ataque com jogada; quem não pode ser flanqueado vem na ficha [tags: livro, flanco, costas, mestre, t169, t164, t165, d-458]
- Data: 2026-12-10
- Decisão (autor, T169, 09/12/2026): "vamos separar muito bem o que é regra e o que é o Grid (campo de batalha). [...] fora do Grid (ou seja, nas regras) os jogadores vão descrever as ações e posições, mas quem determina se é Flanco ou não é o Mestre. Só vamos ter as regras para as situações (bônus, penalidades, etc)"; ataque à distância: "Vale para todo ataque com jogada, mas mais no Grid. Fora do Grid, é uma descrição dos jogadores para tentar ganhar vantagens, com aprovação do Mestre"; visão ampla: "Vamos colocar na ficha quem não pode ser flanqueado (podemos até colocar na descrição da Criatura o motivo [...]). Mas quem decide mesmo é o Mestre".
- Aplicação: `combate.md` (*Pressão*): o −2 de "Flanco ou pelas costas" vale em todo ataque com jogada (corpo a corpo, tiro, arremesso); os jogadores descrevem a posição e o Mestre aprova; a ficha diz quem não pode ser flanqueado. `condicoes.md`, `condicoes.json` e a nota em `regras.json` acompanham. `poderes-das-criaturas.md` diz que quem não pode ser flanqueado (visão em todas as direções, duas cabeças vigiando lados opostos) o diz na ficha, com o motivo na descrição do poder. **Nenhum campo novo de JSON:** as fichas já escrevem isso como poder (o éttin, a boca-tagarela, o ciclope); um campo próprio no formato de criatura pediria D com nome antes de o Rust copiar, e não foi decidido.
- Fica no Grid, não no livro (T169 reclassificou a T164 e a T165): os ângulos de frente, flanco e costas (180°, 90° e 45°) e a linha de visão calculada por muros e níveis são regras do campo de batalha, em documento próprio. A D-458 continua valendo no livro; a "substituição" que a T164 e a T165 registram vale só para o Grid.
- Origem: DECISOES-AUTOR.md, T169 (reclassifica T164 e T165).
- Estado: aplicada no ramo `livro-parte1-1012`.

### D-529 · O modo simplificado do tempo é só "versão simplificada" [tags: livro, tempo, versao-simplificada, t170, d-419]
- Data: 2026-12-10
- Decisão (autor, T170, 09/12/2026): "Manter só 'versão simplificada'". O livro e o dado chamam o modo que conta cada ação só pela Velocidade de "versão simplificada" (D-419), sem a expressão "regra de Velocidade".
- Aplicação (`regras.json`, `combate.sistemas`): o nome do sistema `normal` passa de "Normal" a "Versão simplificada", e o resumo diz que a regra básica do capítulo IX é o P/G/R (antes dizia que o "normal" era o sistema do capítulo IX). O livro já dizia "versão simplificada (o antigo Normal)".
- **Não mudou, e por quê:** o `id` `normal` e o `sistemaPadrao: "normal"` ficam. O id está gravado em encontros salvos e lido por `combate-tempo.ts`, `mesa-tempo-ui.ts`, `combate.astro`, `grid.astro` e por três testes (`test-combate-tempo`, `test-simultaneo`, o painel do Grid); trocá-lo, ou trocar o padrão para `pgr`, é mudança de formato e de comportamento da mesa, e pede D com nome antigo e novo (D-518) e cuidado com as mesas já abertas. Vira a K49.
- Origem: DECISOES-AUTOR.md, T170.
- Estado: aplicada no ramo `livro-parte1-1012`.

### D-530 · A regra de voo do livro e a Habilidade secundária Voo [tags: livro, voo, voando, habilidade-secundaria, t171, t172, d-119, d-136, d-137, d-310, d-458]
- Data: 2026-12-10
- Decisão (autor, T171 e T172, 09/12/2026): "Regra de voo completa" e "Criar a secundária Voo"; subir, "Metade do voo de batalha (Recomendada)"; perda do voo, "Reflexiva nova: Recobrar o voo (Recomendada)"; mergulho, "A Investida do ar (Recomendada)". Aplicados sem pergunta, pelo registro (T172): faixas de altitude por situação (Rente, No ar, Alto; D-087 e D-458), o −2 de terreno alto a quem voa acima, asas que abrem e fecham sem custo (D-310), a queda pela tabela, o teto de 55 m/s do mergulho, o Atributo lido na ação, e a secundária Voo só para quem tem um poder que voa (D-119 e D-130).
- Aplicação: `acoes-corpo-e-movimento.md` ganha a seção **Voar** (estado Voando, velocidades, faixas, golpe entre quem voa e quem está no chão, perder o voo, carga) e a Reflexiva **Recobrar o voo** (Destreza + Voo, Dificuldade 10, espelho do Amortecer); `combate.md` ganha a linha de Voo em Movimento, a **Investida do ar** (Defesa −2 a mais, a Força soma mais uma vez no golpe que fecha o mergulho, nenhum mergulho passa de 55 m/s) e a frase de que o terreno alto inclui quem voa acima; `condicoes.md` e `condicoes.json` ganham o verbete **Voando** (antes "lembrete de mesa, sem regra no livro"); `habilidades-secundarias.json` ganha o verbete **Voo** (a 68ª, grupo `corpo`, sete níveis, sem Atributo no verbete), e o catálogo é regerado por `gen-cap-pericias.mjs`. **A D-119 fica cumprida** ("a secundária Voo, só para quem voa, fica para quando o voo tiver fórmula").
- Subir é a metade do voo de batalha (2 + (Destreza + Atletismo) ÷ 4 m por Tick), arredondada para cima; descer segue no cruzeiro (D-137). A carga em voo ficou com o Mestre ("carga pesada corta o voo"): a proposta de `cargaCorte` de ar (0,75 ou 0,5) não foi decidida. O que derruba o voador é o que a T172 nomeou: Atordoado, Paralisado, Imobilizado e Inconsciente; ferida na asa é do Mestre.
- **Não entra, de propósito:** o campo de Cruzeiro e Mergulho em `derivados.deslocamento` de `regras.json` (a fórmula vive em rascunho marcado "Substituído", e o Rust a copia); os valores de Voo das fichas do Bestiário (a Q10 segue aberta: a B44); e código de ficha (mostrar o Cruzeiro é `[FRENTE RUST]`).
- Origem: DECISOES-AUTOR.md, T171 e T172; `tmp/leitora-novata/proposta-voo.md`.
- Estado: aplicada no ramo `livro-parte1-1012`.

### D-531 · Efeito de área e efeito de volume contra quem voa [tags: livro, arte, area, volume, voo, t173]
- Data: 2026-12-10
- Decisão (autor, T173, 09/12/2026): "tem efeitos de área e efeitos de volume. quem está na área é afetado, mas se a área for no chão e a criatura estiver acima do efeito, não será afetada. se a área for um muro e a criatura voadora estiver dentro do efeito da área, será afetado normalmente. se o efeito for de volume e a criatura estiver dentro do volume, será afetada."
- Aplicação (`combate.md`, *Contra área, a saída é sair*): o parágrafo **Área e volume, e quem voa**: na área do chão, quem voa acima do efeito não é afetado; no volume (muro, coluna, cúpula), quem está dentro é afetado, voe ou não; a fronteira entre "acima" e "dentro" é do Mestre, sem metros; a Arte mirada segue pela jogada de Percepção + Acerto Arcano. Conferido em `regras.json` (`arcano.moldes`): os cinco moldes de chão (Explosão, Leque, Linha, Muralha e Cadeia) não trazem altura, e os sólidos do Volume (cubo, bloco, esfera, cúpula, coluna, cone, pirâmide e anel) a trazem na proporção, de modo que a lista de volumes é a dos sólidos e a das áreas é a dos moldes de chão. A Muralha, que é molde de chão com altura de muro, vale como volume para quem voa dentro dela (o exemplo do autor).
- Origem: DECISOES-AUTOR.md, T173.
- Estado: aplicada no ramo `livro-parte1-1012`.

### D-532 · Revisão 005 do Codex: "Aparência, Virtudes & Força de Vontade" em frases curtas, sem mudar informação, e a nota velha da K12 em `levarAdiante` [tags: texto, codex, aparencia, virtudes, vontade, leitura, d-087, d-523, d-525, k12]
- Data: 2026-12-10
- Decisão (Arquiteto, pelo relatório do Codex `D:\Codex\ponte-claude\codex\de-codex\rev-005-20261210-231113.md` e a conferência da Revisora `tmp/revisora/conferencia-codex-005.md`): aplicar as 20 substituições do Codex no capítulo `aparencia-virtudes-vontade.md`, no molde da D-523 e da D-525: 12 ACEITA como o Codex propôs e 8 ACEITA COM AJUSTE como a Revisora disse. Regra de avaliação R0 (`tmp/codex/REGRAS-DE-AVALIACAO.md`): a informação não muda; o objetivo é leitura fácil para quem começa.
- Contexto: as 20 substituições dividem frases e trocam pontuação em 8 seções, sem mudar regra, número, fórmula, tabela, link, título nem âncora. Pontos que a Revisora ajustou e foram aplicados: a abertura volta a dizer "A pessoa queima Força de Vontade" (o "Ela" ficaria preso a "alma"); a Aparência direcional mantém "no mesmo tamanho da curva, com o sinal trocado"; "Antes de escolher os números:" volta a afirmação, sem o "lembre que"; os quatro exemplos de pressão da alma ficam entre parênteses na abertura do teste de Virtude; a Firula negativa mantém "é outra coisa" diante da Firula Infeliz; "Você ainda gasta" (não "pode gastar"); "Uma exceção" (não "A exceção") na Firula da estação; e a Defesa Mental termina em dois pontos, porque a fórmula vem logo depois.
- Três lacunas pequenas de redação, resolvidas com a redação que a Revisora sugeriu, sem mudar número nem regra: a nota da tabela de chances diz "em porcentagem arredondada" (a Virtude 6 na Branda é 215/216 e a tabela mostra 100); a frase do 20 e do 25 diz "A da Virtude, sem Firula, para em 3d6, 18 no máximo" (com a Firula de nível 3 a parada passa disso); e a Firula de nível 3 é "pelo relógio de cada reserva, o ganho mais forte das três".
- Dado velho: `regras.json`, `combate.abortar.levarAdiante`, dizia que como se conta o teste de Virtude "ainda não está decidido (K12)". A K12 está fechada (23/09/2026: a Virtude sozinha pela conversão de sempre, a forma pool, com régua de Dificuldade própria, e no livro). A nota passa a dizer isso; é texto de dado, sem mudar regra.
- Fica como está, só anotado: as 16 perguntas do Codex, que já têm resposta no repositório, são do Mestre (D-087) ou de outro capítulo, ou são a A34 (as Dificuldades de `ficarParado`, à espera da recalibração das Artes) e a L102 (Canalizar), já registradas.
- Origem: revisão de texto 005 do Codex, 10/12/2026.
- Estado: aplicada no ramo `codex-005-1012`. Nenhuma regra muda.

### D-059 · Dúvidas 5 e 12 (A e B): as fichas ficam sem a Técnica; a aplicação espera o fim da revisão [tags: criacao, exemplos, tecnicas, d-047, kael, sora, veil, bram]
- Data: 2026-10-04
- Decisão: dúvida 5, A: "As fichas ficam sem a Técnica (Kael 1045, Sora 1303, Veil 1844). Se aplicar isso nas fichas agora conflitar com a D-053 (fichas de exemplo só no fim da revisão), registre a regra e me pergunte antes de mexer nas fichas." Dúvida 12, B: "Esperar o fim da revisão (D-053)."
- Origem: conversa do autor, 04/10/2026, dúvidas 5 e 12
- Estado: a regra está registrada, e as fichas NÃO se tocam agora (D-053 vale). O Arquiteto pergunta ao autor antes de mexer nelas, ao fim da revisão. Complementa a D-047 e confirma a D-053. Bram continua com a lembrança do corte para Artes no nível 3 (D-044, total 1401).

### D-060 · Dúvida 6 (A): a Dificuldade da Arte vale "maior grau investido × 5" [tags: artes, dificuldade, art-37, c-025, centelha]
- Data: 2026-10-04
- Decisão: "Vale o 1e ('maior grau investido × 5'), e a C-025 é substituída."
- Origem: conversa do autor, 04/10/2026, dúvida 6, opção A
- Estado: no ar (aplicada em bd041499, r12, menos a Chamar à Mão: N8 da lista do Grid) (ART-37, Dissipar, Mãos sobre a Multidão, Chamar à Mão, a linha "× 5" do ATAQUE-DIF, e reler o Chão Traiçoeiro). SUBSTITUI a C-025. Consistente com a D-022.

### D-061 · Dúvida 7 (C): ART-34, ART-5, ART-38 e ART-40 ficam para a recalibração das Artes; o Mago de Batalha continua em Fogo 4 [tags: artes, recalibracao, bola-de-fogo, mago-de-batalha, b14]
- Data: 2026-10-04
- Decisão: "Os quatro ficam para a recalibração das Artes. 7b: O Mago de Batalha continua em Fogo 4. Registre que o Efeito Bola de Fogo (ART-38) entra na recalibração das Artes ANTES das fichas de exemplo. É uma dependência de ordem entre as duas tarefas."
- Origem: conversa do autor, 04/10/2026, dúvida 7, opção C, e nota 7b
- Estado: em vigor. Ordem: recalibração das Artes (com a Bola de Fogo) ANTES da revisão das fichas de exemplo. Confirma a D-051.

### D-062 · Dúvida 8: Acelerar a Cura segue a escala dos dias, com +1 por nível no Tratar [tags: vida, acelerar-a-cura, tratar, art-47]
- Data: 2026-10-04
- Decisão: "Nem A nem B. O livro segue o que já decidi: a Vida apressa a recuperação, na escala dos dias, e no Tratar dá +1 por nível. Corrigir o texto do Efeito para isso. A diferença com o Grid (1 PV por nível) vai para a pendência do Grid."
- Origem: conversa do autor, 04/10/2026, dúvida 8 (resposta livre)
- Estado: no ar (aplicada em bd041499, r12). Consistente com a D-009 (+1 por nível da Vida no Tratar). A diferença com o Grid vai para N-grid-pendencias.md (D-054).

### D-063 · Dúvida 9 (A): Vento 3 fica cortante, com dano [tags: artes, vento, art-45, art-20]
- Data: 2026-10-04
- Decisão: "Fica cortante, com dano (ART-45). O ART-20 (rajada que derruba) é descartado."
- Origem: conversa do autor, 04/10/2026, dúvida 9, opção A
- Estado: o texto da rodada 8 já está assim. O ART-20 fica descartado.

### D-064 · Dúvida 10 (C): as condições da mesa ficam como estão; vão para a pendência do Grid e da mesa [tags: condicoes, mesa, agarrao, preso, imobilizado, grid]
- Data: 2026-10-04
- Decisão: "Fica como está. Registre na pendência do Grid/mesa: condicoes.json:19-21 (Imobilizado age com penalidade, contra a D-043), Preso inexistente, Agarrado (:25), Caído (:15, contra Velocidade 3) e a Prisão em gen-grid-artes.mjs:248."
- Origem: conversa do autor, 04/10/2026, dúvida 10, opção C
- Estado: em vigor. Os cinco itens vão para N-grid-pendencias.md (D-054). Não contradiz a D-043: o livro manda, a mesa se ajusta depois.

### D-065 · Desarmado, complemento da D-057: ids, lâmina contra o corpo e como o Bloqueio escolhe a arma [tags: desarmado, punhos, chutes, bloqueio, defesa, ficha, k4a]
- Data: 2026-10-05
- Decisão: "1. Id: A. 'desarmado' passa a ser Punhos (mesmos números de hoje: leve, 5 Ticks, P 0 / G 1 / R 4, Acerto +1, Defesa +1, 1d6−2 + Força; o nome na tela muda para 'Punhos'). 'chutes' entra como arma nova: média, 6 Ticks, P 1 / G 1 / R 3, Acerto +0, Defesa −1, 1d6 + Força. Nenhum id some, então ficha salva, mesa e Grid não quebram. 2. Lâmina contra o corpo: vale para qualquer parte do corpo. Quem Bloqueia sem arma um ataque cortante ou perfurante recebe o dano normalmente. A Esquiva não é afetada (segue a regra da melhor das duas, combate.md:265-270). 3. Como o Bloqueio escolhe a arma de defesa: Na hora de defender, o personagem usa as armas e escudos que tem nas mãos, e eles somam (dois escudos, os dois contam), como já acontece com a mão inábil. O corpo só defende quando nada nas mãos é usado. Arma ou escudo e corpo não somam. Partes do corpo: só os dois punhos somam entre si (+1 cada, +2 com as duas mãos livres). Punhos e Chutes não somam. Chutes (−1) é a opção quando as mãos não podem ser usadas (por exemplo, amarradas). A ficha mostra o Bloqueio com a melhor combinação disponível. Quem muda a escolha é a situação, e o Mestre ajusta. 4. COMO ESCREVER: só descreva a regra da luta desarmada, ou seja, como são os golpes (Punhos e Chutes) e as defesas sem arma. Não detalhe casos nem crie tabela de situações: o Mestre julga quando o jogador decidir usar. Texto curto, no Cap. XIII, com remissão em defesas.md e combate.md."
- Origem: conversa do autor, 05/10/2026, respostas após o relato da Executora sobre o Desarmado
- Estado: no ar (aplicada em 2dc330a2, r13; os itens 1 e 3 na parte dos Chutes foram substituídos pela D-067 na rodada 14). Complementa a D-057 (que substitui a C-029 e o K4a). A lâmina contra o corpo esclarece a D-057 ("mão nua") para qualquer parte do corpo. A mesa e o Grid não mudam (D-054); as diferenças vão para N-grid-pendencias.md. CORREÇÃO do autor em 05/10/2026 (dúvida 13, A): os Chutes são Velocidade 6 e R 4, como manda a régua; o "R 3" do texto acima e da D-057 foi erro de digitação. O P/G/R dos Punhos no item 1 ("P 0 / G 1 / R 4") foi SUBSTITUÍDO pela D-082 (10/10/2026): 1/1/3, Velocidade 5. O item 2 (lâmina) foi SUBSTITUÍDO pela D-088 (10/10/2026, decisão final do autor): a mão nua não bloqueia o dano de nenhuma arma, seja cortante, perfurante ou contundente, e a Margem é o que o Bloqueio tira (texto na rodada 4b). O item 3 (arma ou escudo e corpo não somam; só os dois punhos somam entre si) CONTINUA e decide a dupla mista (arma numa mão, punho na outra): vale o maior dos dois.

### D-066 · Armas naturais: criaturas bloqueiam e se defendem com elas [tags: armas-naturais, bloqueio, desarmado, criaturas, b14, bestiario]
- Data: 2026-10-05
- Decisão: "A regra 'bloquear sem arma um ataque cortante ou perfurante faz receber o dano normalmente' vale só para quem não tem armas naturais no corpo. A maior parte das criaturas com armas naturais (garras, chifres, carapaça, corpo de pedra ou ferro etc.) ataca com elas e também se defende com elas, mesmo sendo ataques desarmados. Padrão para criaturas: quase todas podem bloquear sem tomar dano. O Mestre julga os casos em que o ataque bloqueado causa dano mesmo assim. Escrever no mesmo tom da seção 'Luta desarmada': descritivo, curto, sem tabela de casos. Uma linha na própria seção do Cap. XIII e, quando chegarmos às criaturas (B14), uma linha na abertura do bestiário. Por ora, registre a linha do bestiário como pendência da B14. Golens: a fixação de Golem de Ferro e Golem de Pedra como médios (N20) fica como está; anote na B14 que o ataque e a defesa deles serão revistos com a regra das armas naturais."
- Origem: conversa do autor, 05/10/2026, junto da resposta à dúvida 13
- Estado: parcial: a linha do Cap. XIII está no ar (2dc330a2, r13); a linha do bestiário e a revisão dos golens ficam na B14. Complementa a D-065 (item 2). A conferência de linhagens, origens, Artes, Técnicas e Proezas que dão arma natural a personagem jogável é só relato; o autor decide depois.


### D-067 · Chutes saem das armas e da ficha: viram só regra de texto [tags: chutes, desarmado, armas, ficha, luta-desarmada]
- Data: 2026-10-05
- Decisão: "O chute não é arma de equipamento. Remover 'chutes' do armas.json, da ficha (incluindo a lógica do Bloqueio que trata Chutes na mão inábil) e do teste de contrato. Ele nunca esteve na mesa nem no Grid; se houver item na N-grid-pendencias.md sobre 'Chutes ausente na mesa/Grid', retire. Os Punhos ficam como estão na ficha (id 'desarmado'), como opção para quem escolhe lutar desarmado. O chute vira só regra de texto, na seção 'Luta desarmada' do Cap. XIII, para o Mestre consultar quando um jogador quiser chutar: média, Velocidade 6, Acerto +0, Defesa −1, dano 1d6 + Força. Pode ser feito mesmo com armas nas mãos, e gasta a própria ação como qualquer golpe. Defender com as pernas (−1) continua valendo quando as mãos não podem ser usadas. Antes de remover, confira se 'chutes' é lido em algum outro lugar além dos que você já listou. Se for, avise."
- Origem: conversa do autor, 05/10/2026, respostas sobre Chutes, armas naturais e manutenção, item 1
- Estado: no ar (rodada 14, e462681a; veredito 150 da Revisora: PROCEDE, 10/10/2026). SUBSTITUI, no que toca ao id `chutes` como arma e à lógica de Chutes no Bloqueio da ficha, a D-057 (Chutes como arma) e a D-065 itens 1 e 3 (parte dos Chutes). Os Punhos (D-057, D-065) e as demais regras da D-065 continuam.

### D-068 · Regra geral: nada dá ataque extra sem dizer explicitamente [tags: combate, ataque-extra, armas-naturais, opcoes-de-ataque]
- Data: 2026-10-05
- Decisão: "Nada dá ataque extra se não disser explicitamente que dá. Ter várias armas, ou partes do corpo que servem de arma, é ter opções de ataque, não ataques a mais. Exemplo para o texto: um gato pode atacar com qualquer das quatro patas ou com a mordida, e isso não lhe dá ataques extras. Escreva em combate.md, onde fala de ações de ataque."
- Origem: conversa do autor, 05/10/2026, item 2
- Estado: **NO AR na rodada 4b (8a7a6eb0, 0dcb1e56, cda8845d; veredito 153 PROCEDE) e 4b-bis (2ef4f5b8; veredito 154 PROCEDE), CI verde em 2ef4f5b8; liberada pelo autor em 10/10/2026.** (Histórico: até a 4b o parágrafo NÃO estava em `combate.md`: o parágrafo entrou em e462681a e foi retirado em 0fab8b13, "até o autor decidir"; veredito 150 confirma que `combate.md` voltou byte a byte ao texto de antes). **Texto liberado, o da Executora de e462681a, como estava:** "Nada dá ataque extra sem dizer que dá... Os golpes a mais são os que uma regra dá pelo nome, como a Rajada e a empunhadura dupla, abaixo." Responde o item 19 da veterana-2. A exceção explícita que a D-068 pedia para a empunhadura dupla com os dois Punhos está dada na cláusula da D-083 (10/10/2026): só as mãos fazem par; chute, mordida, cauda e patas de animal seguem a D-068 (opções, não par). Hoje a ficha oferece DOIS ataques com Punhos/Punhos (a:desarmado entra como arma e a dupla monta a mão inábil), o que a cláusula da D-083 agora autoriza.

### D-069 · Armas naturais: Garra e Presa, Forma Bestial e Pele de Pedra (complemento da D-066) [tags: armas-naturais, metamorfose, forma-bestial, pele-de-pedra, bloqueio]
- Data: 2026-10-05
- Decisão: "Arte Metamorfose 1, 'Garra e Presa' (artes.json:1956-1962), e Técnica Forma Bestial (tecnicas.json:2341): as garras contam como arma natural enquanto durarem e defendem como armas. Proeza Pele de Pedra (caminhos.json): a partir do nível 2, conta como arma natural para bloquear golpes com o corpo. Os níveis 1 a 4 continuam com o que já dão (Absorção etc.). O nível 1 não bloqueia. O Efeito Pele de Pedra (efeitos.json:1131) e o Efeito Arma Conjurada (efeitos.json:519) não mudam."
- Origem: conversa do autor, 05/10/2026, item 3
- Estado: no ar (rodada 14, e462681a; veredito 150: PROCEDE, só texto). Complementa a D-066 e a D-065 item 2.

### D-070 · Mão que conta como arma bloqueia armas e soma com outras armas na defesa [tags: mao-de-ferro, punho, bloqueio, arma, lamina]
- Data: 2026-10-05
- Decisão: "Regra geral: sempre que uma mão contar como arma (ex.: Mão de Ferro N1, tecnicas.json:268; Punho que Parte Pedra N4), ela pode bloquear ataques de armas, inclusive cortantes e perfurantes, a não ser que a Proeza ou a magia diga o contrário. E, por contar como arma, soma com outras armas na defesa. Aplique no texto (Luta desarmada e na descrição das duas Técnicas, se precisar de ajuste). Na ficha, só aplique se ela já calcula o efeito da Mão de Ferro; se não calcula, não crie cálculo novo, só me avise."
- Origem: conversa do autor, 05/10/2026, item 4
- Estado: no ar (rodada 14, e462681a; veredito 150: PROCEDE; só texto, a ficha não calcula a Mão de Ferro, conferido). Complementa a D-065 (item 2). Sugestão da Revisora, ainda sem dono: o Punho que Parte Pedra (N4) não diz que as mãos contam como arma; frase possível "Suas mãos contam como arma (veja Luta desarmada)".

### D-071 · test-grid desligado do Validar; religa na passada única do Grid [tags: grid, ci, test-grid, flake, aquece]
- Data: 2026-10-05
- Decisão: "Não é para testar o Grid agora. Desligue o test-grid do Validar (desligar, não apagar), para o flake '[aquece]' parar de travar as rodadas. Registre na N-grid-pendencias.md que a passada única do Grid começa religando esse teste e conferindo o que quebrou com as mudanças do livro nos dados compartilhados (armas.json, condicoes.json etc.)."
- Origem: conversa do autor, 05/10/2026, item 5
- Estado: no ar (rodada 14, e462681a; veredito 150: PROCEDE; o test-grid foi desligado sem apagar, N21). Consistente com a D-054.

## Distância, precisão, Defesa e porte (veterana-2f e adendo do autor, 09/10/2026)

Fonte das entradas D-072 a D-082: `veterana-2f-distancia-e-precisao.md` (cópia nesta pasta, com cabeçalho de
correções; "2f" abaixo, com a seção), tudo o que ele marca [autor], mais o `adendo-2f.md` (nesta pasta; "adendo,
item N"). O 2f substitui o 2e, o 2d e o 2c da Veterana. Nada foi editado no livro, nos dados nem no site: os
textos esperam as rodadas da D-080. Todas seguem a D-054: o Grid e a mesa não mudam, e as diferenças vão para
`N-grid-pendencias.md` quando os dados mudarem. A D-081 e a D-082 vieram depois das D-072 a D-080, em respostas
do autor (09 e 10/10/2026) a conflitos com decisões vivas (D-019, item 23; K15); a D-081 foi corrigida em
10/10/2026. As D-083 a D-087 são do despacho do autor de 10/10/2026 (Rajada e dupla no P/G/R, a Arte no Tick do
Golpe, o preço da Plumbata, "Sem equilíbrio" × Caído e o Princípio do Mestre).
**Conflito resolvido em 10/10/2026:** a empunhadura dupla com os dois Punhos (cláusula da D-083) é a exceção explícita à D-068, que o autor liberou; as duas entram na rodada 4b. A D-088 (Bloqueio desarmado contra arma, regra do autor registrada em 10/10/2026) também entra na 4b; o autor fechou a decisão final em 10/10/2026 (punhos não bloqueiam o dano de nenhuma arma sem aprovação do Mestre) e descartou a leitura c) (dupla mista, vale a D-065 item 3).

### D-072 · Distância Efetiva por arma e penalidade de precisão incremental, sem teto [tags: distancia, efetiva, precisao, arremesso, arco, besta]
- Data: 2026-10-09
- Decisão (2f §1 itens 1, 2 e 5; §3; §4; §12; [autor]): "A Distância Efetiva (sem penalidade de acerto) é um número por arma, para alvo Médio, independente do personagem. Além dela, −3 por meia Efetiva, incremental, sem teto, sem 'zona de sorte'. A Efetiva é sempre par." A conta: com E a Efetiva da arma e d a distância ao alvo, se d ≤ E não há penalidade; se d > E, n = ⌈(d − E) ÷ (E ÷ 2)⌉ incrementos e a penalidade é −3 × n no acerto. Critério do autor: a distância em que o personagem, ao tentar acertar, usa todas as suas capacidades sem a distância atrapalhar. A Efetiva pode ser maior que a Máxima, e o personagem joga sempre sem penalidade. Rejeitada a penalidade com teto de −12 e zona de sorte: "O que determina se é sorte é quando a jogada tem poucas chances de acertar. Uma pessoa com muitos dados, especialidade, artefato, Proezas e magias consegue contornar as penalidades. Vamos aumentar até ficar quase proibitivo." As tabelas contra Defesa 0 descrevem só alvo parado; alvo em movimento a grande distância deve ser quase impossível de acertar sem magia ou Proeza. Descartado: Efetiva = Destreza + Arremesso (função do personagem). O propulsor não muda a Efetiva. Efetivas em metros (entre parênteses, o incremento): Mini-faca 8 (4) · Kunai 8 (4) · Shuriken 10 (5) · Adaga de Arremesso 10 (5) · Machado de Arremesso 12 (6) · Pilum 12 (6) · Plumbata 14 (7) · Azagaia 16 (8) · Boleadeira 16 (8) · Bumerangue de caça 16 (8) · Bumerangue de retorno 20 (10) · Rede 4 (2) · Funda 26 (13) · Arco Curto 30 (15) · Arco Longo 50 (25) · Arco Composto 70 (35) · Besta Pequena 40 (20) · Besta Média 60 (30) · Besta Grande 80 (40).
- Origem: conversa do autor com a Veterana, 06 a 09/10/2026, fechada no 2f
- Estado: **NO AR no livro, nos dados e na ficha** (rodada 1, f3d52086 e 0dcf5788, vereditos 147 e 148; rodadas 2 e 3, 5c4bb201, 53574bf0 e 9bd51dd3, vereditos 149 e 151; rodada 4a, 83d84cf5 e 6628d27b, vereditos 152 e 153; a ficha pela rodada 4d): a Efetiva por arma no catálogo e a penalidade de −3 por meia Efetiva em `combate.md`, `armas-e-armaduras.md`, `acoes-corpo-e-movimento.md`, `/equipamentos` e `regras.json`. O Grid segue a régua velha (N22). Histórico do estado: a implementar nos textos e nos dados quando o autor autorizar o plano de rodadas (D-080); a coluna "Distância" do catálogo vira "Efetiva". Responde à parte da A-028 que ficou com o autor (I12): a distância do catálogo passa a ser a Efetiva por arma, e a Máxima do arremesso vem do FAA e do peso (D-074). Para testar nas simulações: `fase-de-testes.md` (T3).

### D-073 · Tempo de voo [tags: tempo-de-voo, tick, pgr, distancia, guarda-sob-pressao, normal]
- Data: 2026-10-09
- Decisão (2f §3.1 e §1 item 3; adendo, itens 2 e 6; [autor]): "Até a Distância Efetiva, o projétil chega no mesmo Tick do Golpe. Cada incremento além da Efetiva soma 1 Tick entre o Golpe e a chegada ao alvo, o mesmo n que dá a penalidade: −3 por incremento = +1 Tick por incremento. O alvo se defende no Tick em que o projétil chega." Exemplos do 2f: faca a 25 m (E 10): n = 3, −9, chega 3 Ticks depois; Arco Longo a 150 m (E 50): n = 4, −12, +4 Ticks; Arco Longo na Máxima de 250 m: n = 8, −24, +8 Ticks. Adendo, item 2: (a) o ataque é rolado no Golpe e vale contra a Defesa do alvo no Tick da chegada (registrar para testar nas simulações); (b) a distância que vale é a do Golpe: penalidade e tempo de voo ficam fixos no disparo, e se o alvo sair da linha antes da chegada o Mestre decide se escapou; (c) na Guarda sob pressão, o ataque conta como "recebido" no Tick da chegada; (d) o sistema Normal não tem tempo de voo (o tiro continua rolado na declaração), e favorecer quem atira de longe é aceito, porque o padrão de equilíbrio é o P/G/R; (e) não há conflito com a Rajada, que é só corpo a corpo; (f) aliado, cobertura ou terreno que entra na linha durante o voo: o Mestre decide. O bumerangue de retorno volta no mesmo número de Ticks que levou para ir; até a Efetiva, a ida leva 0 Ticks e a volta também (a arma está na mão no fim do Golpe) (adendo, item 6).
- Origem: 2f §3.1; adendo, itens 2 e 6
- Estado: **NO AR no livro desde a rodada 4a** (83d84cf5 e 6628d27b; vereditos 152 e 153): o tempo de voo, a Defesa no Tick da chegada, o recebido da Guarda sob pressão na chegada e a menção no Normal, em `combate.md`. O Grid não tem tempo de voo (N22). Histórico do estado: a implementar (texto do Combate, P/G/R e menção no Normal). Complementa a C-047 (o recebido da Guarda sob pressão passa a contar na chegada) e não toca a C-048. Não tratado pelo autor: tempo de voo com empunhadura dupla de armas de arremesso (uma por mão). Para testar nas simulações: `fase-de-testes.md` (T1). O harness não modela alcance nem posição (H7 em H-arremesso.md), então o teste depende de modelar isso primeiro.

### D-074 · Máxima do arremesso, Funda e atlatl [tags: maxima, arremesso, funda, atlatl, faa, peso]
- Data: 2026-10-09
- Decisão (2f §5.1, §5.2, §6, §1 itens 4 e 6; adendo, item 11; [autor]): a fórmula do site para a Distância Máxima do arremesso fica (FAA = Força × 2 + Atletismo + Arremesso; Máxima = 7 × FAA^0,7 ÷ peso^0,4, com o peso em kg; só se arremessa o que cabe na coluna "Arremessa até" do FAH; a partir de 80% desse teto cai em linha reta até 0). A tabela de Arremesso ganha uma coluna "Peso" (pesos do 2f §6 e §10, aceitos pelo autor). A regra do site "para mirar bem, conte com algo em torno de metade" passa a valer só como teto; a distância sem penalidade é a Efetiva (D-072). **Funda:** multiplica a Máxima final por ×2 (calcula-se a Máxima normal e dobra-se); pedra de 100 g; dano 1d6, Impacto, Força inteira; substitui os 200 m do site e os 100 m fixos da reforma P/G/R. **Atlatl:** item extra, não arma; funciona só com a azagaia (a Plumbata se lança à mão e não usa atlatl); na arma lançada, ×2 na Máxima final, +1× Força no dano (a azagaia, que somava 1× Força, passa a somar 2× Força) e +2 no Preparo (azagaia com atlatl: P5/G1/R2, Velocidade 8); usa 1 mão, a mesma que lança; não muda a Efetiva. Adendo, item 11: a exposição maior (Velocidade 8) é o preço aceito pelo +2 na Preparação.
- Origem: 2f §5; adendo, item 11
- Estado: **NO AR no livro e nos dados** (rodada 1, f3d52086 e 0dcf5788, vereditos 147 e 148; rodadas 2 e 3, 5c4bb201, 53574bf0 e 9bd51dd3, vereditos 149 e 151): a coluna Peso, a Máxima pelo FAA e pelo peso, a Funda ×2 e o atlatl em `armas-e-armaduras.md`, `acoes-corpo-e-movimento.md`, `armas.json`, `armas-extras.json` e `regras.json`. Histórico do estado: a implementar (textos; ver D-080). Responde à parte da Funda do H3 e deixa a fórmula do H1 mantida (as notas de `docs/pendencias/H-arremesso.md` não foram editadas).

### D-075 · Arcos e bestas: Máxima por Força, Força máxima do arco, classes e preço [tags: arco, besta, forca, maxima, preco, pgr]
- Data: 2026-10-09
- Decisão (2f §5.3, §2, §11; adendo, item 3; [autor]): a Máxima dos arcos sai de uma tabela pela Força no arco. Força no arco = o menor valor entre a Força do personagem e a Força máxima do arco. Arco Curto: 50 · 90 · 120 · 140 · 155 · 170 · 180 · 190 m para Força 1 a 8. Arco Longo: 100 · 180 · 250 · 295 · 325 · 350 · 370 · 390 m. Arco Composto: 120 · 215 · 300 · 355 · 390 · 420 · 445 · 465 m. Bestas não usam Força, com Máxima tabelada: Pequena 100 m, Média 200 m, Grande 300 m. Só o Arco Curto tem Força máxima padrão (3); existem Curtos reforçados, com Força máxima maior e mais caros; o Longo e o Composto não têm Força máxima por padrão, e neles a Força no arco é a Força do personagem. Força acima de 8 conta como 8, no alcance E no dano (adendo, item 3). Força mínima = Força máxima do arco − 3, só nos arcos que têm Força máxima definida (reforçados, de criatura); quem não tem não consegue armar. A mesma Força no arco limita o bônus de Força no dano. A Máxima maior do Composto em qualquer Força é intencional. A Efetiva não depende da Força do arqueiro. Classes (da reforma de P/G/R): Arco Curto 4/1/1, Velocidade 6; Arco Longo e Arco Composto 4/1/2, Velocidade 7; Bestas Pequena, Média e Grande P7/G1/R1, P9/G1/R2 e P12/G1/R2, Velocidades 9, 12 e 15. Preço do arco: varia pelos três botões que ele dá, Distância Efetiva, Distância Máxima e Força máxima; os valores ficam para o modelo de economia.
- Origem: 2f §5.3, §2 e §11; adendo, item 3
- Estado: **NO AR no livro e nos dados** (rodada 1, vereditos 147 e 148: a tabela de Máxima por Força, as Máximas das bestas e a Força máxima do Curto; rodada 2, vereditos 149 e 151: o capítulo; rodada 4a, vereditos 152 e 153: as classes P/G/R do tiro e "Força acima de 8 conta como 8" no alcance e no dano). Os preços dos arcos seguem com o modelo de economia. Histórico do estado: a implementar (textos e dados; ver D-080). Responde ao H6 de `docs/pendencias/H-arremesso.md` no ponto da Força máxima do Curto (3, como o `armas.json`); o H5 (Arco de Guerra) segue aberto. A tabela de preços dos arcos espera o modelo de economia.

### D-076 · Catálogo de Arremesso: Plumbata no lugar dos Dardos, dois bumerangues, Boleadeira, Rede e as leves [tags: arremesso, plumbata, bumerangue, boleadeira, rede, catalogo, dardos]
- Data: 2026-10-09
- Decisão (2f §9, §10, §12; adendo, itens 5 e 6; [autor]): a linha **Dardos sai e a Plumbata entra** ("Dardo olímpico não existe neste mundo."). Tabela de Arremesso (classe P/G/R · Velocidade · dano, todos + Força · Acerto · Efetiva · peso): Shuriken, leve 2/1/1 · V4 · 1d6−4 · +1 · 10 m · 50 g; Mini-faca, leve 2/1/1 · V4 · 1d6−4 · +1 · 8 m · 100 g; Kunai, leve 2/1/1 · V4 · 1d6−4 · +1 · 8 m · 150 g; Adaga de Arremesso, média 3/1/1 · V5 · 1d6−2 · +1 · 10 m · 250 g; Plumbata, média 3/1/1 · V5 · 1d6−2 · +0 · 14 m · 200 g, Perfurante N1 (fura couro), munição; Bumerangue de retorno, média 3/1/1 · V5 · 1d6−2 · +1 · 20 m · 300 g; Bumerangue de caça, pesada 3/1/2 · V6 · 1d6 · +0 · 16 m · 700 g; Machado de Arremesso, pesada 3/1/2 · V6 · 1d6 · +1 · 12 m · 700 g, Cortante ou Impacto; Azagaia, pesada 3/1/2 · V6 · 1d6 · +1 · 16 m · 800 g, Perfurante N1, aceita atlatl; Pilum, pesada 3/1/2 · V6 · 1d6 · +1 · 12 m · 2 kg, Perfurante N2; Boleadeira, pesada 3/1/2 · V6 · 1d6−4 (exceção à classe) · +0 · 16 m · 600 g, Impacto; Rede, pesada 3/1/2 · V6 · sem dano · +0 · 4 m · 3 kg; Funda, 4/1/1 · V6 · 1d6 · +1 · 26 m · pedra de 100 g, Impacto. Classes de Arremesso: leve 2/1/1 (V4, 1d6−4), média 3/1/1 (V5, 1d6−2), pesada 3/1/2 (V6, 1d6). Shuriken, Mini-faca e Kunai ficam como armas separadas, mesmo quase iguais: o jogador escolhe por estilo. **Bumerangues:** o do site (uma linha, 1d6, Acerto +1, 50 m, Velocidade 5) vira dois: o de caça (0,7 kg, reto e baixo, não volta, troca alcance por dano) e o de retorno (300 g, em curva, volta à mão no fim da ação se errar, mais leve e preciso). Os dois existem em Impacto (madeira, a versão comum) ou Cortante (mais cara). Pegar o de retorno Cortante pede Destreza + Arremesso, Dificuldade Média (10); se falhar, ele cai a 1 ou 2 m; o de Impacto volta à mão sem teste. **Boleadeira:** deixa o alvo Preso pelas pernas; escapa-se por Força + Atletismo contra o total do lançamento. **Plumbata e Bloqueio** (adendo, item 5): é projétil rápido, mas é lançada à mão, então pode ser defendida também com Bloqueio (exceção à regra dos projéteis rápidos, que só admitem Esquiva ou escudo hábil).
- Origem: 2f §9, §10 e §12; adendo, itens 5 e 6
- Estado: **NO AR no catálogo e no livro** (rodada 1, f3d52086 e 0dcf5788, vereditos 147 e 148; rodada 2, 5c4bb201 e 9bd51dd3, vereditos 149 e 151; o P/G/R do Arremesso na rodada 4a; a Rede e a Boleadeira como Preso nas rodadas 3 e 7): a Plumbata no lugar dos Dardos (o id `dardos` saiu sem `RENOMES`), os dois bumerangues, as três leves, a Boleadeira e a Rede. "Dardos" não aparece mais nos capítulos, nas páginas nem nos dados (busca do Arquiteto, 10/10/2026, sem o bestiário; a varredura da rodada 8 confere o resto). Histórico do estado: a implementar (catálogo `armas.json` e textos; ver D-080). As classes P/G/R do Arremesso, dos arcos e das bestas vêm da reforma de P/G/R do `veterana-2b-reforma-pgr.md`. A reforma das armas corpo a corpo desse mesmo documento (leve 1/1/3, média 2/1/3, pesada 3/1/3) NÃO é registrada aqui: é a pergunta do Preparo mínimo (`Combate_Tempo.md` §14.11) e segue com o autor. Preços das armas novas: modelo de economia. **Preço da Plumbata: 35 pc, definitivo (D-085).** Colunas do 2f §10 que esta entrada não transcreveu e que valem como na tabela de lá: Mãos (1 em todas as linhas) e Destaque (Ágil, munição e descrições; a Funda é Munição). Boleadeira: o 2f acrescenta na descrição "tabela: Esquiva −4" (D-079).

### D-077 · Porte: sem teto, corpo a corpo só o menor ganha, à distância relativo nos dois sentidos [tags: porte, tamanho, acerto, corpo-a-corpo, distancia, bestiario]
- Data: 2026-10-09
- Decisão (2f §7 e §0 C4 e A6; adendo, item 10; [autor]): "Sem teto em ataque nenhum: +3 por categoria de diferença, sem limite" (substitui o teto de ±12 do site). **Corpo a corpo:** só o menor ganha bônus contra o maior; o maior ataca o menor sem penalidade (motivo de jogo: as criaturas grandes devem ser temidas pelas menores). **Qualquer ataque à distância** (arremesso, projétil, arco, besta, ataque mágico, Artes físicas à distância) segue a regra do tiro, relativa nos dois sentidos: alvo maior que quem ataca, +3 por categoria; alvo menor, −3 por categoria. O enxame usa o tamanho que apresenta nos dois papéis, como alvo e como atacante. Atirar num Colossal muito longe continua difícil (aceito): o porte não escala a Efetiva, entra só como bônus fixo no acerto. Criaturas maiores que Médio lutando entre si: sem bônus de Defesa, com uma nota para o Mestre sugerindo aumentar a Defesa delas nesses casos. Adendo, item 10: ataques Sociais e Mentais continuam fora do porte, e Artes de área sem rolagem de ataque também. **Defesa baixa de criaturas grandes** (o Verme Púrpura Imenso do bestiário tem Defesa 4): fica para quando as fichas forem refeitas; não se recalculam desafios agora; as fichas serão refeitas antes da fase de testes.
- Origem: 2f §7, §0; adendo, item 10
- Estado: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico do estado, como estava antes: **NO AR no livro, no glossário e na referência da mesa desde a rodada 6** (c0085104, veredito 161 PROCEDE; Validar e Deploy verdes): a seção Porte de `combate.md` (+3 por categoria sem teto, a tabela até +18, só o menor ganha no corpo a corpo, relativo à distância, enxame, exclusões e a Nota ao Mestre), a frase de Manobras, `glossario.json` (Porte), `regras.json` `porteAcerto.reforma`, `/mesa` e `/mesa/referencia`. **O Grid segue a regra velha** (teto de 4 categorias, simétrico): `modificadorPorte` em `calc.ts`, chamado só por `grid.astro`, lê `ordem`, `porDiferenca` e `capCategorias`, que ficaram intactos; `porteAcerto.gridNota` explica a coexistência, e a divergência está no N22. A ficha não calcula porte (veredito 161, item a). A Couraça de Porte e o limite do Bloqueio (`bloqueioLimite`, "Força e porte") não foram tocados. **O Grid passa à regra nova com o item 13 do complemento 2 da D-179** (21/10/2026, tabela 3.1 da Veterana, branch `bestiario-publicacao`, a ir ao ar com o ok final do autor). Fichas e desafios das criaturas grandes: B14. Para testar: `fase-de-testes.md` (T4).

### D-078 · Defesa sem teto de penalidades, piso 0 e Defesa 0 [tags: defesa, teto, piso, margem, surpreso, cego, furtividade, pressao]
- Data: 2026-10-09
- Decisão (2f §8.1, §8.2, §0 C3, C6, C7 e A1, A5; adendo, itens 1 e 4; [autor]): "Penalidades de Defesa não têm teto nenhum. O teto de ±6 do site deixa de existir. Tudo se soma: condição, tabela de restrição, modificadores de situação (cobertura, flanco, prono, postura), Guarda sob pressão. A Defesa nunca fica abaixo de 0." **Defesa 0 nas duas Defesas** (basta o total 1 para acertar): surpreso (não sabe do ataque), totalmente imobilizado (amarrado, soterrado), dormindo e desacordado. Regra geral: sempre que o personagem não souber do ataque ou não tiver como se defender, a Defesa correspondente é zerada; ataque imbloqueável zera só o Bloqueio, inesquivável só a Esquiva, os dois juntos zeram tudo. Alvo que se mexe e vê o ataque: Defesa normal. **Cego, vendado ou no escuro total, sabendo que vai ser atacado:** Esquiva −4 e Bloqueio −8; sem saber do ataque vale "surpreso" (Defesa 0); a penumbra fica sem regra, a critério do Mestre. **Sabe que vai ser atacado** (adendo, item 4, que decide a pergunta do 2f §8.2 e A5): o atacante rola Furtividade contra a Percepção Passiva do defendido (a que o site já tem); o atacante invisível usa o mesmo teste. **Margem contra Defesa 0** (adendo, item 1): aceita sem teto; quem está dormindo, imobilizado ou com a guarda destruída deve levar muito dano, podendo morrer com um golpe só. **Agarrado e Imobilizado:** ver D-081. **Teto nos bônus** (resposta do autor, 09/10/2026): "os bônus mantêm o teto de +6; só as penalidades ficam sem teto." **Normal × P/G/R** (2f §0 C7): o Normal soma a mesma pressão, lida como a Guarda sob pressão da C-047 (−2 por ataque feito ou recebido, até a próxima ação, sem teto); não cria penalidade de fase nova no Normal, e a C-048 fica intacta.
- Origem: 2f §8.1, §8.2 e §0; adendo, itens 1 e 4
- Estado: **NO AR no livro e na referência da mesa desde a rodada 5** (63817b4f, veredito 158; 5-bis 0a87a64d, veredito 159; 5-ter 1efe2ad9, veredito 160; Validar e Deploy verdes nos três): sem teto nas penalidades, +6 nos bônus, piso 0, "Quando a Defesa zera, e quando o alvo não vê" em `combate.md`, Furtividade contra Percepção Passiva em Sentidos e Engano, `regras.json` `defesaReflexiva` e `combateTatico`, e `/mesa` e `/mesa/referencia`. O Grid segue sem piso 0 e sem Defesa zerada (N22, `lance.ts` `defesaEfetiva`; `condicoes.json`, D-064). "O agarrado" e o Imobilizado do capítulo passaram à tabela nova na rodada 7 (f4c5f136, D-081); o porte deixou de citar o teto de ±6 na rodada 6 (c0085104, D-077). O teto de +6 dos bônus de Defesa (inclusive os reflexivos de Proeza, `regras.json` `defesaReflexiva`) continua; a exceção de `defesaReflexiva` para penalidade imposta por Proeza fica sem objeto, porque nenhuma penalidade tem teto. Se o Normal deve passar a cobrar uma Recuperação própria (leitura do `veterana-2b-reforma-pgr.md`, CONFLITO do Normal), isso contradiria a C-048 e pede pergunta antes. Para testar: `fase-de-testes.md` (T2).

### D-079 · Restrição de corpo e de lugar, Preso e Rede [tags: restricao, preso, rede, boleadeira, equilibrio, escudo, pouco-espaco]
- Data: 2026-10-09
- Decisão (2f §8.4, §8.5, §0 A2 e A4; adendo, itens 7, 9 e 12; [autor]): tabela de restrição para o Mestre. **Corpo** (só a parte presa conta), Esquiva / Bloqueio: Leve (pé enroscado, lama funda) −2 / 0; Parcial nas pernas (uma perna presa; Preso por boleadeira ou Arte) −4 / 0; Parcial nos braços (um braço preso, arma travada) 0 / −4; Grave (preso pela cintura; Agarrado, só contra quem está de fora, D-081) −8 / −4; Total (amarrado, soterrado; Imobilizado, D-081) Defesas zeradas. **Lugar:** Pouco espaço (corredor estreito, entre galhos, túnel) Esquiva −2 e Bloqueio −4, e o escudo perde o bônus (não está "apto"); Sem equilíbrio (corda bamba, telhado inclinado, convés no temporal) Esquiva −4 e Bloqueio −2. **Preso pela tabela** (Parcial, pernas): Esquiva −4; não se desloca, mas age; origens: boleadeira, rede e Arte de prender; o agarrão gera só Agarrado, como no livro (resposta do autor, 09/10/2026: "agarrão só gera Agarrado. O Preso vem da boleadeira, da rede e de Arte de prender."). **Preso pela Rede:** −2 na Esquiva e −2 no Bloqueio, mais −1 por grau de Margem do lançamento, sem teto de Margem (adendo, item 7). Os dois perfis valem, cada um na sua origem; a etiqueta "Prende" passa a dizer "deixa o alvo Preso". Para se soltar da boleadeira e da rede: Força + Atletismo contra o total do lançamento. Os exemplos "rede nas pernas" e "enrolado na rede" saem da tabela, porque a Rede tem regra própria (adendo, item 9). "Sem equilíbrio" × Caído (o Prono do site): ficava pendente (adendo, item 12); **encerrado em 10/10/2026 pela D-086**, sem regra nova: fica a cargo do Mestre.
- Origem: 2f §8.4, §8.5; adendo, itens 7, 9 e 12
- Estado: **NO AR no livro.** A tabela de restrição de corpo e de lugar desde a rodada 5 (63817b4f, veredito 158: sete linhas, "só a parte presa conta", o escudo sem bônus em Pouco espaço, sem os exemplos da Rede); o Preso em Manobras com os dois perfis (boleadeira e Arte de prender pela tabela; a Rede com regra própria) e "o agarrão comum só gera Agarrado" desde a rodada 7 (f4c5f136, veredito 162 PROCEDE; Validar e Deploy verdes). A Rede e a etiqueta Prende ("deixa o alvo Preso") já estavam em `armas-e-armaduras.md`. A fuga da Arte de prender é contra a Dificuldade do Efeito (`regras.json` `arcano.resistencia`), o que esta decisão não trata. O Grid (`condicoes.json`) não tem a condição Preso (N22). Agarrado e Imobilizado: D-081.

### D-080 · Textos do site: a reescrita espera o fim da parte de armas de arremesso e distância, em rodadas autorizadas pelo autor [tags: texto, reescrita, rodadas, preco, fase-de-testes, pendencia]
- Data: 2026-10-09
- Decisão (2f §1 item 12, §11, §13, §14; [autor]; despacho de 09/10/2026): "Os textos do site são reescritos depois que a parte de armas de arremesso e distância estiver fechada." Nada se reescreve agora. O Arquiteto monta o plano de rodadas a partir da seção 14 do 2f e o entrega ao autor para autorizar (`plano-reescrita-armas-distancia.md`). A tabela de preços dos arcos e das armas novas fica com o modelo de economia. O artefato `alcance-e-precisao.html` da Veterana segue desatualizado e só se atualiza se o autor pedir. Fichas e Defesas das criaturas grandes e o recálculo de desafios ficam fora desta fase (D-077). Os itens a testar nas simulações estão em `fase-de-testes.md`.
- Origem: 2f §1, §11, §13, §14; despacho do autor ao Arquiteto, 09/10/2026
- Estado: plano de rodadas **autorizado inteiro pelo autor em 10/10/2026**, na ordem 1, 2 e 3, 4a, 4b, 4c, 5, 6, 7, 8, com as travas registradas no plano (`plano-reescrita-armas-distancia.md`). A pendência de "Sem equilíbrio" × Caído foi encerrada (D-086) e a dos Punhos na reforma de P/G/R foi fechada pela D-082. A Plumbata deixou de esperar o modelo de economia (D-085). **Andamento (10/10/2026):** rodada 1 (dados) no ar em f3d52086 + 0dcf5788, veredito 147 CORRIGE e ESCALA, fechado no 148 PROCEDE; rodadas 2 e 3 (textos) em 5c4bb201 e 53574bf0, veredito 149 CORRIGE (teste do capítulo, em andamento); veredito da rodada 14 das armas (150) PROCEDE, que libera as rodadas 4a a 6. Os Estados das D-072 a D-079 só fecham quando as rodadas de texto correspondentes (4a a 7) estiverem no ar. **Andamento (10/10/2026, fim da rodada 7):** as rodadas 1 a 7 estão no ar, todas fecharam em PROCEDE (três com correção antes: 147 CORRIGE e ESCALA, fechado no 148; 149 CORRIGE, fechado no 151; 152 CORRIGE, fechado no 153; e 158 PROCEDE com um CORRIGE, fechado no 159; o 155 é a conferência da conta da Arte, não veredito de rodada) e CI verde; os Estados das D-072 a D-079 e D-081 a D-085 foram atualizados. A rodada 8 fechou em 10/10/2026 (5d2cfeea e 8-bis 9aaa04cf; vereditos 163 e 164 PROCEDE; CI verde): **o plano de rodadas está CONCLUÍDO.** Os pontos que ficaram com o autor foram respondidos em 10/10/2026: o Bordão na Haste média (D-089), a frase da Máxima do arco e da besta (D-090, já no ar), o Tick de decisão do esticar como Preparo (leitura registrada na D-084, já no ar) e a mão inábil sem penalidade (D-091, fecha a K18). A verificação externa (`tmp/verificadora/relatorio-fechamento.md`, sobre b8c143da) abriu a **rodada 9** do plano. O Grid segue a régua velha em tudo isso até a passada única (N22).

### D-081 · Agarrado e Imobilizado: Defesas do agarrado contra os de fora e Imobilizado com Defesas zeradas [tags: agarrado, imobilizado, agarrao, defesa, manobra, preso]
- Data: 2026-10-09; corrigida em 2026-10-10
- Decisão (texto corrigido pelo autor em 10/10/2026): do item 23 da D-019 mudam **duas coisas**, e só duas. (1) O "−2 contra quem está de fora" vira **Esquiva −8 e Bloqueio −4, só contra quem está de fora**. (2) O **Imobilizado** passa de Defesa −4 para **Defesas zeradas**. Continua valendo o resto do item 23: **o agarrado não age, não rola, e só se solta quando quem controla erra.** A mecânica já decidida está em `veterana-1e.md`, A·MANOBRA (decisões 20 a 27, 39 e 44; texto final no bloco "(e) Correção final") e A·a4-1: a cada 6 Ticks, quem controla rola o Manter (5 Ticks de Preparo e 1 de Golpe) contra a Defesa de agarrão do agarrado, que é passiva. Superou: mantém e causa dano. Igual: durante 6 Ticks ninguém controla e ninguém causa dano. Abaixo: os papéis se invertem. **Não há jogada, Tick nem custo novo para o agarrado.** Origem do Imobilizado: a Técnica Imobilizar (Agarrão do Urso, N1, 1 Energia) e as parecidas (Constrição), mais quem está amarrado ou preso no gelo; **o agarrão comum não imobiliza**. Sobre o Preso (resposta de 09/10/2026, mantida): "agarrão só gera Agarrado. O Preso vem da boleadeira, da rede e de Arte de prender." **Leitura do autor** (registrada como leitura): "Defesas zeradas" vale para a Esquiva e o Bloqueio, **não para a Defesa de agarrão**; senão a manutenção nunca falharia e o imobilizado nunca se soltaria, o que contradiria a decisão 39 do 1e.
- Histórico: a resposta de 09/10/2026 ("O agarrado só pode agir contra quem está o agarrando, para tentar controlar o agarrão. Se ele conseguir controlar o agarrão ele pode decidir continuar, agora no controle, ou soltar. Contra outros oponentes o agarrado sofre −8 de Esquiva e −4 de Bloqueio. Imobilizado tem as defesas zeradas contra todo mundo que atacar. Um agarrão normal não pode imobilizar alguém.") foi lida pelo Arquiteto como "o agarrado passa a agir contra quem o agarra" e registrada assim. O autor corrigiu em 10/10/2026: **essa leitura sai**; o que a frase descreve é a inversão de controle da Manobra (quem controla erra o Manter e o agarrado passa a controlar), que já existe.
- Origem: resposta do autor ao Arquiteto, 09/10/2026, e correção de 10/10/2026; `veterana-1e.md` A·MANOBRA e A·a4-1; 2f §8.3 e §8.4 (com o cabeçalho de correção da cópia); adendo, item 8
- Estado: **NO AR no livro desde a rodada 7** (f4c5f136, veredito 162 PROCEDE; Validar e Deploy verdes): em `combate.md`, Manobras, "O agarrado" com Esquiva −8 e Bloqueio −4 contra quem ataca de fora (o resto do parágrafo intacto) e o Imobilizado com Esquiva e Bloqueio zerados, não a Defesa de agarrão. O "sem dobro" do parágrafo (redação da Veterana, 1d l.953 e 1e r5, que entrou em 3dc09c71; não é frase do autor) ganhou o parêntese "a linha *Corpo, grave* da tabela de restrição é esta mesma penalidade, contada uma vez": esclarecimento, não regra (veredito 162, item b); sai inteiro se o autor ler outra coisa. O Grid (`condicoes.json`: agarrado −2, imobilizado −4 e age com −2) segue no N22. Histórico do estado: a implementar (rodada 7 do plano, D-080). **Substitui PARCIALMENTE o item 23 da D-019**: só o "−2 contra quem está de fora" (agora Esquiva −8 e Bloqueio −4, só contra quem está de fora) e o Imobilizado a −4 (agora Defesas zeradas); o resto do item 23 (o agarrado não age, não rola, só se solta quando quem controla erra; sem penalidade entre os dois) segue. Não toca a D-043 (Imobilizado não age, nem com Firula; a ordem dos estados é Preso, Agarrado, Imobilizado). Como "um agarrão normal não pode imobilizar", não há choque entre "Defesas zeradas contra todos" e "entre os dois não há penalidade". **Não há pendência de mecânica do agarrado:** a jogada que "tenta controlar" é o Manter de quem controla, que o agarrado sofre (Defesa de agarrão passiva); o parágrafo "O agarrado" já está no ar (3dc09c71, 1e r5) e a rodada 7 só troca nele as duas partes acima. **Constrição:** os textos do bestiário que dizem que a Constrição deixa o alvo Imobilizado (`bestiario l.12061`) batem com esta decisão (poder da criatura, não agarrão normal); o bestiário não se edita agora, e a divergência que houver de redação vai para a B14 (as fichas de criatura serão refeitas). O `condicoes.json` (Imobilizado age com penalidade, Agarrado) segue em N-grid-pendencias.md (D-064).

### D-082 · Reforma de P/G/R: Preparo mínimo de 1 Tick, Recuperação 3 nas armas corpo a corpo, Arte, Investida e Normal [tags: pgr, preparo, recuperacao, velocidade, investida, normal, arte, haste]
- Data: 2026-10-09
- Decisão (resposta do autor, 09/10/2026: "registrar a reforma inteira"; `veterana-2b-reforma-pgr.md` §0 a §3, "A reforma, como ficou", lido em `tmp/veterana/`): regra geral **Preparo = Velocidade − 1 − Recuperação, com o Golpe sempre em 1 Tick** (toda arma passa a ter ao menos 1 Tick de Preparo). Classes (P/G/R · Velocidade · dano · Acerto · Defesa): Leve 1/1/3 · 5 · sem mudança; Média 2/1/3 · 6 · sem mudança; Haste média (Lança, Bastão, Bordão, Cajado, Tridente, Arpão) 2/1/3 · 6 · 1d6 · +1 · +2 (Força×2 em duas mãos); Haste de Guerra (Foice Grande, Lança Longa, Alabarda, Glaive, Guisarme, Poleaxe) 3/1/3 · 7 · 1d6+2 · +0 · +0; Pesada 3/1/3 · 7 · sem mudança; Arco Curto 4/1/1 · 6 · 1d6−2 · +2; Arco Longo 4/1/2 · 7 · 1d6 · +0; Arco Composto 4/1/2 · 7 · 1d6+2 · +0; Bestas 7/1/1, 9/1/2 e 12/1/2 · 9, 12 e 15; Arremesso leve 2/1/1 · 4, médio 3/1/1 · 5, pesado 3/1/2 · 6; Funda 4/1/1 · 6 (Arremesso, arcos, bestas e Funda valem como nas D-075 e D-076, que prevalecem sobre o 2b onde diferem: Dardos, bumerangues, Máxima da Funda); **Arte** graus 0 a 3 3/1/1 · 5, grau 4 4/1/1 · 6, graus 5 e 6 5/1/1 · 7, e a Recuperação da Arte cobra −2 como qualquer ataque. **Investida** (opção "a" do autor): vale para todas as armas, inclusive a leve com 1 Tick de Preparo e o +1d6; o Preparo é o orçamento de deslocamento (Sora, 4 m por Tick andando e 7 m investindo: Leve, 1 Tick, 4 m e 7 m; Média e Haste média, 2, 8 m e 14 m; Haste de Guerra e Pesada, 3, 12 m e 21 m). **Normal:** a Velocidade é a soma do P/G/R e a penalidade de ataque é −2 por ataque durante todos os ticks da ação (a leitura do autor, que o 2f §0 C7 confirma como "o Normal soma a mesma pressão"; custo total 2 × Velocidade + 2, independente da divisão entre Preparo e Recuperação).
- Origem: 2b §0 a §3; 2f §0 C7 e §2; resposta do autor ao Arquiteto, 09/10/2026
- Estado: **NO AR no livro e na ficha desde a rodada 4c (b56d78f5, veredito 157); o Grid segue o K15 até a passada única (N22).** No ar: a Arte (rodada 4c, D-084), a Distância e a Recarga (rodada 4a, 6628d27b) e o corpo a corpo (rodada 4b (8a7a6eb0, 0dcb1e56, cda8845d; veredito 153 PROCEDE) e 4b-bis (2ef4f5b8; veredito 154 PROCEDE), CI verde em 2ef4f5b8), com a tabela P/G/R, a Investida de toda arma, as Hastes e os Punhos 1/1/3; e a ficha com uma régua só (rodada 4d, 8748735d; veredito 156 PROCEDE; Validar verde em 8748735d): a ficha lê a régua nova em todas as armas, corpo a corpo, tiro e arremesso, e o Grid segue a velha (N22). Os textos do 2b §4 (tabela de Preparo, Distância, tabela de Velocidades, Recarga, exemplo do Bram, Golpes no mesmo instante, Investida, Normal, Arte) estão todos no livro (mapa item por item em `plano-reescrita-armas-distancia.md`). SUBSTITUI a régua do K15 (`K-combate-linha-do-tempo.md`: leve 0/1/4, média 1/1/4, haste 2/1/3, pesada 2/1/4, arco (Vel−1)/1/0, Arremesso (Vel−2)/1/1), que passa a baseline histórico; encerra a pergunta do Preparo mínimo (`Combate_Tempo.md` §14.11, 20/08). **Punhos** (resposta do autor, 10/10/2026, ao conflito com a D-057 e a D-065 item 1: "A: seguem a classe Leve"): os Punhos passam de P0/G1/R4 para **1/1/3, Velocidade 5**, o resto igual (Acerto +1, Defesa +1, 1d6−2 + Força); a D-057 e a D-065 item 1 ficam SUBSTITUÍDAS nesse número (marcado nelas). **Arte** (resposta do autor, 10/10/2026): a Arte passa a sair no Tick do Golpe, o penúltimo; essa decisão tem entrada própria, a **D-084**. O Grid segue o K15 até a passada única (D-054, N-grid-pendencias.md), inclusive os Punhos (o 1/1/3 mora em `regras.json` `combate.pgr.reforma.corpoACorpo`, perto da l.2642; a linha `desarmado` de `armas.json` não tem P/G/R; o Grid lê `combate.pgr.preparo`, 0/1/4).

### D-083 · Rajada e empunhadura dupla no P/G/R: a geometria decidida em 20/08, registrada agora [tags: rajada, empunhadura-dupla, pgr, ataque-multiplo, k16, ambidestria, punhos]
- Data: 2026-10-10 (decisões de 20/08/2026, sem número no registro até aqui)
- Decisão (`Combate_Tempo.md` §14.12 e §14.13, decididas pelo autor em 20/08/2026, K16 em `docs/pendencias/K-combate-linha-do-tempo.md`; despacho do autor de 10/10/2026, A2): **Rajada**: atacar de novo com a mesma arma é `P → G → G → … → R`, declarada de uma vez, sem parar no meio. Preço de cada golpe além do primeiro: **−1d6 acumulativo no ataque** (1º golpe 0, 2º −1d6, 3º −2d6, a mesma escala da D-033) e **+1 Tick de Recuperação** (no Normal, +2 de Velocidade por golpe extra). **Teto: 3 golpes com arma leve ou média, 2 com haste ou pesada.** **Só corpo a corpo** (arco, besta e arremesso não fazem Rajada). Ciclo em Ticks para 1, 2 e 3 golpes: leve 5, 7, 9; média 6, 8, 10; haste 6, 8; pesada 7, 9. Bordas: (1) alvos diferentes, golpe a golpe, qualquer um ao alcance; (2) **interrupção: só o Preparo é interrompível; o espelho de quem pagou ação fora de hora empurra os golpes restantes, não os cancela**; (3) sem alvo ao alcance, os golpes restantes se perdem e a Recuperação começa, sem reembolso; (4) não acumula com a empunhadura dupla nem com Técnicas de ataques extras: uma só fonte de golpes múltiplos por ação (fonte: `Combate_Tempo.md` §14.12, "As bordas da rajada", item 4, l.1161, seção "Decidida"); (5) Carga voluntária e Mirar valem só para o primeiro golpe. **Empunhadura dupla (uma arma em cada mão):** um Tick de Golpe para cada mão, **ambas a −1d6**; **par de armas leves: o segundo Golpe come a Recuperação, o ciclo não muda; com arma média na mão hábil, o ciclo cresce 1.** Segurando a segunda arma (ou o escudo) sem golpear com ela, o Tick de Golpe fica a −2 em vez de −4. Cada ataque conta como feito para a Guarda sob pressão (C-047: a dupla conta 2 ataques feitos). Razão do autor: o tempo é a identidade da dupla e os dados são o custo dela; a dupla tem de ser mais interessante que atacar duas vezes com a mesma arma.
- Origem: `Combate_Tempo.md` §14.12 e §14.13 (20/08/2026); K16; despacho do autor ao Arquiteto, 10/10/2026
- Estado: **NO AR na rodada 4b (8a7a6eb0, 0dcb1e56, cda8845d; veredito 153 PROCEDE) e 4b-bis (2ef4f5b8; veredito 154 PROCEDE), CI verde em 2ef4f5b8 (Rajada e empunhadura dupla P/G/R, cláusula dos dois Punhos).** Registrada em 10/10/2026 (o registro tinha só a D-033 e a C-046 sobre o assunto). O livro já traz a Rajada (`combate.md`, "Rajada: golpes extras com a mesma arma", +2 de Velocidade por golpe extra, teto 3/3/2/2, e duas linhas de P/G/R) e a empunhadura dupla no Normal (mesma Velocidade, −1d6); o texto P/G/R da dupla (par de leves no mesmo ciclo; média na hábil com ciclo +1; ambas −1d6; −2 em vez de −4 segurando a segunda arma) está em `combate.md` l.209-216 desde a rodada 4b. A frase da cláusula "A mão inábil vale para qualquer coisa usada nessas mãos" não entrou no livro; com a D-091 (sem penalidade na inábil) ela perde o objeto. Leituras do Arquiteto com a D-082, a confirmar na rodada: o ciclo continua igual à Velocidade da arma; "haste" no teto de 2 vale para as duas hastes (média e de Guerra), pela letra do autor ("haste e pesada: 2"); a "Carga voluntária" da leve some com a Investida para todas as armas (D-082). **Fora desta entrada:** a **Ambidestria** (K18) estava em aberto, com a pergunta **se há penalidade por atacar com a mão inábil**; **fechada pela D-091** (10/10/2026: sem penalidade extra, −1d6 nas duas). A **D-068** foi liberada pelo autor em 10/10/2026 e entra na rodada 4b.
- **Cláusula dos DOIS PUNHOS (decisão do autor, 10/10/2026; responde o item 17 da veterana-2 e "Punhos nas duas mãos" da veterana-2b, l.87):** "Dois punhos contam como **duas armas leves**, cada um com as estatísticas de Punhos (1/1/3, D-082). Contam como empunhar duas armas para a **empunhadura dupla**, para a **Rajada** (teto de 3 golpes, o da classe leve) e para o **Bloqueio** (+1 cada, D-065 item 3). Contam como **2 ataques** para a Guarda sob pressão (C-047). **Só as mãos fazem par:** os dois punhos e qualquer mão que conta como arma (D-070). Chute, mordida, cauda e patas de animal seguem a D-068 (são opções, não par). A mão inábil vale para qualquer coisa usada nessas mãos." Esta é a exceção explícita que a D-068 pedia. Leitura do Arquiteto, a confirmar na 4b: a Rajada de Punhos segue a Rajada acima (a mesma arma golpeando de novo, teto 3 por ser leve) e não acumula com a dupla (D-083 item 4).
- **Dado e teto da mistura (pendência "dado e teto da mistura" da veterana-2b, l.87; item 16 da veterana-2: dupla com armas de Velocidade diferente), passada pelos três filtros em 10/10/2026:** (1) **dado: coberto**, "ambas a −1d6" acima (a mão inábil ter ou não um dado a mais é a K18, não a mistura); (2) **teto: coberto**, a dupla é um golpe por mão (dois golpes), e a Rajada, que tem o teto 3/3/2/2, não acumula com a dupla, então não há "teto da mistura" a decidir; (3) **ciclo da mistura: coberto pelo "+1 para média"** acima. O resíduo (a média na mão INÁBIL, e a leve e a média de Velocidades diferentes) é caso de borda do bom senso do Mestre (D-087): leitura do Arquiteto para a 4b escrever com uma frase e um exemplo, sem regra nova: **o ciclo da dupla é o da arma mais lenta das duas, não importa em que mão ela esteja** (uma leve com uma média: o ciclo da dupla com média, 7 Ticks, que é a Velocidade 6 da média mais 1, como na tabela da D-083). **Nenhuma pergunta ao autor.** **Conferência na fonte (10/10/2026, a pedido do usuário):** (a) o "+1 para a média" é sobre a Velocidade da média, e não sobre o ciclo da leve: `Combate_Tempo.md` §14.13, l.1173 ("Com arma média na mão hábil: o ciclo cresce 1") e a tabela de l.1186 a 1188 (média, um golpe, 6t; média, dupla, **7t**), que repete em l.1263 ("com média: ciclo +1"); (b) **"o ciclo é o da arma mais lenta, em qualquer mão" NÃO sai do §14**: o §14.13 só trata da média na mão HÁBIL, e não diz nada da média na inábil nem da leve com média de Velocidades diferentes. A frase está no livro (`combate.md`, "A dupla de armas de Velocidades diferentes fica a critério do Mestre") como leitura do Arquiteto sob o Princípio do Mestre (D-087), não como regra do autor; **Fechada em 10/10/2026 (ordem do usuário, opção A):** a frase fica em `combate.md` como critério do Mestre (filtro 3 da D-087); é leitura do Arquiteto, não regra do autor, e não é pergunta aberta.

### D-084 · A Arte sai no Tick do Golpe, o penúltimo [tags: arte, tick, golpe, pgr, tempo-da-arte, recalibracao, 2b]
- Data: 2026-10-10 (resposta do autor de 10/10/2026, que antes constava só na D-082)
- Decisão (resposta do autor, 10/10/2026, "A: sim, no Tick do Golpe"; `veterana-2b-reforma-pgr.md` §3 e §4 item 7): a Arte passa a sair no **Tick do Golpe, o penúltimo**, e não no último (consequência de "Velocidades do livro, Preparação −1, Recuperação 1"). Uma conjuração de 7 Ticks acontece no **sexto**; o sinal se anuncia por **4 a 6 Ticks** (não 5 a 7); a janela de sair do caminho perde **1 Tick**; esticar a conjuração decide nos Ticks **4, 9 e 14** (não 5, 10 e 15; é o exemplo da Velocidade 5, e a regra geral é o Tick do Golpe de cada Velocidade, n × V − 1, conta do Arquiteto conferida pela Revisora no veredito 155, `adee7295`). As contas por metro e a Dificuldade não mudam. Mudam o texto dos Pilares das Artes ("A Arte resolve no ÚLTIMO Tick") e as passagens listadas no 2b §4, item 7. Nota do autor (10/10/2026): se a medição mostrar Artes fortes demais, a alternativa a testar é manter a Preparação de hoje com **Recuperação 1** (T6 em `fase-de-testes.md`).
- Origem: resposta do autor ao Arquiteto, 10/10/2026; 2b §3 e §4 item 7; o "último Tick" vinha de `Arcano_revisao.md` §5.5 (via `Combate_Tempo.md` l.44)
- Estado: **NO AR na rodada 4c** (b56d78f5; veredito 157 PROCEDE; Validar e Deploy verdes em b56d78f5): no livro (`combate.md`, a tabela de P/G/R com as três linhas da Arte e o parágrafo do Tick do Golpe), na página das Artes (`artes/regras.astro`) e no dado (`regras.json` `arcano.tempoDaArte`, `esticar.decisaoTardia`, `combate.pgr.reforma.arte`). O Tick em que se decide esticar conta como Preparo (−2) e só o Tick em que a Arte sai é Golpe (−4), para o custo seguir 2 × T + 2 (conta da Revisora, veredito 155; frase em parágrafo próprio, removível). Separada da D-082, que só aponta para esta. **A recalibração das Artes (ART-34, ART-5, ART-38, ART-40; D-061, A34 em `docs/pendencias/A-arcano-artes.md`) parte do novo tempo**: a nota está no A34. O Grid segue o Tick antigo até a passada do Grid (D-054). Texto do livro hoje: `combate.md` l.95-97 (as três linhas da Arte na tabela) e l.101 (o parágrafo), e "Passar do seu limite" em As Artes (`artes/regras.astro` l.477-495, o esticar). **Leitura registrada em 10/10/2026 (o autor não objetou): o Tick de decisão do esticar é Preparo.** Pela D-082 o Golpe é o Tick em que a ação se resolve; no Tick em que se decide esticar nada se resolve, então ele é Preparo (−2), e só o Tick em que a Arte sai é Golpe (−4). Fonte: 2b §3 (`veterana-2b-reforma-pgr.md` l.65: "a decisão de soltar ou segurar cai no Tick do Golpe de cada Velocidade (4, 9, 14...). Só o ciclo final leva Recuperação"). O 2b chama esse Tick de "Tick do Golpe" porque é ali que o Golpe cai SE o feiticeiro soltar; ele não diz a penalidade de quem segura, e a leitura não o contradiz. A frase já está no ar em `artes/regras.astro` l.494 e `regras.json` `esticar.decisaoTardia` e `reforma.arte.esticar.nota`; não está em `combate.md`. **O 19:** os Golpes da V5 são 4, 9, 14 e 19 (n × V − 1, n de 1 a 4); o teto de quatro ciclos vem da tabela do esticar (`regras.json` `arcano.esticar.tabela`, "acima" de 0 a 3, ×1 a ×4; `combate.md` l.60, "duas, três ou quatro vezes"; `Arcano_revisao.md` §6.5). Os Ticks de DECISÃO são só 4, 9 e 14: no 19, Golpe do quarto ciclo, não há mais o que esticar. `decisaoTardia` diz "decide de novo no 9 (14, 19)" e se corrige na rodada 9; `reforma.arte.esticar` (Golpe do 4º ciclo) está certo.

### D-085 · Preço da Plumbata: 35 peças de cobre, definitivo [tags: preco, plumbata, economia, arremesso, dardos]
- Data: 2026-10-10
- Decisão (despacho do autor, 10/10/2026, A7): "Preço da Plumbata: 35 peças de cobre, definitivo." Em `pc` do livro (cobre). Substitui o "Dardos 5 pc" do catálogo (a Plumbata ocupa o lugar dos Dardos, D-076).
- Origem: despacho do autor ao Arquiteto, 10/10/2026
- Estado: **NO AR desde a rodada 2** (5c4bb201; vereditos 149 e 151): "Plumbata 35 pc" em `custo-qualidade-e-equipamento.md` l.132, o único lugar (a tabela gerada por `gen-cap-itens`). As linhas citadas abaixo são de antes da rodada 2: `custo-de-servico-e-itens.md` não tem tabela de armas. Histórico do estado: a implementar (**rodada 2**, que deixa de esperar o modelo de economia por causa da Plumbata). Os preços das armas novas e dos arcos continuam com o modelo de economia (D-075, D-076). O "Dardos 5 pc" mora em `custo-qualidade-e-equipamento.md` (l.129) e em `custo-de-servico-e-itens.md` (l.170); a Executora localiza a fonte (preço gerado não se edita à mão) antes de trocar. Os itens G40 e G42 de `G-acoes-sistema.md` falam do preço dos Dardos e perdem o objeto com esta troca (o G42 vale ainda para a Adaga de Arremesso).

### D-086 · "Sem equilíbrio" × Caído: fechado, sem regra nova, a cargo do Mestre [tags: sem-equilibrio, caido, prono, restricao, mestre, tabela-de-situacoes]
- Data: 2026-10-10
- Decisão (despacho do autor, 10/10/2026, A6; adendo, item 12): fechado, **sem regra nova**. Fica a cargo do Mestre (D-087). A tabela de situações do livro deve dizer que alguns estados se **substituem** em vez de se somar, com o exemplo de "Sem equilíbrio" e Prono (Caído).
- Origem: despacho do autor ao Arquiteto, 10/10/2026; adendo, item 12; 2f §8.5 e §13, item 3
- Estado: encerrada como decisão. **Aviso de conferência:** o trecho que o autor citou como já existente ("a tabela de situações já diz que alguns estados se substituem") **não está no livro de hoje**: `combate.md` l.397-411 da época (Vantagem tática; hoje l.444-460) só traz o teto de ±6 do empilhamento, e a busca em `src/`, nos documentos da Veterana (1e, 2b a 2f) e no registro não achou frase parecida. A **rodada 5** escreve essa frase (uma só, deixando o caso ao critério do Mestre, com o exemplo), na tabela de situações; o "Sem equilíbrio" da tabela de restrição (D-079) fica sem soma automática com Caído. **Escrita na rodada 5** (63817b4f, veredito 158), no parágrafo da tabela de restrição (hoje `combate.md` l.491) e não na tabela de situações (a 158 achou que faz sentido; levar a frase também para a tabela de situações é caso do Mestre, D-087).

### D-087 · Princípio do Mestre: o bom senso resolve o caso de borda, e três filtros antes de perguntar ao autor [tags: mestre, regra-de-trabalho, bom-senso, pergunta, filtros]
- Data: 2026-10-10
- Decisão (despacho do autor, 10/10/2026, "regra de trabalho nova"): "O jogo tem um Mestre, responsável por entender as regras e aplicá-las com bom senso. Caso de borda que o bom senso resolve não vira regra nova nem pergunta ao autor; quando muito, vira uma frase no livro que deixa o caso ao critério do Mestre, com um exemplo. Antes de levar qualquer pergunta ao autor, passe por três filtros, nesta ordem: (1) o registro de decisões; (2) os documentos da Veterana (1b a 1e, 2, 2b a 2f); (3) se é caso para o bom senso do Mestre. Só pergunte o que passar pelos três."
- Origem: despacho do autor ao Arquiteto, 10/10/2026
- Estado: em vigor para o Arquiteto, a Executora e a Revisora. Escrita em `CLAUDE.md` (seção "Decisões de regra do autor") e repassada às duas teammates em 10/10/2026. Convive com a regra de parar e perguntar quando uma mudança contradiz decisão registrada: o filtro 1 acha a contradição, e a contradição real continua indo ao autor.

### D-088 · Bloqueio desarmado contra arma: o dano da arma passa, a Margem não [tags: bloqueio, desarmado, punhos, arma, margem, lamina, luta-desarmada]
- Data: 2026-10-10 (regra dada pelo autor antes, sem número no registro; a busca de 10/10/2026 não a achou nem em `decisoes.md` nem nos documentos da Veterana)
- **Decisão FINAL (autor, 10/10/2026, fecha a D-088):** "Punhos não bloqueiam o dano de NENHUMA arma, a não ser com aprovação do Mestre." O Bloqueio com as mãos, se supera o acerto, tira só a Margem; o dano da arma passa sempre, seja ela cortante, perfurante ou contundente. A exceção só existe com aprovação do Mestre e entra no livro como frase do Mestre (D-087), sem regra nova. Substitui por inteiro, nesse ponto, a D-057 e o item 2 da D-065. Continuam valendo as leituras a, b e d. **A dupla mista (arma numa mão, punho na outra) está fechada pelo registro: vale a D-065 item 3, "arma ou escudo e corpo não somam"; a leitura c é DESCARTADA.**
- Regra dada antes pelo autor (repassada em 10/10/2026), da qual a decisão final é a forma curta: "Os punhos podem bloquear um ataque armado. Se o Bloqueio supera o acerto, o ataque **não ganha os dados de Margem**, mas o personagem **toma o dano da arma normalmente**." Exemplo do autor: Defesa 14 + 1 + 1 dos punhos = Bloqueio 16; Esquiva 8; ataque com 15 de acerto: se esquivar, toma o dano mais 1d6 de Margem (15 − 8 = 7, uma Margem); se bloquear com as mãos, toma só o dano da arma.
- Origem: despacho do autor ao Arquiteto, 10/10/2026 (item 3 da resposta sobre a D-068 e os dois Punhos). A regra mais próxima que já estava registrada é a da lâmina: D-057 ("Mão nua contra arma cortante ou perfurante: não defende... toma o dano inteiro") e D-065 item 2 ("Quem Bloqueia sem arma um ataque cortante ou perfurante recebe o dano normalmente, mesmo que o Bloqueio supere o ataque"). Não diziam nada da Margem, e a D-057 dizia que contra contundente a mão "defende normalmente".
- Estado: **NO AR na rodada 4b (8a7a6eb0, 0dcb1e56, cda8845d; veredito 153 PROCEDE) e 4b-bis (2ef4f5b8; veredito 154 PROCEDE), CI verde em 2ef4f5b8** (decisão final do autor: o dano da arma passa sempre; frase de Mestre da exceção na 4b-bis). Histórico: registrada, **não estava no livro**: o texto entra na rodada 4b (em "Luta desarmada", `armas-e-armaduras.md`, no lugar do parágrafo "Contra lâmina, o corpo não segura", e a remissão em `combate.md`, Esquivar ou Bloquear). **Substitui, no que toca a contundente e à Margem, a D-057 e o item 2 da D-065** (contra lâmina o resultado já era o dano normal; agora vale para todo ataque armado, e a Margem é o que se perde). A Esquiva não muda (melhor das duas, como na D-065). Leituras do autor, registradas como leituras: **a)** "arma" é todo ataque que não seja desarmado: garra, mordida e chifre contam como arma, e contra soco o Bloqueio com as mãos para tudo; **b)** a armadura funciona normalmente contra o dano que passa; **d)** a "mão que conta como arma" (Mão de Ferro, Punho que Parte Pedra) bloqueia como arma e para tudo (é a D-070, sem mudança). **Leitura c) DESCARTADA** (autor, 10/10/2026: vale a D-065 item 3, "arma ou escudo e corpo não somam"; a ficha já mostra o maior dos dois e o teste da Executora-2 prende isso). **Conferência contra a D-069 e a D-070: não diverge.** A D-070 manda a mão que conta como arma bloquear como arma, inclusive lâmina (leitura d); a D-069 faz as garras de Garra e Presa e de Forma Bestial e o corpo da Pele de Pedra (nível 2 em diante) defenderem como armas, e a D-066 faz as criaturas com armas naturais bloquearem sem tomar o dano; nenhuma delas é "bloquear sem arma", então a D-088 não as toca. **Conferência na ficha e no Grid: nenhum código pede mudança.** A ficha só calcula o valor do Bloqueio (`ficha-engine.ts`, `calcConj`, `defSum`: punhos livres +1 cada, +2 com as duas mãos), nunca resolveu lâmina nem Margem, e `lance.ts`, `mesa-*.ts`, `grid.astro` e `combate.astro` não leem cortante, perfurante nem "sem arma"; o efeito é de TEXTO e de mesa de papel. Se o Grid um dia resolver o Bloqueio, a regra vira item da passada do Grid (N-grid-pendencias.md). **Nenhuma pergunta aberta.** O texto da 4b (`armas-e-armaduras.md`, Luta desarmada) já diz que o dano da arma passa; a 4b-bis acrescenta a frase do Mestre da exceção.

### D-089 · Bordão (Cajado) na Haste média; o Bastão leve fica [tags: bordao, cajado, bastao, haste, catalogo, pgr]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "O Bastão leve de 22/09 continua como está. O 'bastão' do 2b é o de duas mãos que o próprio texto agrupa com Bordão e Cajado; como a reforma do 2b foi aprovada inteira (D-082), entra no catálogo o Bordão (Cajado como outro nome), na Haste média, com os números da classe e preço pelo gerador."
- Origem: resposta do autor ao Arquiteto, 10/10/2026; colisão de nome achada pela Leitora-novata (rodada 8, relato 3.6) e pela Revisora (veredito 164, item i): o Bastão leve vem da `leitura-de-novato-decisoes.md` (item 13, 7c6ff2db); a lista da D-082 copia o 2b §0 ("Lança, Bastão, Bordão, Cajado, Tridente, Arpão").
- Estado: **NO AR desde a rodada 9** (d5be1e7b, veredito 165 PROCEDE), sem preço até a 9-bis (o preço é a D-092). As escolhas que a classe não fixava (Impacto sem perfuração, 2 kg, fôlego 24, Destreza, tag `alcance`) foram do Arquiteto pela D-087 (veredito 165, a PERGUNTA). O que estava a implementar: catálogo (`armas.json`, Haste média, 2/1/3, Velocidade 6, 1d6, Acerto +1, Defesa +2, Força×2 em duas mãos, como a classe na D-082), capítulo, ficha e teste. "Cajado" não é nome de outro item no repositório (busca em `src/`, 10/10/2026: só prosa do bestiário e as listas da Haste média em `combate.md` l.99 e `armas-e-armaduras.md` l.39), então entra como outro nome. Na lista da Haste média da D-082, "Bastão" passa a ler-se "Bordão"; o Grid herda o catálogo novo e a divergência vai para o N22.

### D-090 · Passada a Máxima, não há jogada, também no arco e na besta [tags: maxima, arco, besta, alcance, mestre]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): a frase "passada a Máxima, o projétil cai antes de chegar e não há jogada, no arco e na besta como no Arremesso" fica, sem frase extra; o Mestre sempre pode abrir exceção pela D-087.
- Origem: resposta do autor ao Arquiteto, 10/10/2026; frase escrita na 8-bis (9aaa04cf, relato da Leitora-novata §5), conferida no veredito 164 (item j: conclusão do que "Máxima" quer dizer). Completa a D-075, que só tabelava a Máxima de arcos e bestas.
- Estado: **NO AR desde a 8-bis** (9aaa04cf, veredito 164; `armas-e-armaduras.md` l.86).

### D-091 · Mão inábil sem penalidade extra; a Ambidestria vai para a recalibração das Proezas (fecha a K18) [tags: ambidestria, mao-inabil, empunhadura-dupla, ficha, tecnica, k18]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Sem penalidade extra por atacar com a mão inábil: a dupla fica em −1d6 nas duas, como na D-083 e no livro. A ficha passa a seguir o livro (hoje cobra −2d6 na inábil e −1d6 com Ambidestria). O efeito da Ambidestria vai para a recalibração das Proezas, onde já estava a candidata 'alívio de defesa'."
- Origem: resposta do autor ao Arquiteto, 10/10/2026; K18 (`K-combate-linha-do-tempo.md`); a candidata "alívio defensivo mesmo golpeando com as duas (Golpes a −2 em vez de −4)" está em `Combate_Tempo.md` l.1234-1236.
- Estado: **NO AR desde a rodada 9** (08c5e0ce, veredito 165 PROCEDE): a ficha usa `inabilPen: 1` e não lê a Ambidestria; a Técnica fica na lista com "efeito em recalibração". O que estava a implementar: `combate.md` l.203-204 perde "a Técnica Ambidestria apaga esse dado extra"; a ficha (`ficha-engine.ts`, `dupla.inabilPen`) deixa de cobrar a inábil e de ler a Ambidestria; a Técnica Ambidestria (`tecnicas.json`) perde o "em vez de −2d6, sai a −1d6" e o "−4 pelos próximos 6 Ticks" e fica na lista com a descrição e "efeito em recalibração", para não quebrar ficha salva. A K18 fecha; a Ambidestria passa ao D18 de `D-proezas-tecnicas.md`. A cláusula da D-083 ("a mão inábil vale para qualquer coisa usada nessas mãos") perde o objeto.

### D-092 · Preço do Bordão: 30 pc [tags: bordao, preco, catalogo]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026, escolha entre 30, 40 e 50 pc): 30 pc, mais barato que a Lança (50) e que o Bastão leve (40), por ser haste de madeira sem ponta de metal.
- Origem: pergunta do Arquiteto depois da rodada 9; a D-089 pedia "preço pelo gerador", e não existe gerador de preço de arma (os preços estão escritos item a item em `armas.json`; confirmado pela Executora-2 e pelo veredito 165, item B3).
- Estado: **NO AR desde a 9-bis** (2fecd972, veredito 166): o Bordão está a 30 pc na tabela de preços gerada.

### D-093 · Atlatl na ficha: as duas linhas da azagaia, sem campo novo [tags: atlatl, azagaia, ficha, tiro, b7]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026, escolha entre lacuna registrada, as duas linhas e um campo "com atlatl"): quem tem azagaia vê na ficha a linha normal e a "com atlatl" (`regras.json`, `reforma.tiro`, `azagaia-com-atlatl`); o jogador escolhe qual vale.
- Origem: o B7 da rodada 9 parou porque a ficha não guarda o atlatl (item de `armas-extras.json` que a ficha, a mesa e o Grid não leem); relato da Executora-2 e veredito 165, item B7.
- Estado: **NO AR desde a 9-bis** (2fecd972, `linhasComExtra` em `ficha-pgr.ts`; veredito 166, visto no navegador: só a azagaia ganha a linha "Com Atlatl", V8, 5/1/2). O Grid não muda (D-054); a lacuna vai no N22.

### D-094 · Sem travessão também no texto de tela [tags: travessao, escrita, interface, titulo]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026, escolha entre trocar todos, só os de frase e deixar como está): trocar todos os travessões do texto visível fora das células vazias de tabela, inclusive o título das páginas ("X · Centelha") e os rótulos da ficha e do rolador.
- Origem: o B11 da rodada 9 tirou o travessão da prosa dos dados e deixou uns 25 rótulos de interface (relato da Executora-2); o veredito 165 (a ESCALA) achou também prosa de página fora da lista (`index.astro` l.24, `caminhos/index.astro` l.11, `tecnicas.astro` l.18, `glossario.astro` l.9, `equipamentos.astro` l.35 e l.103, `ficha.astro` l.5, `mesa/combate.astro` l.1997).
- Estado: **NO AR desde a 9-ter** (1b605f3e e 4c7067f4, vereditos 166 e 167): títulos "X · Centelha", rótulos e prosa de página sem travessão, e o teste falha se ele voltar. Ficam de fora as células vazias de tabela, o `monsters.json` e o bestiário (B14) e o que só o Grid lê (D-054).

### D-095 · Bestiário novo: a ficha de criatura sai das descrições da ficha humana, sem fórmula única [tags: bestiario, metodo, criatura, atributos, conversao, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): a ficha de criatura sai das descrições da ficha humana (Atributos, Habilidades, Força de Vontade etc.), porque o sistema se baseia no mundo real. Não há fórmula única. Cada número leva justificativa (qual descrição do sistema ele cumpre) e passa por um teste de ordem entre criaturas (exemplo do autor: o gorila mais fraco é mais forte que qualquer humano, ao contrário do Pathfinder). Ordem do trabalho: regra de construção; fichas de referência aprovadas pelo autor; bancada; comparação com D&D e Pathfinder; tabela de conversão; conversão do resto com validador.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026, depois do diagnóstico do bestiário (`../tmp/arquiteto/bestiario/diagnostico.md`, fora do repositório), que mostrou que as 309 fichas vieram de uma tabela de equivalência a partir dos valores de D&D e Pathfinder.
- Estado: a implementar (pendência B20). Substitui, para as fichas refeitas, o método da conversão de 2026 (tabela de equivalência D&D → Centelha, `conversao-monstros.html`), que passa a ser só um passo de comparação. **Atualizado em 11/10/2026:** o gorila fica acima do humano no máximo pela Musculatura (D-117), e não pelo porte.

### D-096 · O trabalho do bestiário é todo em P/G/R [tags: bestiario, pgr, normal, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): tudo em P/G/R; o sistema Normal fica de lado por enquanto, em todo o trabalho.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026.
- Estado: vale para a B20. Não revoga a D-082 nem o Normal no livro; diz só em que sistema as fichas novas se constroem e se medem.
- Nota (01/12/2026): o P/G/R virou a regra básica do livro (T49, D-419); o Normal é a alternativa simplificada.

### D-097 · Um ataque por ação, também para as criaturas [tags: bestiario, ataque, acao, d-068, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): um ataque por ação (D-068), também para as criaturas.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026; confirma para o bestiário a D-068 e a cláusula dos dois Punhos da D-083 (só as mãos fazem par), já anotadas na B14.
- Estado: vale para a B20. O diagnóstico conta 11 fichas com 2 ataques e 15 com "multiataque" na prosa; elas se refazem por esta regra.

### D-098 · Todo animal comum tem Centelha 0; o piloto são todos os animais adultos, inclusive os pré-históricos [tags: bestiario, animal, centelha, piloto, pre-historico, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): todo animal comum tem Centelha 0. O piloto são todos os animais, inclusive os pré-históricos (dinossauros de vários tipos e portes, pterossauros, répteis marinhos, mamute e outros), na versão adulta. Filhote, atroz e de guerra ficam para depois.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026. Hoje há 84 fichas na categoria Animal, todas com Centelha 0 (diagnóstico, seção g).
- Estado: a implementar (B20). Nove pré-históricos já têm ficha, e os outros são criaturas novas (inventário de 10/10/2026, `../tmp/arquiteto/bestiario/inventario.md`, item 10). As bordas do inventário fecharam em 10/10/2026: os 16 "gigantes" entram no piloto como animais, com Centelha 0 (D-105); os "atroz" com nome de espécie extinta entram como pré-históricos, e não como "versão atroz" (D-106, leitura g). Ficam para depois só os atroz sem espécie real (Morcego, Rato e Carcaju Atroz).

### D-099 · Habilidades dos animais: Briga, Bloqueio e Esquiva sempre; nunca Atirador, Armas ou Arremesso [tags: bestiario, animal, habilidades, briga, bloqueio, esquiva, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): todo animal tem Briga, Bloqueio e Esquiva; nenhum tem Atirador, Armas ou Arremesso. Percepção, Furtividade e Atletismo entram quando o animal real se destaca nisso (leitura aceita pelo autor). Criaturas complexas e humanoides têm também as outras Habilidades e os conhecimentos.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026.
- Estado: a implementar (B20). Leitura de 10/10/2026 (D-106, a): "Percepção" aqui quer dizer Prontidão, a Habilidade de notar (Percepção é Atributo). Pela D-106 (d), Prontidão e Integridade ficam ao lado de Briga, Bloqueio e Esquiva, e a regra de construção decide em quais animais. Pela D-109 (10/10/2026), todo animal ganha também Sobrevivência; pela D-111, criaturas podem ter Habilidades secundárias. **Substituída em parte pela D-180 (21/10/2026), ponto 1 e 2:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-100 · Bloqueio de animal: como a mão nua; chifre, galhada e carapaça bloqueiam como arma [tags: bestiario, animal, bloqueio, mao-nua, d-088, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): a maioria dos animais prefere esquivar, mas todos têm algum Bloqueio (o gato apara com a pata). O animal bloqueia como a mão nua (D-088): tira a Margem e toma o dano. Chifre, galhada e carapaça bloqueiam como arma.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026. Ajusta a linha da D-066 anotada na B14 ("quase todas bloqueiam sem tomar dano"): para os animais, só chifre, galhada e carapaça bloqueiam sem tomar dano.
- Estado: a implementar (B20). O efeito continua este; o VALOR do Bloqueio passou a sair do quanto o animal bloqueia na vida real (D-110). **Substituída em parte pela D-180 (21/10/2026), ponto 1:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-101 · O que não é ponto vai num campo próprio, por categoria; armadura natural, veneno, constrição, enxame, montaria e comportamento [tags: bestiario, esquema, veneno, absorcao, agarrao, enxame, montaria, carga, comportamento, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): o que não é ponto na ficha vai num campo próprio, padronizado e por categoria, para ser consultado depois (por exemplo, puxar todos os venenos). Armadura natural é absorção extra, não Defesa. Veneno: só o id do veneno, num catálogo próprio de venenos, sem a regra completa por enquanto. Constrição é Agarrão; o animal só imobiliza com toxina ou algo que paralise. Enxame é uma criatura só. Montaria e animal de carga são duas marcas separadas, sem regra agora. Comportamento vem do animal real; no extinto, da pesquisa, ou de extrapolação marcada como tal.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026. O esquema proposto sai do inventário (`../tmp/arquiteto/bestiario/inventario.md`).
- Estado: a implementar (B20). O Grid lê `monsters.json`, `monsters-mesa.json` e `inimigos.json` e está congelado (D-054): a ficha nova continua gerando esses arquivos no formato velho, ou a diferença vai para o N22. A primeira entrada nova do catálogo de venenos é a peçonha botrópica, só com o nome (D-112).

### D-102 · Imagens do bestiário: as atuais ficam até a troca; as novas saem do ChatGPT com guia de estilo [tags: bestiario, imagens, estilo, licenca, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): as imagens atuais (a maioria do Pathfinder) ficam até serem substituídas uma a uma, começando pelas que vieram dos livros. As novas saem do ChatGPT, com um guia de estilo escrito e um arquivo de descrição visual por criatura (só traços físicos, texto próprio); as imagens atuais não entram no gerador. Fundo chapado com remoção, se o gerador não entregar transparência.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026; o diagnóstico conta 308 imagens WebP, quase todas extraídas de livros fechados, e nenhum guia de estilo.
- Estado: a implementar (B20).

### D-103 · Fontes do bestiário fora do repositório [tags: bestiario, fontes, livros, pesquisa, licenca, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): as fontes ficam em `C:\Users\Neves\ClaudeCode\centelha\fontes-bestiario\`, com três subpastas: `livros\` (os livros que o autor fornecer, que nunca entram no rpg-system), `pesquisa\` (dados de animais reais e extintos, um arquivo por animal, com o link de cada dado) e `fatos\` (o que foi extraído dos livros e da pesquisa, um arquivo por criatura). Só a ficha final entra no repositório; texto de livro não é copiado para ficha nem para site, só os fatos.
- Origem: mensagem do autor ao Arquiteto, 10/10/2026.
- Estado: a pasta espera um ajuste do portão: a seção 7 de `scripts/test-portoes.mjs` (l.480-481) só aceita as quatro árvores, `tmp/`, `LEIA-ME.md` e `centelha-mudanca/` na pasta `centelha\`, e uma pasta nova ali deixa vermelho o `pre-commit` de todas as frentes. O ajuste é acrescentar `fontes-bestiario` à lista. **Feito em 10/10/2026** (019f0298, autorizado pelo autor, CI verde): nenhuma pasta acima de `centelha\` é repositório, então não precisou de `.gitignore`; a pasta, as três subpastas e o `README.md` existem.

### D-104 · Atributo acima de 6: o teto 6 é o humano, e cada espécie tem a sua faixa natural [tags: bestiario, atributos, teto, especie, centelha, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): o teto 6 é o teto humano. Cada espécie tem a sua faixa natural, que vem da realidade, e a Centelha abre o que passa da faixa da espécie.
- Origem: resposta do autor ao inventário do bestiário (`../tmp/arquiteto/bestiario/inventario.md`, item 8): 27 dos 84 animais têm Força acima de 6 com Centelha 0, contra `atributos.md` l.74 ("acima de 6 só se abrem pela Centelha"). Completa a D-095 (o gorila mais fraco é mais forte que qualquer humano).
- Estado: a implementar. O livro (`src/content/chapters/atributos.md` l.74) ganha uma frase dizendo isso, numa rodada de texto (item anotado na B20); nada escrito ainda. Os extremos (o animal mais forte que qualquer humano) se corrigem por Habilidades secundárias de criatura (D-111). **Atualizado em 10/10/2026 (D-115):** os extremos se corrigem pelo porte, pela anatomia e pelas secundárias.

### D-105 · Animal gigante continua animal, com Centelha 0 [tags: bestiario, gigante, animal, centelha, porte, piloto, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): animal gigante continua animal, com Centelha 0. Centelha é sobrenatural, não tamanho nem força. Os 16 gigantes entram no piloto; a ficha parte do animal real e escala pelo porte, e o motivo de existirem fica na descrição, não na mecânica.
- Origem: resposta do autor ao inventário do bestiário (item 10, `bordas.gigantesSemAnimalReal`): formiga, vespa, centopeia, caranguejo, aranha, escorpião, louva-a-deus, besouro-veado, sanguessuga, lesma, rã, rato, lagarto de gola, moreia, polvo e lula.
- Estado: a implementar (B20). Ajusta o Estado da D-098, que listava os gigantes como borda aberta. **Substituída em parte pela D-180 (21/10/2026), ponto 7 e 8:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-106 · Leituras do inventário do bestiário (o autor não vetou) [tags: bestiario, leitura, prontidao, atributos, vontade, absorcao, visual, pre-historico, b20]
- Data: 2026-10-10
- Leituras (Arquiteto e instância de leitura, apresentadas ao autor em 10/10/2026; o autor não vetou):
  - a) A D-099 troca "Percepção" por "Prontidão", que é a Habilidade de notar.
  - b) Nenhum Atributo fica em 0 (o livro, `atributos.md` l.18): os 13 animais com algum Atributo em 0 sobem para 1. A Inteligência 1 de um animal é instinto. O 0 fica para quem não tem a faculdade (construto, limo), quando chegarmos neles.
  - c) A Vontade 5 de 81 animais é o padrão do código, não a régua do livro. A regra de construção recalcula a Vontade de cada animal.
  - d) Prontidão e Integridade ficam ao lado de Briga, Bloqueio e Esquiva; a regra de construção decide em quais animais.
  - e) A armadura natural é "absorção extra" (D-101): soma com a couraça do porte, não a substitui.
  - f) A descrição visual de cada criatura (D-102) fica em `docs/bestiario/visual/<id>.md`.
  - g) Os "atroz" com nome de espécie extinta são animais reais e entram como pré-históricos, não como "versão atroz": Símio Atroz (`mon-dire-ape-gigantopithecus`, gigantopiteco), Urso Atroz (`mon-dire-bear-cave-bear`, urso-das-cavernas), Javali Atroz (`mon-dire-boar-daeodon`, daeodon), Hiena Atroz (`mon-dire-hyena-hyaenodon`, hienodonte), Leão Atroz (`mon-dire-lion-spotted-lion`, leão-das-cavernas), Tubarão Atroz (`mon-dire-shark-megalodon`, megalodonte) e Lobo Atroz (`mon-lobo-atroz`, o lobo-terrível que o autor cita). Ficam como "versão atroz", para depois (D-098): Morcego Atroz, Rato Atroz e Carcaju Atroz, sem espécie real no nome.
- Origem: inventário do bestiário (`../tmp/arquiteto/bestiario/inventario.md`, itens 8 a 10 e a ressalva sobre a D-099); resposta do autor de 10/10/2026.
- Estado: leituras registradas para a regra de construção da B20. O inventário e o `escala.md` (`../tmp/arquiteto/bestiario/`) ficam como base. A próxima etapa (pesquisa e regra de construção) espera a lista de referência do autor e não começou. **Atualizado em 10/10/2026:** a leitura c) foi fechada pela D-108 (Vontade do animal de 3 a 6). **Substituída em parte pela D-167 (12/10/2026):** a leitura b) deixa de valer para a Força dos bichos menores que Pequeno (e de alguns Pequenos), que pode ser 0; segue valendo para os outros Atributos. **Substituída em parte pela D-180 (21/10/2026), ponto 4 (a parte e, a armadura natural que soma com a couraça do porte):** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

## Respostas do autor à regra de construção e às fichas piloto do bestiário (10/10/2026)

As D-107 a D-114 são a resposta do autor ao rascunho da regra de construção e às três fichas piloto (lobo, cavalo e urso-pardo), que estão fora do repositório em `../tmp/arquiteto/bestiario/` (`regra-construcao.md`, `fichas-piloto.md`, `tabela-comparada.md`, `resumo-pesquisa.md`). Nada disso foi para `src/`. Ficaram abertas, para análise antes de decidir, a curva dos Atributos acima de 6 (a Força acima de 13 entra aqui) e a velocidade dos animais (`../tmp/arquiteto/bestiario/crescimento-atributos.md`).

### D-107 · Aparência dos animais: régua de comparação humana, a maioria no 6 [tags: bestiario, animal, aparencia, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Aparência dos animais: régua de comparação humana. A maioria fica no 6 (comum), alguns acima ou abaixo pela pelagem, pele, penas e cuidado. A faixa vai de 4 (Feio) a 8 (Atraente), e alguns podem ter Aparência bem baixa, medonha. A repulsa humana (aranha, rato, cobra) não precisa entrar na mecânica."
- Origem: questão 6 do rascunho da regra de construção (opções: manter 4 em todos, tirar a Aparência do animal, faixa pela reação humana).
- Estado: a implementar (B20). Substitui, para as fichas novas, o padrão 4 do código (`AP_BASE`, `scripts/lib-bestiario.mjs` l.246). Os rótulos são os de `regras.json` `escalaAparencia` (4 Feio, 6 Comum, 8 Atraente). **Substituída em parte pela D-181 (21/10/2026):** o "de 4 (Feio) a 8 (Atraente)" passa a ser a faixa típica dos animais, e não limite; a escala vai de 0 a 12 para qualquer criatura, e o medonho é habilidade especial "sem regra ainda".

### D-108 · Força de Vontade dos animais: de 3 a 6, a maioria perto de 3 [tags: bestiario, animal, vontade, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Força de Vontade dos animais: de 3 a 6, a maioria perto de 3. Isso substitui a escala de 1 a 5 da seção 4 da regra."
- Origem: seção 4 do rascunho da regra de construção (1 a presa que foge, 2 ou 3 o predador comum, 4 ou 5 a espécie que não desiste).
- Estado: a implementar (B20). Fecha a leitura c) da D-106 (a Vontade 5 de 81 animais era o padrão do código). Nenhum animal fica abaixo de 3. **Lida pela D-202 desde 22/10/2026:** a faixa de 3 a 6 é o resultado da régua única (a dos humanos e das raças) no animal, e não uma régua do animal à parte.

### D-109 · Defesa Social do animal: ele ganha Sobrevivência, e a fórmula da fera fica como está [tags: bestiario, animal, defesa-social, sobrevivencia, habilidades, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Defesa Social: o animal ganha Sobrevivência, e a fórmula da fera no livro fica como está. Um dos motivos de refazer as fichas é cobrir Habilidades que não estavam contadas."
- Origem: questão 4 do rascunho (a Defesa Social da fera é (Compostura + Sobrevivência) × 2, `defesas.md` l.75, e a D-099 não dava Sobrevivência ao animal).
- Estado: a implementar (B20). Pela confirmação da C-006 em 26/10/2026 (pergunta P4), a Sobrevivência na Defesa Social vale para toda criatura de Inteligência 1, e não só para o animal. Acrescenta Sobrevivência à lista fixa da D-099 (Briga, Bloqueio e Esquiva, com Prontidão e Integridade ao lado, D-106 d). Não muda fórmula nenhuma do livro.

### D-110 · Bloqueio do animal: o valor sai do quanto ele bloqueia na vida real; o efeito segue a D-100 [tags: bestiario, animal, bloqueio, d-100, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Bloqueio: o VALOR mede o quanto o animal bloqueia na vida real (o lobo quase não bloqueia, porque a mordida não defende; o gato apara com patadas; o alce bloqueia muito com a galhada e pode ter 3). O EFEITO segue a D-100 (pata, focinho e corpo: tira só a Margem; chifre, galhada e carapaça: param o golpe). A tabela da seção 3 deixa de decidir o valor pelo tipo de defesa. O urso com Bloqueio 2 está certo."
- Origem: linha do Bloqueio na tabela da seção 3 do rascunho (1 para quem apara com pata ou corpo, 2 a 3 para chifre, galhada ou carapaça) e o Bloqueio 2 do urso-pardo piloto.
- Estado: a implementar (B20). Não muda a D-100 nem a D-088 (o efeito). "Quase não bloqueia" é 1, e não 0, porque a D-100 diz que todos os animais têm algum Bloqueio. Essa leitura ficou (D-116 e, 10/10/2026).

### D-111 · Criaturas podem ter Habilidades secundárias, inclusive próprias; é por elas que se corrigem os extremos [tags: bestiario, criatura, habilidades-secundarias, forca, d-095, d-104, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Habilidades secundárias: criaturas podem ter Habilidades secundárias, inclusive algumas que não existem na ficha de personagem. É por elas que se corrigem os extremos (por exemplo, o animal mais forte que qualquer humano). Isso substitui a questão 2 do seu rascunho."
- Origem: questão 2 do rascunho (em qual régua o animal é "mais forte que qualquer humano": Força crua, peso máximo P acima de 500 kg, ou Halterofilismo equivalente). O conflito: o humano de Força 6 e Halterofilismo 6 levanta 500 kg, o mesmo que um animal de Força 8 sem Halterofilismo.
- Estado: a implementar (B20). Completa a D-095 e a D-104. Quais secundárias, e com que números, depende da análise da curva dos Atributos (em aberto). **Atualizado em 10/10/2026:** as secundárias são a terceira camada da D-115, para o que o porte e a anatomia não encaixam; sem secundária de Corrida por enquanto (D-116 c). **Atualizado em 11/10/2026:** as primeiras secundárias de criatura são a Musculatura (D-117) e a Corrida (D-119, que substitui a D-116 c); a Voo fica para quando o voo tiver fórmula.

### D-112 · Jararaca é a quarta ficha piloto; o catálogo de venenos ganha a peçonha botrópica só com o nome [tags: bestiario, animal, jararaca, veneno, piloto, d-101, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Jararaca: entra como a quarta ficha piloto. Ela ganha uma entrada no catálogo de venenos só com o nome (peçonha botrópica), sem regra nem números, como o autor já tinha decidido para os venenos."
- Origem: questão 5 do rascunho (`src/data/venenos.json` não tem entrada para ela). "Como o autor já tinha decidido" é a D-101 (veneno só por id, num catálogo próprio, sem a regra completa por enquanto).
- Estado: a implementar (B20). A entrada em `venenos.json` entra quando a ficha for para o repositório, e não antes: a ordem de 10/10/2026 é que nada vá para `src/` nesta etapa. A ficha rascunho aponta o id `peconha-botropica`.

### D-113 · Urso-pardo piloto aprovado como está [tags: bestiario, animal, urso, piloto, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Urso-pardo: aprovado como está."
- Origem: ficha piloto do urso-pardo (`../tmp/arquiteto/bestiario/fichas-piloto.md`, seção 3): Força 8, Destreza 3, Vigor 5, Briga 4, Bloqueio 2, Vontade 4, patada 1d6 + 8.
- Estado: aprovado, fora do repositório. Leitura do Arquiteto: as regras gerais da mesma resposta valem por cima da ficha aprovada, e a ficha ganha Sobrevivência (D-109) e Aparência pela D-107, que ela não tinha. O deslocamento dela (8/12/17 m por Tick) fica fora da aprovação, porque a velocidade dos quadrúpedes ficou aberta (D-114). A leitura ficou (D-116 e, 10/10/2026).

### D-114 · Cavalo: o recorde do puro-sangue não vale para o cavalo de sela; a velocidade dos animais fica aberta [tags: bestiario, animal, cavalo, deslocamento, velocidade, c-009, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Cavalo e quadrúpedes: o recorde do puro-sangue não vale como velocidade do cavalo de sela. A questão de velocidade fica aberta."
- Origem: o deslocamento 9/14/20 do cavalo piloto, tirado do recorde do puro-sangue em 402 m (70,35 km/h), e a questão 3 do rascunho (a velocidade real contra a C-009, que diz "ft ÷ 10 = m/Tick de batalha").
- Estado: aberta. A C-009 segue no ar. O autor levantou três caminhos, nenhum decidido: velocidade por criatura a partir do dado real; bônus de velocidade por criatura somado à fórmula humana; uma Habilidade secundária Corrida com Especialização. A análise com os números vai em `../tmp/arquiteto/bestiario/crescimento-atributos.md`. **Atualizado em 10/10/2026:** o modelo da velocidade foi decidido pela D-115 (fórmula humana × porte × anatomia, e a camada 3 para o resto), e a secundária Corrida saiu por enquanto (D-116 c). Os números (os modificadores e a velocidade do cavalo de sela) seguem em rascunho, em `../tmp/arquiteto/bestiario/porte-anatomia.md`. **Atualizado em 11/10/2026:** o cavalo de sela tem Corrida 1 (cerca de 61 km/h), e o puro-sangue vira variante com Corrida 3 (cerca de 70 km/h) (D-121 d); a secundária Corrida existe, só para quadrúpedes (D-119).

## Três camadas para o tamanho e a anatomia das criaturas (10/10/2026)

### D-115 · Três camadas: modificador de porte, modificador de anatomia e Habilidades; a Força é universal [tags: bestiario, criatura, porte, anatomia, forca, peso, arremesso, deslocamento, velocidade, agarrao, habilidades-secundarias, d-104, d-111, d-114, b20]
- Data: 2026-10-10
- Decisão (autor, 10/10/2026): "Três camadas, usadas juntas:
  1. MODIFICADOR DE PORTE: criaturas maiores erguem mais peso e correm mais rápido que as menores. É um multiplicador acima de 1 para os portes maiores que Médio e entre 0 e 1 para os menores. O arremesso segue o peso que se ergue, então leva o mesmo modificador. O porte também afeta o agarrar (o grande agarra o pequeno com mais facilidade que o contrário) e já afeta o acerto (regra existente). O autor deu esses exemplos sem entrar nas regras: o agarrar e o resto ficam para depois; não escreva regra para eles agora, só anote.
  2. MODIFICADOR DE ANATOMIA: criaturas com anatomia diferente do humanoide puro têm modificadores para a velocidade e, se for o caso, para o peso erguido, o arremesso e o resto. Também é multiplicador, acima de 1 ou entre 0 e 1. Exemplo do autor: pelo porte, o gorila correria mais que o humano, mas a anatomia dele não deixa; o modificador de anatomia corrige isso.
  3. Habilidades, Habilidades secundárias e Especialidades (em ambas) cobrem os casos que os modificadores não encaixam.
  A Força é universal: Força 4 bate como Força 4 em qualquer criatura (dano, limite do Bloqueio, agarrão). O porte muda o peso, não o dano."
- Origem: resposta do autor à análise da curva dos Atributos e da velocidade (`../tmp/arquiteto/bestiario/crescimento-atributos.md`), 10/10/2026.
- Estado: a implementar (B20). Os números (faixas de massa, os modificadores de cada porte e de cada anatomia, as quatro fichas refeitas) estão em rascunho em `../tmp/arquiteto/bestiario/porte-anatomia.md`, esperando o autor. **O agarrar pelo porte fica anotado, sem regra**, como o autor pediu. Completa a D-104 e a D-111; dá modelo à velocidade aberta pela D-114. **Atualizado em 11/10/2026:** nos quadrúpedes, o peso da ficha é a capacidade de carga, sem modificador de anatomia (D-118); a velocidade ganha a secundária do modo (D-119); o peso do Grande é 1,5 (D-120); a fronteira Médio/Grande fica em 220 kg (D-121 a). **Substituída em parte pela D-132 (11/10/2026):** o "criaturas maiores erguem mais peso" passa a ser da massa (faixas de massa), e o porte, que agora vem das dimensões, segue multiplicando a velocidade. **Substituída em parte pela D-180 (21/10/2026), ponto 20:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-116 · Leituras da D-115 (o autor não vetou) [tags: bestiario, leitura, porte, gorila, arranque, forca, corrida, dano, bancada, b20]
- Data: 2026-10-10
- Leituras (Arquiteto, apresentadas ao autor em 10/10/2026; o autor não vetou):
  - a) O gorila é Grande (dito pelo autor). A fronteira entre Médio e Grande da régua de porte por massa se ajusta para que ele caia em Grande.
  - b) Na criatura, a Força entra no Arranque só até 6; acima disso a velocidade vem do porte e da anatomia. Nos humanos nada muda.
  - c) Sem secundária de Corrida por enquanto.
  - d) A Força dos animais grandes se escolhe pelo dano que eles devem causar, conferido na bancada; o peso vem do porte. Saem as faixas de Força 30 a 100 (tiranossauro) e similares.
  - e) As leituras do Arquiteto na D-113 (o urso ganha Sobrevivência e Aparência) e na D-110 (o lobo com Bloqueio 1) ficam.
- Origem: mensagem do autor de 10/10/2026, junto da D-115.
- Estado: leituras registradas para a regra de construção da B20. Pelo rascunho (`../tmp/arquiteto/bestiario/porte-anatomia.md`), a fronteira da leitura a) desce de 220 para 130 kg (o gorila macho pesa em média de 136 a 180 kg); isso ainda é proposta, não decisão. **Atualizado em 11/10/2026:** a leitura a) foi **substituída** pela D-117 (o gorila volta a ser Médio, pela Musculatura) e pela D-121 a) (a fronteira volta para 220 kg; a de 130 kg não entrou); a leitura c) foi **substituída** pela D-119 (a secundária Corrida existe, só para quadrúpedes). As leituras b), d) e e) ficam. **Atualizado em 11/10/2026:** a leitura d) foi **substituída** pela D-143 (a Força sai da física) e pela D-152 (as paradas e o dano já estão calibrados); a leitura b) foi confirmada pela D-151.

## O modelo do bestiário fechado: Musculatura, carga dos quadrúpedes e velocidade (11/10/2026)

As D-117 a D-121 são a resposta do autor ao rascunho de porte e anatomia (`../tmp/arquiteto/bestiario/porte-anatomia.md`, fora do repositório). Nada disso foi para `src/`. Fica fora do registro, como proposta que espera o autor: o fator de peso 0,75 para halfling e gnomo, que mudaria uma regra de raça publicada. **Atualizado em 11/10/2026:** o autor decidiu o fator 0,5 (D-123), que substitui a proposta.

### D-117 · Musculatura: Habilidade secundária que soma na FAH, exclusiva por raça ou tipo de corpo; o gorila volta a ser Médio [tags: bestiario, criatura, musculatura, habilidades-secundarias, fah, forca, peso, gorila, urso, d-095, d-111, d-116, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "MUSCULATURA: uma Habilidade secundária nova, 'Musculatura', que soma na FAH como o Halterofilismo (FAH = Força × 3 + Halterofilismo + Musculatura). Não pode ser comprada: é exclusiva por raça ou tipo de corpo, e o valor vem na ficha da espécie. Ela substitui o 'gorila Grande': o gorila volta a ser Médio. Exemplos para calibrar: gorila de Força 7 com Musculatura 4 (FAH 25, 525 kg); urso com Musculatura conforme a pesquisa."
- Origem: mensagem do autor de 11/10/2026, resposta ao rascunho de porte e anatomia.
- Estado: a implementar (B20). Substitui a D-116 a) ("o gorila é Grande"). No gorila, cumpre a D-095 ("o gorila mais fraco é mais forte que qualquer humano"): FAH 25 dá 525 kg, acima dos 500 kg do humano de Força 6 e Halterofilismo 6. A FAH do personagem (`regras.json` `forca.notaLevantamento`) não muda: a Musculatura só existe em ficha de espécie. Os números do gorila e do urso estão em rascunho. **Completada pela D-146 (11/10/2026):** a FAH vale para todas as criaturas, e a tabela de levantamento vai além da FAH 40 (proposta em rascunho).

### D-118 · Quadrúpedes: o peso da ficha é a capacidade de carga, pelo dado real de cada animal, sem modificador de anatomia; nasce o quadro de Regras de Criaturas [tags: bestiario, criatura, quadrupede, carga, peso, anatomia, regras-de-criaturas, mestre, d-087, d-115, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "QUADRÚPEDES: o peso da ficha de um quadrúpede é a CAPACIDADE DE CARGA, especificada animal por animal a partir do dado real, e não o peso erguido do chão. O quadrúpede não tem multiplicador de anatomia para peso. Vai para um quadro novo de 'Regras de Criaturas' (regras muito específicas ou quase exclusivas de criaturas), com o texto: para quadrúpedes, o Mestre pode considerar só uma fração da Força quando eles erguem coisas com a boca, e o peso da ficha é a capacidade de carga."
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar (B20). Muda a D-115 no peso dos quadrúpedes; o modificador de anatomia continua na velocidade. **O quadro de Regras de Criaturas, só a lista** (o texto entra numa rodada futura): 1) o quadrúpede ergue com a boca só uma fração da Força (Mestre), e o peso da ficha é a capacidade de carga; 2) secundárias exclusivas por anatomia ou raça: Corrida (quadrúpedes, D-119), Musculatura (por tipo de corpo, D-117), Voo (voadores, depois); 3) o agarrar pelo porte (anotado, sem regra, D-115); 4) o piso de 1 m por Tick para bichos muito lentos (Mestre). A pesquisa da carga real por quadrúpede foi pedida às Bestiaristas em 11/10/2026 (`../tmp/arquiteto/bestiario/pedido-carga.md`). **Atualizado em 11/10/2026:** a pesquisa chegou (`fontes-bestiario/pesquisa/<id>-carga.md`; carga medida só no cavalo, no elefante e no rato, e um piso no lobo), e a D-122 diz como o número entra nas faixas e o que fazer sem dado. **Em questão desde a D-146 (11/10/2026):** a FAH das criaturas dá ao quadrúpede um segundo P; a proposta de ficar com os dois, com rótulos (carga e peso erguido), muda esta decisão e está com o autor (`../tmp/arquiteto/bestiario/porte-area-forca.md` §3). **Substituída em parte pela D-160 (11/10/2026):** o quadrúpede tem os dois números na ficha, "Carga" (o que leva andando, por esta decisão e pela D-122) e "Peso erguido" (o que arrasta, empurra ou vira, pela FAH com o bônus do corpo da D-159).

### D-119 · Velocidade da criatura: (fórmula do livro + secundária do modo × 0,5) × porte × anatomia; a Corrida é secundária só de quadrúpedes [tags: bestiario, criatura, velocidade, deslocamento, corrida, natacao, voo, especialidade, arranque, forca, d-114, d-116, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "VELOCIDADE: velocidade = (fórmula do livro + secundária do modo × 0,5) × porte × anatomia. A secundária Corrida é só para quadrúpedes e soma 0,5 por nível na Corrida e 0,25 no Arranque (os pesos do Atletismo). No nado, a secundária é a Natação, como já está no livro. A secundária Voo, só para quem voa, fica para quando o voo tiver fórmula (o autor quer corrigir o voo depois de fechar o bestiário). As Especialidades valem só nas jogadas. Humanos não mudam. Na criatura, a Força entra no Arranque só até 6 (D-116 b)."
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar (B20). Substitui a D-116 c) ("sem secundária de Corrida por enquanto"). As fórmulas do personagem (`regras.json` `derivados.deslocamento`, `calc.ts` `deslocamento()`) não mudam. O voo fica sem fórmula até a correção que o autor anunciou. **Substituída em parte pela D-124 (11/10/2026):** o "Humanos não mudam" deixa de valer para o nado, que muda a fórmula humana. **Completada pela D-190 (22/10/2026):** a criatura que já está publicada, inclusive o humanoide, fica com o deslocamento congelado do site; a fórmula vale para a criatura sem valor publicado.

### D-120 · O modificador de peso do Grande é 1,5 [tags: bestiario, criatura, porte, grande, peso, d-115, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "O peso do Grande fica em 1,5."
- Origem: resposta do autor à questão 1 do rascunho de porte e anatomia (opções 1,25, 1,5 e 2; o 1,5 era a proposta).
- Estado: a implementar (B20). Pela D-121 b), vale para quem ergue normalmente; o fator de quadrúpede 0,7 que vinha junto na opção saiu (D-121 e). **Substituída em parte pela D-132 (11/10/2026):** o 1,5 passa a ser da faixa de massa Tonel (220 kg a 1,8 t), e não do porte Grande.

### D-121 · Leituras do modelo fechado (o autor não vetou) [tags: bestiario, leitura, porte, fronteira, gorila, leao, urso, guepardo, cavalo, corrida, quadrupede, b20]
- Data: 2026-10-11
- Leituras (Arquiteto, apresentadas ao autor em 11/10/2026; o autor não vetou):
  - a) A fronteira entre Médio e Grande volta para 220 kg. Gorila e leão macho voltam a ser Médios.
  - b) O modificador de peso do porte continua valendo para quem ergue normalmente (bípedes, primatas). Para quadrúpedes vale a capacidade de carga da D-118.
  - c) O urso é caso de fronteira (quadrúpede que ergue e vira coisas com as patas da frente): a ficha traz a capacidade de carga, e o resto é do Mestre pelo quadro de Regras de Criaturas.
  - d) Guepardo: Corrida 6, sem anatomia própria. Cavalo de sela: Corrida 1 (cerca de 61 km/h); o puro-sangue vira variante com Corrida 3 (cerca de 70 km/h).
  - e) Saem do rascunho o fator de peso 0,7 do quadrúpede e a anatomia "velocista".
- Origem: mensagem do autor de 11/10/2026, junto das D-117 a D-120.
- Estado: leituras registradas para a regra de construção da B20. A a) substitui a fronteira de 130 kg proposta no rascunho e a leitura a) da D-116. **A leitura a) foi substituída em parte pela D-132 (11/10/2026):** os 220 kg viram o limite da faixa de massa Quintal/Tonel; o porte passa a sair das dimensões (o gorila e o leão seguem Médios pela régua nova, D-133).

## Carga dos quadrúpedes e peso de halfling e gnomo (11/10/2026)

As D-122 e D-123 são a resposta do autor às questões do rascunho das cinco fichas piloto (`../tmp/arquiteto/bestiario/porte-anatomia.md`, fora do repositório). Nada disso foi para `src/`.

### D-122 · Carga dos quadrúpedes: a Leve é a carga medida, ou massa × fração pela estrutura × fator de porte; o peso máximo é 4 vezes a Leve [tags: bestiario, criatura, quadrupede, carga, peso, porte, estrutura, elefante, lobo, d-118, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "CARGA DOS QUADRÚPEDES, regra única: o fim da faixa Leve é a carga medida, quando houver. Quando não houver, é o peso do corpo × uma fração pela estrutura × um fator de porte. Frações: 20% para quem tem estrutura de carga (cavalo, boi, camelo, mula); 10% para quem não tem (felinos, ursos, lobos). Fator de porte: 1 para Médio e Grande, 0,75 para Enorme (calibrado pelo elefante, 15% contra os 20% do cavalo); os outros portes a calibrar e mostrar. O peso máximo é 4 vezes a Leve, e daí saem as faixas do livro (Média até P/2, Pesada até 3P/4, Máxima até P). O mínimo medido sempre vale (o lobo e o castor de 13,6 kg). A carga medida no próprio animal já inclui o tamanho e não leva o fator de porte. Isso responde as suas questões 1 e 2."
- Origem: mensagem do autor de 11/10/2026, resposta às questões 1 (como a carga entra nas faixas) e 2 (o quadrúpede sem carga medida) do rascunho de porte e anatomia.
- Estado: a implementar (B20). Completa a D-118 (que disse o que o número é, sem dizer como entra nas faixas nem o que fazer sem dado); não a substitui. As faixas do livro (`regras.json` `forca.notaCarga`) não mudam: o quadrúpede só ganha outro jeito de chegar ao P. Os fatores de porte que faltam (Miúdo, Pequeno, Imenso e Colossal) e as cinco fichas fechadas estão em rascunho (`../tmp/arquiteto/bestiario/porte-anatomia.md`). **Substituída em parte pela D-132 (11/10/2026):** o "Fator de porte" passa a ser da faixa de massa (Barca 0,75 no lugar do Enorme), e a regra da carga fica.

### D-123 · Halfling e gnomo: o peso erguido leva fator 0,5; a velocidade não muda [tags: racas, halfling, gnomo, peso, fah, forca, levantamento, porte, ficha, perna-curta, d-115]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "HALFLING E GNOMO: o peso erguido leva fator 0,5 (o halfling de Força 2 ergue 38 kg; o do máximo da raça, 130 kg). A velocidade não muda, porque a 'perna curta' (dois terços) já a corta. Isso muda uma regra de raça publicada e a ficha de jogador: anote como item de rodada de texto e de código (racas.md, ficha-engine.ts), sem fazer agora."
- Origem: mensagem do autor de 11/10/2026, resposta à proposta do fator 0,75 do rascunho de porte e anatomia (que estava fora do registro).
- Estado: a implementar, **item anotado de rodada de texto e de código, sem fazer agora**: `src/content/chapters/racas.md` (a linha da raça) e `src/lib/ficha-engine.ts` (que chama `pesoMaximoErguido`); o Grid não muda. Substitui a proposta de 0,75. Conta conferida pelo Arquiteto em `regras.json` `forca.levantamento`: Força 2 é FAH 6, P 76 kg, × 0,5 = 38 kg; os 130 kg do exemplo são a Força 5 sem Halterofilismo (FAH 15, P 260 kg, × 0,5); com Halterofilismo 6 (FAH 21, P 420 kg) o máximo da raça fica em 210 kg. (Esta frase foi parar por engano no fim da D-124 no commit `a5e6c18a` e voltou para cá no seguinte.) **Em questão desde a D-159 (11/10/2026):** o bônus do corpo também mede o tamanho, e o exemplo do autor na D-159 (halfling de 30 kg e Força 3 com cerca de 95 kg) não leva o 0,5. Questão ao autor em `../tmp/arquiteto/bestiario/levantamento-novo.md`. **Substituída no peso pela D-162 (12/10/2026):** o fator 0,5 sai, e entra o fator de corpo leve, (massa ÷ 80)^(2/3), para todos abaixo de 80 kg. A outra metade fica: a velocidade não muda.

## O nado na proporção real (11/10/2026)

### D-124 · A fórmula humana do nado vai para a proporção real; as anatomias de nado dos animais se recalibram em cima dela [tags: natacao, nado, velocidade, deslocamento, humano, ficha, carga, armadura, bestiario, criatura, anatomia, d-119, b20, n22]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "A fórmula humana do nado está errada e será corrigida para a proporção real. Hoje o livro diz "Vel. de Natação = 1 + Vigor × ¾ + (Atletismo + Natação) ÷ 2, em m/s" e que a pessoa comum "nada a 2,5 m/s, cerca de 45% da sua Vel. de Corrida, [...] na proporção real entre os dois gestos". Isso é falso: a pessoa comum nada perto de 1 m/s, o recorde dos 50 m livres fica perto de 2,4 m/s, e a proporção real entre nadar e correr é de 18 a 20%. Proposta do autor, a calibrar: Vel. de Natação = 0,5 + Vigor × 0,15 + (Atletismo + Natação) × 0,1 (comum 0,8 m/s; máximo humano 2,45 m/s). As anatomias de nado dos animais são recalibradas em cima da fórmula nova."
- Origem: mensagem do autor de 11/10/2026, resposta à questão do nado do relatório dos 30 animais (`../tmp/arquiteto/bestiario/teste-de-ordem.md` §3, item 5).
- Estado: a implementar (B20), com a calibração em rascunho (`../tmp/arquiteto/bestiario/aprovacao-30.md` §1, fora do repositório). **Substitui em parte a D-119:** a frase "Humanos não mudam" deixa de valer para o nado; o resto da D-119 fica. **Item anotado de rodada de texto e de código, sem fazer agora:** `src/data/regras.json` `derivados.deslocamento.natacao` (a fonte da verdade); `src/content/chapters/acoes-corpo-e-movimento.md` l.49-55 (a fórmula e o exemplo dos "2,5 m/s, cerca de 45%"); `src/lib/calc.ts` `deslocamento()` (arredonda ao inteiro, e o nado novo pede uma casa decimal); `src/lib/ficha-engine.ts` l.1619 (o rótulo com a fórmula escrita à mão) e l.1713-1721 (a tabela de Deslocamento com carga e a armadura, que subtrai em m/s); `scripts/test-kael.mjs`, se guardar a Vel. de Natação. O Grid não lê nado hoje (N22). A calibração deixou três questões ao autor no rascunho: o teto humano (o Vigor vai a 6, e não a 5, e a fórmula dá 2,60 m/s), o nado do crocodilo e a armadura na Vel. de Natação, **respondidas pela D-126**, que fecha a calibração: (Atletismo + Natação) ÷ 12 no lugar de × 0,1.

## A aprovação dos 30 animais (11/10/2026)

As D-125 a D-128 são a resposta do autor ao documento de aprovação (`../tmp/arquiteto/bestiario/aprovacao-30.md`, fora do repositório). Nada disso foi para `src/`.

### D-125 · PV por massa dentro do porte: a metade de cima da faixa de massa ganha PV extra [tags: bestiario, criatura, pv, porte, massa, vigor, leao, gorila, regras-de-criaturas, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "PV POR MASSA DENTRO DO PORTE: quem fica na metade de cima da faixa de massa do seu porte ganha PV extra (de +5 a +10, a calibrar). Vai para o quadro de Regras de Criaturas. Motivo: com o Médio indo de 25 a 220 kg, o leão (190 kg) e o gorila (160 kg) tinham os mesmos 34 PV de um humano de Vigor 3, e menos que o lobo de 50 kg (40). O Vigor continua medindo também o fôlego, e não muda por isso."
- Origem: mensagem do autor de 11/10/2026, resposta ao documento de aprovação dos 30 animais.
- Estado: a implementar (B20), calibrada pelo Arquiteto no mesmo dia (`../tmp/arquiteto/bestiario/pv-massa.mjs`). **"Metade de cima" = acima do meio geométrico da faixa** (o porte cresce cerca de oito vezes por degrau, e o meio geométrico é o centro dessa escala): Miúdo 1,4 kg (com piso de 0,5 kg, um oitavo do teto), Pequeno 10 kg, Médio 74 kg, Grande 629 kg, Enorme 5,0 t, Imenso 39 t, Colossal 311 t. **Valor = 2 pontos de Vigor do porte, com mínimo de 5**: Miúdo e Pequeno +5, Médio +6, Grande +8, Enorme, Imenso e Colossal +10 (a faixa de +5 a +10 do autor). Conferido: leão e gorila 40 e urso-negro 43, acima do humano de Vigor 3 (34); o lobo (40) empata com o leão sem passá-lo; o humano típico (70 kg) fica abaixo do meio do Médio, e a regra é só de criatura. O +5 fixo não serviria (o leão ficaria em 39, abaixo do lobo). As inversões novas entre portes são todas de Vigor (o mais leve tem Vigor maior: javali, urso-negro e deinonico acima do tigre-dentes-de-sabre e do crocodilo; boi e tubarão acima do estegossauro). Sem massa de referência (o plesiossauro), não há PV por massa. **Item anotado de rodada de texto, sem fazer agora:** a linha no quadro de Regras de Criaturas (D-118). **Substituída em parte pela D-129 (11/10/2026):** o degrau no meio da faixa virou escala contínua; os máximos por porte e o motivo ficam. **Substituída pela D-135 (11/10/2026):** sai o PV por massa, e entra um bônus por criatura, com justificativa. A frase "O Vigor continua medindo também o fôlego" foi **substituída pela D-134**.

### D-126 · Nado: o teto humano em (Atletismo + Natação) ÷ 12; o réptil de corpo baixo nada como o nadador; a armadura tira 40% por ponto na água [tags: natacao, nado, velocidade, humano, crocodilo, reptil, anatomia, armadura, penalidade, carga, ficha, regras-de-criaturas, d-124, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "NADO, as três questões da seção 7: a) teto humano: (Atletismo + Natação) ÷ 12 (comum 0,80 m/s; teto 2,40 m/s); b) crocodilo e réptil de corpo baixo: o fator do nadador (3,8; o crocodilo nada 16 km/h), com uma frase no quadro de Regras de Criaturas que deixa a arrancada curta do bote ao Mestre; c) armadura na Vel. de Natação: proporcional, cada ponto de penMov tira 40% (Penalidade 2 ou 3 tira 40%, 4 ou 5 tira 80%, 6 zera)."
- Origem: mensagem do autor de 11/10/2026, resposta às questões 1 a 3 do documento de aprovação.
- Estado: a implementar (B20). Fecha a calibração da D-124: Vel. de Natação = 0,5 + Vigor × 0,15 + (Atletismo + Natação) ÷ 12, em m/s. Anatomias de nado: nadador e réptil de corpo baixo 3,8; quadrúpede 1,5; o resto 1. **Item anotado de rodada de texto e de código, sem fazer agora**, somado ao da D-124: em `ficha-engine.ts` l.1718-1720 a armadura deixa de subtrair em m/s e passa a multiplicar por (1 − 0,4 × penMov), com piso 0; a frase da arrancada do bote no quadro de Regras de Criaturas.

### D-127 · O primata continua com 0,6 de velocidade [tags: bestiario, criatura, primata, gorila, velocidade, anatomia, d-115, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Gorila: a anatomia de primata fica em 0,6 de velocidade (o autor não pediu mudança)."
- Origem: mensagem do autor de 11/10/2026, sobre o documento de aprovação.
- Estado: no rascunho (`porte-anatomia.md` seção 2); confirma a leitura do Arquiteto, que não usou os 32 a 40 km/h de divulgação sem estudo.

### D-128 · As 30 fichas de animais estão aprovadas [tags: bestiario, criatura, animal, aprovacao, piloto, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Com isso, as 30 fichas ficam aprovadas pelo autor."
- Origem: mensagem do autor de 11/10/2026, depois de aplicadas as D-125 e D-126.
- Estado: aprovadas, em rascunho fora do repositório (`../tmp/arquiteto/bestiario/fichas/` com 25, mais as cinco pilotos em `porte-anatomia.md` §4, `fichas-piloto.md` e `ficha-jararaca.md`); `calc-fichas.mjs --fichas` dá "todas as fichas batem com a conta". Entram em `src/` na rodada de código da B20 (fichas em JSON e o gerador do formato velho para o Grid, N22), com Executora e Revisora. A Força do Enorme para cima continua provisória até a bancada (D-116 d). **Revistas em 11/10/2026 pelas D-132 a D-138** (porte pelas dimensões, faixa de massa, Vigor, PV, voo e o formato do esquema), e consolidadas em `../tmp/arquiteto/bestiario/fichas/` (as 30, com as pilotos); a nova aprovação vem com a régua de porte.

## PV contínuo, voo e esquema (11/10/2026)

As D-129 a D-131 são a resposta do autor ao plano dos animais que faltam (`../tmp/arquiteto/bestiario/plano-proximos.md`, fora do repositório). Nada disso foi para `src/`.

### D-129 · PV por massa em escala contínua, de 0 no início da faixa ao máximo do porte no fim [tags: bestiario, criatura, pv, porte, massa, vigor, regras-de-criaturas, d-125, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "PV POR MASSA, ESCALA CONTÍNUA: o extra vai de 0, no início da faixa de massa do porte, ao máximo do porte (Pequeno +5, Médio +6, Grande +8, Enorme para cima +10), no fim da faixa, proporcional à posição da massa na faixa em escala de multiplicação (logarítmica), como as faixas. Substitui o degrau único da D-125. Cada ficha mostra esse bônus SEPARADO (PV base, PV por massa, PV total), para o autor analisar depois."
- Origem: mensagem do autor de 11/10/2026, resposta ao plano dos animais que faltam.
- Estado: a implementar (B20); aplicada no rascunho (`../tmp/arquiteto/bestiario/pv-continuo.mjs` e `pv-continuo.md`), com as 30 fichas em três linhas de PV. Conta: extra = máximo × log(massa ÷ início) ÷ log(fim ÷ início), arredondado, preso entre 0 e o máximo. O Miúdo, fora da lista, fica com o +5 da calibração da D-125. O Colossal vai até 880 t (oito vezes o início). **Substitui em parte a D-125** (o degrau). Ficaram 31 inversões de PV contra massa, todas de Vigor; entre elas, o lobo (42) passa o leão (40), o que a calibração da D-125 evitava: questão ao autor no rascunho. **Substituída pela D-135 (11/10/2026):** sai o PV por massa; a questão do lobo e do leão foi resolvida pela D-134 (Vigor).

### D-130 · O voo ganha fórmula antes do lote 4 [tags: bestiario, criatura, voo, velocidade, deslocamento, ave, anatomia, secundaria, d-119, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "VOO AGORA: a fórmula do voo é feita antes do lote 4, pelo mesmo método do nado: fórmula, secundária Voo (só para quem voa) e anatomia, calibradas contra aves medidas (com fonte). Os outros lotes não esperam por ela."
- Origem: mensagem do autor de 11/10/2026, resposta ao plano dos animais que faltam.
- Estado: proposta em rascunho (`../tmp/arquiteto/bestiario/voo.md`), à espera do autor. Completa a D-119, que tinha deixado "A secundária Voo, só para quem voa, [...] para quando o voo tiver fórmula". **Respondida pelas D-136 e D-137 (11/10/2026):** o porte de voo da proposta saiu (1 para todos), a anatomia de ave passou a 1,43, e o mergulho ficou só para quem caça mergulhando.

### D-131 · O esquema da ficha de criatura fecha antes dos lotes [tags: bestiario, criatura, esquema, ficha, formato, procedencia, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "ESQUEMA PRIMEIRO: antes dos lotes, fecha-se o formato da ficha de criatura, para saber quais informações já temos e quais precisamos ter. Isto não é a rodada de código nem trata do Grid."
- Origem: mensagem do autor de 11/10/2026, resposta ao plano dos animais que faltam.
- Estado: proposta em rascunho (`../tmp/arquiteto/bestiario/esquema-ficha.md`), à espera do autor. Os lotes 1, 2, 3 e 5 do plano só vão às Bestiaristas depois de aprovada. **Fechada pela D-138 (11/10/2026):** o esquema está aprovado, com duas correções.

## Tamanho e massa separados, Vigor, PV, voo e esquema (11/10/2026)

As D-132 a D-138 são a resposta do autor às questões do relatório de PV contínuo, voo e esquema (`../tmp/arquiteto/bestiario/pv-continuo.md`, `voo.md` e `esquema-ficha.md`, fora do repositório). Nada disso foi para `src/`. A régua de porte e as faixas de massa estão em rascunho (`../tmp/arquiteto/bestiario/porte-faixas.md`), e os lotes 1, 2, 3 e 5 só começam depois que o autor aprovar a régua.

### D-132 · Tamanho e massa separados: o porte vem das dimensões, e a massa decide peso, carga, PV e couraça por faixas de massa [tags: bestiario, criatura, porte, massa, dimensoes, peso, carga, pv, couraca, acerto, velocidade, faixa-de-massa, d-077, d-115, d-119, d-120, d-121, d-122, b20, n22]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "TAMANHO E MASSA SEPARADOS. O PORTE vem das DIMENSÕES (altura, comprimento, largura), não do peso: 'Uma criatura de 4 metros de altura é considerada grande mesmo que tenha 25 kg'. O porte decide o espaço, o alcance, o acerto (D-077) e a velocidade (D-119: o porte multiplica a velocidade em terra). A MASSA decide o peso erguido, a carga, os PV e a couraça. Os multiplicadores que hoje são do porte (peso, carga, PV pela tabela 15 + Vigor × 1 até 45 + Vigor × 5, couraça) passam a ser FAIXAS DE MASSA. Dê às faixas nomes que não se confundam com o porte nem com as faixas de carga (Mínima, Leve, Média, Pesada, Máxima). Uma criatura muito grande e muito leve tende a ter pouca Força e pouco Vigor: isso se resolve nos Atributos dela, sem regra nova."
- Origem: mensagem do autor de 11/10/2026, resposta ao relatório de PV contínuo, voo e esquema.
- Estado: a implementar (B20). A régua e as faixas estão em rascunho (`../tmp/arquiteto/bestiario/porte-faixas.md`), à espera do autor. **A régua proposta foi substituída pela D-139 (e esta pela D-148: massa e área), e os nomes das faixas pela D-141 (numeradas)**; os números das faixas ficam. O espaço também passa a sair das dimensões (D-147). **Substituída em parte pela D-180 (21/10/2026), ponto 4, 9 e 19:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.
  - **A régua proposta:** medida = √(altura × comprimento do corpo sem cauda); para quem fica ereto, a medida é a altura. Os cortes são Miúdo abaixo de 0,6 m, Pequeno até 1,2, Médio até 1,9, Grande até 4,2, Enorme até 8,5, Imenso até 17 e Colossal acima disso.
  - **As faixas:** Arrátel (até 4 kg), Arroba (até 25), Quintal (até 220), Tonel (até 1,8 t), Barca (até 14 t), Galé (até 110 t) e Nau, com os números que eram do porte.
  - **Substitui em parte:**
    - a D-115, no peso: "criaturas maiores erguem mais peso" passa a ser da massa; a velocidade segue do porte;
    - a D-120: o 1,5 é da faixa Tonel;
    - a leitura a) da D-121: os 220 kg viram o limite de uma faixa de massa, e não do porte;
    - a D-122, no "Fator de porte", que passa a ser da faixa.
  - **Item anotado de rodada de texto e de código, sem fazer agora:** `regras.json` `derivados.pv.porte` e `dano.couracaPorte` passam a ser por faixa de massa, e o exemplo "Um urso (Grande) de Vigor 5 tem 50 PV" (`vida-ferimentos-cura.md`) perde o "(Grande)": o urso-pardo fica Médio pela régua, com os mesmos 50 PV pela faixa Tonel.
  - **O Grid não muda (D-054):** o que muda para ele está no N22.

### D-133 · Referências de porte: humano e anão Médios, halfling e gnomo Pequenos, troll e ogro Grandes; lobo Pequeno, leão e gorila Médios, cavalo Grande [tags: bestiario, criatura, porte, dimensoes, racas, lobo, leao, gorila, cavalo, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "REFERÊNCIAS DE PORTE (o autor): humano e anão são Médios; halfling e gnomo são Pequenos; troll e ogro são Grandes. Entre os animais: lobo Pequeno, leão Médio, gorila Médio, cavalo Grande. O critério do autor para o lobo: 'o maior lobo ainda seria menor do que o menor dos leões. Um lobo com 1,5 m de comprimento de corpo está mais para uma criatura pequena do que para uma criatura média, considerando que tem menos de 1 m de cernelha'. Ou seja, a regra junta altura e comprimento."
- Origem: mensagem do autor de 11/10/2026, junto da D-132.
- Estado: a régua proposta na D-132 respeita todas as referências, e as alternativas que falham estão em `porte-faixas.md` §1.2 (altura sozinha; comprimento sozinho; o maior entre altura e metade do comprimento). O orc da raça jogável (1,80 a 2,30 m) não fecha: a régua o põe no Grande, e `racas.json` o publica Médio. Questão ao autor no relatório. **O orc está respondido pela D-140** (as raças jogáveis ficam no porte publicado). **Com a régua da D-139, o cavalo de sela sai Médio (1,84)**, contra o "cavalo Grande" desta decisão: questão ao autor em `../tmp/arquiteto/bestiario/regua-d139.md` §7. **Respondida pela D-148 (11/10/2026):** a D-139 sai, e o cavalo segue Grande entre as referências da régua nova (massa e área).

### D-134 · Vigor dos animais: pesa a resistência do corpo, e o fôlego vai para Especialidade de Atletismo ou texto [tags: bestiario, animal, vigor, folego, especialidade, atletismo, pv, d-125, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "VIGOR: nos animais, pesa mais a resistência do corpo (aguentar ferimento, dor e doença) e menos o fôlego. O fôlego longo, como o do lobo, vai para uma Especialidade de Atletismo ou para o texto. O leão sobe, o lobo desce, e as 30 fichas são revistas por esse critério."
- Origem: mensagem do autor de 11/10/2026, resposta à questão 1 do relatório (o lobo passava o leão nos PV).
- Estado: aplicada no rascunho às 30 fichas (`../tmp/arquiteto/bestiario/fichas/`). Mudaram 15: **Substituída em parte pela D-180 (21/10/2026), ponto 16:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.
  - **sobem:** leão, gorila e tigre-dentes-de-sabre, de 3 para 4;
  - **descem:**
    - lobo, lobo-terrível, cavalo e boi, de 5 para 3;
    - tubarão-branco, de 5 para 3;
    - alce, águia-real, pteranodonte, quetzalcoatlo, plesiossauro e braquiossauro, de 4 para 3;
    - mamute, de 5 para 4.
  - O fôlego foi para a Especialidade de Atletismo "fôlego" +2.
  - **Substitui em parte a D-125**, na frase "O Vigor continua medindo também o fôlego".
  - **Completada pela D-143 e pela D-144 (11/10/2026):** o Vigor de cada animal passa a ser a resistência do corpo desta decisão mais o tamanho, pela física. O braquiossauro, que esta decisão desceu a 3, vai a 10 (a D-144 pede "pelo menos 10").
  - **Substituída em parte pela D-157 (11/10/2026):** o Vigor é resistência e fôlego, e não tem a ver com o peso. A resistência específica (veneno, doença, fôlego) vai para a Habilidade Resistência com Especialidade de 0 a 3.

### D-135 · PV: um bônus por criatura, com justificativa, no lugar do PV por massa [tags: bestiario, criatura, pv, vigor, massa, regras-de-criaturas, d-125, d-129, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "PV: em vez do PV por massa geral (D-125 e D-129), um bônus de PV por criatura, só onde o animal real é mais resistente do que a faixa de massa e o Vigor indicam, sempre com justificativa e numa linha separada na ficha (o autor quer analisar depois)."
- Origem: mensagem do autor de 11/10/2026, junto da D-134.
- Estado: aplicada no rascunho.
  - PV = base da faixa de massa (D-132) + bônus da criatura.
  - Nas 30, o bônus é 0, com a linha escrita: nada na pesquisa mostra um animal mais resistente do que a faixa e o Vigor dão.
  - **Substitui a D-125 e a D-129**, inteiras.

### D-136 · Voo: o porte não multiplica a velocidade no ar; as espécies se separam pela secundária Voo [tags: bestiario, criatura, voo, velocidade, porte, ave, anatomia, secundaria, d-119, d-130, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "VOO: o porte vale para os PV e para tudo o mais, mas o multiplicador de velocidade no voo é 1 para todos ('porte é tamanho ou PV, não velocidade'). As diferenças entre espécies vêm da secundária Voo. Recalibre a anatomia de ave para a águia-real continuar batendo com os 41 km/h medidos. As criaturas sobrenaturais que voam podem ter bônus próprio."
- Origem: mensagem do autor de 11/10/2026, resposta à questão 2 do relatório (o porte de voo).
- Estado: aplicada no rascunho (`../tmp/arquiteto/bestiario/porte-faixas.md` §4). **Substituída em parte pela D-180 (21/10/2026), ponto 18:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.
  - A anatomia de ave passa de 2,0 para 1,43: a águia faz 41 km/h, 0% contra os 11,4 m/s medidos.
  - Secundária Voo: águia 0, pteranodonte 2 (acima do estol de 8 m/s), quetzalcoatlo 6 (no começo do planeio do modelo, 13,3 a 24,9 m/s).
  - **Leitura do Arquiteto:** "o porte vale para os PV" se lê pela D-132, que é da mesma mensagem (os PV saem da faixa de massa; o porte decide acerto, espaço e alcance).
  - Substitui o porte de voo da proposta de `voo.md` (0,6 a 2,9). Completa a D-130.

### D-137 · Mergulho só para quem caça mergulhando [tags: bestiario, criatura, voo, mergulho, comportamento, ave, d-130, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "MERGULHO: 4 vezes o cruzeiro só para quem caça mergulhando, com uma marca em 'comportamento'. Os outros voadores descem no cruzeiro."
- Origem: mensagem do autor de 11/10/2026, resposta à questão 3 do relatório.
- Estado: aplicada no rascunho.
  - Só a águia-real tem a marca, e mergulha a 165 km/h (−15% contra os 193 do San Diego Zoo, sem método).
  - Pteranodonte e quetzalcoatlo descem no cruzeiro.

### D-138 · O esquema da ficha está aprovado, com a Aparência de 4 a 8 e a descrição visual em arquivo próprio [tags: bestiario, criatura, esquema, ficha, aparencia, visual, procedencia, d-102, d-106, d-107, d-131, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "ESQUEMA, duas correções: a Aparência varia por animal, de 4 (Feio) a 8 (Atraente), a maioria no 6, com justificativa (D-107); a descrição visual mora em docs/bestiario/visual/<id>.md (leitura aprovada pelo autor em 10/10). Com elas, o esquema está aprovado."
- Origem: mensagem do autor de 11/10/2026, sobre `esquema-ficha.md`.
- Estado: aprovado. Fecha a D-131. **Substituída em parte pela D-181 (21/10/2026):** o "de 4 (Feio) a 8 (Atraente)" passa a ser a faixa típica dos animais, e não limite; a escala vai de 0 a 12 para qualquer criatura, e o medonho é habilidade especial "sem regra ainda".
  - As 30 fichas foram refeitas no formato (`../tmp/arquiteto/bestiario/modelo-ficha.md`): as pilotos consolidadas, as variantes e o comportamento fora da prosa, os zeros de regra escritos e a procedência gerada por `procedencia.mjs`.
  - A Aparência: 7 no cavalo, no guepardo, no leão e na águia-real; 5 no enxame de ratos; 6 nos outros.
  - `docs/bestiario/visual/` ainda não existe: os arquivos nascem com o guia de estilo (D-102).

## Régua de porte, raças jogáveis e faixas numeradas (11/10/2026)

As D-139 a D-142 respondem ao relatório da régua de porte e das faixas de massa (`../tmp/arquiteto/bestiario/porte-faixas.md`). O teste da régua nova nos 30 animais está em `../tmp/arquiteto/bestiario/regua-d139.md`, fora do repositório. Nada disso foi para `src/`. Os lotes 1, 2, 3 e 5 seguem parados até o autor ver o teste.

### D-139 · Régua de porte: o maior entre a altura total e metade do comprimento total [tags: bestiario, criatura, porte, dimensoes, altura, comprimento, cauda, d-132, d-133, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "A medida de porte é a maior entre a altura total (até o alto da cabeça, na postura normal do animal) e metade do comprimento total (com cauda e pescoço). Os cortes continuam: Miúdo abaixo de 0,6 m; Pequeno até 1,2; Médio até 1,9; Grande até 4,2; Enorme até 8,5; Imenso até 17; Colossal acima."
- Origem: mensagem do autor de 11/10/2026, resposta ao relatório da régua (D-132).
- Estado: **substituída pela D-148 (11/10/2026)**: o porte passa a combinar a massa com a maior área. Antes disso, substituía a régua proposta na D-132 (√ de altura × comprimento do corpo sem cauda). O teste abaixo fica como histórico.
  - **Leitura dos cortes:** "os cortes continuam" são os de `porte-dimensoes.mjs`, em que a medida igual ao corte já é do porte de cima (0,60 é Pequeno, 1,20 é Médio).
  - **O teste nos 30 animais:** mudam 12.
    - Para o Pequeno: urso-negro e pteranodonte.
    - Para o Médio: cavalo, alce, urso-polar, boi, deinonico e jiboia.
    - Jararaca, do Miúdo para o Pequeno. Crocodilo, do Pequeno para o Grande.
    - Para o Enorme: quetzalcoatlo e mosassauro.
  - **A altura até o alto da cabeça não está na pesquisa** de quase nenhum animal: o teste usa a cernelha, o ombro ou o quadril como piso, com a marca [sem dado].
  - **Contra a D-133:** o cavalo de sela dá 1,84 e cai no Médio. A D-133 diz "cavalo Grande". Questão ao autor no relatório.
  - **Contra a D-142:** o crocodilo volta ao Grande, e o 0,7 em terra que fora aprovado para ele no Pequeno dá +21% contra o real. Questão ao autor no relatório.

### D-140 · As raças jogáveis ficam no porte publicado [tags: racas, porte, orc, d-133, d-139]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "As raças jogáveis ficam no porte publicado no livro. A régua de porte vale para criaturas sem raça jogável."
- Origem: mensagem do autor de 11/10/2026, resposta à questão do orc (D-133).
- Estado: no ar (nada muda no livro nem em `racas.json`).
  - Pela régua, o orc típico (2,05 m) seria Grande. Nos extremos da faixa da raça, também mudariam: o halfling de 1,20 e o gnomo de 1,30 (Médios), e o meio-elfo de 1,90 (Grande).
  - Leitura do Arquiteto: o `mon-orc` do bestiário segue a raça (Médio).

### D-141 · Faixas de massa numeradas, sem nome [tags: bestiario, criatura, massa, faixa-de-massa, ficha, d-132, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Faixas de massa: os nomes Arrátel, Arroba, Quintal, Tonel, Barca, Galé e Nau saem. Ficam numeradas: Faixa 1 (até 4 kg), Faixa 2 (até 25 kg), Faixa 3 (até 220 kg), Faixa 4 (até 1,8 t), Faixa 5 (até 14 t), Faixa 6 (até 110 t), Faixa 7 (acima de 110 t). Na ficha, o campo diz "Massa: Faixa N (até X)". Não use a palavra "categoria" para massa; categoria é do porte."
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar (B20). **Substituída em parte pela D-180 (21/10/2026), ponto 10:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.
  - **Substitui os nomes propostos na D-132.** Os números das faixas não mudam.
  - **Desde a D-166 (12/10/2026)** há oito portes e sete faixas: o Minúsculo não tem faixa própria. Em questão ao autor (`../tmp/arquiteto/bestiario/passada-30.md`): o corte de massa do Pequeno na R2 (questão 1) e uma Faixa 0 para o PV (questão 4). **Respondidas em 12/10/2026:** o corte fica em 4 kg (D-171), e a Faixa 0 fica adiada (D-169).
  - As 30 fichas do rascunho mudam numa passada só, junto com o porte da D-139, depois que o autor ver o teste.

### D-142 · As leituras vetáveis do Arquiteto ficam aprovadas [tags: bestiario, criatura, velocidade, porte, anatomia, reptil, natacao, aparencia, d-119, d-124, d-134, d-138, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "As suas leituras vetáveis ficam aprovadas: Pequeno com 0,95 de velocidade, réptil de corpo baixo com 0,7 em terra, fôlego longo indo para a Natação (alce, tubarão) e Aparência 7 no cavalo e no guepardo."
- Origem: mensagem do autor de 11/10/2026, sobre `porte-faixas.md` §3 e as fichas refeitas.
- Estado: aprovada. **Substituída em parte pela D-180 (21/10/2026), ponto 16 (o fôlego longo na Natação):** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.
  - **O 0,7 do réptil perdeu a razão com a D-139.** Ele existia porque o crocodilo tinha ido para o Pequeno, e com a D-139 o crocodilo volta ao Grande. Questão ao autor no relatório do teste, com o 0,6 de antes como opção.
  - **A Aparência 7 do leão e da águia-real** (D-138) não foi citada nesta aprovação e fica como está.

## Força e Vigor acima de 6, porte por massa e área, sentidos e a besta deslocadora (11/10/2026)

As D-143 a D-153 respondem ao teste da régua da D-139 (`../tmp/arquiteto/bestiario/regua-d139.md`). O trabalho que elas pediram está em `../tmp/arquiteto/bestiario/porte-area-forca.md`, fora do repositório, com cinco questões ao autor. Nada disso foi para `src/`. As 30 fichas só mudam depois que o autor aprovar o porte (D-148) e a régua de Força e Vigor (D-143); os lotes 1, 2, 3 e 5 seguem parados.

### D-143 · Força e Vigor passam de 6 pela física; o resto, só com a Centelha [tags: bestiario, criatura, animal, forca, vigor, destreza, atributos, centelha, sobrenatural, d-104, d-116, d-134, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Os Atributos só passam de 6 (o limite humano) com a Centelha, exceto a Força e o Vigor, que passam por causa da física. Criaturas grandes têm mais Força e Vigor; animais minúsculos não têm Força alta, mas podem ter Vigor normal. O tamanho não aumenta os outros Atributos. Nenhum animal comum passa de 6 em Destreza, nem nos Atributos sociais e mentais. Criaturas sobrenaturais podem passar de 6 em qualquer Atributo." A Força e o Vigor de cada animal saem da lógica e da física, comparando com o humano e com os outros animais já feitos.
- Origem: mensagem do autor de 11/10/2026, resposta ao teste da régua da D-139.
- Estado: a implementar (B20).
  - **A régua de comparação, proposta** (`porte-area-forca.md` §2), à espera do autor:
    - Força ≈ constituição (o degrau humano do corpo, de 1 a 6) + 1 por dobra de massa acima de 70 kg. As Forças congeladas dos 30 já seguem essa curva; só o braquiossauro fica abaixo (proposta: 14 para 15).
    - Vigor = resistência do corpo (D-134) + 1 por dobra de massa acima de 220 kg. Dá 8 ao estegossauro e 10 ao braquiossauro, os números da D-144.
  - Completa a D-104 ("acima de 6, só quando o fato medido passa do ápice humano"), que fica para os outros Atributos dos animais.
  - **Substitui a D-116 d)** ("A Força dos animais grandes se escolhe pelo dano que eles devem causar, conferido na bancada"): a Força sai da física, e a bancada do dano não é mais condição (D-152).
  - Nenhum dos 30 passa de 4 em Destreza: nada muda nisso.
  - **Lida junto com a D-157 pela D-176 (13/10/2026):** esta vem primeiro ("Criaturas grandes têm mais Força e Vigor"); a D-157 não segura o Vigor de um bicho grande no nível de um pequeno.
  - **As duas réguas saem (D-157 e D-158, 11/10/2026):** a Força e o Vigor se encaixam em cada criatura, extrapolando pelos dados reais; a régua de Força fica só como conferência, e a de Vigor sai.

### D-144 · A tabela de PV vale para qualquer Vigor; o platô de 55 PV está resolvido [tags: bestiario, criatura, pv, vigor, faixa-de-massa, braquiossauro, estegossauro, d-132, d-134, d-135, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "PV: a tabela ditada pelo autor vale para qualquer Vigor, não só até 6. O Vigor alto multiplica sobre a base da faixa de massa, e isso é o desejado (exemplo do autor: braquiossauro com Vigor 10 tem 40 + 5×10 = 90 PV; estegossauro com Vigor 8 tem 35 + 5×8 = 75). O estegossauro deve ficar perto de 7 ou 8 de Vigor e o braquiossauro, com pelo menos 10. O platô de 55 PV está resolvido por aqui."
- Origem: mensagem do autor de 11/10/2026, resposta ao platô de 55 PV (`regua-d139.md` §6.2).
- Estado: a implementar (B20).
  - Completa a tabela da D-132 ("15 + Vigor × 1 até 45 + Vigor × 5").
  - O Vigor 3 que a D-134 deu ao braquiossauro passa a 10 pela régua da D-143 (3 de resistência + 7 dobras de massa).
  - Pela régua, os dois exemplos do autor saem exatos: 90 e 75 PV. Os PV dos 30 estão em `porte-area-forca.md` §2.3.
  - **Desde a D-157 (11/10/2026) e a D-164 (12/10/2026)** a régua saiu, e os alvos ficam por caso: estegossauro 8 e braquiossauro 10, com os outros gigantes da D-164.
  - **A régua de Vigor saiu pela D-157 (11/10/2026).** A tabela de PV desta decisão fica; os Vigores dos 30 são refeitos por encaixe (`../tmp/arquiteto/bestiario/levantamento-novo.md`).

### D-145 · Os Vigores invertidos: dentro de uma faixa, quem separa os PV é o Vigor [tags: bestiario, criatura, vigor, pv, inversao, tigre, urso-polar, d-134, d-135, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Os 22 Vigores invertidos: aprovada a sua proposta. Dentro de uma faixa, quem separa os PV é o Vigor, e a inversão deixa de ser defeito quando o Vigor mais alto tem justificativa de resistência. O tigre e o urso-polar são conferidos e descem um degrau se a fonte não sustentar. Refaça isso já com a decisão 1."
- Origem: mensagem do autor de 11/10/2026, sobre `regua-d139.md` §6.1.
- Estado: feito no rascunho (`porte-area-forca.md` §2.4).
  - O tigre fica em 4: a fonte própria traz lesões e doença óssea grave em animais que sobreviveram (resumo da Science News, artigo não aberto).
  - O urso-polar desce de 5 para 4 na resistência: o 5 se apoiava no urso-pardo. Com a dobra de massa da D-143 volta a 5, agora pelo tamanho.
  - Com a D-143, as inversões caem de 24 para 17 (as 22 de antes, mais 2 do plesiossauro, com a massa estimada). Todas as 17 têm justificativa de resistência na ficha de quem passa.

### D-146 · Peso erguido das criaturas: FAH = Força × 3 + Halterofilismo + Musculatura; a tabela vai além da FAH 40 [tags: bestiario, criatura, fah, forca, musculatura, halterofilismo, levantamento, peso, regras-json, d-117, d-118, d-122, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Peso erguido das criaturas: FAH = Força × 3 + Halterofilismo + Musculatura (D-117). A Musculatura é só de criaturas; personagens não têm. Com Força acima de 6, a tabela forca.levantamento precisa ir além da FAH 40: proponha a extensão num rascunho, pela mesma curva, sem mexer em src/data/regras.json."
- Origem: mensagem do autor de 11/10/2026.
- Estado: proposta em rascunho (`porte-area-forca.md` §4), à espera do autor; `regras.json` não foi tocado. **A extensão proposta foi recusada pela D-159 (11/10/2026),** que troca a tabela inteira; a FAH desta decisão fica. **Substituída pela D-184 (22/10/2026):** a FAH sai; vale E = (Força × 3 + Halterofilismo + Musculatura × 3) ÷ 4, da R15, com a Musculatura valendo 3, como um ponto de Força.
  - A tabela inteira (FAH 3 a 40) segue P = 6,745 × FAH^1,355, com erro médio de 0,8%. A extensão vai até a FAH 80 por essa curva, e ao lado está o ritmo linear do trecho 24 a 40, para comparar.
  - **Contra a D-118 e a D-122:** no quadrúpede, a carga e a FAH dão dois P para o mesmo animal. A proposta (`porte-area-forca.md` §3) é ficar com os dois, com rótulos diferentes: a carga é o que ele leva andando; o peso erguido, o que ele arrasta, empurra ou vira parado. Isso muda a D-118 ("o peso da ficha de um quadrúpede é a CAPACIDADE DE CARGA"): é questão ao autor.

### D-147 · O espaço sai das dimensões, e a ficha tem altura, comprimento e largura [tags: bestiario, criatura, espaco, dimensoes, largura, grid, n22, d-054, d-132, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Espaço pelas dimensões: a ficha passa a ter altura, comprimento e largura, e o espaço que a criatura ocupa sai delas (o cavalo é um retângulo de cerca de 1 × 3 m; a píton de 7 m esticada é fina e comprida). O Grid está congelado: registre isso na N22 (docs/pendencias/N-grid-pendencias.md) com estas questões em aberto: como uma forma retangular gira na malha de hexágonos; a serpente esticada e a enrolada ocupam espaços diferentes; de qual lado o alcance vale (a mordida na frente, o coice atrás); o cavaleiro montado no espaço do cavalo."
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar (B20) na ficha; no Grid, só anotado (D-054), na N22.
  - Os campos estão propostos em `porte-area-forca.md` §5.
  - A largura não está na pesquisa de nenhum dos 30, e passa a ser pedida nos lotes.

### D-148 · O porte combina a massa com a maior área; a D-139 sai [tags: bestiario, criatura, porte, area, massa, dimensoes, acerto, alcance, velocidade, lobo, cavalo, d-077, d-132, d-133, d-139, d-140, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "O porte (acerto, alcance, velocidade) passa a combinar a massa com a maior área da criatura (a maior entre altura × comprimento, largura × comprimento e altura × largura). Nas palavras do autor: 'uma criatura é considerada grande se é mais fácil de ser acertada'. A D-139 sai. Referências do autor: halfling e gnomo Pequenos; humano e anão Médios; ogro e troll Grandes; lobo Pequeno; leão Médio; cavalo, boi, urso-polar e alce Grandes; ursos do tamanho humano Médios; píton de 7 m Média (volume pequeno); raia-jamanta Grande (área grande, altura pequena)."
- Origem: mensagem do autor de 11/10/2026, resposta ao teste da régua da D-139.
- Estado: regra proposta em rascunho (`porte-area-forca.md` §1), à espera do autor. **Substituída em parte pela D-180 (21/10/2026), ponto 19:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.
  - **Substitui a D-139** inteira.
  - **Responde a questão do cavalo da D-133:** o cavalo é Grande entre as referências.
  - Testadas duas regras, as duas com a área do corpo sem a cauda (leitura do Arquiteto, vetável):
    - R1, a do autor: a média da categoria pela massa e da categoria pela área, para baixo. Passa todos os animais de referência. Falham o humano e o anão (Pequenos), que a D-140 segura no Médio, e o troll de 200 kg da ficha (Médio; Grande a partir de 300 kg).
    - R2: a mesma média, contínua dentro da faixa. Passa tudo, menos o troll de 200 kg, mas o humano fica na borda.
  - Com a cauda na área, nenhuma das duas fecha: o lobo e o urso-negro ficam a 5% um do outro, e o leão passa o troll.
  - Recomendação: a R1 sem a cauda. Pela R1 mudam 9 dos 30 contra a ficha de hoje.
  - **O 0,7 do réptil (D-142) e as serpentes** esperam esta aprovação. Pela R1, o crocodilo fica Médio.
  - **Completada pela D-154 e pela D-155 (11/10/2026):** vale a R2, com o peso e a área exatos; a cauda fina não conta e a grossa conta.

### D-149 · Asas: a envergadura conta na área, e o voador tem dois portes [tags: bestiario, criatura, voo, asas, envergadura, porte, area, ave, d-136, d-148, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Asas: a envergadura conta na área. O voador tem dois portes na ficha, com as asas abertas (em voo) e fechadas (parado)."
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar (B20).
  - Pela R1, os portes ficam assim:
    - águia-real: Pequena nas duas;
    - pteranodonte: Grande em voo e Médio parado;
    - quetzalcoatlo: Enorme em voo e Grande parado.
  - A velocidade de voo não muda: o porte não a multiplica (D-136).

### D-150 · Sentidos: a Percepção vale para todos; o sentido melhor que o humano entra por bônus, Especialidade ou secundária [tags: bestiario, criatura, percepcao, sentidos, especialidade, secundaria, eletrorrecepcao, ecolocalizacao, penumbra, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Sentidos: a Percepção vale para todos os sentidos. O sentido melhor que o humano entra por bônus fixo, Especialidade ou secundária, e o mesmo vale para os sentidos que o humano não tem (eletrorrecepção, ecolocalização, visão na penumbra)."
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar (B20). **Substituída em parte pela D-180 (21/10/2026), ponto 17:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.
  - Confirma a regra de construção, que já não subia a Percepção pelo melhor sentido (`regra-construcao.md` §2: a Especialidade situacional de +2 ou +4).
  - Abre mais dois caminhos: o bônus fixo e a secundária. O campo `sentidos` do esquema ganha o "como entra" (`porte-area-forca.md` §5).

### D-151 · O limite de Força 6 no Arranque fica [tags: bestiario, criatura, forca, arranque, velocidade, d-116, d-119, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "O limite de Força 6 no Arranque fica como está por enquanto."
- Origem: mensagem do autor de 11/10/2026.
- Estado: no rascunho, como já estava. Confirma a D-116 b) e a frase da D-119 ("Na criatura, a Força entra no Arranque só até 6") diante da Força alta da D-143.

### D-152 · As paradas e o dano já estão calibrados para Força e Vigor altos [tags: bestiario, criatura, forca, vigor, dano, parada, bancada, veterana, d-087, d-116, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "As paradas e o dano já estão calibrados para Força e Vigor altos. Se tiver dúvida, consulte a Veterana; não traga ao autor."
- Origem: mensagem do autor de 11/10/2026.
- Estado: no ar (nada a fazer). Tira a bancada do dano dos grandes da condição da Força (D-116 d, substituída pela D-143). Dúvida sobre parada ou dano com Força e Vigor altos vai aos documentos da Veterana, e não ao autor (D-087).

### D-153 · A besta deslocadora sai; entra uma criatura nossa que caça alternando entre planos [tags: bestiario, criatura, besta-deslocadora, propriedade-intelectual, ogl, wizards, criatura-nova, plano]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "A besta deslocadora (Displacer Beast) sai: ela é Product Identity da Wizards of the Coast, fora da OGL. No lugar entra uma criatura nossa: um caçador que alterna entre planos para atacar."
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar.
  - **A marca de trabalho pendente** (`outroRpg` em `criatura-schema.mjs`, `gen-monsters.mjs`, `mon-besta-deslocadora.json` e `monsters.json`) não recebeu commit e perde a razão: a retirada a substitui.
  - Três conceitos para o autor escolher estão em `porte-area-forca.md` §7.2. Nenhum tem felino de seis patas, tentáculos no dorso, imagem deslocada, aranha que some, cão que pisca ou passo etéreo de ida e volta.
  - A retirada mexe na ficha e no `monsters.json` gerado, em `monsters-mesa.json`, `inimigos.json`, `deslocamento-bestiario.json`, `gen-deslocamento.mjs` e na imagem `public/bestiario/besta-deslocadora.webp`.
  - Commit em `src/` só com o ok do autor.
  - **Respondida pela D-161 (11/10/2026):** entra a Enguia-do-Entremeio. A marca `outroRpg` foi descartada sem commit, e a besta sai de vez quando a ficha da Enguia estiver pronta.

## Porte R2, cauda, troll, Vigor, Força, tabela de levantamento nova, carga e a Enguia (11/10/2026)

As D-154 a D-161 são a resposta do autor às cinco questões de `../tmp/arquiteto/bestiario/porte-area-forca.md` e mais o que ele decidiu na mesma conversa. O trabalho que elas pedem está em `../tmp/arquiteto/bestiario/levantamento-novo.md` e `../tmp/arquiteto/bestiario/enguia-do-entremeio.md`, fora do repositório. Nada disso foi para `src/`. A recalibração do 0,7 do réptil e das serpentes espera a aprovação das 30 fichas; os lotes 1, 2, 3 e 5 seguem parados.

### D-154 · Porte pela R2 sem cauda, com o peso e a área exatos [tags: bestiario, criatura, porte, area, massa, r2, cauda, d-148, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Porte: regra R2 sem cauda. O peso e a área exatos, sem passar pelas faixas antes."
- Origem: mensagem do autor de 11/10/2026, resposta à questão 1 de `porte-area-forca.md`.
- Estado: a implementar (B20). Completa a D-148 (que deixou a regra em aberto entre R1 e R2). A R1, recomendada pelo Arquiteto, não entrou. A cauda grossa conta na área pela D-155. **Estendida pela D-166 (12/10/2026):** a escala ganha o Minúsculo embaixo.

### D-155 · Cauda fina não conta, cauda grossa conta; o JSON ganha um grupo de dados de pesquisa [tags: bestiario, criatura, porte, area, cauda, esquema, pesquisa, json, d-148, d-154, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "A cauda fina não conta; a cauda grossa, que é parte do corpo (crocodilo, dinossauros, mosassauro), conta. O Bestiarista marca na ficha qual é o caso, mas não precisa mostrar para o usuário, fica só no json." O JSON passa a ter um grupo de dados de pesquisa (que fica só no arquivo), separado do que a ficha mostra.
- Origem: mensagem do autor de 11/10/2026.
- Estado: a implementar (B20). Muda a leitura do Arquiteto na D-148 ("a área do corpo sem a cauda"): a cauda grossa entra.

### D-156 · O troll pesa cerca de 350 kg, e fica Grande [tags: bestiario, criatura, troll, massa, porte, extrapolacao, d-133, d-148, d-154]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Troll: a massa de 200 kg em mon-trol.json está baixa para 3 m de altura. Escalando um humano de 1,75 m e 70 kg pelo cubo da altura, dá cerca de 350 kg. Corrija com fonte ou com essa conta marcada [extrapolação]. Com isso ele fica Grande, como o autor definiu."
- Origem: mensagem do autor de 11/10/2026, sobre o achado da D-148.
- Estado: a implementar (`src/data/bestiario/mon-trol.json`, com o ok do autor). Conta conferida: 70 × (3 ÷ 1,75)³ = 353 kg.

### D-157 · Vigor é resistência e fôlego, e não tem a ver com o peso; a régua de Vigor por massa sai [tags: bestiario, criatura, animal, vigor, folego, resistencia, especialidade, massa, d-134, d-143, d-144, d-145, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Vigor é tanto resistência quanto fôlego. Um cavalo, boi, lobo não corre mais tempo do que um humano. Se um cavalo tem mais resistência a veneno do que um humano, nós consertamos isso com Resistência e Especialidade (Venenos/Doenças/Fôlego/etc). A Especialidade vai de 0 a 3, e pode haver várias Especialidades para uma Habilidade ou Habilidade secundária." E: "Um animal com Força 4 pode ter um Vigor extraordinário, acima de 6 (resistência, fôlego, suportar feridas, vida, esforço prolongado, temperaturas extremas). Então não tem a ver com peso." A regra proposta pelo Arquiteto, "Vigor = resistência + 1 a cada vez que a massa dobra acima de 220 kg", sai.
- Origem: mensagem do autor de 11/10/2026, resposta à questão 2 de `porte-area-forca.md`.
- Estado: a implementar (B20).
  - **Substitui em parte a D-134** ("nos animais, pesa mais a resistência do corpo (...) e menos o fôlego"): o fôlego volta a pesar no Vigor, e a resistência específica vai para a Habilidade Resistência com Especialidade.
  - **Substitui a régua de Vigor proposta na D-143 e na D-144.** Leitura do Arquiteto, vetável: os alvos do autor na D-144 (estegossauro perto de 7 ou 8, braquiossauro com pelo menos 10) podem ficar como encaixe, e não como conta. Está em questão ao autor (`../tmp/arquiteto/bestiario/levantamento-novo.md`, questão 4). **Respondida pela D-164 (12/10/2026):** a leitura do Arquiteto (os gigantes em 4) não entrou; a D-157 e a D-143 valem juntas, e o gigante tem Vigor alto justificado caso a caso. **Lida pela D-176 (13/10/2026):** a D-143 vem primeiro; esta decisão só diz que o Vigor não sai de fórmula de peso e que um bicho pequeno também pode ter Vigor alto, e não segura o Vigor de um bicho grande no nível de um pequeno.

### D-158 · Força e Vigor se encaixam na criatura, extrapolando; a régua de Força fica só como conferência [tags: bestiario, criatura, animal, forca, vigor, extrapolacao, outros-rpgs, comparacao, d-143, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "O certo é encaixar os atributos nas criaturas, não o oposto. O certo é extrapolar (especialmente depois de atributo 6) os valores para ver o que seria condizente com a criatura. Para essa comparação temos dados reais de animais e também outros RPGs para pesquisar." A régua de Força proposta pelo Arquiteto (+1 a cada vez que a massa dobra) também sai como regra; pode ficar só como conferência. Outros RPGs entram só como comparação de escala: não se copia ficha, nome nem habilidade.
- Origem: mensagem do autor de 11/10/2026, resposta à questão 2 de `porte-area-forca.md`.
- Estado: a implementar (B20). Substitui a régua de Força proposta na D-143 (a D-143 fica de pé no resto: Força e Vigor passam de 6 pela física). A Força 15 proposta para o braquiossauro sai junto com a régua; o número volta a sair do encaixe.

### D-159 · A tabela de levantamento muda para todos: P = 1,3154 × FAH^1,8464, mais o bônus do corpo [tags: forca, fah, levantamento, peso, carga, arremesso, halterofilismo, musculatura, corpo, quadrado-cubo, regras-json, atlas, agarrao-do-urso, d-117, d-123, d-146, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "A tabela de levantamento muda para todos (personagens e criaturas). A extensão 'P = 6,745 × FAH^1,355' que você propôs NÃO vale mais.
  - Tabela nova: P = 1,3154 × FAH^1,8464. Começa em 10 kg na FAH 3 e dá 465 kg na FAH 24. Valores: FAH 3: 10; 6: 36; 9: 76; 12: 129; 15: 195; 18: 273; 21: 363; 24: 465; 30: 702; 36: 983; 40: 1.194; 48: 1.672 (confira a conta).
  - A FAH continua: Força × 3 + Halterofilismo + Musculatura (a Musculatura é só de criaturas).
  - Bônus do corpo, somado ao P: bônus = 2 × massa^(2/3), em kg, para TODAS as criaturas e personagens, usando o peso do corpo que já está na ficha. Exemplos: 30 kg dá cerca de +19; 70 kg, +34; 100 kg, +43; 500 kg, +125; 4 t, +500; 40 t, +2.340. É a lei do quadrado e do cubo: quanto maior o corpo, menor a fração do próprio peso.
  - O humano de 70 kg com Força 6 e Halterofilismo 6 fica em cerca de 500 kg, como hoje.
  - O bônus soma no P antes das divisões: metade acima da cabeça, um quarto no arremesso, e tudo que deriva dele (empurrar, arrastar, virar).
  - Humanoides erguem. Quadrúpedes só arrastam e puxam; o 'Peso erguido' da ficha deles já é isso.
  - Acima do limite do próprio porte, só com Proeza. Os Caminhos já separam isso: Atlas (erguer, arremessar, arrancar) e Agarrão do Urso (agarrar, imobilizar)."
- Origem: mensagem do autor de 11/10/2026, resposta à questão 4 de `porte-area-forca.md` (a extensão da FAH).
- Estado: a implementar, com rebalanceamento da carga e do equipamento pedido pelo autor (`../tmp/arquiteto/bestiario/levantamento-novo.md`). `regras.json` não foi tocado. **Substituída em parte pela D-180 (21/10/2026), ponto 11 (nas fichas de criatura):** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão. **Substituída pela D-184 (22/10/2026), para personagens e criaturas:** uma fórmula só, a da R15; a tabela por FAH e o bônus do corpo saem.
  - **Substitui** a tabela `forca.levantamento` de hoje (FAH 3 = 30 kg até FAH 40 = 1.000 kg) e a extensão proposta na D-146.
  - Conta conferida pelo Arquiteto: os doze valores do autor batem com a fórmula, arredondados ao quilo. No bônus do corpo, 500 kg dá 126 e 4 t dá 504 (o autor escreveu "cerca de" 125 e 500); o humano de Força 6 e Halterofilismo 6 dá 465 + 34 = 499 kg.
  - **Contra decisões registradas, questão ao autor no relatório:** o fator 0,5 do halfling e do gnomo (D-123) e os multiplicadores de peso por faixa de massa (D-115, D-120, D-132) também medem o tamanho do corpo, e o bônus do corpo passa a medir o mesmo.
  - **Completada pela D-162 (12/10/2026):** o P leva o fator de corpo leve abaixo de 80 kg. A metade da D-123 está respondida; a dos multiplicadores por massa está em questão (`../tmp/arquiteto/bestiario/d162-analise.md`, questão 3). Duas frases desta decisão deixam de valer com a D-162:
    - o humano de 70 kg com Força 6 e Halterofilismo 6 dá 456 kg, e só o de 80 kg dá cerca de 500 (questão 1 do mesmo relatório);
    - o halfling de 30 kg e Força 3 dá cerca de 50 kg, e não 95.

### D-160 · Quadrúpede: Carga e Peso erguido na ficha, com rótulo [tags: bestiario, criatura, quadrupede, carga, peso-erguido, arrastar, d-118, d-122, d-146, d-159, b20]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "Carga e peso erguido no quadrúpede: os dois na ficha, com rótulo. 'Carga' é o que ele leva andando; 'Peso erguido' é o que arrasta, empurra ou vira. Atualize o texto da D-118."
- Origem: mensagem do autor de 11/10/2026, resposta à questão 3 de `porte-area-forca.md`.
- Estado: a implementar (B20). **Substitui em parte a D-118**, que passa a se ler assim: o quadrúpede tem dois números na ficha. A "Carga" é a capacidade de carga, especificada animal por animal a partir do dado real (D-122). O "Peso erguido" sai da FAH com o bônus do corpo (D-159) e é o que ele arrasta, empurra ou vira. O resto da D-118 fica: sem multiplicador de anatomia, e a fração da Força quando ergue com a boca é do Mestre.

### D-161 · No lugar da besta deslocadora, a Enguia-do-Entremeio [tags: bestiario, criatura, criatura-nova, enguia-do-entremeio, besta-deslocadora, plano, d-153]
- Data: 2026-10-11
- Decisão (autor, 11/10/2026): "A criatura no lugar da besta deslocadora: Enguia-do-Entremeio, que abre poças de breu."
- Origem: mensagem do autor de 11/10/2026, resposta à questão 5 de `porte-area-forca.md`.
- Estado: ficha proposta em rascunho (`../tmp/arquiteto/bestiario/enguia-do-entremeio.md`). A marca `outroRpg` dos quatro arquivos foi descartada sem commit. A retirada da besta e a entrada da Enguia em `src/` só com o ok do autor. **Parada pela D-168 (12/10/2026)** até o fim do bestiário; o id antigo passa a apontar para a Enguia.

## O fator de corpo leve (12/10/2026)

### D-162 · O peso erguido leva o fator de corpo leve abaixo de 80 kg; o 0,5 do halfling e do gnomo sai [tags: forca, fah, levantamento, peso, peso-erguido, corpo, massa, halfling, gnomo, racas, quadrado-cubo, d-123, d-143, d-159, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "vamos fechar dessa maneira mesmo, com duas fórmulas se encontrando".
  - P = (1,3154 × FAH^1,8464 + 2 × massa^(2/3)) × fator de corpo leve.
  - FAH = Força × 3 + Halterofilismo + Musculatura (a Musculatura só em criaturas).
  - 2 × massa^(2/3) é o bônus do corpo da D-159, com a massa em kg.
  - Fator de corpo leve = (massa ÷ 80)^(2/3) quando a massa é menor que 80 kg; 1 de 80 kg para cima.
  - Acima de 80 kg é a D-159 sem mudança: a Força alta dos grandes carrega o tamanho (D-143). Abaixo de 80 kg, o fator freia a criatura leve com Força alta.
  - O fator de corpo leve substitui o fator 0,5 da D-123 ("o peso erguido leva fator 0,5"). Para um halfling de cerca de 30 kg ele dá cerca de 0,52.
- Origem: mensagem do autor de 12/10/2026, depois do relatório `../tmp/arquiteto/bestiario/levantamento-novo.md`.
- Estado: a implementar (B20). Análise em `../tmp/arquiteto/bestiario/d162-analise.md`, com cinco questões ao autor; nada em `src/`. **Substituída em parte pela D-180 (21/10/2026), ponto 11 (nas fichas de criatura):** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão. **Substituída pela D-184 (22/10/2026), para personagens e criaturas:** uma fórmula só, a da R15, que mede o corpo pela curva da massa no lugar do fator de corpo leve.
  - Conta conferida pelo Arquiteto: os onze valores do autor batem, arredondados ao quilo (80 kg com Força 6 dá 310,6; 200 kg, 341,8).
  - **Substitui** a D-123 no peso; a velocidade da D-123 fica.
  - **Completa** a D-159.
  - **Passou para outra frente (12/10/2026):** "A regra de peso erguido (a D-162 e as suas cinco perguntas sobre ela) passou para outra frente, com a Veterana." O P das fichas fica pela D-162, marcado como provisório, e as Forças encaixadas por feito de levantar ou arrastar também. Nada disso vai para o site antes de a fórmula fechar. A questão 4 do relatório (o kit do Pequeno) parece respondida pela D-165; fica para a outra frente confirmar.

## Gigantes, Minúsculo, Força 0 e a Enguia parada (12/10/2026)

As D-163 a D-168 respondem às questões 3 e 4 de `../tmp/arquiteto/bestiario/levantamento-novo.md` e trazem o resto do que o autor decidiu na mesma mensagem. A passada nas 30 fichas está em `../tmp/arquiteto/bestiario/passada-30.md`, e o pacote dos Bestiaristas em `bestiaristas-esquema.md` e `bestiaristas-escala.md` (mesma pasta). Nada foi para `src/`; os lotes 1, 2, 3 e 5 seguem parados até o autor aprovar a passada e o pacote.

### D-163 · A Força dos gigantes sem feito medido: comparação com o mamute, conferida no Pathfinder [tags: bestiario, criatura, forca, gigante, mamute, pathfinder, extrapolacao, comparacao, d-143, d-158, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Cada gigante recebe a Força por comparação com o mamute, ajustada pelo corpo dele, conferida com a escala do Pathfinder (que dá braquiossauro perto de 20, tiranossauro 17, estegossauro, anquilossauro e tricerátops 14 a 15). O Arquiteto justifica cada um numa linha." A opção do Arquiteto, "todos sobem 5", não foi aceita: "é uma regra tirada de um exemplo só".
- Origem: mensagem do autor de 12/10/2026, resposta à questão 3 de `levantamento-novo.md`.
- Estado: aprovada como base pela D-172 (12/10/2026): estegossauro, anquilossauro e tricerátops 15, mosassauro 16, tiranossauro 17, braquiossauro 20. A Força 18 do mamute vem de um feito de arrasto e é provisória (D-162); se ela mudar, a comparação dos seis se refaz. **Substituída em parte pela D-180 (21/10/2026), ponto 12:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-164 · O Vigor dos gigantes: alto, justificado caso a caso [tags: bestiario, criatura, vigor, gigante, ferida-curada, longevidade, folego, tigre, d-143, d-144, d-157, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Os gigantes recebem Vigor alto justificado caso a caso pela D-143 (ferida curada, vida longa, fôlego): anquilossauro, tricerátops e tiranossauro perto de 8, mosassauro 7, mamute 6, estegossauro 8, braquiossauro 10. O tigre fica em 4 porque não é gigante." A recomendação do Arquiteto (os gigantes em 4) "leu só a D-157 ('não tem a ver com peso') e ignorou a D-143 ('Criaturas grandes têm mais Força e Vigor'). As duas valem juntas: o Vigor não sai de fórmula de peso, mas o gigante costuma ter Vigor alto, justificado caso a caso."
- Origem: mensagem do autor de 12/10/2026, resposta à questão 4 de `levantamento-novo.md`.
- Estado: aprovada como base pela D-172 (12/10/2026), com uma linha de justificativa por animal. Responde à leitura vetável que o Arquiteto anotou na D-157 e confirma os alvos da D-144. **Substituída em parte pela D-180 (21/10/2026), ponto 13:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-165 · As faixas de carga e o equipamento ficam como estão [tags: carga, equipamento, armadura, faixas, levantamento, d-159]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "As faixas de carga e o equipamento ficam como estão."
- Origem: mensagem do autor de 12/10/2026, resposta à questão 1 de `levantamento-novo.md`.
- Estado: nada a fazer (é a opção a) da questão 1).

### D-166 · O Minúsculo, abaixo do Miúdo [tags: bestiario, criatura, porte, minusculo, miudo, r2, acerto, d-077, d-148, d-154, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Criar o Minúsculo, abaixo do Miúdo: rato, aranha, morcego pequeno e pardal no Minúsculo; gato, coelho, galinha e raposa no Miúdo." O corte se calibra pela R2, com essas referências. O acerto segue a D-077 (no corpo a corpo, só o menor ganha +3 por categoria), então o Minúsculo ganha +9 contra um Médio.
- Origem: mensagem do autor de 12/10/2026.
- Estado: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico do estado, como estava antes: a implementar (B20). Calibração em `passada-30.md` §2.2: o Minúsculo começa em 0,0625 kg e 0,019 m². A raposa só fica Miúda subindo o corte de massa do Pequeno, na R2, de 4 para 8 kg; isso separa a escala da R2 da faixa de massa do PV, e está em questão ao autor (questão 1). O identificador `minusculo` já é o do Miúdo no código (`calc.ts`, `regras.json`): a categoria nova precisa de outro, na rodada de código. **Respondida pela D-171 (12/10/2026):** o corte fica em 4 kg, e a raposa fica Miúda por encaixe, com nota. **Em implementação desde 21/10/2026** pelo item 13 do complemento 2 da D-179 (o oitavo porte no esquema, no `regras.json`, no `calc.ts`, na mesa e no livro), na branch `bestiario-publicacao`; vai ao ar com o ok final do autor.

### D-167 · Força 0 para os bichos menores que Pequeno, e alguns Pequenos [tags: bestiario, criatura, forca, forca-zero, atributos, miudo, minusculo, dano, agarrao, d-106, d-115, d-158, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "A Força 0 vale para todo bicho menor que Pequeno, e até alguns Pequenos." O critério segue a D-158 ("O certo é encaixar os atributos nas criaturas"): Força 0 quando a força do bicho não fere nem segura nada que importe a um humano. Personagem jogável tem Força mínima 1 (o halfling e o gnomo ficam de fora). Pela D-115 ("Força 4 bate como Força 4 em qualquer criatura"), a Força 0 também zera o dano de Força da mordida e do agarrão.
- Origem: mensagem do autor de 12/10/2026.
- Estado: a implementar (B20). Na passada, o rato do enxame e a jararaca vão a Força 0; a águia não (a garra fere). **Substitui em parte a D-106 b)** ("Nenhum Atributo fica em 0 (...) O 0 fica para quem não tem a faculdade"), que segue valendo para os outros Atributos. A ficha de jogador já não deixa a raça baixar o piso (`ficha-engine.ts`, `pisoRacialAttr`). O livro diz "Nenhum Atributo chega a 0 num personagem vivo e desperto" (`atributos.md`:18); precisa de uma frase para os bichos na rodada de texto. **Substituída em parte pela D-180 (21/10/2026), ponto 3:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-168 · A Enguia-do-Entremeio fica parada até o fim do bestiário; o id da besta passa a apontar para ela [tags: bestiario, criatura, enguia-do-entremeio, besta-deslocadora, id, mesa, d-161]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "A Enguia-do-Entremeio fica parada até o fim do bestiário, junto com a retirada da besta deslocadora. Quando for retirada, o id antigo passa a apontar para a Enguia, para não quebrar as mesas salvas."
- Origem: mensagem do autor de 12/10/2026.
- Estado: parada. Quando entrar, o id `mon-besta-deslocadora` aponta para a Enguia. Está a conferir na rodada de código como a mesa salva guarda a criatura: se guarda só o id, basta um apelido no código; se guarda uma cópia da ficha, o Arquiteto para e avisa antes de mexer, porque aí o caminho passa pelo banco.

## Adiamentos, a raposa e os Bestiaristas liberados (12/10/2026)

As D-169 a D-174 respondem às quatro questões de `../tmp/arquiteto/bestiario/passada-30.md` (a 1 pela D-171; a 2, a 3 e a 4 ficam adiadas pela D-169 e pela D-170) e liberam o trabalho dos lotes. Com elas, a passada nas 30 está aprovada como base das fichas novas, em rascunho; nada vai para `src/` nem para o site antes da D-173.

### D-169 · As faixas de PV dos minúsculos e o peso erguido ficam adiados [tags: bestiario, criatura, pv, faixa-de-massa, minusculo, rato, peso-erguido, d-132, d-141, d-162, d-166, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Faixas de peso de vida (criaturas minúsculas tipo rato) e peso erguido: ficam ADIADAS. Não mexer agora. O autor vai decidir depois. O rato de ~300g continua caindo na faixa atual até lá."
- Origem: mensagem do autor de 12/10/2026, resposta à questão 4 de `passada-30.md`.
- Estado: adiada. O Minúsculo fica na Faixa 1 da D-132 (15 + Vigor): o rato do enxame com 19 PV e a jararaca com 17, marcados **[provisório]** com nota de observação na ficha. A Faixa 0 proposta (5 + Vigor abaixo de 1 kg) não entrou. O P segue pela D-162, provisório, com a outra frente. **Substituída em parte pela D-180 (21/10/2026), ponto 9 e 11:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-170 · A velocidade fica para o fim, depois do peso erguido [tags: bestiario, criatura, velocidade, deslocamento, terra, nado, serpente, reptil, mosassauro, minusculo, d-119, d-124, d-136, d-158, d-164, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Velocidade (terra, nado, serpentes, mosassauro, fator do réptil): ADIADA para o fim, depois do peso erguido. O que estiver estranho, só anotar como observação, não corrigir."
- Origem: mensagem do autor de 12/10/2026, resposta às questões 2 e 3 de `passada-30.md`.
- Estado: adiada. Nas fichas, a velocidade sai pela fórmula de hoje (D-119, D-124, D-136) e fica **[provisório]**. O que a passada achou entra como observação, sem correção:
  - o fator do réptil de corpo baixo (0,7 dá o crocodilo acima dos 14 km/h medidos);
  - a serpente com o porte (a jiboia anda 2,3 vezes a jararaca com o 0,4 de hoje no Minúsculo, e andaria quase cinco vezes com o 0,2 proposto; as duas andam parecido no real);
  - o nado do mosassauro com Vigor 7 (25 km/h, contra 14 a 18 do bote estimado);
  - o multiplicador do Minúsculo, que não existe hoje (o 0,2 calibrado no rato fica como proposta);
  - o Miúdo sem âncora de velocidade, desde que o rato saiu para o Minúsculo.
  A provisória do Minúsculo, pela D-174: usa o multiplicador do Miúdo (0,4) até a velocidade ser revista.

### D-171 · A raposa fica Miúda; o corte de massa do Pequeno fica em 4 kg [tags: bestiario, criatura, porte, raposa, miudo, pequeno, r2, corte, d-141, d-154, d-166, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Raposa: continua no porte atual (Miúda). NÃO subir o corte de peso de 4 para 8 kg, porque isso poderia reclassificar outras criaturas ainda não vistas (ex.: cachorro de 7 kg). Deixar como observação futura, para revisar quando olharmos de novo as criaturas pequenas."
- Origem: mensagem do autor de 12/10/2026, resposta à questão 1 de `passada-30.md`.
- Estado: a implementar (B20). A escala da R2 fica com o corte em 4 kg, como as faixas de massa (D-141). Conferido pelo Arquiteto: com o corte em 4 kg, nenhum dos 30 muda de porte. **Decisão provisória do Arquiteto, pela D-174:** a R2 com o corte em 4 kg dá a raposa de 6 kg Pequena; ela fica Miúda por encaixe (D-158 e a referência da D-166), com a nota de observação na ficha dizendo que a conta dá Pequeno. Os outros bichos de 4 a 8 kg ficam com o porte da conta, e a ficha que cair perto da borda diz.

### D-172 · Os Bestiaristas estão liberados para os 62 que faltam, em rascunho [tags: bestiario, criatura, bestiaristas, lotes, rascunho, fichas, provisorio, d-128, d-138, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Bestiaristas: LIBERADOS para produzir as fichas dos ~62 animais restantes em rascunho, usando as 30 fichas de referência aprovadas como base. Peso e velocidade entram como campos provisórios, para não travar."
- Origem: mensagem do autor de 12/10/2026.
- Estado: liberada. Levanta a parada dos lotes 1, 2, 3 e 5 (mensagem do autor de 12/10/2026, seção acima). A base é a passada (`passada-30.md`), o esquema (`bestiaristas-esquema.md`) e a escala (`bestiaristas-escala.md`), com a D-169 a D-171 aplicadas. O peso (carga e P) e a velocidade entram marcados **[provisório]**. Os lotes que esperam anatomia nova (6, 8, 9 e os anfíbios do 7) ou o voo (o lote 4 e os alados): leitura do Arquiteto, vetável, pela D-174, a anatomia entra provisória, com nota, em vez de esperar a proposta ao autor que o plano previa (`plano-proximos.md` §3). A velocidade dessas anatomias já é provisória pela D-170. **Substituída em parte pela D-180 (21/10/2026), ponto 12 (o mamute 18):** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-173 · Nada vai ao ar antes de todas as fichas e do código [tags: bestiario, criatura, publicacao, site, deploy, src, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Publicação: segurar TUDO. Só publicar no site quando todas as fichas estiverem prontas E o código atualizado. Nada vai ao ar antes."
- Origem: mensagem do autor de 12/10/2026.
- Estado: **substituída pela D-179** (21/10/2026): publicar agora o que já está decidido, com o ok final do autor antes de ir ao ar. Até a D-179, como todo push no `main` publica (deploy automático), nenhuma ficha nova e nenhuma mudança de regra do bestiário entrava em `src/`. Os rascunhos ficam em `../tmp/arquiteto/bestiario/`.

### D-174 · Na dúvida, decisão provisória com nota de observação [tags: bestiario, metodo, provisorio, observacao, veterana, arquiteto, d-087]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Regra geral: sempre que houver dúvida em qualquer ponto, você (Arquiteto) ou a Veterana tomam a decisão provisória E deixam uma NOTA DE OBSERVAÇÃO na ficha ou no registro, para ser relida na hora de implementar no site."
- Origem: mensagem do autor de 12/10/2026.
- Estado: vale. Completa a D-087: a dúvida que passa pelos três filtros não trava o trabalho; recebe a decisão provisória e a nota, e a nota se relê antes de a ficha ir para o site (D-173). Leitura do Arquiteto: a contradição real com decisão registrada continua indo ao autor, como manda a regra do registro; a decisão provisória serve para não parar enquanto ele não responde.

### D-175 · As 30 recebem a passada primeiro; depois os nove lotes de uma vez, com anatomia provisória [tags: bestiario, criatura, bestiaristas, lotes, anatomia, voo, provisorio, observacao, d-172, d-174, b20]
- Data: 2026-10-12
- Decisão (autor, 12/10/2026): "Opção (a) aprovada, com um ajuste: solte TODOS os lotes de uma vez. 1. Primeiro aplique a passada nas 30 fichas de referência (em rascunho, com as notas de observação), para a base ficar correta. 2. Depois solte os Bestiaristas em todos os nove lotes (os 62 animais restantes). 3. Os lotes com anatomia nova ou que dependem do voo entram com a anatomia provisória e uma nota de observação, como você sugeriu. 4. Mantido: peso e velocidade como campos provisórios; nada vai ao ar; toda dúvida vira nota de observação."
- Origem: mensagem do autor de 12/10/2026, resposta à pergunta do Arquiteto sobre como soltar os Bestiaristas.
- Estado: feita em rascunho (13/10/2026): as 92 fichas (as 30 e os 62) batem com a conta, a moreia, a lula e o polvo gigantes foram refeitos pela D-105, e a pesquisa foi refeita pelos números de porte, Força e Vigor. Sete questões ao autor em `../tmp/arquiteto/bestiario/relatorio-leva-62.md` (os três atrozes sem espécie real contra a D-098, a Força do leopardo, o Vigor fora da lista da D-164, o que conta na área, os portes que mudam no ar e o pônei, o Cão de Montaria, e o feito do animal real no gigante). **Confirma a leitura do Arquiteto na D-172** (a anatomia provisória com nota), que deixa de ser vetável. Os fatores das anatomias novas são fixados pelo Arquiteto numa tabela só, para os 62 ficarem na mesma escala (D-174).

## O tamanho manda primeiro: a versão maior tem mais Força e Vigor (13/10/2026)

As D-176 a D-178 respondem às questões 1, 2 e 3a de `../tmp/arquiteto/bestiario/relatorio-leva-62.md`. A 3b e as questões 4 a 7 seguem com o autor.

### D-176 · Criaturas maiores costumam ter mais Força e Vigor; a versão maior de um animal tem mais que ele [tags: bestiario, criatura, forca, vigor, gigante, atroz, porte, massa, d-105, d-143, d-157, d-164, b20]
- Data: 2026-10-13
- Decisão (autor, 13/10/2026): "A primeira regra deve ser 'Criaturas maiores costumam ter mais Força e Vigor'. Especialmente se uma criatura é uma versão maior da outra. Então se um gato tem Vigor X, um gato gigante tem que ter Vigor maior do que X." A leitura certa das duas decisões juntas: a D-143 ("Criaturas grandes têm mais Força e Vigor") vem primeiro; a D-157 só quer dizer que o Vigor não sai de uma fórmula de peso, e que um bicho pequeno também pode ter Vigor alto. Ela não serve para segurar o Vigor de um bicho grande no nível de um pequeno.
- Origem: mensagem do autor de 13/10/2026, resposta à questão 3a do relatório da leva ("correção de leitura": o Arquiteto vinha usando a D-157 em casos que têm a ver com o peso).
- Estado: aplicada em rascunho em 13/10/2026 nas 21 versões maiores e no leopardo (D-178); a tabela dos pares está em `../tmp/arquiteto/bestiario/pares-d176.md`. A implementar no site (B20). Vale para todos os gigantes da D-105, os atrozes e qualquer outra versão maior de um animal com ficha: a versão maior tem Força e Vigor maiores que os do animal de base, cada um com uma linha de justificativa, e uma tabela compara os pares. A Força dessas fichas segue provisória enquanto a fórmula do peso erguido não fecha (D-169). **Decisão provisória do Arquiteto (D-174), sobre quanto sobe o Vigor:** +1 a cada dois portes acima do animal de base, arredondado para cima, no mínimo +1; a ficha diz a conta. **Corrige a leitura** que o Arquiteto anotou na D-157 e pôs no pedido dos lotes ("Vigor alto só no gigante real"). **Substituída em parte pela D-180 (21/10/2026), ponto 14 e 15:** nas fichas de criatura vale o texto mais novo do autor, citado lá ao lado do texto desta decisão.

### D-177 · Os três atrozes sem espécie real ficam como estão, provisórios [tags: bestiario, criatura, atroz, carcaju, morcego, rato, provisorio, d-098, d-105, d-174, b20]
- Data: 2026-10-13
- Decisão (autor, 13/10/2026): "As fichas do carcaju atroz, do morcego atroz e do rato atroz ficam como estão, marcadas como provisórias. Quando chegar a vez das versões atrozes, elas são revistas. Nota de observação nas três."
- Origem: mensagem do autor de 13/10/2026, resposta à questão 1 do relatório da leva.
- Estado: a implementar (B20). Convive com a D-098 ("Ficam para depois só os atroz sem espécie real (Morcego, Rato e Carcaju Atroz)"): as fichas existem, provisórias, e a revisão delas fica para a vez dos atrozes. A D-176 vale para elas (Força e Vigor acima do animal de base).

### D-178 · O leopardo tem Força 5, por comparação [tags: bestiario, criatura, leopardo, forca, felino, comparacao, d-118, d-158, d-159, b20]
- Data: 2026-10-13
- Decisão (autor, 13/10/2026): "Força 5. O leopardo de 60 kg fica acima da hiena e do lobo-terrível (Força 4) e igual ao javali. Justifique por comparação, como um felino que sobe em árvore carregando presa; o içar com a boca não é a base do número (D-159 e D-118). Recalcule a mordida e os campos provisórios que dependem da Força."
- Origem: mensagem do autor de 13/10/2026, resposta à questão 2 do relatório da leva (nenhuma das três opções do Arquiteto).
- Estado: a implementar (B20). A marca [provisório] por feito sai do leopardo; a Força segue provisória como a de todos (D-169).

## Publicar agora o que já está decidido (21/10/2026)

### D-179 · O bestiário vai ao ar com o que já está decidido; substitui a D-173 [tags: bestiario, criatura, publicacao, site, deploy, src, ids, imagens, esqueleto, d-173, b20]
- Data: 2026-10-21
- Decisão (autor, 21/10/2026): "A D-173 («segurar TUDO. Só publicar no site quando todas as fichas estiverem prontas E o código atualizado.») fica substituída: publicar agora o que já está decidido." O que já está decidido, nas palavras do autor:
  - Escopo: "os ids novos das 309 criaturas, as imagens novas no padrão de imagens-padronizadas em todas, as 97 fichas novas e um esqueleto de ficha para cada uma das restantes, com o id definitivo, o nome e o id antigo. O conteúdo antigo dessas continua no ar até a ficha nova de cada uma ficar pronta."
  - Ids: "com o esqueleto, toda criatura ganha o id definitivo agora. Para as 26 com ficha, vale o campo «id antigo do bestiário». mon-deinonychus vira deinonico. Para as 11 sem ficha, proponha o id no esqueleto e me mostre a lista."
  - Id antigo dividido por duas fichas: "herda a criatura que o site mostrava. Confirme pelo texto do site em cada caso (mon-dire-lion-spotted-lion, mon-monitor-lizard, mon-squid). A outra ficha ganha id novo."
  - Regras que as fichas usam e o site não tem, como Disparo: "publicar sem explicação. Não crie página de regras e não mexa no livro nem no habilidades.json."
  - Criatura sem imagem no padrão novo: "nenhuma imagem, para ficar fácil de identificar. Teste se o card e a lista do bestiário continuam íntegros sem imagem."
  - "As imagens que mostram duas criaturas juntas não serão recortadas: serão feitas imagens novas."
- Origem: mensagem do autor de 21/10/2026, resposta às decisões do Arquiteto sobre o levantamento da Executora (`../tmp/executora/levantamento-ids.md`).
- Complemento (autor, 21/10/2026, segunda mensagem do dia; o autor autoriza o registro):
  - 7: "Sem gancho e sem cerca. A Executora trabalha como sempre trabalhou, com as regras de sempre no prompt: nenhuma credencial, não abrir nem ler .env ou chaves, nada no main, sem push, sem merge. Uma regra nova: nenhum teste ou servidor de desenvolvimento pode gravar no banco de verdade. Se algum teste do plano depender do Supabase, ela para e avisa."
  - 8: "Quem não tem imagem no padrão novo entra sem imagem (imagem: null), e a lista vai para a geração de imagens. Publicamos assim, sem esperar as imagens."
  - 9: "O urso-pardo e o urso-cinzento ficam como duas criaturas separadas: mon-urso-pardo vai para urso-pardo, e mon-grizzly-bear vira o esqueleto urso-cinzento, que ganha ficha completa própria no lote dele. Não há mesa ativa no site."
  - 10: "Saem as consultas 1a a 1e, a migração do banco (etapa 11) e a regra da unique (b3). O banco não é tocado. A etapa 3 vira só um redirecionamento do id antigo para o novo, para os links antigos do bestiário (#mon-lobo) não quebrarem."
  - 11: "As imagens do site passam a seguir o padrão de nomes de imagens-padronizadas, sem a parte da qualidade, em webp (exemplo: roc_criatura.webp). O objetivo é identificar a imagem pelo nome na pasta e no site. Mostre na lista 10 exemplos de nome antigo para nome novo antes de converter tudo."
  - 12: "mon-cobra-constritora vira jiboia, e mon-crocodilo vira crocodilo-do-nilo, como nas fichas. mon-lobo-atroz fica lobo-atroz, e a ficha se ajusta a esse id e ao nome Lobo Atroz."
- Complemento 2 (autor, 21/10/2026, terceira mensagem do dia; o autor autoriza o registro; a numeração do autor pula o 17):
  - 13: "O porte Minúsculo entra agora, completo: os oito Alvos no site (Minúsculo, Miúdo, Pequeno, Médio, Grande, Enorme, Imenso, Colossal), no esquema, no regras.json, no calc.ts e na mesa, com o bônus da tabela 3.1 de tmp\veterana\tamanho-regras-final-3.md (Minúsculo "0 / −9", Miúdo "0 / −6", Pequeno "0 / −3" e assim por diante). O texto do livro ganha o Minúsculo na lista e na tabela. O nome "Porte" continua; a troca para "Alvo" espera a decisão sobre os delegados. Se algum número da tabela 3.1 for diferente do que o site usa hoje para os sete portes, aplique a 3.1 e liste cada diferença no relato da etapa, para eu conferir. O tamanho da peça do Minúsculo na mesa e no Grid fica a seu critério, menor que a do Miúdo; diga qual escolheu."
  - 14: "Nomes das imagens no site: <id>_criatura.webp e <id>_pdm.webp, aprovados."
  - 15: "Os 11 ids novos (assombracao, os quatro elemental-...-pequeno, os quatro golem-de-..., naga-guardia, naga-negra) e o urso-cinzento: aprovados."
  - 16: "Quando a criatura tem duas imagens, as duas entram no site (<id>_criatura.webp e <id>_criatura_2.webp). Ao clicar na imagem da criatura, o usuário troca qual imagem ela usa. A escolha fica salva só no navegador dele (localStorage, com try/catch) e vale no card, na mesa e no Grid daquele navegador. Nada vai para o banco."
  - 18: "Exceção: a imagem antiga do roc com o elefante (roc_criatura_2.png) não vai para o site. O roc fica com uma imagem só."
  - 19: "Nesta publicação entram só os oito Alvos. As manobras pela faixa de massa (R13), o alcance pelas dimensões e a velocidade congelada ficam para uma etapa posterior. O site continua fazendo manobra, alcance e velocidade como faz hoje."
  - 20: "Depois do merge, renomeie fichas-v3\lobo-terrivel.md para lobo-atroz.md e tire o ajuste do conversor. Nada disso agora."
- Complemento 3 (autor, mensagem de 22/10/2026, depois da publicação; o autor autoriza o registro; a numeração do autor segue a da D-179):
  - 29 (o parêntese de abertura é do próprio autor, na mensagem dele): "(já era decisão do autor desde o início desta frente: «o editor lendo a pasta imagens-padronizadas»): migre agora o editor das fichas para ler C:\Users\Neves\.codex\generated_images\imagens-padronizadas, com os ids novos. A trava sobre imagens-vinculo.mjs, gera-dados.mjs e imagens-vinculo.json cai para esta migração." Junto, nas palavras do autor: "renomeie fichas-v3\lobo-terrivel.md para lobo-atroz.md, ponha «Lobo Atroz» na célula Nome e corrija o .tsv"; "tire o ajuste do conversor e prove que as 97 fontes saem idênticas byte a byte"; "antes de migrar, leia (pela cópia, só as chaves do editor, e apague a cópia depois) se há alterações minhas guardadas no navegador com ids ou nomes antigos, e leve todas para os ids novos"; "backup antes de tudo; as pastas de imagem de origem continuam só leitura." "A Revisora confere."
  - 31: "atualize o estado da D-077, da D-166 e das D-180 a D-183 para «no ar desde 22/10/2026, merge 0ecdd97e»."
  - Regra de trabalho (item 3 da mesma mensagem): "Quando eu fizer uma pergunta que já tem decisão minha registrada ou no histórico desta frente, não traga de novo: aplique a decisão e cite onde ela está." Vale junto com os três filtros da D-087: o primeiro filtro (o registro) passa a incluir o histórico da frente, e o que ele resolve não vira pergunta.
- Estado do complemento 3: o item 31 foi aplicado em 22/10/2026 pelo Arquiteto (os Estados acima, com o de antes guardado como histórico, e os três Estados de complemento da D-183). O item 29 e o item 20 foram aplicados no mesmo dia; o relato, com as provas, está em `../tmp/arquiteto/bestiario/editor/migracao-padronizadas-2026-10-22.md` (backup em `../tmp/arquiteto/bestiario/backup-migracao-editor-2026-10-22/`). A ficha virou `lobo-atroz.md` com "Lobo Atroz" na célula Nome; a célula `id` e o bloco de conferência passaram a `lobo-atroz` pelo item 12 ("a ficha se ajusta a esse id e ao nome Lobo Atroz"), porque o `confere_etapa2.py` exige o id do bloco igual ao nome do arquivo. Sai do `AJUSTE_FICHA` do conversor a entrada do lobo, e as 97 fontes saem iguais byte a byte (`cmp`) às de antes e às do `main`. As entradas `cao` e `cao-de-guarda` ficam: as duas fichas não foram renomeadas, porque a ordem foi só a do lobo. O navegador do autor tinha 0 alteração dele (0 edição, 0 criatura nova, 0 troca de imagem, 0 recusa) e 312 propostas do Arquiteto pendentes, todas de lotes já aplicados às fichas; uma delas estava no id `lobo-terrivel`. A página migra o navegador uma vez só ao abrir.
- Complemento 4 (autor, segunda mensagem de 22/10/2026, sobre imagens e nomes; o autor autoriza o registro):
  - 32: "Toda imagem de COMPARAÇÃO (um animal ao lado da versão maior dele) entra como segunda imagem das duas criaturas que mostra: <id>_criatura_2.png para cada uma, ou _3 se a criatura já tiver segunda imagem. Vale para as 12 comparações do imagens-a-fazer.md. Toda imagem DUPLA (duas criaturas numa cena, como polvo com lula ou roc com elefante) fica fora do site. Cada criatura que hoje só aparece numa comparação ou numa dupla ganha imagem principal nova própria."
  - 33: "Todas as imagens novas no estilo Hildebrandt, o mesmo do roc novo (estudos-estilo-criaturas\roc_hildebrandt.png)."
  - 34: "Quando duas fichas da mesma espécie têm o mesmo nome, a segunda mostra no card o nome da primeira com "_2" (e "_3" se houver terceira). Ex.: "Urso-pardo" e "Urso-pardo_2". Os ids não mudam. Confira todos os pares e me liste como fica cada nome."
  - Ordem de trabalho, na mesma mensagem: atualizar o `imagens-a-fazer.md`, escrever os prompts das principais novas (`prompts-imagens-bestiario.md`, salvando em `C:\Users\Neves\.codex\generated_images\bestiario-hildebrandt\<id>_criatura.png`) e, só quando o autor avisar que as imagens estão prontas, copiar para `imagens-padronizadas` (nunca mover nem renomear as originais) e preparar uma publicação pequena (as imagens e os nomes `_2` no card), pela Executora, com a conferência da Revisora e o ok do autor antes do merge.
- Estado do complemento 4: a lista e os prompts foram feitos em 22/10/2026 pelo Arquiteto (`../tmp/arquiteto/bestiario/publicacao/imagens-a-fazer.md` e `prompts-imagens-bestiario.md`). São 40 principais novas, e 23 criaturas ganham a comparação como `_2` (o elefante também tem uma `_3`). Os pares da regra 34 são quatro: crocodilo-do-nilo, leão-das-cavernas, lula-de-humboldt e urso-pardo. A primeira de cada par é a principal das fichas. Na lula, a grande é a segunda, como o autor já tinha dito (decisoes-autor-2026-10-19.md §11 e §13), embora tenha herdado o `mon-squid`: a herança decide o id, não qual é a segunda. Ordem corrigida em 22/10/2026 pela conferência 09h da Revisora; a primeira versão deste estado punha a grande como primeira. A cópia das imagens e a publicação pequena esperam o aviso do autor. A decisão 33 tirou do manual a pergunta sobre o estilo (seção 6.6 e tabela da seção 9).
- Estado: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (branch `bestiario-publicacao`, etapas 1 a 6e, com push no mesmo dia). O ok final do autor veio em 22/10: os 47 itens da conferência da prévia (`../tmp/arquiteto/bestiario/publicacao/conferencia-previa.html`) aprovados sem ressalvas. Deploy e Validar verdes no `0ecdd97e`. Conferido pelo Arquiteto no site publicado, num Edge sem cache: 324 cards e nenhum id `mon-`; o link antigo `#mon-lobo` leva ao card `#lobo`; 40 criaturas sem imagem, com o card inteiro, e nenhuma imagem quebrada nas outras 284; o braquiossauro troca de imagem no clique e mantém a escolha ao recarregar; a seção Tamanho de `combate.md` com a tabela nova (só o menor ganha no corpo a corpo, sem teto, os oito tamanhos). O que fica para depois (item 19, o resto da lista da conferência e as imagens a fazer) está em `../tmp/arquiteto/bestiario/proxima-frente.md`. Histórico do estado, como estava antes da publicação: a implementar, com uma condição posta na mesma mensagem: nada vai ao ar sem o ok final do autor. Plano em `../tmp/arquiteto/bestiario/publicacao/plano-publicacao.md`; ids em `ids-definitivos.tsv` e imagens a fazer em `imagens-a-fazer.md`, na mesma pasta. Com o complemento ficam decididos o `mon-grizzly-bear` e o herdeiro do `mon-urso-pardo` (item 9), o nome dos `.webp` (item 11) e os três ids em que a ficha troca um id já em português (item 12); o banco, as consultas 1a a 1e e a regra da `unique(mesa_id, monstro_id)` saem do escopo (item 10). Os 11 ids propostos pelo Arquiteto para as criaturas sem ficha (`assombracao`, os quatro elementais pequenos, os quatro golens, `naga-guardia`, `naga-negra`) foram propostos pelo Arquiteto e **aprovados pelo autor no item 15**, junto com o `urso-cinzento`. O item 12 muda o id da ficha `lobo-terrivel.md` para `lobo-atroz`: a D-106, a D-134 e a D-178 dizem "lobo-terrível" e ficam como foram escritas; a criatura é a mesma. A falta de imagem no padrão novo chega a 40 criaturas (lista em `imagens-a-fazer.md`). **Substitui a D-173.** A D-174 ("a nota se relê antes de a ficha ir para o site (D-173)") continua: a nota se relê antes da publicação. **Com o complemento 2:** o item 13 implementa a D-166 nesta publicação (o oitavo porte no site, no Grid e no livro) e leva ao Grid o bônus da D-077 pela tabela 3.1, que até aqui o Grid não seguia (teto de 4 categorias e simétrico, N22); o resto da tabela de tamanho (R13, alcance pelas dimensões, velocidade congelada) fica para depois (item 19). As imagens `_2` que entram são as do braquiossauro, da ninfa, do estegossauro e do triceratops (item 16; o roc fica fora pelo item 18). A renomeação de `lobo-terrivel.md` é depois do merge (item 20).

- SUBSTITUÍDA EM PARTE em 25/11/2026 pelo carrossel de imagens do bestiário (B28; prompts 056 e 062, respostas 065 a 070 do coordenador): o item 16 (a segunda imagem com `_2` e a troca por clique) vale agora só para a criatura que NÃO está no índice das imagens; a criatura que está nele mostra a `_01` do índice na lista e abre o carrossel ao clicar (a proporção é a da D-376 e a regra de nunca cortar é a D-384). A mesa e o Grid seguem lendo `imagem-escolhida.ts` (D-054, B29).
### D-180 · Nas fichas de criatura vale sempre o texto mais novo do autor; as 24 divergências do manual se fecham assim [tags: bestiario, criatura, fichas, manual, divergencias, delegados, especialidade, bloqueio, esquiva, forca-zero, couraca, pv, peso-erguido, voo, alvo, manobras, disparo, b20]
- Data: 2026-10-21
- Decisão (autor, 21/10/2026): "Divergências do manual (os 24 pontos de divergencias-manual.md): vale sempre o texto mais novo do autor, que é o que as 97 fichas já seguem. Registre uma decisão só que marca cada D antiga como substituída no ponto em que diverge, citando o texto da D e o do arquivo novo. No ponto 17 (teto de +3), vale a leitura que as fichas usam hoje. As decisões delegadas do tamanho-decisoes-3 passam a valer como regra."
- Origem: mensagem do autor de 21/10/2026, resposta a `../tmp/arquiteto/bestiario/publicacao/divergencias-manual.md`. Os arquivos novos citados abaixo estão em `../tmp/arquiteto/bestiario/`: `decisoes-autor-2026-10-19.md` ("decisoes-autor §N") e `tamanho-decisoes-2.md` a `-5.md` ("tamanho-decisoes-N, item M").
- Os pontos, com o texto da decisão antiga e o do arquivo novo, que é o que vale:
  - 1 · Bloqueio. D-099: "todo animal tem Briga, Bloqueio e Esquiva"; D-100: "todos têm algum Bloqueio". Vale decisoes-autor §1: "Bloqueio só para quem tem o reflexo de aparar... Quem só tenta esquivar ou fugir fica com 0". A D-110 ("«Quase não bloqueia» é 1, e não 0") segue para quem apara pouco.
  - 2 · Esquiva. D-099: "todo animal tem ... Esquiva". Vale decisoes-autor §2: "Ficam com 0 os que não costumam desviar (a tartaruga, dinossauros muito grandes)".
  - 3 · Força 0. D-167: "A Força 0 vale para todo bicho menor que Pequeno, e até alguns Pequenos". Vale tamanho-decisoes-5, item 8: "Não é tudo criatura que é menor que o tamanho pequeno que tem força zero". O critério da D-167 (0 "quando a força do bicho não fere nem segura nada que importe a um humano") continua como critério, caso a caso.
  - 4 · Couraça. D-132: "A MASSA decide o peso erguido, a carga, os PV e a couraça"; D-106 e): armadura natural "soma com a couraça do porte". Vale tamanho-decisoes-4, item 4: "Couraça vem só da pele... A D-132 perde a parte da Couraça por faixa"; tamanho-decisoes-5, item 2 (escala de 0 a 12 por comparação); decisoes-autor §16: o nível fica, "IGNORADO no cálculo da Absorção".
  - 5 · Qual adulto é a ficha principal (nenhuma D). Vale decisoes-autor §5: "uma versão um pouco acima da média da espécie, e não o adulto típico", no lugar de tamanho-decisoes-5, item 4 ("A ficha principal é o adulto típico").
  - 6 · A base do gigante escalado (nenhuma D). Vale tamanho-decisoes-5, item 5: "A base é o mesmo adulto típico do item 4", lido como o adulto típico real, que é o que as fichas usam; o §5 não trata da base.
  - 7 · Tamanho do gigante. D-105: "a ficha parte do animal real e escala pelo porte". Vale decisoes-autor §6: "escolhido por criatura, sem mínimo de categorias" (substitui também tamanho-decisoes-5, item 7, "pelo menos 2 categorias de Alvo acima").
  - 8 · Habilidades do gigante. D-105: "o motivo de existirem fica na descrição, não na mecânica". Vale decisoes-autor §11: "o gigante de fantasia mantém as habilidades do monstro publicado, adaptadas ao formato novo".
  - 9 · Tabela de PV. D-132: de "15 + Vigor × 1 (Faixa 1)" até "45 + Vigor × 5"; D-169: as faixas dos minúsculos "ficam ADIADAS". Vale decisoes-autor §9: a tabela de 11 linhas (até 100 g: 1; 100 g a 1 kg: Vigor; ...), que "substitui a faixa 1 e divide a faixa 2" (e substitui também tamanho-decisoes-3, item 21, "Faixa 1 (até 4 kg): PV = 5 + Vigor").
  - 10 · Corte da Faixa 2 de massa. D-141: "Faixa 2 (até 25 kg)". Vale tamanho-decisoes-3, item 22: "O corte de 35 kg substitui o «até 25 kg» da D-141".
  - 11 · Peso erguido. D-159 e D-162: "P = (1,3154 × FAH^1,8464 + 2 × massa^(2/3)) × fator de corpo leve". Vale tamanho-decisoes-3, item 14: "P = max(curva(massa) ; 0,25 × massa) × 1,3^(E − E típica)". A D-159 continua para o personagem e para `regras.json` até a rodada de código; nas fichas de criatura vale o item 14.
  - 12 · Força do mamute. D-163 e D-172: mamute 18. Vale tamanho-decisoes-3, item 9: "Mamute no máximo 14 (substitui o 18 da D-163 e D-172...)".
  - 13 · Vigor dos dinossauros. D-164: "perto de 8", estegossauro 8. Vale decisoes-autor §11: "a D-164 era diretriz, e o estegossauro fica com 10"; §14: "Dinossauros grandes ficam com Vigor 10".
  - 14 · Vigor por portes. D-176 (Estado): "+1 a cada dois portes acima do animal de base, arredondado para cima, no mínimo +1". Vale decisoes-autor §6: "Força e Vigor pela massa final; o resto pelo corpo".
  - 15 · A versão maior. D-176: "se um gato tem Vigor X, um gato gigante tem que ter Vigor maior do que X". Vale para gigante e atroz; na segunda ficha da mesma espécie vale decisoes-autor §11: "a maior (litoral, grande) fica igual ou acima (D-176)".
  - 16 · Fôlego. D-134: "para Especialidade de Atletismo ou texto"; D-142: "fôlego longo indo para a Natação". Vale tamanho-decisoes-3, item 10: "Fôlego, tempo de corrida e de voo e resistência a veneno saem de Vigor + Resistência, e o que vale só em algumas situações vira Especialidade".
  - 17 · Especialidade natural. D-150: o sentido melhor "entra por bônus fixo, Especialidade ou secundária". Vale tamanho-decisoes-4, item 3: "Fica fora do limite do livro", "Teto de +3", "Substitui o «bônus fixo de sentido» da D-150". **O teto de +3 é por Especialidade, e não no total da criatura**: é a leitura que as fichas usam: o polvo e a lula-de-humboldt-grande somam bem mais de +3 em Especialidades naturais, cada uma até +3, e o `confere_etapa2.py` cobra o teto linha a linha (era a sugestão de leitura da Veterana em `tmp/veterana/tamanho-regras-final-3.md` l.251).
  - 18 · Voo. D-136: "As diferenças entre espécies vêm da secundária Voo" (na velocidade). Vale decisoes-autor §11: Natação e Voo valem "nas jogadas (manobrar no ar ou na água), e a velocidade continua congelada"; §18: "a Habilidade de Voo mede manobra". O bônus próprio do voador sobrenatural (D-136) segue.
  - 19 · O que o tamanho decide. D-132: o porte "vem das DIMENSÕES" e decide espaço, alcance, acerto e velocidade; D-148: o porte "(acerto, alcance, velocidade) passa a combinar a massa com a maior área". Vale tamanho-decisoes-3, item 25 ("Nome «Alvo» para a categoria de tamanho pela área") e item 26 ("Alcance do corpo a corpo pelas dimensões... e não pelo Alvo"), com a velocidade congelada (item 23).
  - 20 · Manobras pela massa. D-115: "Força 4 bate como Força 4 em qualquer criatura (dano, limite do Bloqueio, agarrão)". Vale tamanho-decisoes-2, item 1: "a manobra e o Bloqueio usam a massa", +3 por faixa e trava de 2 faixas. O dano continua universal pela Força.
  - 21 · Disparo. C-014: "`disparo` vira entrada em `ataques` (distancia: true)". Vale decisoes-autor §14: Habilidade secundária "Disparo", jogada Vigor + Disparo.
  - 22 · Esforço contínuo (nenhuma D). Vale tamanho-decisoes-5, item 1: "é observação do mundo real, não regra... O campo «Esforço contínuo» sai das fichas", no lugar de tamanho-decisoes-4, item 5.
  - 23 · Aparência medonha. Fechado pela D-181.
  - 24 · Os delegados do tamanho-decisoes-3 (itens 15, 16, 19, 20, 21, 22, 23, 24, 25 e 26) passam a valer como regra, e deixam de ser revisáveis só por serem delegados. Onde um arquivo mais novo trata do mesmo ponto, vale o mais novo: o item 21 (Faixa 1 de PV) cede à tabela de 11 linhas (ponto 9), e o item 19 (custos da massa alta) continua sendo sugestão para a fase de testes, que é o que ele diz.
- Estado: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico do estado, como estava antes: decidida; vale para as fichas de criatura e para o manual (`../tmp/arquiteto/bestiario/manual-fichas-criatura.md`, seção 3, que passa a ter uma fonte só). Cada decisão antiga citada leva no Estado a marca "substituída em parte pela D-180" no ponto em que diverge. **O site não muda por esta decisão:** a publicação do bestiário (D-179, item 19) segue fazendo manobra, alcance e velocidade como hoje, e o nome "Porte" continua no site (D-179, item 13), embora o item 25 ("Alvo") agora seja regra; a troca do nome no site e no livro é rodada à parte, com ordem do autor. **O nome "Alvo" foi substituído pela D-183 (22/10/2026): a categoria se chama "Tamanho".** **Ponto 11 completado pela D-184 (22/10/2026):** a fórmula do item 14 vale também para o personagem, com o Halterofilismo no E (a R15); a frase "A D-159 continua para o personagem" deixa de valer.
- O ponto 4 (o valor do nível de Couraça na Absorção, "sem regra ainda") foi decidido pela D-328 (R49, 05/11/2026): três perfis, Rígida, Couro e Mole.

### D-181 · Aparência de criatura: escala de 0 a 12; o medonho é habilidade especial, e não número [tags: bestiario, criatura, aparencia, medonho, habilidade-especial, sem-regra-ainda, d-107, d-138, b20]
- Data: 2026-10-21
- Decisão (autor, 21/10/2026): "Aparência: a escala vai de 0 a 12 para qualquer criatura. As D-107 e D-138 («de 4 (Feio) a 8 (Atraente)») ficam como faixa típica dos animais, não como limite. Criaturas especialmente medonhas ou feitas para isso (demônios, aberrações e similares) podem ter uma habilidade especial que piora a aparência. Essa habilidade é um efeito (medo, repulsa, não conseguir olhar) e não um número abaixo de 0; entra na ficha como «sem regra ainda», com a descrição do que faz."
- Origem: mensagem do autor de 21/10/2026, resposta ao grupo 7 de `divergencias-manual.md` (ponto 23).
- Estado: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico do estado, como estava antes: decidida; vale para as fichas de criatura. Substitui em parte a D-107 e a D-138 (o "de 4 a 8" deixa de ser limite e vira faixa típica dos animais). A habilidade de aparência medonha não tem mecânica: linha `sem regra ainda:` nas Manobras da ficha, sem número. Desde a D-197, o medonho vai nas Manobras como habilidade especial pelos oito campos (a linha `regra da ficha:`), e não mais como `sem regra ainda:`. **Complementada pela D-205 (23/10/2026):** a Aparência mede a beleza, e o medonho é habilidade especial com efeito.

### D-182 · Nem tudo na ficha precisa ter regra [tags: bestiario, criatura, fichas, sem-regra-ainda, manual, bestiarista, d-087, b20]
- Data: 2026-10-21
- Decisão (autor, 21/10/2026, princípio para o topo do manual): "nem tudo o que vai na ficha precisa ter regra. A ficha registra o que a criatura é e faz; o que não tem regra fica marcado «sem regra ainda» e a regra vem depois. A Bestiarista não inventa regra nem para a ficha por falta dela."
- Origem: mensagem do autor de 21/10/2026.
- Estado: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico do estado, como estava antes: decidida; no topo de `../tmp/arquiteto/bestiario/manual-fichas-criatura.md`. Convive com a D-087 (o caso de borda é do Mestre) e com a D-174 (dúvida que não bloqueia vira decisão provisória com nota): a falta de regra não é dúvida que bloqueia, e não vira pergunta ao autor. **Mudada em parte pela D-197 (22/10/2026)** para as habilidades especiais: a Bestiarista sugere a mecânica inteira, marcada PROVISÓRIO, e o autor revisa no fim.

### D-183 · A categoria de tamanho se chama "Tamanho", e não "Alvo" nem "Porte" [tags: bestiario, criatura, tamanho, porte, alvo, nome, glossario, mesa, d-077, d-166, d-179, d-180, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026): "Não quero «Alvo», quero «Tamanho». Porque é a «Categoria de Tamanho» do alvo. Então é Tamanho: Grande, Médio, Pequeno, Enorme, etc"
- Origem: mensagem do autor de 22/10/2026, resposta à pergunta do Arquiteto sobre a troca de "Porte" por "Alvo" (D-179, item 13).
- Estado: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico do estado, como estava antes: a implementar. Substitui o nome "Alvo" do item 25 do tamanho-decisoes-3 (delegado que a D-180, ponto 24, tornou regra) e o "O nome «Porte» continua" do item 13 da D-179. Só o nome muda: as oito categorias (Minúsculo, Miúdo, Pequeno, Médio, Grande, Enorme, Imenso, Colossal), o que elas decidem e os números ficam. A troca no site, no livro e na mesa é texto visível; as chaves internas dos dados (`porte` nos JSON) não mudam.
- Complemento (autor, 22/10/2026; o autor autoriza o registro; a numeração do autor segue a da D-179):
  - 22: "A troca para «Tamanho» entra nesta publicação, antes do merge, como você começou."
  - 23: "Troque «Alvo» por «Tamanho» na linha da tabela das 97 fichas de fichas-v3, só nessa linha, com backup antes (fichas-v3-antes-tamanho-2026-10-21). Atualize a cópia de tmp\executora\publicacao\fichas-v3 e a do pacote da Bestiarista. O conversor passa a aceitar só «Tamanho». Confira por contagem: 97 linhas trocadas, 0 «Alvo» restante nessa linha, nenhuma outra diferença entre a ficha e o backup."
  - 24: "O rótulo da categoria vira «Tamanho». Os termos compostos com «Porte» que só nomeiam alguma coisa são trocados. Os que descrevem uma regra que o texto novo do autor substituiu (por exemplo, «Couraça de Porte», já que o texto novo diz «Couraça vem só da pele») NÃO são renomeados nem apagados: traga todos numa lista, com o arquivo, o trecho onde aparecem, o texto novo do autor que os substitui e a sua proposta (tirar, reescrever ou manter). Na dúvida entre nome e regra, o termo vai para a lista. Esses termos ficam como estão até eu responder."
- Estado do complemento: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico, como estava antes: o item 23 foi aplicado em 22/10/2026 pelo Arquiteto nas fichas de `../tmp/arquiteto/bestiario/fichas-v3/` (backup em `fichas-v3-antes-tamanho-2026-10-21/`): 97 linhas trocadas, 0 "Alvo" restante nelas, nenhuma outra diferença; as duas cópias foram atualizadas, e o `confere_etapa2.py` passou a ler a linha "Tamanho". A linha "Segundo Alvo" das 97 não foi tocada, porque o item 23 diz "só nessa linha". Os itens 22 e 24 e o conversor estão a implementar na etapa 6c da publicação.
- Complemento 2 (autor, mensagem de 21/10/2026; o autor autoriza o registro), resposta à lista do item 24 (`../tmp/arquiteto/bestiario/publicacao/tamanho-termos-regra.md`):
  - 1: "Termos de regra (tamanho-termos-regra.md, grupos 1 a 4): reescreva o texto agora, pelo texto novo do autor, nesta publicação: Couraça: vem só da pele, pelo nível de 0 a 12; o valor de cada nível na Absorção fica «sem regra ainda» (decisoes-autor §16, D-180 ponto 4). Sai a «Couraça de Porte» do combate.md, da referência da mesa, do glossário e das notas do regras.json. Vida: pela faixa de massa, com a tabela de 11 faixas (decisoes-autor §9). Nas raças o número não muda, só a frase (ex.: «Faixa de massa 3: a Vida é 25 + Vigor × 3»); somem as frases «Porte médio, apesar do tamanho». Bloqueio e manobras: pela massa, com a trava de 2 faixas e +3 por faixa (tamanho-decisoes-2, item 1; D-180 ponto 20). Espaço e alcance no Grid: pelas dimensões (D-147; tamanho-decisoes-3, item 26). Onde não houver número decidido, escreva «sem regra ainda», sem inventar. Em cada seção reescrita, uma linha curta: a mesa ainda faz a conta antiga para as criaturas sem ficha nova (e para as manobras de todas) até o código mudar. O código do motor não muda nesta publicação (decisão 19). Grupo 5 (dano pelo porte dos gigantes, esqueletos): fica como você propôs, até a ficha nova de cada um. Grupo 6 e as cinco frases de ficha do grupo 3 (elasmossauro, megalodonte, mosassauro, orca, tubarao-branco, hienodonte): proposta no editor, como você propôs, trocando «porte» pelo termo certo (massa ou tamanho). Liste no relato cada trecho antigo e o novo, para eu conferir na prévia."
  - 2: "«Segundo Alvo» vira «Segundo Tamanho» nas 97 fichas, com o mesmo procedimento da decisão 23 (backup, cópias da Executora e do pacote, conferência por contagem, nenhuma outra diferença). O conversor e o manual seguem o nome novo."
  - 3: "Confirme o item 2 do prompt anterior: o ids-definitivos.tsv no pacote da Bestiarista, a linha no LEIA-ME e o id definitivo de cada criatura do lote 1. A Bestiarista só abre depois disso."
  - 4: "Quando a Revisora conferir a etapa nova, me mande a lista do que olhar na prévia, incluindo esses textos reescritos e as diferenças da tabela 3.1. O merge só depois do meu ok."
- Estado do complemento 2: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico, como estava antes: o item 2 foi aplicado em 21/10/2026 pelo Arquiteto nas fichas de `../tmp/arquiteto/bestiario/fichas-v3/` (backup em `fichas-v3-antes-segundo-tamanho-2026-10-21/`): 97 linhas trocadas, 0 "Alvo" restante nelas (7 "Alvo" do texto dessas mesmas linhas foram junto, como no item 23), nenhuma outra diferença; as duas cópias são iguais à fonte; o `confere_etapa2.py` dá 0 erros; o manual diz `Segundo Tamanho`. O item 3 foi conferido no mesmo dia. As propostas do item 1 para as seis fichas estão no editor (`gera-proposta-tamanho.mjs`). A reescrita do item 1 e o conversor estão a implementar na etapa 6d da publicação.
- Complemento 3 (autor, mensagem de 22/10/2026; o autor autoriza o registro), resposta à lista da prévia da etapa 6d:
  - 1: "Gnomo: vale o item 18 do tamanho-decisoes-3, de 20 a 30 kg. Corrija o racas.md e o que mais citar o peso do gnomo, e confira que ele fica numa faixa só da tabela de Vida."
  - 2: "As regras do tamanho-decisoes-3 que você pôs a mais no livro (Centelha maior que 0 na regra de Força; manobra sem Margem e sem teto; agarrão contra a trava só solta; Bloqueio só com a trava, sem o +3): ficam, com a marca de provisório no livro, cada uma no lugar onde aparece. Use a mesma marca em todas e me diga qual é."
  - 3: "Aceito a sua escolha de «(de 35 a 220 kg)» no lugar de «Faixa de massa 3» nas raças."
  - 4: "A Executora aplica 1 e 2. A Revisora confere."
  - 5: "Depois disso, monte uma página HTML local com a lista da prévia, para eu conferir no navegador" (`../tmp/arquiteto/bestiario/publicacao/conferencia-previa.html`), com os itens A a D da lista, o gnomo e as quatro regras provisórias, começando pelo item C (a tabela de acerto), cada item com o que olhar, o link da prévia, o antes e o depois, três botões (ok, não, dúvida), um campo de nota e um botão que baixa as respostas num arquivo .md. "O merge só depois de eu mandar o arquivo de respostas com tudo ok."
- Estado do complemento 3: **NO AR desde 22/10/2026, no merge `0ecdd97e`** (decisão 31 do autor, 22/10/2026; a publicação da D-179). Histórico, como estava antes: o item 1 do complemento 2 está aplicado na branch `bestiario-publicacao` (etapa 6d, commits `368acdf7` e `2198357f`; Revisora PROCEDE na 09e). A marca escolhida para o item 2 é «(provisório)», em letra menor (`<small>(provisório)</small>` no capítulo e na referência da mesa; o texto «(provisório)» nas notas do `regras.json`), logo depois da frase de cada regra; é a marca que o `racas.md` já usa no custo de XP. Os itens 1 e 2 estão a implementar na etapa 6e da publicação. O item 18 também dá massas ao halfling (20 a 28 kg) e ao elfo (42 a 65 kg), que o livro escreve 20–35 kg e 40–65 kg; os dois já ficam numa linha só da tabela de Vida (15 a 35 kg e 35 a 220 kg), a mensagem só decidiu o gnomo, e os dois ficam como estão. **Substituído pela D-234** (24/10/2026): as faixas do item 18 valem para as oito raças, e o livro se corrige na troca.
- O "sem regra ainda" do valor de cada nível de Couraça na Absorção (item 1 do lote 1 da Bestiarista) foi substituído pela D-328 (R49, 05/11/2026). A nota da conta antiga da mesa fica no livro até o Grid mudar (N23). **A nota saiu em `c207c972` (06/11/2026):** a conta antiga já não existia no código desde `5da94c0d` (28/10/2026), e nenhuma criatura publicada a leva (prova da Executora em `../tmp/executora/b2/conta-antiga.txt`).

## O lote 1 da Bestiarista: peso erguido, Centelha do zumbi, Inteligência 0, equipamento no card, Bravura e o manual (22/10/2026)

As D-184 a D-190 são as respostas do autor ao lote 1 da Bestiarista (`../tmp/bestiarista-fichas/relato-lote-1.md` e `perguntas-autor.md`) e à proposta do Arquiteto para o manual (`../tmp/arquiteto/bestiario/proposta-manual-lote1-2026-10-22.md`). A numeração do autor (35 a 41) segue a da D-179; ele autoriza o registro de todas. A D-191 (decisão 42) responde à pergunta que sobrou do ajuste do lote 1 (`../tmp/bestiarista-fichas/relato-ajuste-lote-1.md`).

### D-184 · Peso erguido: uma fórmula só para criatura e personagem, a R15 [tags: forca, peso-erguido, levantamento, halterofilismo, musculatura, massa, personagem, criatura, racas, regras-json, ficha, d-146, d-159, d-162, d-180, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; o autor autoriza o registro): "O autor confirmou (22/10): uma fórmula só de peso erguido para criatura e personagem, a da R15 de tmp\veterana\tamanho-regras-final-3.md («DECIDIDO, ainda não registrado»): E = (Força × 3 + Halterofilismo + Musculatura × 3) ÷ 4. Halterofilismo vale 1 por ponto; Musculatura vale 3, como um ponto de Força; Musculatura é só de criatura." Na mensagem seguinte, decisão 37: "Peso erguido: a fórmula única da R15, já no prompt anterior."
- O texto da R15 (`../tmp/veterana/tamanho-regras-final-3.md`, linhas 171 a 192):
  - "**R15. Peso máximo erguido (P).** O peso tirado do chão até o quadril, uma vez. Calculado na ficha."
  - "E = (Força × 3 + Halterofilismo + Musculatura × 3) ÷ 4"; "E típica = (Força de referência × 3 + 6) ÷ 4"; "P = max( curva(massa) ; 0,25 × massa ) × 1,3 ^ (E − E típica)"; "curva(massa) = 400 × 10 ^ (0,53 × L − 0,176 × L²), com L = log10(massa ÷ 100)"; "Força de referência(massa), nunca abaixo de 0: abaixo de 60 kg: 6 + 3,8 × log10(massa ÷ 60); de 60 a 200 kg: 6; acima de 200 kg: 6 + 3,8 × log10(massa ÷ 200)".
  - "O piso de 0,25 × massa vale antes do multiplicador." "A Força de referência nunca fica abaixo de 0. É um piso da fórmula, e só dela: vale para massas até uns 1,6 kg. Não quer dizer que bicho pequeno tenha Força 0; a Força de cada criatura sai da análise do corpo (R31). A tabela de P do livro começa em 2 kg." "Abaixo de 2 kg o livro não dá P; o Mestre julga."
  - "Cada ponto de Força acima ou abaixo da referência vale cerca de 22%; cada ponto de Halterofilismo, cerca de 7%; cada ponto de Musculatura, o mesmo que um de Força." "Musculatura é só de criatura e só aparece no bestiário. O Mestre que cria criatura não a preenche."
  - "Calibração: 20 kg erguem 140 kg (halfling no máximo), 100 kg erguem 400 kg (humano de Força 6 e Halterofilismo 6), 4 t erguem 1 t." "Faixas de carga, que ficam como estão: Mínima até P/8, Leve P/4, Média P/2, Pesada 3P/4, Máxima P. Acima da cabeça P/2; arremesso P/4. Duas pessoas somam o peso máximo e perdem um quarto, salvo se treinarem juntas."
  - "Substitui a seção «Levantar Peso» de hoje." (a frase que o autor pediu no registro; o mesmo arquivo, seção 8, linha 545, diz: "A reserva FAH é substituída pela fórmula de R15, com a massa do personagem. A tabela de carga fica.")
- Origem: mensagem do autor de 22/10/2026, resposta à pergunta 3 do lote 1 (`../tmp/bestiarista-fichas/perguntas-autor.md`).
- Estado: decidida. **Aplicada em 22/10/2026 nas fichas de criatura:** no manual (seção 3.9, E com o Halterofilismo) e no `confere_etapa2.py` (e na cópia do pacote da Bestiarista); as 97 fichas não mudam, porque nenhum animal tem Halterofilismo (conferido: 0 de 97). **A implementar no livro e no site:** a seção "Levantar Peso" de `acoes-corpo-e-movimento.md`, a tabela `forca.levantamento` de `regras.json` e a conta da ficha do jogador (`ficha-engine.ts`, `forca-empurrao.ts`), em `../tmp/arquiteto/bestiario/proxima-frente.md` §1, item 6, com a diferença por raça. **Substitui** a FAH da D-146 (a Musculatura passa a valer 3, como um ponto de Força), a D-159 e a D-162 (para personagens e criaturas) e, na D-180 ponto 11, a frase "A D-159 continua para o personagem e para `regras.json` até a rodada de código". **Antes do livro, a calibração vai ao autor** (mensagem de 22/10/2026, a mesma que deu a D-191, item 3 dela): "No proxima-frente.md, item 6 (a troca do «Levantar Peso»): anote que a fórmula única derruba o humano de Força 6 e Halterofilismo 6 de 500 kg para 299 a 354 kg (60 a 80 kg de corpo), enquanto a própria R15 calibra «100 kg erguem 400 kg». Antes de mexer no livro, essa calibração tem de vir para mim, com a diferença por raça e por Força." **Cancelada em 24/10/2026 pela D-229 a pendência da calibração:** a troca é direta, sem tabela de calibração antes.

### D-185 · O zumbi tem Centelha 1: é sobrenatural, e o texto se adapta à ficha [tags: bestiario, criatura, morto-vivo, zumbi, centelha, sobrenatural, texto, d-180, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 35 na numeração do autor): "Zumbi com Centelha 1: é sobrenatural. O texto se adapta à ficha."
- Origem: mensagem do autor de 22/10/2026, resposta à pergunta 1 do lote 1 (a opção recomendada).
- Estado: decidida; aplicada pela Bestiarista na ficha nova do zumbi (`../tmp/bestiarista-fichas/fichas-novas/zumbi-humano.md`) e no manual (seção 4.2) em 22/10/2026. Confirma o manual ("As criaturas sobrenaturais têm Centelha de 1 a 12") e a regra do texto do site ("a ficha é o que vale; o texto é adaptado à ficha", decisoes-autor §17).

### D-186 · Criatura de Inteligência 0: Atributos sociais em 1, Vontade 3, Bravura pelo comportamento e as Virtudes morais em 1 [tags: bestiario, criatura, inteligencia-zero, construto, morto-vivo, limo, atributos, vontade, virtudes, d-106, d-108, c-002, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 36 na numeração do autor): "Criatura com Inteligência 0: Atributos sociais em 1, Vontade 3 e Virtudes pelo método do animal (proposta da Bestiarista)."
- Origem: mensagem do autor de 22/10/2026, resposta à pergunta 2 do lote 1 (a opção recomendada).
- Estado: decidida; no manual (seções 3.6 e 4.2) em 22/10/2026. Convive com a D-106 b) (o 0 só para quem não tem a faculdade) e com a C-002 (o construto não faz teste de Virtude): os números entram na ficha e no card, e a Defesa Social e a Mental continuam imunes. **Lida pela D-202 desde 22/10/2026:** não existe régua do animal à parte; o que o texto do autor chama de "método do animal" é, para a Inteligência 0, a única exceção à régua única: Bravura pelo comportamento e Compaixão, Convicção e Temperança 1.

### D-187 · Número publicado contra número calculado em criatura de fantasia: a Bestiarista decide caso a caso [tags: bestiario, criatura, fantasia, massa, envergadura, bestiarista, justificativa, d-174, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 38 na numeração do autor): "Número publicado contra número calculado em criatura de fantasia (massa, envergadura): a Bestiarista decide caso a caso, com justificativa na ficha."
- Origem: mensagem do autor de 22/10/2026, sobre o ponto 5 do relato do lote 1 (a massa do hezrou, o golem e a envergadura do grifo).
- Estado: decidida; no manual (seção 4.2) em 22/10/2026. Não vira pergunta ao autor (D-087, D-174).

### D-188 · O card mostra a Defesa e a Absorção com o equipamento que a criatura sempre usa [tags: bestiario, criatura, card, equipamento, armadura, defesa, absorcao, humanoide, editor, d-179, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 39 na numeração do autor): "O card mostra a Defesa e a Absorção com o equipamento que a criatura sempre usa; a ficha guarda também os números sem ele."
- Origem: mensagem do autor de 22/10/2026, sobre o card do soldado veterano no lote 1.
- Estado: **no editor desde 22/10/2026:** a ficha escreve os números vestidos numa frase de formato fixo na linha Absorção (manual 5.2), e o card do editor (`../tmp/arquiteto/bestiario/editor/editor-modelo.html`) mostra a Defesa e a Absorção com o equipamento e, ao lado, sem ele. **A implementar no site** (o card do bestiário publicado), na publicação das fichas novas. **Completada pela D-206 (23/10/2026):** o card e a mesa mostram as duas Defesas, e o Mestre escolhe.

### D-189 · A Virtude se chama Bravura em todo lugar [tags: virtudes, bravura, valor, nome, fichas, manual, card, editor, conversor, c-15, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 40 na numeração do autor): "A Virtude se chama Bravura em todo lugar (o id «valor» do banco não muda, pelo C-15). Troque nas 97 fichas, no molde, no manual e no card do editor, com backup e conferência por contagem, como foi feito com o Tamanho."
- Origem: mensagem do autor de 22/10/2026, sobre o ponto 12 do relato do lote 1 e o item 5 da proposta do manual.
- Estado: **aplicada em 22/10/2026 pelo Arquiteto:** nas 97 fichas de `../tmp/arquiteto/bestiario/fichas-v3/` (backup em `fichas-v3-antes-bravura-2026-10-22/`): 97 linhas Virtudes e uma citação da serpente-venenosa trocadas, nenhuma outra diferença; no molde do pacote da Bestiarista (97 iguais à fonte); no manual; no card do editor ("Brav"). O conversor (`scripts/fichas-v3-para-bestiario.mjs`) passa a ler só "Bravura" e para com erro numa linha Virtudes com "Valor"; as 97 fontes saem iguais byte a byte às de antes e às do `main`. O livro e o `virtudes.json` já dizem Bravura (`{"id": "valor", "nome": "Bravura"}`); o id `valor` não muda (C-15, `docs/simulacao/caixa/jogador-novo-consertos.md`). **Mudada no id em 24/10/2026 pela D-218:** com a migração dos nomes, o id `valor` pode passar a `bravura`; o nome Bravura continua.

### D-190 · A proposta do manual depois do lote 1 está aprovada inteira [tags: bestiario, criatura, manual, formato, equipamento, artes, mana, imunidades, bloqueio, habilidades-antigas, deslocamento, corpo-de-base, densidade, d-087, d-119, d-180, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 41 na numeração do autor): "aprovada toda a proposta-manual-lote1-2026-10-22.md. O «tatica → Estratégia» fica marcado como provisório."
- O que a proposta trazia (`../tmp/arquiteto/bestiario/proposta-manual-lote1-2026-10-22.md`): o lugar no formato (equipamento, Artes e Mana no fim da Identidade; poderes e Técnicas em Manobras; "imunidades:" em Elementos; "imune" na Defesa de quem tem Inteligência 0; o Bloqueio sem a arma, que o card soma); a tabela das Habilidades antigas do site (`armas-uma-mao` e `armas-duas-maos` para Armas, `escudos` para Bloqueio, `tatica` para Estratégia, provisório); o deslocamento congelado também para o humanoide publicado (o ponto que a D-119, "Humanos não mudam", deixava aberto); o corpo de base (1,75 m, 75 kg, 0,68 m² de frente, 0,074 m³) e as densidades de referência; a escrita dos Elementos com acento.
- Origem: mensagem do autor de 22/10/2026.
- Estado: **aplicada no manual em 22/10/2026** pelo Arquiteto (`../tmp/arquiteto/bestiario/manual-fichas-criatura.md` e a cópia do pacote da Bestiarista), junto com as D-184 a D-189. O soldado veterano já voltou ao deslocamento do site (3 · 5 · 7) no ajuste do lote 1 (`../tmp/bestiarista-fichas/relato-ajuste-lote-1.md`). A frase da proposta "Nenhuma das 97 fichas do molde tem arma que bloqueia" estava errada (nove têm, e já seguem a regra; o besouro-veado-gigante soma a mandíbula no Bloqueio); corrigida no arquivo da proposta. **Um lugar mudou na aplicação:** a proposta punha a frase da Defesa e da Absorção vestidas "na Justificativa das linhas Esquiva, Bloqueio e Absorção"; o manual (seção 5.2) a põe uma vez só, na linha Absorção, depois da Absorção natural, para que o card e o conferidor leiam uma fonte só. O formato da frase é o da proposta. **O corpo de base (1,75 m, 75 kg) foi substituído pela D-192** (1,80 m, 80 kg). **Migração das 97 fichas do molde para o formato (22/10/2026, ordem do autor, consequência desta decisão):** 39 frases "Dano do agarrão" tiradas, 2 Bloqueios sem a arma (besouro-veado-gigante e caranguejo-gigante, o +1 na coluna "Bloqueia como arma"), 3 linhas Elementos no formato; `confere_etapa2.py --avisos`: de 44 avisos para 0 (backup em `../tmp/arquiteto/bestiario/fichas-v3-antes-migracao-d190-2026-10-22/`, script `../tmp/arquiteto/bestiario/editor/migra_d190.py`). **A soma da arma ao Bloqueio no card do site e o texto das 97 migradas: NO AR desde 22/10/2026, no merge `126fe248`** (decisão 50 do autor, D-199; a branch `bestiario-bloqueio-arma`, `f1e4f019`, PROCEDE da Revisora na rodada 14, Parte 2): alce 10 para 12; auroque, bisão, mamute, mastodonte e rinoceronte 8 para 9; boi, elefante e tricerátops 6 para 7.

### D-191 · O ácido entra no vocabulário fechado de elementos [tags: bestiario, criatura, elementos, acido, vocabulario, imunidade, resistencia, fraqueza, c-039, d-190, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 42 na numeração do autor; o autor autoriza o registro): "o ácido entra no vocabulário fechado de elementos, com a regra da C-039 («Imunidade = dano zero daquele tipo; se imunidade e fraqueza ao mesmo tipo coexistirem (por efeito), o dano é normal»); resistência é metade, como o fogo. Veneno, doença e magia continuam como a D-190 manda."
- Origem: mensagem do autor de 22/10/2026, resposta à pergunta 1 de `../tmp/arquiteto/bestiario/perguntas-autor-ajuste-lote1-2026-10-22.md` (a opção recomendada: só o ácido), sobre o ponto 6 do ajuste do lote 1 da Bestiarista (`../tmp/bestiarista-fichas/relato-ajuste-lote-1.md`).
- Estado: decidida. **No ar desde 22/10/2026:** no `main` como `54645105` (`elementos-vocab.json`, no grupo "Elementos", rótulo "Ácido", e as outras listas da mesma palavra). É o commit `10bd6fa4` da branch `bestiario-acido`, conferido pela Revisora (PROCEDE, rodada 12, `../tmp/revisora/publicacao/12-acido.md`), reaplicado igual pelo `git pull --rebase` sobre o `c796b98f` (`git range-diff`: `10bd6fa4 = 54645105`); merge aprovado pelo autor (decisão 44, D-193; despacho em `../tmp/arquiteto/bestiario/despacho-acido-2026-10-22.md`). **Aplicada em 22/10/2026 nas fichas de criatura:** no manual (seções 3.8, 4.3 e 9), no `confere_etapa2.py` e no vocabulário do pacote da Bestiarista. Nada muda nas regras de dano: a fraqueza, a resistência (metade, arredondando para cima) e a imunidade de `regras.json` (`arcano.fraquezas` e `arcano.imunidade`) já valem para qualquer palavra do vocabulário. Veneno, doença e magia continuam fora do vocabulário; nas fichas de criatura, a imunidade a eles fica nas Manobras como `sem regra ainda:` (manual, seção 4.3 e seção 5.2, item 15).

### D-192 · O corpo de base é o humano de 1,80 m e 80 kg do boneco da bancada [tags: bestiario, criatura, corpo-de-base, largura, profundidade, espaco, area, volume, volume-bench, d-147, d-190, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 43 na numeração do autor; o autor autoriza o registro): "Corpo de base: humano de referência de 1,80 m e 80 kg, a altura do próprio boneco da bancada; largura, profundidade, área e volume saem dele. A precisão é livre: são extrapolações para criaturas mágicas com corpos que não existem ou não poderiam existir. Substitui o 1,75 m e 75 kg da D-190."
- Origem: mensagem do autor de 22/10/2026, resposta a `../tmp/arquiteto/bestiario/perguntas-autor-corpo-base-2026-10-22.md` (a largura do corpo de base, para o Espaço da D-147).
- Estado: **aplicada no manual em 22/10/2026** (seção 4.2, e a cópia do pacote da Bestiarista): 1,80 m, 80 kg, 0,72 m² de frente (a área do autor, 0,68 m² a 1,75 m, pelo quadrado da altura), 0,079 m³ (80 kg a 1.010 kg/m³), largura 0,45 m e profundidade 0,23 m (os ombros e o tronco do boneco de `volume-bench.html`, sem os braços). A silhueta e o volume da malha do boneco (0,64 m² e 0,095 m³, de caixas) não são usados. Substitui a parte do corpo de base da D-190. A Bestiarista refaz a largura e o Espaço do golem e do hezrou no próximo ajuste, com o lote 2; o Tamanho dos dois não muda (2,03 e 2,80 m², Grandes).

### D-193 · O merge do ácido está aprovado [tags: bestiario, elementos, acido, merge, d-191, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 44 na numeração do autor): "Merge do ácido: aprovado."
- Origem: mensagem do autor de 22/10/2026.
- Estado: **feito em 22/10/2026:** no `main` como `54645105` (ver D-191). Os dados do pacote da Bestiarista conferidos iguais ao `src/data` por `cmp` (23 arquivos e as 324 fontes do bestiário).

### D-194 · A lesma-gigante é imune a ácido [tags: bestiario, criatura, lesma-gigante, acido, imunidade, elementos, editor, d-191, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 45 na numeração do autor): "Lesma-gigante: aceita «imunidades: ácido». Aplique a proposta do editor como aceita pelo autor."
- Origem: mensagem do autor de 22/10/2026, sobre a proposta do editor (`../tmp/arquiteto/bestiario/editor/proposta-lesma-acido-2026-10-22.json`).
- Estado: **aplicada em 22/10/2026** na ficha (`../tmp/arquiteto/bestiario/fichas-v3/lesma-gigante.md`), junto com a migração das 97 (D-190): a linha Elementos é `resistências: impacto, corte, perfuração · imunidades: ácido`. **Um ajuste na aplicação:** a proposta escrevia "perfuração (valor a definir)" na primeira linha, que o conferidor e o filtro leriam como palavra fora do vocabulário; o "Valor: a definir" fica na linha de baixo, que já o dizia.

### D-195 · Fraquezas, resistências e imunidades em campos próprios do JSON da criatura [tags: bestiario, criatura, elementos, json, card, filtro, busca, vocabulario, d-190, d-191, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 46 na numeração do autor): "Fraquezas, resistências e imunidades: vão para o JSON de cada criatura em campos próprios, com as palavras do vocabulário, e aparecem no card do site. Ainda não há regra completa de como funcionam, só as gerais; por isso precisam estar bem formatadas e documentadas, prontas para uma busca avançada que filtre por tipo de fraqueza ou resistência."
- Origem: mensagem do autor de 22/10/2026; na mensagem seguinte, o autor pede a implementação direta numa branch nova, sem o exemplo de JSON antes, com a conferência da Revisora e o merge esperando o ok dele.
- Estado: **NO AR desde 22/10/2026, no merge `8af1c059`** (decisão 49 do autor, D-198; a branch `bestiario-elementos`, `45ee6098`, PROCEDE da Revisora na rodada 14, Parte 2). Histórico: a implementar na branch `bestiario-elementos` (Executora; despacho em `../tmp/arquiteto/bestiario/despacho-elementos-json-2026-10-22.md`). **Separada em 22/10/2026 (segunda rodada), a pedido do autor** ("Elementos não mexem em Defesa ... Se for efeito colateral, separe e corrija antes de eu aprovar o merge"): a primeira versão da branch levava junto a soma da arma ao Bloqueio da D-190, que subia a Defesa de nove criaturas no card. A `bestiario-elementos` passa a ter só os três campos; a soma da arma e o texto das 97 migradas vão para a `bestiario-bloqueio-arma`, com merge à parte (despacho em `../tmp/arquiteto/bestiario/despacho-separa-defesa-2026-10-22.md`).

### D-196 · O ataque de Arte da criatura segue as regras das Artes do livro [tags: bestiario, criatura, artes, ataque-de-arte, jogada, efeitos, poder-natural, c-037, d-190, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 47 na numeração do autor; o autor autoriza o registro): "Ataque de Arte de criatura: segue as regras das Artes do livro (a maior parte já feita, falta revisar). A jogada depende do efeito. A ficha não precisa trazer todos os ataques de magia agora: traz as Artes que a criatura tem e os efeitos especiais. Novos efeitos especiais serão criados depois, também para criaturas usarem."
- Origem: mensagem do autor de 22/10/2026, resposta à pergunta 2 do lote 2 da Bestiarista (`../tmp/bestiarista-fichas/perguntas-autor.md`, seção "Lote 2": o Atributo da jogada do ataque de Arte e as colunas da tabela de Ataques).
- Estado: decidida. **Aplicada em 22/10/2026 nas fichas de criatura**, no manual (`../tmp/arquiteto/bestiario/manual-fichas-criatura.md`, seções 3.10 e 5.2, item 8) e na cópia do pacote da Bestiarista: a ficha traz as Artes na linha `Artes` da Identidade e os efeitos especiais nas Manobras; a tabela de Ataques não precisa trazer o ataque de Arte, e a linha que o trouxer não fixa jogada própria (a jogada é a do efeito, pela regra do livro).

### D-197 · A habilidade especial da criatura se descreve inteira, e a Bestiarista sugere a mecânica [tags: bestiario, criatura, habilidade-especial, poder-natural, sopro, dragao, manobras, sem-regra-ainda, bestiarista, d-182, c-037, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 48 na numeração do autor; o autor autoriza o registro): "Habilidade especial ou inata não precisa ser Arte; as Artes servem de base. Toda habilidade especial descreve bem o que faz: ativação, duração, alcance, área, efeito, dano, resistência e limite de uso. A Bestiarista sugere tudo, sem pedir aprovação a cada uma; o autor revisa no fim. Vale para o sopro dos dragões e para todas as habilidades especiais das próximas fichas."
- Origem: mensagem do autor de 22/10/2026; responde também à pergunta 3 do lote 2 da Bestiarista (o dano do sopro e dos outros poderes naturais de dano: a Bestiarista sugere).
- Estado: decidida. **Muda a D-182 para as habilidades especiais:** a linha que antes ficava `sem regra ainda:`, só com o efeito em palavras, passa a trazer a mecânica inteira sugerida pela Bestiarista, marcada PROVISÓRIO até a revisão do autor (manual, seção 5.2, item 9, com o modelo de linha). A D-182 continua valendo para o resto da ficha. **Aplicada em 22/10/2026** no manual e no LEIA-ME do pacote da Bestiarista. **Mudada em 24/10/2026 pela D-222:** no JSON novo, a marca PROVISÓRIO dá lugar à lista `revisao` da criatura, com o campo e o motivo; a habilidade fica nela até a revisão do autor. A regra da D-197 (a Bestiarista sugere tudo, o autor revisa no fim) continua.

## Os merges dos elementos e da arma que bloqueia, a entrada dos lotes 1 e 2, as formas e a régua única das Virtudes (22/10/2026)

As D-198 a D-202 são as decisões 49 a 53 do autor, na mensagem de 22/10/2026 que responde à segunda rodada do Arquiteto (`../tmp/arquiteto/bestiario/arquivo-morto/estado-2026-10-22.md`, no arquivo morto desde a D-243) e às perguntas do lote 3 da Bestiarista. O autor autoriza o registro de todas.

### D-198 · O merge da bestiario-elementos está aprovado [tags: bestiario, elementos, merge, json, d-195, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 49 na numeração do autor): "Merge da bestiario-elementos: aprovado."
- Origem: mensagem do autor de 22/10/2026.
- Estado: **feito em 22/10/2026:** merge `8af1c059` no `main` (a branch `45ee6098`), push feito. Ver D-195.

### D-199 · O merge da bestiario-bloqueio-arma está aprovado [tags: bestiario, bloqueio, arma, defesa, card, merge, d-190, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 50 na numeração do autor): "Merge da bestiario-bloqueio-arma: aprovado."
- Origem: mensagem do autor de 22/10/2026.
- Estado: **feito em 22/10/2026:** merge `126fe248` no `main` (a branch `f1e4f019`), push feito; `npm run validate` e `npx tsc --noEmit` verdes antes do push, e a árvore igual à da branch mais o registro (`git diff --stat f1e4f019 126fe248`: só este arquivo). Nos dados gerados: alce com Defesa 12; auroque, bisão, mamute, mastodonte e rinoceronte 9; boi, elefante e tricerátops 7. (A resistência da lesma-gigante a Corte, Perfuração e Impacto e a imunidade a Ácido vêm do merge da D-198.) Ver D-190.

### D-200 · As nove fichas dos lotes 1 e 2 entram em fichas-v3 sem prévia nova [tags: bestiario, criatura, fichas-v3, lote-1, lote-2, bestiarista, revisao-final, d-174, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 51 na numeração do autor): "As 9 fichas dos lotes 1 e 2 entram já em fichas-v3, sem prévia nova. O autor revisa tudo no final."
- Origem: mensagem do autor de 22/10/2026, sobre a prévia `../tmp/arquiteto/bestiario/previa-lotes-1-2-2026-10-22/relato-card.md`.
- Estado: **aplicada em 22/10/2026** pelo Arquiteto (Passos 16 e 17 do manual): soldado-veterano, zumbi-humano, golem-de-pedra, grifo, hezrou, espectro, feiticeiro-menor, dragao-branco-jovem e lich em `../tmp/arquiteto/bestiario/fichas-v3/` (106 fichas; backup em `fichas-v3-antes-lotes-1-2-2026-10-22/`), como a Bestiarista as deixou às 20:09 (cópia e hashes em `../tmp/arquiteto/bestiario/entrada-lotes-1-2-2026-10-22/`). Quatro delas mudaram depois da prévia: as linhas de habilidade especial do espectro, do dragão e do lich no modelo da D-197, e as referências de trabalho fora do texto que o card lê (espectro, feiticeiro). A lista de revisão do autor está no estado do dia.

### D-201 · A criatura que muda de forma tem a forma mais forte como ficha principal e um campo de formas no JSON [tags: bestiario, criatura, formas, transforma, licantropo, lobisomem, homem-rato, doppelganger, vampiro, variantes, json, conversor, site, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 52 na numeração do autor; o autor autoriza o registro): "Criatura com mais de uma forma (lobisomem, homem-rato, doppelganger, vampiro e outras): a ficha principal é sempre a forma transformada, a híbrida ou a mais forte. Toda criatura assim ganha um campo no JSON dizendo que ela se transforma e listando as formas, porque depois o site vai deixar o usuário alternar entre elas. Proponha o nome e o formato do campo e ponha no manual e no conversor."
- Origem: mensagem do autor de 22/10/2026; responde à pergunta 1 do lote 3 da Bestiarista (a forma principal do lobisomem).
- O formato (proposta do Arquiteto, 22/10/2026). Na ficha, a linha `Formas` da Identidade, logo depois de `Referência`: `| Formas | forma híbrida (esta ficha) · forma humana · forma de lobo | ... |`. A primeira forma é a da ficha e leva "(esta ficha)"; cada uma das outras tem uma linha na tabela Variantes com o mesmo nome. Quem não muda de forma não tem a linha. No JSON, o campo `transforma`, só na criatura que muda de forma: `"transforma": {"principal": "hibrida", "formas": [{"id": "hibrida", "nome": "forma híbrida"}, {"id": "humana", "nome": "forma humana"}, {"id": "lobo", "nome": "forma de lobo"}]}`. O id da forma é o nome sem a palavra "forma" e sem "de", "do", "da", "dos", "das" (palavras inteiras), em minúsculas, sem acento e com as palavras unidas por hífen; a principal vem primeiro na lista. O conversor para com erro quando há uma forma só, quando a primeira não tem "(esta ficha)" ou outra tem, quando uma forma não tem a linha dela em Variantes e quando dois ids saem iguais.
- Estado: **no manual em 22/10/2026** (`../tmp/arquiteto/bestiario/manual-fichas-criatura.md`, seções 4.2, 4.4 e 5.2, e a cópia do pacote da Bestiarista). **O conversor (`scripts/fichas-v3-para-bestiario.mjs`), o esquema e o teste `scripts/test-formas.mjs`: no ar desde 23/10/2026** (merge `8715d4bd`, D-203; a branch `bestiario-formas`, `b8d3a1a7`, conferida pela Revisora na rodada 15). Nenhuma criatura publicada tem a linha ainda. A troca de forma no card do site é passo seguinte, quando o autor pedir. O esqueleto `homem-rato-forma-humana` (D-179) traz no id a forma que deixa de ser a principal: fica para a revisão final do autor. **Formato do campo substituído em 24/10/2026 pela D-217:** no JSON novo, `transforma` dá lugar a `formaPrincipal` e `formas`; a regra da forma principal continua.

### D-202 · Vontade e Virtudes seguem uma régua só para qualquer criatura [tags: bestiario, criatura, animal, vontade, virtudes, bravura, regua, inteligencia-zero, d-108, d-186, b20]
- Data: 2026-10-22
- Decisão (autor, 22/10/2026; decisão 53 na numeração do autor; o autor autoriza o registro): "Vontade e Virtudes seguem uma régua só, a dos humanos e das raças, para qualquer criatura. Não existe «método do animal» como regra separada: os animais ficam com valores baixos porque têm Virtudes pouco desenvolvidas, e a criatura inteligente fica com valores mais altos pela mesma régua. A única exceção é a de Inteligência 0 (decisão 36). Tire do manual e do registro qualquer menção a «método do animal» como regra à parte; as 97 fichas não mudam."
- Origem: mensagem do autor de 22/10/2026; responde à pergunta 2 do lote 3 da Bestiarista (Vontade e Virtudes da criatura não animal de Inteligência 1).
- Estado: **aplicada em 22/10/2026:** no manual (Passo 8 e seções 3.6 e 4.2; a cópia do pacote da Bestiarista); neste registro, no título e no Estado da D-186 e no Estado da D-108 (o texto do autor nas duas fica como foi dito, e o Estado diz como se lê). A exceção da Inteligência 0 (D-186), escrita com os números: Atributos sociais em 1, Vontade 3, Bravura pelo comportamento e Compaixão, Convicção e Temperança 1. As 97 fichas do molde não mudam. As três fichas do lote 1 que citam a expressão na justificativa (grifo, golem e zumbi) também não foram mexidas: os números já seguem a régua única, e a troca do texto vai como proposta no editor, na revisão final do autor.

### D-203 · Merge da bestiario-formas [tags: bestiario, criatura, formas, transforma, conversor, merge, d-201, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026; decisão 54 na numeração do autor; o autor autoriza o registro): "Merge da bestiario-formas: aprovado."
- Origem: mensagem do autor de 23/10/2026.
- Estado: **no ar em 23/10/2026** (merge `8715d4bd` no `main`, com `--no-ff`; `npm run validate` e `tsc` verdes). Leva ao `main` o campo `transforma` da D-201 no conversor, no esquema e no teste.

### D-204 · Todo lote novo entra em fichas-v3 depois do conferidor e da Revisora, sem ordem do autor [tags: bestiario, criatura, fichas-v3, lotes, lote-3, lote-4, bestiarista, revisora, revisao-final, publicacao, d-200, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026; decisão 55 na numeração do autor; o autor autoriza o registro): "Os lotes 3 e 4 da Bestiarista entram já em fichas-v3. Daqui em diante, todo lote entra em fichas-v3 assim que passar no conferidor e na conferência da Revisora, sem pedir ordem ao autor. O autor revisa tudo no final. A publicação no site continua dependendo do ok do autor."
- Origem: mensagem do autor de 23/10/2026.
- Estado: **aplicada em 23/10/2026.** Os lotes 3 e 4: elemental-do-fogo-pequeno, geleia-ocre, gigante-da-colina, campeao-esqueletico, lobisomem, deva-astral, pixie, vinha-assassina e montao-tropecante em `../tmp/arquiteto/bestiario/fichas-v3/` (115 fichas; backup em `fichas-v3-antes-lotes-3-4-2026-10-23/`), como a Bestiarista as deixou às 00:06 de 23/10 (cópia, hashes e conferências em `../tmp/arquiteto/bestiario/entrada-lotes-3-4-2026-10-23/`). A regra para os próximos lotes está no manual (Passo 16 e seção 6.2) e no LEIA-ME do pacote da Bestiarista. Continuam com o autor: a publicação no site e a revisão final (a lista está no estado do dia). **Substituída em parte pela D-243 (25/10/2026):** o lote entra em `fichas-v3` pela entrada automática (conferidor, volta byte a byte e teste), sem a conferência da Revisora por lote; a Revisora confere uma amostra no fim da Fase 2, antes de publicar e antes do banco.

### D-205 · A Aparência mede a beleza; o medonho é habilidade especial com efeito [tags: bestiario, criatura, aparencia, medonho, habilidade-especial, rakshasa, lote-5, d-181, d-197, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026; o autor autoriza o registro): "A Aparência mede a beleza, e não o quanto a criatura assusta. Uma criatura pode ser medonha sem ser feia: o medonho (medo, horror, repulsa) é habilidade especial com efeito, e a Aparência sai do rosto e do corpo." Exemplo do autor: o rakshasa é medonho, mas não é feio; Aparência 6.
- Origem: mensagem do autor de 23/10/2026, sobre o lote 5 da Bestiarista (o rakshasa tinha Aparência 0 no site, e a ficha deu 6).
- Estado: **aplicada em 23/10/2026:** no manual (`../tmp/arquiteto/bestiario/manual-fichas-criatura.md`, Passo 8, tabela da seção 3, linha 23, e seção 3.6; a cópia do pacote da Bestiarista). Complementa a D-181 (a escala de 0 a 12 e o medonho como habilidade, e não número). A ficha do rakshasa já tem Aparência 6 e não muda. A habilidade do medonho se descreve pelo modelo dos oito campos da D-197.

### D-206 · O card e a mesa mostram a Defesa com e sem o equipamento; o Mestre escolhe, e por padrão vem a maior [tags: bestiario, criatura, card, mesa, defesa, absorcao, equipamento, armadura, escudo, arma, mestre, d-065, d-188, d-190, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026; decisão 56 na numeração do autor; o autor autoriza o registro): "mostra as duas, mas normalmente se escolhe a maior. Essa é uma escolha do mestre, não nossa. Mas as Defesas são influenciadas pelos equipamentos da criatura." A aplicação, nas palavras do autor: "o card e a mesa mostram a Defesa com o equipamento e sem ele; na mesa, o Mestre escolhe qual usar; por padrão vem a maior; o número com equipamento sai da conta do livro, como na ficha do personagem: penalidade da armadura, Defesa do escudo, Defesa da arma (inclusive negativa); a escolha do Mestre não vai para o banco: fica na mesa como hoje, ou no navegador. Se precisar gravar no Supabase, pare e me avise." "Entra na branch das criaturas não animais, com teste, e no meu ok junto com a publicação."
- Correção do autor no mesmo dia (23/10/2026): "Correção da decisão 56, item «o número com equipamento»: a Defesa da arma não entra negativa. Vale a D-065 («A ficha mostra o Bloqueio com a melhor combinação disponível») e o que o ficha-engine.ts faz (mãos ocupadas, bônus 0, nunca negativo). O resto da decisão 56 fica: o card e a mesa mostram a Defesa com e sem o equipamento, o Mestre escolhe, e por padrão vem a maior."
- Origem: mensagens do autor de 23/10/2026, sobre a pergunta da Executora (a mesa usa a Defesa vestida?) e o machado pesado do minotauro (lote 5).
- Estado: **no manual em 23/10/2026** (`../tmp/arquiteto/bestiario/manual-fichas-criatura.md`, seção 3, junto da D-188; a cópia do pacote da Bestiarista). **No ar em 23/10/2026** (merge `2df6cdaa` da `bestiario-nao-animal`, com o ok do autor; as doze criaturas dos lotes 6 a 13 que vestem armadura ou escudo entraram no `main` pelo merge `93c2f0b4`, cujo deploy falhou, e estão no ar desde o merge `ba49b828`, que consertou o CI). No Editar do combatente da mesa, a escolha não vai ao banco (o campo vazio não grava a chave). Pela correção, o `sim (−2)` do machado do minotauro fica na ficha e a conta fica com o maior (o card de hoje, Defesa 9 pelos chifres, está certo). Completa a D-188 (que falava só do card).

### D-207 · Humanoide que é raça jogável parte da raça do livro, e o monstro do site entra por cima [tags: bestiario, criatura, humanoide, raca, goblin, hobgoblin, orc, racas, lote-6, bestiarista, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026; o autor autoriza o registro): "humanoide que é raça jogável no livro (goblin, hobgoblin, orc e os outros de racas.md e racas.json) parte da raça: faixa de massa, Vida, Atributos e o que a raça define. O monstro do site entra por cima disso (equipamento, papel, habilidades). O autor confirmou essa ordem, que foi para a Bestiarista no lote 6."
- Origem: ordem do autor à Bestiarista no lote 6 (23/10/2026), confirmada ao Arquiteto no mesmo dia.
- Estado: **aplicada em 23/10/2026:** no manual (seção 4.2, ao lado do gigante; a cópia do pacote da Bestiarista, que tem `livro\racas.md` e `dados\racas.json` desde a mesma data). No lote 6 (23/10/2026), só o orc é raça jogável do livro (as oito de `src/data/racas.json`: Humano, Anão, Elfo, Gnomo, Halfling, Meio-Elfo, Meio-Orc, Orc); goblin, hobgoblin e bugbear partem do monstro do site, como antes, e o autor foi informado de que o goblin e o hobgoblin do texto da decisão não estão entre as raças do livro.

### D-208 · Toda criatura ataca pelo maior entre Força e Destreza e defende pela maior entre Bloqueio e Esquiva [tags: bestiario, criatura, ataque, defesa, forca, destreza, esquiva, bloqueio, mestre, combate, d-087, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026, item 1 da mensagem; o autor autoriza o registro): "toda criatura vai usar o maior atributo entre Força e Destreza para atacar e vai usar a maior defesa entre Bloqueio e Esquiva para defender. Se for diferente disso é trabalho do Mestre." A mensagem segue, fora das aspas do autor: "Vale para o corpo a corpo; tiro e arremesso seguem o livro (combate.md:156: arco pela Percepção, arremesso pela Destreza)." Item 3 da mesma mensagem, como consequência: "Os 36 ataques de 27 animais que usavam a Força com Destreza maior: aplique a Destreza na jogada, pelo fluxo de ajuste, como consequência do item 1. Não é ponto de revisão final. O dano continua pela Força."
- Origem: mensagem do autor de 23/10/2026, sobre a jogada das fichas e dos animais (o achado da Executora: 36 ataques de 27 animais publicados pela Força com a Destreza maior).
- Estado: **aplicada em 23/10/2026.** O card do editor e o conversor do site já faziam assim desde 23/10 (o corpo a corpo pelo maior; o conversor para na frase "Jogada:" com o menor), e os 36 ataques dos 27 animais já estão no ar pelo merge `2df6cdaa`; as fichas dos animais não têm frase "Jogada:" a corrigir. A Defesa das fichas v3 já é a maior entre Esquiva e Bloqueio (`scripts/fichas-v3-para-bestiario.mjs`). No manual (seção 5.2, item 8) e no LEIA-ME da Bestiarista. A Defesa contra tiro e a regra do projétil rápido (só Esquiva ou escudo hábil) não mudam: a decisão vale para o corpo a corpo.
- **Substituída em parte em 07/11/2026 pela D-364** (G2): o arremesso passa a ser com Força ou Destreza, à escolha de quem arremessa; o tiro segue o livro.

### D-209 · O dano de arma é sempre pela Força; "ágil" não soma Destreza [tags: bestiario, criatura, dano, forca, destreza, agil, arma, adaga, assassino, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026, item 2 da mensagem; o autor autoriza o registro): "Nenhuma arma soma Destreza no dano: o dano é sempre Força. A propriedade «ágil» não faz somar Destreza no dano. A adaga do assassino não é perda nem lacuna: no inventário (6.x), reclassifique como «correção pela regra do livro»."
- Origem: mensagem do autor de 23/10/2026, sobre a adaga do assassino das sombras (lote 9: o site dava "Ágil: usa Destreza no dano").
- Estado: **aplicada em 23/10/2026.** É a letra do livro: "**Ágil**: só descritiva, sem efeito mecânico próprio" (`armas-e-armaduras.md:54`); nem a ficha do personagem nem o bestiário somam Destreza no dano. No inventário das habilidades especiais, seção 6.5, a adaga passa a "correção pela regra do livro". No manual (seção 5.2, item 8) e no LEIA-ME da Bestiarista.

### D-210 · Lotes de 8 fichas quando as criaturas são parecidas, de 4 quando são tipos novos [tags: bestiario, criatura, lotes, bestiarista, d-204, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026; decisão 57 na numeração do autor; o autor autoriza o registro): "8 fichas quando as criaturas forem parecidas (dragões, elementais, golens, demônios e grupos assim), 4 quando forem tipos novos."
- Origem: mensagem do autor de 23/10/2026.
- Estado: **aplicada em 23/10/2026:** no LEIA-ME da Bestiarista e no manual (Passo 16). O lote 18 (as primeiras Aberrações) já veio com 4. **Substituída na prática em 25/10/2026** pela resposta do autor à pergunta 3 de `../tmp/arquiteto/PERGUNTAS.md`: "10 a 15 para criaturas parecidas, 4 para tipo novo. É processo e não regra de jogo: fica no plano (Fase 2) e no guia (seção 17), sem D nova." Por isso não há D que a substitua; o guia (`../tmp/arquiteto/GUIA-FICHA.md`, seção 17) traz o número que vale.

### D-211 · O golpe duplo do rakshasa é a Rajada do livro [tags: bestiario, criatura, rakshasa, rajada, ataques-multiplos, c-046, lote-5, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026, item 6 da mensagem; o autor autoriza o registro): "O golpe duplo do rakshasa passa para a regra de múltiplos ataques do livro (a Rajada), como o do campeão. Aplique pelo fluxo de ajuste."
- Origem: mensagem do autor de 23/10/2026, sobre a lista de revisão do lote 5 (as "Garras traiçoeiras" do rakshasa como regra da ficha, perto da C-046).
- Estado: **na ficha em 23/10/2026** (a Bestiarista; `fichas-novas\rakshasa.md`, cópia de antes em `rascunhos\rakshasa-antes-rajada-2026-10-23.md`): "livro: a Rajada (`combate.md`): dois golpes de Garras na mesma ação, o segundo a −1d6, e +1 Tick de Recuperação". Entra em `fichas-v3` pelo fluxo de ajuste, com o lote 18, depois da Revisora. **A publicar:** o rakshasa já está no site; o ajuste vai numa branch seguinte, com o ok do autor.

### D-212 · O Fogo 4 do mago de batalha fica como está [tags: bestiario, criatura, mago-de-batalha, arte, fogo, lote-10, b20]
- Data: 2026-10-23
- Decisão (autor, 23/10/2026, item 7 da mensagem; o autor autoriza o registro): "O Fogo 4 do mago de batalha fica como está por enquanto."
- Origem: mensagem do autor de 23/10/2026, sobre a lista de revisão do lote 10.
- Estado: **no ar como está** desde o merge `ba49b828` (entrou no `main` pelo `93c2f0b4`, cujo deploy falhou; conferido no site publicado em 23/10: "conjura Fogo até o 4"). Nada a fazer.

### D-213 · O Tamanho de quem muda muito de silhueta se mede pela postura em que luta, e a linha diz qual é [tags: bestiario, criatura, tamanho, segundo-tamanho, postura, serpente, jiboia, naga, dragao, lote-21, lote-23, conferidor, d-183, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 58 na numeração do autor; o autor autoriza o registro): "O Tamanho de criatura de corpo de serpente, ou de qualquer criatura que muda muito de silhueta, se mede pela postura em que ela luta: enrolada se dá o bote enrolada (como a jiboia), erguida se luta erguida (como a naga). A linha Tamanho diz com clareza a qual postura o Tamanho se refere, e o Segundo Tamanho também. Ponha no manual e no conferidor, se der para conferir. A Bestiarista já foi avisada; vale para os dragões do lote 23."
- Origem: mensagem do autor de 24/10/2026, sobre o Tamanho das nagas do lote 21 (principal erguida, marcado provisório, contra a jiboia do molde, principal enrolada).
- Estado: **aplicada em 24/10/2026** no manual (Passo 4, seção 3.12 e a lista de conferência; a cópia do pacote da Bestiarista) e no conferidor (`confere_etapa2.py`: com segundo Tamanho, as duas linhas têm de dizer a postura, e a vista sozinha não conta; erro na ficha que não é animal, aviso na de animal; três casos novos no teste com defeito plantado e controle negativo). Nas 187 fichas, das 33 com segundo Tamanho, só o lagarto-de-gola-gigante (animal) não diz a postura da linha Tamanho ("vista de lado"); vai à Bestiarista pelo fluxo de ajuste. Se a postura escolhida é a em que a criatura luta, só se confere lendo. Completa a decisão 8 de `tamanho-decisoes-3` (o segundo Tamanho e o voador de asas abertas). **Corrigido em 24/10/2026:** o Estado dizia "Nada muda no site: nenhuma categoria muda", e isso deixou de valer. O autor estendeu a decisão a todas as criaturas, inclusive as aprovadas antes dela, e seis categorias principais mudam (D-215): as cinco que a decisão nomeia e a naga espírita, que medida enroscada cai de Grande para Médio. A serpente venenosa, medida de capuz aberto, fica Miúda. **Nota de 25/10/2026** (autor, decisão 88 na numeração do autor; mensagem guardada em `../tmp/arquiteto/msg-autor-25-10-decisoes-87-89.txt`): vale também para o redemoinho ou o vórtice tratado como poder com duração. Não é decisão nova; veio da resposta do autor à pergunta 1 do lote 25 (24/10/2026, recebida pela Bestiarista, `../tmp/bestiarista-fichas/perguntas-autor.md`): o Tamanho principal do elemental do ar é o do núcleo, e o redemoinho ativo entra como Segundo Tamanho, com a postura escrita. Aplicada no lote 25 (elemental do ar e elemental da água; o tornado do djinn continua Grande e não ganha Segundo Tamanho).
- Completada pela D-310 (R31, 04/11/2026): na mesa vale o Tamanho da postura atual; abrir e fechar as asas é parte do movimento, e outra troca de postura custa 1 Tick.

### D-214 · A mesa não precisa achar criatura salva com id antigo [tags: mesa, bestiario, criatura, id, monstro-id, renomear, campones-assustado, banco, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 59 na numeração do autor; o autor autoriza o registro): "A mesa não precisa achar criatura salva com id antigo («camponis-assustado» ou «mon-»): esse caso não existe, porque não há mesa ativa. Nada muda no código nem no banco. Feche a pergunta."
- Origem: pergunta do Arquiteto de 24/10/2026, depois do lote 22 (a mesa busca o verbete só pelo `monstro_id`; o id `camponis-assustado` virou `campones-assustado`).
- Estado: **fechada em 24/10/2026.** Nada muda no código nem no banco; o levantamento dos ids renomeados não se faz.

### D-215 · A postura da luta vale para todas as criaturas: seis Tamanhos principais mudam, e o voador de asas abertas é só o que luta voando [tags: bestiario, criatura, tamanho, segundo-tamanho, postura, voador, lagarto, polvo, louva-a-deus, quetzalcoatlo, naga, serpente, geleia, d-213, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 60 na numeração do autor; o autor autoriza o registro): "Mudam o Tamanho principal pela postura em que lutam: lagarto-de-gola-gigante (Grande, gola aberta), polvo (Médio, braços abertos), polvo gigante (Imenso, braços abertos), louva-a-deus gigante (Médio, pousado, como caça) e quetzalcoatlo (Grande, no chão, como caça). O Segundo Tamanho passa a ser o da outra postura. A naga espírita passa a ser medida enroscada, porque a própria ficha diz que ela luta «enroscada sobre o tesouro». Vale a postura em que ela luta, e não o exemplo «como a naga». A serpente venenosa é medida de capuz aberto, a postura em que luta; a Bestiarista mede e diz se a categoria muda. A geleia ocre fica na bola. A regra antiga «Nos voadores, o Alvo principal é o de asas abertas» passa a valer só para quem luta voando."
- Origem: resposta do autor à lista do Arquiteto de 24/10/2026 (as 202 fichas lidas pela linha "como luta"), depois da resposta "Opção 1. A D-213 vale para todas as criaturas, inclusive as aprovadas antes dela." à pergunta do lagarto-de-gola-gigante.
- Estado: **a implementar.** As do molde o Arquiteto ajusta (lagarto, polvo, polvo gigante, louva-a-deus gigante, quetzalcoatlo e a serpente venenosa, depois da medida da Bestiarista); a naga espírita, a Bestiarista. A Revisora confere; a branch do site traz a tabela de antes e depois do Tamanho, do acerto e da Furtividade, e o merge espera o ok do autor. **Substitui as duas metades** da decisão 8 de `tamanho-decisoes-3`. A primeira, "Nos voadores, o Alvo principal é o de **asas abertas**", passa a valer só para quem luta voando (D-215). A segunda, "Nos outros, o principal é a postura de repouso e a aberta ou esticada é o segundo", cai pela D-213 (o Tamanho principal é a postura em que a criatura luta) e pela D-215, que a estende às criaturas aprovadas antes: é por ela que mudam o lagarto, o polvo, o polvo gigante e a naga espírita. Pela medida, mudam seis categorias principais: as cinco que a decisão nomeia e a naga espírita (de Grande para Médio); a serpente venenosa fica Miúda. Completa a D-213. **Completada pela D-247 (26/10/2026)** no dragão: em voo vale o de asas abertas, em terra o de asas fechadas, e no misto o principal guardado é o de terra.
- Completada pela D-310 (R31, 04/11/2026): na mesa vale o Tamanho da postura atual; abrir e fechar as asas é parte do movimento, e outra troca de postura custa 1 Tick.

### D-216 · Nenhum valor que o motor calcula fica guardado no JSON da criatura, e um motor só calcula tudo [tags: bestiario, criatura, json, formato, motor, v3, pv, defesas, absorcao, peso-erguido, deslocamento, d-190, d-213, ficha, mesa, grid, editor, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; sem número na mensagem; o autor autoriza o registro): "Nenhum valor que o motor calcula fica guardado no JSON. Saem o bloco v3 inteiro (PV, Esquiva, Bloqueio, Defesas Mental e Social, Absorção, peso erguido), a Iniciativa, a Energia e qualquer número escrito à mão no texto (como o «40 PV, Esquiva 10» do «No jogo»). O card, a mesa, o Grid e o editor calculam tudo com um motor só, o mesmo da ficha do jogador: se um Atributo muda, tudo o que depende dele muda junto. Ficam guardadas só as entradas e as escolhas que a conta não faz sozinha: a massa, a área e as medidas do corpo, em número; o nível de Couraça; o deslocamento, que é congelado (D-190), por meio de locomoção; a escolha da linha de PV na zona de transição, ou do Tamanho perto de um corte, só quando a ficha fizer essa escolha; a postura em que o Tamanho foi medido (D-213)."
- Origem: mensagem do autor de 24/10/2026, "Mudança de formato do JSON das criaturas (decisões do autor, 24/10)", item 1, com o exemplo aprovado `../tmp/arquiteto/bestiario/formato-json/lobisomem-exemplo.json`.
- Estado: **a implementar; por ora só o formato** ("Nada de código, de migração nem de Supabase agora: esta etapa é só o formato"). O formato, chave por chave, e a lista das contas do motor com a regra de cada uma estão em `../tmp/arquiteto/bestiario/formato-json/formato-criatura.md`. A Bestiarista continua os lotes no formato .md de hoje, e a conversão para o JSON novo vem depois, para todas de uma vez. O bloco de conferência da ficha .md (`{"v3":...}`) continua, porque é da ficha e não do JSON. Ainda não é verdade que a ficha do jogador e a criatura fazem a mesma conta em tudo: o peso erguido da ficha do jogador ainda é o antigo (D-184, `proxima-frente.md`). **Completada em 24/10/2026 pela D-228 e pela D-229:** o motor é um módulo só, e a ficha do jogador passa a usar a regra da criatura no PV e no peso erguido.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-217 · As formas da criatura: a principal no corpo do arquivo, e cada outra só com o que muda [tags: bestiario, criatura, json, formato, formas, transforma, variantes, licantropo, lobisomem, d-201, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; sem número na mensagem; o autor autoriza o registro): "Formas. A forma principal é a criatura completa, no corpo do arquivo (formaPrincipal diz qual é). Cada outra forma, em «formas», guarda só o que muda e herda o resto. Substituídos pela forma: atributos (em geral os físicos), aparencia, corpo, couraca, deslocamento, equipamento e ataques. Lista substituída é trocada inteira: se a forma tem «ataques», a lista dela troca a da principal. Marcados com as formas em que valem («formas»: «todas» ou uma lista de ids): habilidadesEspeciais, sentidos, fraquezas, resistências e imunidades. Sempre iguais em todas as formas: habilidades, habilidadesSec, especialidades, virtudes, vontade e centelha. Criatura de uma forma só usa o mesmo formato, sem «formas». É um card só."
- Origem: a mesma mensagem, item 2.
- Estado: **a implementar**, com a D-216. **Substitui o formato do campo `transforma` da D-201** (a proposta do Arquiteto de 22/10/2026, `{"principal": ..., "formas": [{id, nome}]}`): no lugar dele ficam `formaPrincipal` e `formas`, e cada forma guarda o que muda. A regra da D-201 (a ficha principal é a forma transformada, a híbrida ou a mais forte) e o id da forma continuam. Leitura do Arquiteto, pelo exemplo: o objeto substituído (`atributos`, `corpo`, `deslocamento`) troca chave por chave, e o que a forma não diz vem da principal (a forma humana do exemplo só traz Força e Vigor). As Artes não estão em nenhuma das três listas; a proposta é que fiquem iguais em todas as formas (`formato-criatura.md`, seção 4, item 7). **Completada em 24/10/2026 pela D-230:** `artes`, `fisiologia` e `aptidoes` passam a ser substituídas pela forma, e os itens do `comoLuta` são marcados com as formas.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-218 · Os nomes das chaves: português sem acento, plural para lista, e valem para a criatura e para a ficha do jogador [tags: bestiario, criatura, ficha, json, formato, nomes, chaves, atributos, habilidades, virtudes, bravura, valor, c-15, supabase, migracao, d-189, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisões 64 e 65 na numeração do autor; o autor autoriza o registro): "Nomes (decisões 64 e 65): em português, sem acento, com maiúscula a partir da segunda palavra (habilidadesEspeciais, nomeIngles, idAntigo); plural para o que guarda vários itens (atributos, habilidades, habilidadesSec, habilidadesEspeciais, virtudes, ataques, formas, sentidos), singular para um valor (vontade, aparencia, couraca, centelha); trocas: attrs → atributos; skills → habilidades; skills2 → habilidadesSec; habilidades (as especiais) → habilidadesEspeciais; virtues → virtudes; willpower → vontade; porte → tamanho (quando guardado); dimensoes → corpo; nos ataques, atrib e pericia saem (o corpo a corpo usa sempre o maior entre Força e Destreza, e o motor escolhe); a Habilidade do ataque fica em «habilidade»; Bravura passa a ser «bravura» (com a migração da decisão 64, o id «valor» da C-15 pode mudar junto); tabelas e colunas do banco, quando houver, usam sublinhado; as chaves dentro do JSON, não. Os nomes novos valem para a criatura E para a ficha do jogador (decisão 64). A migração do Supabase só acontece quando todas as mudanças estiverem decididas, e o autor vai dar o acesso nessa hora."
- Origem: a mesma mensagem, item 3.
- Estado: **a implementar, sem migração agora.** Muda a D-189 só no id: o nome da Virtude continua Bravura, e o id `valor`, que a D-189 mantinha "pelo C-15" (a C-15 de `docs/simulacao/caixa/jogador-novo-consertos.md`, e não a C-015 do registro), pode passar a `bravura` com a migração. O levantamento de onde cada chave é lida e gravada, na criatura, na ficha do jogador e no Supabase pelo código, está em `../tmp/arquiteto/bestiario/formato-json/correspondencia-nomes.md`. **Completada em 24/10/2026 pelas D-231 a D-233:** a ficha do jogador é a base do JSON único, e `spec`, `spec2`, `defSpec` e `livreNome` ganharam destino.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-219 · O que sai do JSON da criatura [tags: bestiario, criatura, json, formato, v3, notas-observacao, pendente, tags, conceito, ameaca, ordem, variantes, deslocamento, fonte, ecologia, d-174, d-201, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; sem número na mensagem; o autor autoriza o registro): "Saem do JSON: v3, notasObservacao (ficam na ficha .md), pendente, notas, tags, conceito, categoriaLegada, ameacaLegada (vira «ameaca»), ordem, variantes (vira «formas») e os três deslocamentos repetidos. A «fonte» (o bloco do Pathfinder/D&D) fica fora do exemplo; ainda é decisão do autor se vai para um arquivo de referência à parte. A ecologia fica em português."
- Origem: a mesma mensagem, item 4.
- Estado: **a implementar**, com a D-216. Muda a frase do manual (seção 5.2, item 22) que toda ficha repete nas Notas de observação: "Só no JSON na implementação" deixa de valer, porque as notas ficam na ficha .md. O manual e as fichas não mudam agora, porque a Bestiarista continua no formato de hoje; a frase se troca na conversão. A D-174 (a nota de observação relida antes de a ficha ir para o site) continua. Em aberto: a `fonte`, que o autor ainda decide. **Completada em 24/10/2026 pela D-222 e pela D-223:** o que as notas de observação diziam volta ao JSON como a lista `revisao`, e a `fonte` vai para um arquivo de referência à parte.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-220 · O ataque com arma do livro guarda só a arma e a Habilidade [tags: bestiario, criatura, json, formato, ataques, armas, equipamento, habilidade-especial, d-190, d-197, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; sem número na mensagem; o autor autoriza o registro): "Ataque com arma do livro guarda só o id da arma e a Habilidade («arma»: «espada-curta»); dado, Velocidade, Acerto, Nível de Perfuração e o que mais houver vêm do catálogo de armas, como na ficha do jogador. Ataque natural guarda tudo. Habilidade especial que sai de um ataque diz qual («ataque»: «Mordida»)."
- Origem: a mesma mensagem, item 5.
- Estado: **a implementar**, com a D-216. Segue a D-190 (o equipamento da criatura pelos ids de `armas.json`, `armaduras.json` e `escudos.json`). **Mudada em 24/10/2026 pela D-221, só na velocidade:** o ataque natural não guarda a `velocidade`, que é a soma do `pgr`.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-221 · As chaves que o dragão pediu estão aprovadas; o pgr fica, a velocidade sai, o comoLuta é lista e não há nota de trabalho no texto [tags: bestiario, criatura, json, formato, dragao, segundo-tamanho, apoio, envergadura, base, regra, rajada, como-luta, pgr, velocidade, sem-regra-ainda, d-216, d-220, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 66 na numeração do autor; o autor autoriza o registro): "Aprovadas as chaves novas do dragão (segundoTamanho, apoio, comprimentoSemCauda, envergadura, caudaGrossa, base, regra, comoLuta, prendeRespiracao, camuflagem, escavacao no deslocamento), com estas correções: o «pgr» fica com esse nome (Preparo, Golpe e Recuperação, em Ticks); a «velocidade» sai de todos os ataques, porque é a soma de P + G + R e o motor calcula; «comoLuta» é sempre lista, em todas as criaturas, inclusive no lobisomem; nada de nota de trabalho dentro de texto da criatura (como «(site)», «o autor decide», «C-046»), nem «(sem regra ainda)» no meio de uma descrição: isso vai sempre em campo próprio."
- Origem: mensagem do autor de 24/10/2026, "Decisões do autor (24/10)", decisão 66 (`../tmp/arquiteto/msg-autor-24-10-decisoes-66-68.txt`), sobre o `dragao-branco-jovem-exemplo.json` e o `formato-criatura.md` da D-216.
- Estado: **a implementar**, com a D-216; aplicada em 24/10/2026 nos dois exemplos e no `formato-criatura.md` (`../tmp/arquiteto/bestiario/formato-json/`). **Muda a D-220 só na velocidade:** o ataque natural guarda tudo, menos a `velocidade`, que o motor soma. A proposta `fases` do Arquiteto caiu. Os nomes que o Arquiteto propôs e o autor ainda não aprovou (`semMassa` e `volume`, `tamanhoEscolhido`, `linhaPV`, `cargaMedida`, `bonusPV`, e a `classe: "sem regra ainda"` nos sentidos) seguem como proposta no `formato-criatura.md`. **Completada em 24/10/2026 pela D-225:** os nomes que eram proposta estão aprovados.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-222 · A lista de revisão de cada criatura substitui a marca de provisório [tags: bestiario, criatura, json, formato, revisao, provisorio, extrapolacao, notas-observacao, habilidade-especial, d-174, d-197, d-219, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 67 na numeração do autor; o autor autoriza o registro): "Marca de provisório: «provisorio»: true sozinho não diz o que está provisório. No lugar dela, cada criatura tem uma lista própria de revisão, que diz o campo exato e o motivo. Proposta de formato (ajuste se precisar): [...] Ela substitui as notasObservacao e as marcas [provisório] e [extrapolação] das fichas, cobre qualquer campo (atributo, PV, ataque, habilidade, corpo) e é o que o autor vai usar na revisão final. Fica no JSON-fonte; diga se deve ir ou não para o JSON público. A D-197 passa a apontar para essa lista." O trecho cortado é o exemplo de formato do autor, `"revisao": [{ "campo": ..., "motivo": ... }]`, com três entradas, que está na mensagem.
- Origem: a mesma mensagem, decisão 67.
- Estado: **a implementar**, com a D-216. O formato ficou o do autor, `{campo, motivo}`, com o `campo` como caminho com ponto (a forma pelo id, o item de lista pelo `nome`); as regras de montagem e o que não entra (`[conta]`, `[referência de jogo]` e as notas que registram decisão já tomada) estão no `formato-criatura.md`, seção 7. Os dois exemplos ganharam a lista (18 entradas no lobisomem e 17 no dragão). **Muda a D-197:** a linha `regra da ficha` não leva mais o PROVISÓRIO no JSON; a habilidade fica na `revisao` até o autor revisar. **Completa a D-219:** as notas de observação saem do JSON, e o que elas diziam volta como `revisao`. A D-174 continua: a nota da decisão provisória é a entrada da lista. O manual (5.2, itens 9 e 22) e as fichas .md não mudam agora; mudam na conversão. **Em aberto com o autor:** se a lista vai ao JSON público. A recomendação do Arquiteto é que não vá (fica fora do `monsters.json`, como hoje o conversor já apaga as marcas do texto publicado). **Resolvido em 24/10/2026 pela D-224:** a lista fica só no JSON-fonte, fora do JSON público e do card, e o site não tem etiqueta "em revisão".
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-223 · A fonte do Pathfinder e do D&D vai para um arquivo de referência à parte [tags: bestiario, criatura, json, formato, fonte, pathfinder, dnd, referencia, veterana, isenta, d-219, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 68 na numeração do autor; o autor autoriza o registro): "A «fonte» (o bloco do Pathfinder/D&D) sai do JSON da criatura e vai para um arquivo de referência à parte, no repositório e fora do site, com o id da criatura como chave. A Veterana e a Isenta consultam ali."
- Origem: a mesma mensagem, decisão 68.
- Estado: **a implementar**, com a D-216. Resolve o que a D-219 deixava em aberto ("ainda é decisão do autor se vai para um arquivo de referência à parte"). Proposta do Arquiteto, à espera do autor: `docs/bestiario/fontes-criaturas.json`, um objeto com o id como chave e o bloco `fonte` de hoje sem mudança como valor; são 309 blocos em 324 criaturas (`formato-criatura.md`, seção 8). **Completada em 24/10/2026 pela D-225:** o nome e o lugar estão aprovados como propostos.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-224 · A lista de revisão fica só no JSON-fonte, sem etiqueta no site [tags: bestiario, criatura, json, formato, revisao, json-publico, card, d-222, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 69 na numeração do autor; o autor autoriza o registro): "A lista «revisao» fica só no JSON-fonte e não vai para o JSON público nem para o card. O objetivo é sanar todas as revisões; não há etiqueta «em revisão» no site."
- Origem: mensagem do autor de 24/10/2026, "Decisões do autor (24/10)", decisão 69 (`../tmp/arquiteto/msg-autor-24-10-decisoes-69-71.txt`), resposta à pergunta que a D-222 deixou em aberto.
- Estado: **a implementar**, com a D-216. Resolve o ponto em aberto da D-222, como o Arquiteto recomendou. Na implementação, a `revisao` fica fora do `monsters.json`, do `monsters-mesa.json` e do endpoint `/dados/criatura/<id>.json` (o `gen-monsters.mjs` não a copia para o `monsters.json`, de onde saem os outros dois; a lista `FORA_DA_MESA` sozinha não bastaria, porque só recorta o `monsters-mesa.json`), e só o editor das fichas a mostra. A marca curta no card, que o Arquiteto deixara como opção, cai. Aplicada em 24/10/2026 no `formato-criatura.md`, seção 7.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-225 · As chaves propostas e o arquivo de fontes estão aprovados [tags: bestiario, criatura, json, formato, sem-massa, volume, tamanho-escolhido, linha-pv, carga-medida, bonus-pv, sentidos, sem-regra-ainda, fonte, d-221, d-223, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 70 na numeração do autor; o autor autoriza o registro): "Aprovadas as chaves propostas (semMassa e volume, tamanhoEscolhido, linhaPV, cargaMedida, bonusPV e a «classe» nos sentidos) e o arquivo de fontes em docs\bestiario\fontes-criaturas.json, com o id da criatura como chave, como você propôs."
- Origem: a mesma mensagem, decisão 70.
- Estado: **a implementar**, com a D-216. Completa a D-221 (os nomes que ela deixava como proposta) e a D-223 (o nome e o lugar do arquivo). O arquivo é `docs/bestiario/fontes-criaturas.json`, um objeto com o id da criatura como chave e o bloco `fonte` de hoje sem mudança como valor (`formato-criatura.md`, seção 8). Com a D-224 e a D-226, o autor deu o formato do JSON por fechado.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-226 · O Tamanho nas jogadas que não são de ataque é regra do livro, e não da ficha da criatura [tags: bestiario, criatura, tamanho, furtividade, ficha, mestre, lacunas-do-livro, d-087, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 71 na numeração do autor; o autor autoriza o registro): "Furtividade e Tamanho: a regra não fica na ficha da criatura. Ela é descrita no livro (nas ações ou na própria Habilidade). A ficha informa só o Tamanho e as dimensões da criatura; o Mestre aplica a regra na mesa. Vale para qualquer jogada que não seja de ataque. Na lista de lacunas do livro, anote: escrever a regra do Tamanho na Furtividade (o autor aprovou a escala de 3 por categoria; falta dizer se é relativa à criatura que procura ou fixa contra o Médio)."
- Origem: a mesma mensagem, decisão 71, resposta à pergunta da Furtividade que seguia aberta (decisoes-autor de 19/10/2026, §8, fora do repositório).
- Estado: **a implementar**. Anotada em 24/10/2026 nas lacunas do livro (`../tmp/arquiteto/bestiario/lacunas-do-livro.md`, seção 2), com a pergunta que falta. A ficha .md e o manual não mudam: a ficha já guarda a Furtividade como Habilidade, sem somar nada pelo Tamanho. O card mostra a Furtividade da ficha como está, com o Tamanho e as dimensões. A tabela `furtividadeCriatura` de `regras.json`, que hoje estima pelo porte e pela categoria a Furtividade das 122 criaturas sem ficha v3 (`scripts/lib-bestiario.mjs:177-193`), deixa de ser usada quando elas tiverem ficha; isso entra no plano da conversão, para o autor aprovar. O acerto pelo Tamanho (D-077) é jogada de ataque e continua na conta do motor.
- A dúvida (relativo a quem procura ou fixo contra o Médio) foi fechada pela D-309 (R30, 04/11/2026): fixo contra o Médio, em toda jogada que não é de ataque, a Furtividade incluída. A regra está no livro, na Régua Comum.

### D-227 · As 122 criaturas sem ficha ganham ficha nova, e o site troca de formato só com as 324 [tags: bestiario, criatura, json, formato, conversao, bestiarista, lotes, d-216, d-210, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 72 na numeração do autor; o autor autoriza o registro): "As 122 criaturas sem ficha ganham ficha nova pela Bestiarista, como as outras. O site troca para o formato novo só quando as 324 tiverem ficha; nenhuma é convertida a partir do texto. A Bestiarista pausa os lotes até o formato unificado fechar, e retoma em seguida."
- Origem: mensagem do autor de 24/10/2026, "Decisões do autor (24/10)", decisão 72, resposta à pergunta 1 do plano da conversão (`../tmp/arquiteto/bestiario/formato-json/plano-conversao.md`).
- Estado: **em vigor para os lotes; a troca no site, a implementar.** A Bestiarista pausou em 24/10/2026, sem ficha pela metade: o último lote entregue é o 24, e o 25 (os elementais) parou antes da primeira ficha. Na troca, a tabela `furtividadeCriatura` (D-226) sai, porque não sobra criatura sem ficha. Antes de os lotes voltarem, o manual ganha o que a D-230 pede por forma (`../tmp/arquiteto/bestiario/formato-json/plano-conversao.md`, etapa A0). **A etapa A0 foi feita em 24/10/2026, à noite** (D-230, Estado), e a Bestiarista retoma os lotes.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-228 · Um motor de cálculo só, chamado na montagem do site e no navegador [tags: motor, calc, bestiario, criatura, ficha, card, mesa, grid, editor, d-216, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 73 na numeração do autor; o autor autoriza o registro): "Um motor de cálculo só, um módulo chamado na montagem do site e no navegador (card, mesa, Grid, ficha do jogador e editor)."
- Origem: a mesma mensagem, decisão 73, resposta à pergunta 2 do plano da conversão.
- Estado: **a implementar.** Completa a D-216. A lista de cada conta que existe hoje, com quando ela é substituída pelo motor e quando é apagada, está no plano da conversão, seção 5 (pedido do autor na mesma mensagem: "Nada fica convivendo depois da troca"). O motor serve à criatura e ao jogador, e absorve o `calc.ts`.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-229 · O jogador usa a fórmula das criaturas para PV e peso erguido, sem calibração antes [tags: personagem, ficha, pv, peso-erguido, massa, halterofilismo, musculatura, motor, d-184, d-216, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisões 74 e 79 na numeração do autor; o autor autoriza o registro): "O jogador usa a mesma fórmula das criaturas para PV e peso erguido (a R15 já leva em conta o Halterofilismo e a Musculatura). A troca é direta, sem tabela de calibração antes; a pendência da D-184 sobre a calibração fica cancelada."
- Origem: a mesma mensagem, decisões 74 e 79, resposta à pergunta 3 do plano da conversão.
- Estado: **a implementar**, com o motor (D-228). Cancela a pendência da D-184 ("Antes do livro, a calibração vai ao autor"). Na ficha do jogador, o PV não muda: o livro já dá a cada raça a linha da tabela da massa (`racas.md:50`, `vida-ferimentos-cura.md:20-32`), e o código chega ao mesmo número pelo porte. Na mesa muda, porque ela tem contas próprias que já divergem da ficha (o PV do gnomo e do halfling, o das raças com Vitalidade, o Bloqueio gravado no banco; plano da conversão, etapa A5j). Muda o peso erguido (o humano de Força 6 e Halterofilismo 6 passa de 500 kg para 299 a 354 kg, D-184), e o commit leva o aviso. O Tamanho do jogador continua o porte da raça (D-140). A R15 pede a massa do personagem, que a ficha só tem em texto livre (`id.peso`, na página `/personagem`); a pergunta foi ao autor. **Completada pela D-234, que a substitui no PV:** o PV do personagem vem do Tamanho da raça (Pequeno para o gnomo e o halfling, Médio para as outras), e não da massa; a massa vai ao peso erguido e às faixas das manobras. A pergunta da massa foi respondida pela D-234, e a hora da troca pela D-237.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-230 · Artes, fisiologia e aptidões trocam pela forma, e o "como luta" ganha a marca das formas [tags: bestiario, criatura, json, formato, formas, artes, fisiologia, aptidoes, comoLuta, d-217, d-225, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 75 na numeração do autor; o autor autoriza o registro): "artes, fisiologia e aptidoes passam a ser substituíveis pela forma (quem não diz nada herda da principal). Os itens do comoLuta ganham a marcação de formas, como as habilidades especiais."
- Origem: a mesma mensagem, decisão 75, resposta à nota do plano da conversão (seção 1, item 4) sobre as quatro chaves que tinham ficado fixas.
- Estado: **a implementar**, só formato. Completa a D-217: `artes`, `fisiologia` e `aptidoes` entram na lista do que a forma substitui, e `comoLuta` na lista do que é marcado com as formas. Aplicada em 24/10/2026 no `formato-criatura.md` e nos dois exemplos: no lobisomem, a forma humana ganhou a camuflagem da ficha ("passa por gente comum"), que antes não tinha lugar. **No manual e no conferidor desde 24/10/2026, à noite** (etapa A0 do plano): na tabela Variantes, a forma diz as `Artes`, as linhas da seção Corpo e as `Aptidões` quando mudam nela; cada linha das Manobras e dos Sentidos de quem tem a linha Formas termina com `**[formas: todas]**` ou `**[formas: <nome>, <nome>]**`, que o conversor de hoje tira do texto do card (`manual-fichas-criatura.md`, seção 5.2, itens 3, 9, 10, 12 e 14). O `confere_etapa2.py` cobra os dois, com erro na ficha nova e aviso nas nove fichas com Formas aprovadas antes (bralani, bruxa-verde, couatl, deva-astral, doppelganger, dragao-dourado-adulto, homem-rato-forma-humana, lobisomem, rakshasa), que se ajustam pelo fluxo de ajuste (cópias corrigidas em `fichas-novas`, que o Arquiteto congela e a Revisora confere antes da entrada), como as consequências de decisão da D-208 e da D-211; o teste com defeito plantado dá 43 OK, 0 FALHA. **Pela D-242 (25/10/2026, a implementar)**, até a troca de formato o conversor passa a escrever no card, como texto, em que forma vale cada linha, em vez de tirar a marca.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-231 · Um JSON só: a ficha do jogador é a base, e a criatura acrescenta o que é dela [tags: ficha, personagem, bestiario, criatura, json, formato, nomes, especialidades, supabase, migracao, d-218, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 76 na numeração do autor; o autor autoriza o registro): "JSON unificado: a ficha do jogador é a base do formato, com os nomes novos (decisões 64 e 65); a criatura acrescenta só o que é dela (corpo, formas, ataques naturais, habilidadesEspeciais, elementos, comportamento, revisao e o que mais for só de criatura). As Especialidades ficam agrupadas por Habilidade nos dois: «especialidades»: { «armas»: [ { «foco»: «espada longa», «valor»: 2 } ] }, e «especialidadesSec» do mesmo jeito."
- Origem: a mesma mensagem, decisão 76.
- Estado: **a implementar.** Completa a D-218. Aplicada em 24/10/2026 no `formato-criatura.md` (seção 9) e nos dois exemplos: as `especialidades` da criatura, que eram uma lista com a Habilidade em cada item, passam a ser agrupadas, e a `origem` (`natural` ou `livro`) fica dentro do item, como coisa só de criatura (leitura do Arquiteto); pelo mesmo princípio, as `artes` da criatura viram objeto id → nível, como o `arte` do jogador, e o `equipamento` dela passa às peças do jogador (`arsenal`, `armaduras`); essas duas são leitura do Arquiteto, aplicada no formato, que o autor confirma ou desfaz. A tabela da ficha do jogador, chave por chave, está em `../tmp/arquiteto/bestiario/formato-json/ficha-jogador-correspondencia.md`; os nomes que a decisão não deu são proposta do Arquiteto, à espera do autor. **As duas leituras foram confirmadas pela D-238**, que também leva os objetos da criatura ao formato do jogador (`bolsas`).
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-232 · A "Especialidade situacional" das Defesas sai da ficha do jogador [tags: ficha, personagem, defesas, especialidade, defSpec, xp, supabase, migracao, d-218, d-231, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 77 na numeração do autor; o autor autoriza o registro): "A «Especialidade situacional» das Defesas (defSpec) não existe no jogo: é só Habilidade e Especialidade. O campo sai. Antes, confira se o livro fala disso em algum lugar e quantas fichas salvas no banco têm esse bônus (pelo código, sem acessar o banco agora). Na migração, o que existir vira Especialidade comum ou volta como XP; proponha qual."
- Origem: a mesma mensagem, decisão 77.
- Estado: **a implementar**, com a migração da ficha do jogador. **Completada pela D-235:** nenhuma ficha salva tem o campo, e ele só sai; a proposta de devolver o XP e a contagem no banco caem. Conferido em 24/10/2026, pelo código e sem acessar o banco: **Aplicada na D-522 (07/12/2026): o `defSpec` saiu da ficha do jogador.**
  - o campo `defSpec` nasce em `fresh()` (`src/lib/ficha-engine.ts:208`) e cobra XP pela curva da Especialidade primária (`:2165`), mas nenhuma conta de Defesa o lê, e nenhum leitor fora da `ficha-engine.ts` o cita;
  - o editor dele ficou no ar uns 31 minutos, em 18/07/2026 (do `633492fe` ao `42799d5b`, que tirou a interface); desde então nenhuma ficha consegue lançá-lo, a não ser por arquivo importado ou editado à mão;
  - o único JSON do repositório com a chave é `scripts/fixtures/kael.json`, vazio. a contagem no banco fica para a migração, com a consulta em `../tmp/arquiteto/bestiario/formato-json/plano-conversao.md`, seção 6;
  - o livro não tem um campo à parte, mas tem texto que a decisão corrige: `src/content/chapters/defesas.md:88-97` diz "Toda **Especialidade** é **situacional**" e dá os exemplos por Defesa ("**Social**: «contra sedução»"; "**Mental**: «contra controle»"), e Social e Mental não são Habilidades; as fórmulas das linhas 69, 70, 76 e 82 terminam em "+ Especialidade"; e `src/data/regras.json:881-898` põe `"especialidade": true` nas Defesas, com "Vale igual nas três Defesas". Anotado nas lacunas do livro (seção 3): reescrever os exemplos como Especialidades de Esquiva, Bloqueio, Sociabilidade e Integridade. Fora do livro, dizem o contrário `Defesas_revisao.md:156-160` e `Combate_Social.md:100`;
  - Proposta do Arquiteto, para o autor: volta como XP. O XP gasto não é guardado, e a ficha o recalcula a cada abertura (`ficha-engine.ts:2157-2181`), então tirar o campo devolve o XP sozinho. Virar Especialidade comum esbarraria nos limites de hoje (só com a Habilidade 2 ou mais, e até metade do nível; `ficha-engine.ts:281-294,441-443`).
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.
- Redação de 05/11/2026 (item 130 de `99-sem-decisao.md`, editorial): em `defesas.md`, *Especialidade: o foco que só vale às vezes*, os exemplos da Social e da Mental passam a ser da Sociabilidade e da Integridade, com uma frase de que a Especialidade de uma Defesa é a da Habilidade que a compõe.

### D-233 · As três secundárias livres em chaves numeradas, com o nome dentro [tags: ficha, personagem, habilidades-secundarias, livre, especialidades, json, nomes, d-218, d-231, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 78 na numeração do autor; o autor autoriza o registro): "As secundárias livres ficam em três chaves numeradas, com o nome dentro (por exemplo «habilidadeSecLivre1»: { «nome»: «Falcoaria», «valor»: 2 }). Proponha onde elas ficam (dentro de habilidadesSec ou ao lado) e onde ficam as Especialidades delas."
- Origem: a mesma mensagem, decisão 78.
- Estado: **a implementar**, com a migração da ficha do jogador. Hoje o nome fica em `livreNome["livre-1"]`, o valor em `skills2["livre-1"]` e as Especialidades em `spec2["livre-1"]` (`ficha-engine.ts:78,90,213,421-422`). A proposta do Arquiteto, para o autor, está em `../tmp/arquiteto/bestiario/formato-json/formato-criatura.md`, seção 9: as três chaves ao lado de `habilidadesSec`, e as Especialidades delas em `especialidadesSec`, pela mesma chave. **Completada pela D-236:** as três chaves ficam dentro de `habilidadesSec`, e as Especialidades delas em `especialidadesSec`, na mesma chave.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-234 · A massa do personagem é um número: o Tamanho e o PV vêm da raça, e o peso erguido vem da massa [tags: personagem, ficha, massa, tamanho, pv, peso-erguido, racas, gnomo, halfling, motor, d-140, d-184, d-229, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 80 na numeração do autor; o autor autoriza o registro): "A massa do personagem é um número e é usada nas contas correspondentes. Para o personagem, o Tamanho vem da raça, e não da massa: gnomo e halfling são Pequenos, as outras raças jogáveis são Médias, mesmo com massa fora do normal da raça (exemplos do autor: um elfo de 25 kg continua Médio, um gnomo de 50 kg continua Pequeno, um orc de 500 kg continua Médio). O PV do personagem sai desse Tamanho da raça (a linha do Pequeno para gnomo e halfling, a do Médio para o resto), como o livro já dá. O peso erguido leva em conta a massa do indivíduo e muda com o valor que o jogador escolher. Os limites da massa seguem o que já está decidido no registro; não traga essa pergunta de novo."
- Origem: mensagem do autor de 24/10/2026, a segunda "Decisões do autor (24/10)", decisões 80 a 85, resposta à pergunta 1 do Arquiteto (a massa do personagem, para a R15).
- Estado: **a implementar**, com o motor (D-228), no dia da troca (D-237). **Completa a D-229 e a substitui no PV:** o PV do personagem não sai da massa, e sim do Tamanho da raça (D-140): a linha do Pequeno (20 + Vigor × 2) para o gnomo e o halfling, a do Médio (25 + Vigor × 3) para as outras, e a Vitalidade por cima no meio-orc e no orc (`racas.md:113,129`). A massa entra no peso erguido (a R15, D-184) e nas outras contas que usam a massa do corpo, que são a faixa de massa das manobras e da trava (tamanho-decisoes-2, item 1; D-180, ponto 20); é a leitura do Arquiteto de "usada nas contas correspondentes", aplicada no plano da conversão.
  - **Os limites** são as faixas do tamanho-decisoes-3, item 18 ("Faixas de massa das raças, como ponto de partida", [DECIDIDO]), o item que o autor citou para o gnomo (D-179, complemento 3, item 1): halfling 20 a 28 kg, gnomo 20 a 30, elfo 42 a 65, humano 60 a 80, meio-elfo 50 a 90, anão 70 a 100, orc 80 a 140, meio-orc 70 a 110 (este último não é número do autor: o item 18 o registra como proposta de Claude, aceita no [DECIDIDO]). Elas são o normal da raça: a massa fora delas é aceita (os exemplos do autor), a ficha nova começa no meio da faixa, e o que a massa fora do normal muda na mesa fica com o Mestre (tamanho-decisoes-3, item 19, sugestão; D-087). Vão ao `racas.json` na troca.
  - **O livro diverge em dois pontos e se corrige no mesmo commit:** `racas.md` escreve halfling 20–35 kg e elfo 40–65 kg, e não dá a massa do humano nem a do meio-orc. A frase do Estado do complemento 3 da D-179 ("os dois ficam como estão") valia para o texto do livro naquela publicação e fica substituída aqui. A frase "Vida pela massa (de X a Y kg)" das raças também muda, porque o PV não segue a massa (`../tmp/arquiteto/bestiario/lacunas-do-livro.md`, seção 3).
  - **A faixa do gnomo:** no relato do Arquiteto que levou a pergunta 1 ao autor, a faixa do gnomo saiu "20 a 35 kg". Foi erro do Arquiteto na mensagem: nenhum arquivo de regra a trazia, e vale 20 a 30 kg (`racas.md:73`; D-179, complemento 3, item 1). A zona de transição do PV citada junto deixou de pesar, porque o PV do personagem não sai da massa.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-235 · Nenhuma ficha salva tem o defSpec, e o campo só sai [tags: ficha, personagem, defesas, especialidade, defSpec, xp, migracao, d-232, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 81 na numeração do autor; o autor autoriza o registro): "Não há bônus situacional de Defesa (defSpec) em nenhuma ficha salva; o campo só sai."
- Origem: mensagem do autor de 24/10/2026, a segunda "Decisões do autor (24/10)", decisões 80 a 85, resposta à pergunta 2 do Arquiteto.
- Estado: **a implementar**, com a migração da ficha do jogador (parte B do plano da conversão). **Completa a D-232:** o campo sai sem migração de valor, sem devolução de XP e sem a contagem no banco que o plano previa (`../tmp/arquiteto/bestiario/formato-json/plano-conversao.md`, seção 6, refeita). O texto do livro sobre a Especialidade situacional continua a corrigir (lacunas do livro, seção 3). **Aplicada na D-522 (07/12/2026).**
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-236 · As três secundárias livres ficam dentro de habilidadesSec [tags: ficha, personagem, habilidades-secundarias, livre, especialidades, json, nomes, d-231, d-233, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 82 na numeração do autor; o autor autoriza o registro): "As três secundárias livres ficam dentro de habilidadesSec, porque são Habilidades secundárias («habilidadeSecLivre1» e as outras, com o nome e o valor)."
- Origem: mensagem do autor de 24/10/2026, a segunda "Decisões do autor (24/10)", decisões 80 a 85, resposta à pergunta 3 do Arquiteto.
- Estado: **a implementar**, com a migração da ficha do jogador. **Completa a D-233.** As Especialidades delas ficam em `especialidadesSec`, na mesma chave (`especialidadesSec.habilidadeSecLivre1`), pelo agrupamento por Habilidade da D-231: consequência direta, aplicada no formato. Na ficha do jogador, `habilidadesSec` passa a ter as três chaves com `{nome, valor}` ao lado das de número; na criatura continua id → número, porque ela não tem livre. Quem soma as secundárias (o XP, o card, o resumo da mesa) lê o `valor` dessas três.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-237 · A ficha do jogador passa ao motor no mesmo dia das criaturas [tags: personagem, ficha, motor, conversao, troca, mesa, d-227, d-228, d-229, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 83 na numeração do autor; o autor autoriza o registro): "A ficha do jogador passa ao motor novo junto com as fichas das criaturas, no mesmo dia."
- Origem: mensagem do autor de 24/10/2026, a segunda "Decisões do autor (24/10)", decisões 80 a 85, resposta à pergunta 4 do Arquiteto (a etapa A5j do plano da conversão).
- Estado: **a implementar.** Completa a D-227 e a D-228: no plano, a etapa A5j vai no mesmo dia da A5, e o site não roda dois motores durante os lotes. É nessa troca que a mesa deixa de dar ao gnomo e ao halfling o PV do Médio (34 contra 26, com Vigor 3) e de gravar no banco um Bloqueio diferente do da ficha (plano, A5j).
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-238 · Artes, objetos e equipamentos da criatura seguem o formato da ficha do jogador [tags: bestiario, criatura, json, formato, artes, equipamento, bolsas, d-231, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 84 na numeração do autor; o autor autoriza o registro): "Artes, objetos e equipamentos da criatura seguem o formato da ficha do jogador." E, no fim da mesma mensagem: "Com isso o formato unificado fica fechado."
- Origem: mensagem do autor de 24/10/2026, a segunda "Decisões do autor (24/10)", decisões 80 a 85, resposta ao item 5 das perguntas do Arquiteto (os nomes propostos e as três leituras).
- Estado: **a implementar**, só formato. **Confirma as duas leituras do Arquiteto que a D-231 marcava:** as `artes` da criatura como objeto id → nível, e o `equipamento` dela com as peças do jogador (`arsenal`, `armaduras`). Os objetos que a criatura carrega e que não são arma, escudo nem armadura vão, como no jogador, em `bolsas` (leitura do Arquiteto de "objetos", aplicada no formato). Com esta decisão e as D-234 a D-237, o autor deu o formato unificado por fechado. Os nomes da ficha do jogador que nenhuma decisão deu e a `origem` dentro das Especialidades da criatura não tiveram resposta um a um: com o formato fechado, ficam como o Arquiteto propôs (`../tmp/arquiteto/bestiario/formato-json/ficha-jogador-correspondencia.md`), e o autor confirma ou desfaz.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-239 · O arquivo morto: o que nada cita vai para lá, e o que o registro cita fica, com o aviso [tags: documentos, arquivo-morto, manual, registro, veterana, bestiarista, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026; decisão 85 na numeração do autor; o autor autoriza o registro): "Arquivo morto pela opção recomendada: mova o grupo 1 (inclusive os da Veterana e da Bestiarista, com este ok do autor); os arquivos que o registro cita ficam onde estão, com o aviso no topo («substituído; vale o manual e o registro») e o arquivo onde está a regra atual; reescreva as seções 0.2 e 0.3 do manual."
- Origem: mensagem do autor de 24/10/2026, a segunda "Decisões do autor (24/10)", decisões 80 a 85, resposta à lista do Arquiteto (`../tmp/arquiteto/bestiario/arquivo-morto-proposta.md`), pedida na mensagem das decisões 72 a 79 ("O manual e o registro passam a ser a única fonte").
- Estado: **aplicada em 24/10/2026** pelo Arquiteto:
  - **97 itens do grupo 1 movidos** (95 na primeira passada; a conferência da Revisora achou mais dois na pasta da Veterana, `tamanho-regras.md` e `tamanho-vigor-porte.md`, cópias sem aviso de dois arquivos que ficam com o aviso na pasta do Arquiteto, e eles foram movidos também) para uma pasta `arquivo-morto\` por dono (a do Arquiteto, a da Veterana, a do pacote da Bestiarista e a de `tmp\isenta\`), cada uma com um LEIA-ME; a lista, com o caminho de antes e o de agora, em `../tmp/arquiteto/bestiario/arquivo-morto-movidos-2026-10-24.tsv`. Antes de mover, uma varredura procurou cada nome nos documentos vivos (o registro, o manual, o LEIA-ME e o registro do pacote, os documentos do formato, as lacunas, a próxima frente, o estado e os documentos da Veterana): o `sub-bestiario.md` da Veterana, que estava no grupo 1, ficou onde está, com o aviso, porque `veterana-1.md` e `veterana-1b.md` o citam; as citações do `formato-criatura.md` foram trocadas para o caminho novo;
  - **65 arquivos citados pelo registro ou pelo manual** ficaram onde estão, com o aviso no topo ("Substituído; vale o manual e o registro.") e o arquivo onde está a regra atual;
  - **o manual**: as seções 0.2 e 0.3 reescritas. A regra tem duas fontes, o registro e a seção 3 do manual; os arquivos de decisão de antes são a procedência, e não fonte de regra;
  - **no repositório**, `Defesas_revisao.md` e `Combate_Social.md` ganharam o aviso só no ponto que a D-232 substitui (a Especialidade situacional das Defesas), porque o resto deles não foi conferido contra o livro;
  - a linha 123 do LEIA-ME do pacote, que a lista apontava, é a tabela de onde está a cópia de cada arquivo que o manual cita: não diz que eles são fonte, não aponta para arquivo movido, e fica como está. A atualização do pacote de 24/10 diz à Bestiarista que eles são procedência.

### D-240 · A segunda linha de Constrição de cauda da salamandra é erro de importação do site e sai [tags: bestiario, criatura, salamandra, constricao, engolir, linha-duplicada, inventario, lote-25, b20]
- Data: 2026-10-24
- Decisão (autor, 24/10/2026, recebida pela Bestiarista; registrada a pedido do autor em 25/10/2026, decisão 88 na numeração do autor; o autor autoriza o registro): "a linha repetida que fala em «engolir 1 alvo» é erro de importação do site. Fica de fora e é registrada como «linha duplicada do site, descartada», para o Arquiteto pôr no inventário."
- Origem: pergunta 2 do lote 25 (`../tmp/bestiarista-fichas/perguntas-autor.md`, "A salamandra que «engole»"), levada ao autor pelo manual, 4.4, item 4 (toda habilidade publicada que a ficha quer tirar vai ao autor).
- Estado: **aplicada na ficha** da salamandra (lote 25, em `fichas-v3` desde 24/10/2026: fica a Constrição pelo Agarrar do livro) e no inventário (`../tmp/arquiteto/bestiario/habilidades-especiais-inventario.md`, seção 6.17, como "descartada"). No site, entra com a publicação dos lotes 25 a 28.

### D-241 · O golpe dos cinco planares passa a Pesado, como o dos golens e dos gigantes [tags: bestiario, criatura, ataque, golpe-planar, pesado, elemental, djinn, efreeti, marid, shaitan, lote-25, lote-26, lacunas-do-livro, inventario, b20]
- Data: 2026-10-25
- Decisão (autor, 25/10/2026; decisão 87 na numeração do autor; o autor autoriza o registro): "O golpe dos cinco planares (elemental da terra grande, djinn, efreeti, marid, shaitan) passa a Pesado, o mesmo caminho dos golens e gigantes. A perda de dado deles sai do inventário, e a lacuna «golpe de criatura planar mais pesado que o Médio» sai da lista. Peça o ajuste à Bestiarista pelo fluxo de ajuste." Com a observação do autor: "o autor não tinha decidido que eles ficavam no Médio; só mandou anotar a lacuna."
- Origem: mensagem do autor de 25/10/2026, guardada em `../tmp/arquiteto/msg-autor-25-10-decisoes-87-89.txt` (as aspas internas do autor, retas no original, vão aqui como «» para não fechar a citação); pergunta A do Arquiteto de 24/10/2026, sobre o "Golpe planar" do site (2 dados, corte), que os lotes 25 e 26 tinham feito golpe Médio de 1 dado por escolha da ficha, com a perda no inventário (seções 6.17 e 6.18) e a lacuna anotada a pedido do autor.
- Estado: **a implementar.** A lacuna saiu de `../tmp/arquiteto/bestiario/lacunas-do-livro.md` em 25/10/2026. O ajuste das cinco fichas foi pedido à Bestiarista pelo fluxo de ajuste (cópias corrigidas em `fichas-novas`, congeladas pelo Arquiteto e conferidas pela Revisora antes da entrada); as linhas da perda de dado saem do inventário na entrada do ajuste, porque o inventário descreve o que está em `fichas-v3`. No site, entra com a publicação dos lotes 25 a 28.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-242 · Até a troca de formato, o card diz em que forma vale cada linha das fichas com várias formas [tags: bestiario, criatura, formas, conversor, card, comoLuta, d-230, b20]
- Data: 2026-10-25
- Decisão (autor, 25/10/2026; decisão 89 na numeração do autor; o autor autoriza o registro): "Até a troca de formato, o conversor escreve no card, como texto, em que forma vale cada linha das fichas com várias formas. Branch com a Executora, conferência da Revisora, e o merge espera o meu ok."
- Origem: mensagem do autor de 25/10/2026, guardada em `../tmp/arquiteto/msg-autor-25-10-decisoes-87-89.txt`; pergunta C do Arquiteto de 24/10/2026, sobre o card das nove fichas com Formas ajustadas pela D-230 (o conversor de então tirava a marca `**[formas: ...]**` do texto do card).
- Estado: **a implementar**, numa branch da Executora, com a conferência da Revisora; o merge espera o ok do autor. É a mesma branch da publicação dos lotes 25 a 28 (`bestiario-publicacao-25-28`), a pedido do autor na mesma mensagem: "prepare a publicação de tudo o que está em fichas-v3 e ainda não está no site (os lotes que faltarem, o ajuste das 9 com formas junto com o conversor da decisão 89, e o ajuste do golpe Pesado quando entrar). Uma branch só". (Correção de 25/10/2026: este Estado dizia "Por escolha do Arquiteto".) Muda o que o Estado da D-230 dizia do conversor ("que o conversor de hoje tira do texto do card"), só até a troca de formato. **Substituída em parte pela D-243 (25/10/2026):** o site fica congelado até a Fase 4; a branch `bestiario-publicacao-25-28` (`09f896b4`, `b8a32c91`, `2e06e4d8`) e a `bestiario-publicacao-29` (`99130b0d`) ficam paradas, sem merge, e o conversor da forma no card segue na Fase 3, que as usa como base ou as descarta.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-243 · O plano final do bestiário: as sete decisões da seção 5, todas na opção (a) [tags: bestiario, criatura, plano, processo, publicacao, revisora, bestiarista, lotes, registro, entrada-automatica, b20]
- Data: 2026-10-25
- Decisão (autor, 25/10/2026; o autor autoriza o registro): "O autor aprovou as 7 decisões da seção 5 na opção (a)." As sete, no texto do plano (`../tmp/arquiteto/PLANO-FINAL-BESTIARIO.md`, seção 5): 1. Publicação: "O site fica congelado até a Fase 4, exceto conserto de erro grave." 2. Revisora: "Só antes de publicar, antes do banco e na amostra do fim da Fase 2." 3. Entrada das fichas: "Script automático, sem o Arquiteto por lote." 4. Dúvidas na produção: "Escolha provisória, anota e segue." 5. Registro: "Só regras, um commit por fase." 6. Implementação: "Começa já, em paralelo, com as 229 fichas." 7. Coordenação: "Nova conversa de coordenação a partir deste arquivo."
- Origem: mensagem do autor de 25/10/2026, guardada em `../tmp/arquiteto/msg-autor-25-10-plano-fase0.txt`; o plano escrito pelo coordenador a pedido do autor, com as fases 0 a 5.
- Estado: **Fase 0 aplicada em 25/10/2026** pelo Arquiteto; as Fases 1 a 5 a fazer. Na Fase 0:
  - o guia curto da ficha, `../tmp/arquiteto/GUIA-FICHA.md`, no lugar do manual na leitura da Bestiarista (o manual fica como consulta); o `../tmp/arquiteto/PERGUNTAS.md` único, com o texto de trabalho em 27 cards, as notas para a revisão final e o tamanho do lote;
  - uma fonte por coisa: a Bestiarista lê o guia, `fichas-v3` e o vocabulário (`../tmp/arquiteto/bestiario/dados/`) direto da pasta do Arquiteto, só leitura; as cópias do pacote dela e as fichas congeladas da Executora foram para o arquivo morto de cada dono, com o `estado-2026-10-22.md` (lista em `../tmp/arquiteto/bestiario/arquivo-morto-movidos-2026-10-25.tsv`); vale o `../tmp/arquiteto/ESTADO.md`;
  - a entrada automática, `../tmp/arquiteto/bestiario/entrada-automatica.mjs`: congela o lote, confere `fichas-v3` inteira com ele numa cópia (conferidor, volta byte a byte, `teste_confere_d190.py`), guarda a cópia de antes, copia, regenera o editor e escreve a linha no `ESTADO.md`; se uma porta falha, nada entra. Provada com o lote 29 (o resultado é igual byte a byte ao `fichas-v3` de hoje) e com cinco erros plantados, cada um recusado sem mudar nada;
  - as branches `bestiario-publicacao-25-28` e `bestiario-publicacao-29` paradas, sem merge; a Executora encerrada.
  - Substitui em parte a D-204 (a Revisora por lote) e a D-242 (o fluxo da branch). **Não substitui a D-210** (lotes de 8 e de 4): o plano fala em lotes "de 10 a 15", mas o tamanho do lote não estava entre as sete; vai ao autor como a pergunta 3 do `PERGUNTAS.md`, e até a resposta vale a D-210. **Respondida em 25/10/2026:** "10 a 15 para criaturas parecidas, 4 para tipo novo", como processo e sem D nova; a D-210 fica substituída na prática (ver o Estado dela).
  - Pela decisão 5, este registro sobe ao `main` só na Fase 4, com a conferência da Revisora, junto dos outros commits de registro da fase.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb`, deploy verde; migração 41 rodada no banco no mesmo dia; `../tmp/arquiteto/PLANO-FASE4.md`). A Fase 5 começa: as provisórias, os campos `revisao` e os pareceres da leitura de fora.

### D-244 · Montarias próprias de raça: o carneiro dos anões, o lobo de guerra dos orcs e o cervo dos elfos [tags: lore, racas, montaria, transporte, imagens, anao, orc, elfo]
- Data: 2026-10-25
- Decisão (autor, 25/10/2026, para as imagens de transporte): montarias próprias de raça, adotadas:
  - anões: carneiro de montanha anão, cerca de 1,20 m na cernelha, robusto, com chifres enrolados;
  - orcs: lobo de guerra orc, cerca de 1,50 m na cernelha, bem maior que o lobo e o worg do bestiário;
  - elfos: cervo élfico de montaria, do porte de um alce, cerca de 1,80 m na cernelha, com galhada.
  "As alturas são propostas de imagem; se forem virar ficha de bestiário, passam pelo fluxo normal das fichas."
- Origem: mensagem do autor de 25/10/2026, sobre as imagens de transporte.
- Estado: **registrada**, para as imagens. Nada em `src/`; nenhuma ficha de bestiário criada. Se uma delas virar ficha, segue o fluxo das fichas (D-243).

### D-245 · Tecnologia dos gnomos: o balão de ar quente é comum; dirigível e barco a vapor são raros e caros [tags: lore, racas, gnomo, tecnologia, transporte, imagens]
- Data: 2026-10-25
- Decisão (autor, 25/10/2026, para as imagens de transporte): "balão de ar quente é comum entre os gnomos; dirigível e barco a vapor existem, mas são peças raras e caras."
- Origem: mensagem do autor de 25/10/2026, sobre as imagens de transporte.
- Estado: **registrada.** Resolve em parte o ponto aberto "tecnologia e supressão" do arquivo de cultura dos gnomos (o que é comum e o que é raro); o resto do ponto segue aberto. Nada em `src/`.

### D-246 · A Regeneração das criaturas é classificação, ainda sem regra de jogo: "Regeneração N · sem regra ainda" [tags: bestiario, criatura, regeneracao, sem-regra-ainda, tecnica, trol, oni, vampiro, linnorm, lacunas-do-livro, b20]
- Data: 2026-10-26
- Decisão (autor, 26/10/2026, resposta refeita da pergunta 2b; o autor autoriza o registro, mensagem de 28/10/2026): "a regeneração ainda não é regra do livro; por ora só se classifica em níveis para comparar («Regeneração N · sem regra ainda», sem nível máximo), com a origem (natural, sobrenatural, mágica) e o que a para no texto. O N sai do número que o Pathfinder ou o texto de referência dá; revisa-se depois." Na 2b-1, no mesmo dia: "a regeneração das criaturas ainda não é regra; todas as quinze ficam «Regeneração X · sem regra ainda», quanto maior melhor, inclusive as sete que usavam a Técnica (o texto antigo vai à revisao, com o antes)." Na 2d: "os três linnorms ficam «Regeneração X · sem regra ainda», com o X pela fonte; a frase errada sai."
- Origem: perguntas 2b, 2b-1 e 2d de `../tmp/arquiteto/PERGUNTAS.md` (a regeneração do trol, de graça, saía melhor que a do oni, pela Técnica `regeneracao`; a frase dos linnorms dizia que o livro não tinha a regra). As aspas internas do autor vão como «».
- Estado: **a implementar** nas fichas, por lote de ajuste da Bestiarista (as quinze, as sete da Técnica incluídas). A Técnica `regeneracao` do livro (`tecnicas.json`) continua para o personagem; a criatura não a usa. Substitui a resposta 2b-0 (a duração de uma ativação, "o Mestre decide"), que perde o objeto. Lacuna em `../tmp/arquiteto/bestiario/lacunas-do-livro.md`.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.
- Completada pela D-326 (R47, 05/11/2026): a fraqueza da criatura na regeneração tem duas formas, e a ficha diz qual. A regra da regeneração segue "sem regra ainda": a R46 (D-325) é diretriz para a bancada (B21).

### D-247 · O Tamanho do dragão segue a postura: em voo o de asas abertas, em terra o de asas fechadas; no misto guarda-se o de terra [tags: bestiario, criatura, dragao, tamanho, segundo-tamanho, postura, voador, d-213, d-215, b20]
- Data: 2026-10-26
- Decisão (autor, 26/10/2026, pergunta 2e; o autor autoriza o registro, mensagem de 28/10/2026): "o dragão voando tem o Tamanho de voo (asas abertas); em terra, o de terra (asas fechadas). No misto, o Mestre decide qual conta. A área segue o método do branco jovem (decisão de corpo, da Bestiarista)." Na 2e-1, (b): "o principal guardado é o de asas fechadas (em terra); o de asas abertas vai como Segundo Tamanho, e na mesa o Mestre escolhe."
- Origem: perguntas 2e e 2e-1 de `../tmp/arquiteto/PERGUNTAS.md` (os oito dragões do lote 23 davam como principal o de asas abertas pela regra antiga, e a D-215 já a restringia a quem luta voando).
- Estado: **a implementar** nas fichas dos dragões, por lote de ajuste da Bestiarista. Completa a D-213 e a D-215 para o dragão que luta nas duas posturas.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-248 · A tag Sangramento vale para a lâmina serrilhada e para a garra que a fonte descreve rasgando, sempre com −1 de Acerto [tags: bestiario, criatura, sangramento, garra, arma, acerto, glaive, girallon, trol, b20]
- Data: 2026-10-26
- Decisão (autor, 26/10/2026, perguntas 33.1 e 34.1, opção a; o autor autoriza o registro, mensagem de 28/10/2026): "a tag Sangramento vale para a lâmina serrilhada e para a garra que a fonte descreve rasgando, sempre com o preço do livro, −1 de Acerto («Troca um pouco de Acerto pelo dano contínuo», armas.json, espada-serrilhada). A garra comum de fera não ganha. Vale para a glaive do diabo barbado, as garras do girallon e as do trol."
- Origem: perguntas 33.1 (a glaive do diabo barbado levava a regra da Espada Serrilhada) e 34.1 (a garra natural e a tag) de `../tmp/arquiteto/PERGUNTAS.md`; o livro, `vida-ferimentos-cura.md`, dá a tag a "lâminas serrilhadas, garras". As aspas internas do autor vão como «».
- Estado: **a implementar** nas fichas, por lote de ajuste. O efeito do Sangramento é o do livro (igual à Margem, até 3).
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.
- **Nota (12/11/2026, D-372):** a glaive do diabo barbado continua com o Sangramento e o −1 de Acerto, agora escritos na ficha dele, e não mais pelo item do catálogo.

### D-249 · Três armas novas no catálogo: corrente farpada, chicote e glaive serrilhada [tags: bestiario, criatura, armas, catalogo, corrente, chicote, glaive, sangramento, diabo, balor, b20]
- Data: 2026-10-26
- Decisão (autor; o autor autoriza o registro, mensagem de 28/10/2026): na pergunta 33.2, 26/10/2026, opção b: "o livro ganha os itens (corrente farpada e chicote) no armas.json, com números do autor". Números aprovados no mesmo dia: "Corrente farpada: Haste de Guerra, duas mãos, P/G/R 3/1/3 (Velocidade 7), 1 dado +0, Corte, Acerto 0 (a Haste dá +1; a tag Sangramento custa −1, pela 33.1), Defesa da arma 0, tags alcance e sangramento, 180 pc, 4 kg." "Chicote: Leve, uma mão, Destreza, P/G/R 1/1/3 (Velocidade 5), 1 dado −2, Corte, Acerto +1, Defesa da arma 0, Penetração 0, tag alcance, 20 pc, 1 kg." Na 36.1, 27/10/2026: "o armas.json ganha o item «glaive serrilhada», com os números da Alabarda mais a tag Sangramento e Acerto −1 (de 0 para −1); preço e peso os da Alabarda (280 pc). O formato não muda; a ficha do diabo barbado cita o item."
- Origem: perguntas 33.2 (os ataques de corrente do diabo chifrudo e do kyton e o chicote do balor) e 36.1 (a glaive do diabo barbado) de `../tmp/arquiteto/PERGUNTAS.md`. As aspas internas do autor vão como «».
- Estado: **a implementar**: os três itens entram no `armas.json` pela Executora, na branch da Fase 3, e vão ao ar na publicação única. O uso de cada criatura (o balor com o chicote, os 9 m e o puxão como regra da ficha; o kyton com o ataque natural Médio, sem o item) é decisão de ficha e fica nas fichas.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.
- **Substituída em parte pela D-372 (12/11/2026):** a glaive serrilhada deixa de ser item do catálogo; o item passa a ser a Glaive lisa (`glaive`), e a glaive serrilhada fica como ataque da ficha do diabo barbado. A corrente farpada e o chicote não mudam.

### D-250 · Paralisia, atordoamento e petrificação ficam "sem regra ainda" em todas as fichas, até o livro decidir [tags: bestiario, criatura, condicoes, paralisia, atordoamento, petrificacao, imobilizado, sem-regra-ainda, lacunas-do-livro, b20]
- Data: 2026-10-26
- Decisão (autor, 26/10/2026; o autor autoriza o registro, mensagem de 28/10/2026): na pergunta 33.3, "paralisia e atordoamento ficam «sem regra ainda» em todas as fichas (inclusive as que usavam o Imobilizado e as que escreviam o efeito na habilidade), até o livro decidir, como a Regeneração. Vai ao lacunas-do-livro.md." Na 33.2: "Atordoar do chifrudo: sai da corrente e fica «sem regra ainda», junto com a 33.3." Na 35.2: "todas «sem regra ainda», até o livro decidir, como a paralisia e o atordoamento (33.3). Vai ao lacunas-do-livro.md."
- Origem: perguntas 33.3, 33.2 e 35.2 de `../tmp/arquiteto/PERGUNTAS.md` (o livro não tem as condições Paralisado, Atordoado nem Petrificado; as fichas aprovadas usavam o Imobilizado, regra da ficha ou o efeito escrito na habilidade). As aspas internas do autor vão como «».
- Estado: **a implementar** nas fichas, por lote de ajuste; as três lacunas estão em `../tmp/arquiteto/bestiario/lacunas-do-livro.md`.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto. As lacunas do livro seguem abertas.
- **Substituída pelas D-283, D-284 e D-285** (R10, R11 e R12, 03/11/2026): paralisia, atordoamento e petrificação deixam de ser "sem regra ainda" e ganham regra no livro (Cap. IX, Condições).

### D-251 · A teia de toda criatura vai pelo Preso da Rede do livro [tags: bestiario, criatura, teia, rede, preso, aranha, b20]
- Data: 2026-10-26
- Decisão (autor, 26/10/2026, pergunta 35.1, opção a; o autor autoriza o registro, mensagem de 28/10/2026): "a teia de toda criatura vai pelo Preso da Rede do livro. Os números da Rede são do livro; o alcance e os usos (6 m, 3 vezes por cena na aranha-gigante) são de cada ficha."
- Origem: pergunta 35.1 de `../tmp/arquiteto/PERGUNTAS.md` (a aranha das fases e a regra da teia da aranha-gigante); o livro, `armas-e-armaduras.md`, a Rede.
- Estado: **a implementar** nas fichas que tecem, por lote de ajuste.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-252 · O formato ganha `corpo.naoErgue`, independente de `semMassa` [tags: bestiario, criatura, formato, peso-erguido, sem-massa, incorporeo, b20]
- Data: 2026-10-26
- Decisão (autor, 26/10/2026, pergunta P5 da Executora, opção a; o autor autoriza o registro, mensagem de 28/10/2026): "entra no formato a chave que diz que a criatura não ergue (a Executora a chamou `naoErgue`), ao lado de `semMassa`, condicional, só em quem escreve «não ergue». `semMassa` sozinha não basta: o elemental do ar é sem massa e ergue 80,32 kg. Nenhuma ficha muda."
- Origem: pergunta P5 da Fase 3 (`../tmp/executora/fase3/perguntas.md`), em `../tmp/arquiteto/PERGUNTAS.md`. As aspas internas do autor vão como «».
- Estado: **no formato** (`../tmp/arquiteto/bestiario/formato-json/formato-criatura.md`, 2.2); o leitor, pela Executora, na Fase 3.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-253 · A linha `livro:` guarda só o que a criatura acrescenta: `tecnica`, `arte` e `texto` [tags: bestiario, criatura, formato, livro, tecnica, arte, habilidades-especiais, b20]
- Data: 2026-10-26
- Decisão (autor, 26/10/2026, pergunta P7 da Executora, opção a refeita; o autor autoriza o registro, mensagem de 28/10/2026): "entram no formato as chaves `tecnica`, `arte` e `texto`. O `texto` guarda só o que a criatura acrescenta à regra do livro (o detalhe próprio, como «segura a presa no chão com o pé», e o limite de jogo, como «só descendo»), sem repetir o texto do livro e sem número que o motor calcula. As linhas que só resumem outra parte da ficha (Elementos, Furtividade com número) e as que copiam o efeito da Técnica ou da Arte se enxugam no lote de ajuste da Bestiarista."
- Origem: pergunta P7 da Fase 3 (`../tmp/executora/fase3/perguntas.md`), em `../tmp/arquiteto/PERGUNTAS.md`. As aspas internas do autor vão como «».
- Estado: **no formato** (2.5); as fichas, por lote de ajuste.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-254 · O deslocamento aceita decimal [tags: bestiario, criatura, formato, deslocamento, merfolk, b20]
- Data: 2026-10-27
- Decisão (autor, 27/10/2026, pergunta 36.2, opção a; o autor autoriza o registro, mensagem de 28/10/2026): "nenhuma regra nem o formato (formato-criatura.md, linha 86) exige inteiro no deslocamento; o leitor e o esquema passam a aceitar decimal (0,5). O formato não muda. Os três valores do merfolk (Batalha, Arranque, Corrida) a Bestiarista decide, como decisão de número."
- Origem: pergunta do lote ajustes-humanoide-03 ("Movimento fracionário em terra", o merfolk que se arrasta a 0,5 m por Tick), em `../tmp/arquiteto/PERGUNTAS.md`.
- Estado: **a implementar** no leitor e no esquema, pela Executora, na Fase 3. O formato só ganha a frase que diz que o número pode ser decimal.
- Nota (autor, 28/10/2026, pergunta P15 da Executora, opção a, em `../tmp/arquiteto/PERGUNTAS.md`): "`deslocamento.terra` passa a ser condicional no formato, como voo, nado, escavação e escalada. Ausente quer dizer «não anda», e o card escreve isso. Nenhuma regra exigia a terra; era uma suposição do formato de 24/10. As 21 fichas não mudam." Aplicada em `../tmp/arquiteto/bestiario/formato-json/formato-criatura.md` (tabela, `deslocamento.terra`); a implementar no leitor, no esquema e no card, pela Executora. As aspas internas do autor vão como «».
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-255 · Bônus da fonte: o valor da fonte na escala do autor, no alvo que a fonte dá; sem origem, o rótulo do site [tags: bestiario, criatura, bonus, defesa, jogada, deflexao, resistencia, atributo, b20]
- Data: 2026-10-27
- Decisão (autor; o autor autoriza o registro, mensagem de 28/10/2026): na pergunta 37.1, 27/10/2026, opção a: "a escala do autor, medida pelo valor da fonte, e não pelo rótulo do site. Bônus de +2 na fonte: +2 na jogada ou +2 na defesa. Bônus de +4 na fonte: +1d6 na jogada ou +4 na defesa. Sem origem na fonte (gigante do fogo), vale o rótulo do site («+1d» = +2; «+2d» = +1d6 ou +4). O alvo vem da fonte: deflexão vai à Defesa Física (Esquiva e Bloqueio), resistência nos testes vai à Defesa Mental, perícia vai à jogada da perícia; nunca à Absorção. As defesas do livro são três: Física (Bloqueio e Esquiva), Mental e Social." Na 37.3, 28/10/2026, opção a: "a 37.1 vale para qualquer valor. Na defesa, 1 para 1 com o valor da fonte [...]. Na jogada, o valor fixo, e cada 4 viram +1d6. O bônus que depende de atributo (a graça da ninfa, pelo Carisma) usa o número do atributo correspondente na ficha do Centelha, não o da fonte."
- Origem: perguntas 37.1 e 37.3 de `../tmp/arquiteto/PERGUNTAS.md` (os bônus "+Nd" do site em oito criaturas, e os valores da fonte que não são +2 nem +4). Na citação, a "perícia" do autor é a Habilidade. As aspas internas do autor vão como «».
- Estado: **a implementar** nas fichas, por lote de ajuste. Os casos de uma criatura (o domínio do vento do djinn, a esquiva do sátiro e o terreno difícil dele, descritivo) ficam nas fichas.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto.

### D-256 · Resistência à magia é classificação, ainda sem regra: "Resistência à magia X · sem regra ainda", com o X da fonte [tags: bestiario, criatura, resistencia-a-magia, sem-regra-ainda, defesa-mental, lacunas-do-livro, b20]
- Data: 2026-10-27
- Decisão (autor, 27/10/2026, pergunta 37.2, opção a; o autor autoriza o registro, mensagem de 28/10/2026): "ainda não há regra; o mesmo caminho da Regeneração (2b): «Resistência à magia X · sem regra ainda», com o X igual ao valor da fonte (SR 25 vira 25). Saem o +2 e o +3 provisórios das 21 fichas que têm o poder. Vai ao lacunas-do-livro.md."
- Origem: pergunta 37.2 de `../tmp/arquiteto/PERGUNTAS.md`. As aspas internas do autor vão como «».
- Estado: **a implementar** nas 21 fichas, por lote de ajuste; lacuna em `../tmp/arquiteto/bestiario/lacunas-do-livro.md`. Mesmo caminho da D-246.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto. A lacuna do livro segue aberta.
- **Substituída pela D-280** (R7, 03/11/2026): a resistência à magia ganha regra, em três graus (+2, +4, +6). A R7 cita a D-255; o "sem regra ainda" é este, e a D-255 continua.
- Para os golens, a D-324 (R45, 05/11/2026): ignoram as Artes que mexem no corpo ou na mente; o dano de elemento segue a resistência e a Absorção.

### D-257 · Enxame: o bloco `enxame` guarda os indivíduos por quadrado e o Tamanho equivalente; o PV do quadrado é conta do motor [tags: bestiario, criatura, enxame, pv, formato, tamanho, d-101, d-216, b20]
- Data: 2026-10-28
- **Provisória na P13.** A P10 é resposta do autor; a P13 não foi confirmada expressamente por ele e vale como escolha provisória (D-174) até a Fase 5. Fontes: a resposta do autor à F4.6, 28/10/2026, "publicar com as escolhas provisórias e responder na Fase 5", com a lista das provisórias que o Arquiteto anotou com ela ("Vão provisórias: a foice do espantalho, a P14 e a P13 (a D-257 sem confirmação expressa do autor)"), hoje em `../tmp/arquiteto/PLANO-FASE4.md`, seção 1; e a P13 em `../tmp/arquiteto/PERGUNTAS.md`: "Escolha provisória (sem confirmação expressa do autor; vai à Fase 5, PLANO-FASE4 F4.6)".
- Decisão (autor, 28/10/2026, pergunta P10; aplica a decisão do autor de 20/10/2026 sobre o PV dos enxames). Na P10, opção a: "o formato ganha um bloco `enxame` com os indivíduos por quadrado e a massa do quadrado cheio; o motor calcula o PV do quadrado como uma criatura daquela massa, pela decisão do autor de 20/10/2026 (o quadrado cheio conta como criatura do tamanho equivalente; o PV cai na proporção dos indivíduos; abaixo de um quarto deixa de ser enxame), e o card mostra «PV por quadrado». Nenhum PV por quadrado escrito no JSON (D-216)." Na P13, escolha provisória, sem confirmação expressa do autor: a opção 1 da Executora, "guardar tamanhoEquivalente e usar a decisão de 20/10": a massa do quadrado cheio sai e entra o Tamanho equivalente, dado explícito da ficha, porque a massa física dá outro PV (aranhas de 25 g e Vigor 2: 1 pela massa e 24 pela linha Pequena).
  - A decisão de 20/10/2026 que ela aplica (`decisoes-autor-2026-10-19.md`, §11 e §13): "PV dos enxames: o quadrado cheio conta como uma criatura de tamanho equivalente, com PV de 20 + Vigor x 2 até 25 + Vigor x 3, conforme a criatura (um enxame de morcegos pode contar como criatura média; um de ratos, como pequena). Proporcional à quantidade: com metade dos indivíduos, metade do PV." e "Enxames de insetos (formigas, vespas, centopeias, aranhas): o quadrado cheio conta como criatura Pequena (20 + Vigor x 2)."
  - A regra, no formato: o bloco `enxame` tem só `individuosPorQuadrado` (inteiro positivo) e `tamanhoEquivalente` (id de Tamanho). O motor calcula o PV do quadrado cheio como o de uma criatura do Tamanho equivalente, com o Vigor do indivíduo e o `bonusPV`; o PV acompanha a proporção de indivíduos presentes; abaixo de um quarto do cheio deixa de ser enxame. Corpo, Atributos e Habilidades continuam os do indivíduo, e a massa em `corpo` não entra nessa conta. O card mostra "PV por quadrado". O bloco não guarda PV, fração nem quantidade mínima.
  - Quem diz o quê: o "um quarto" é da resposta do autor à P10 (a decisão 10 de 19/10 diz só "Há um mínimo de indivíduos para um quadrado contar como enxame"). Os arredondamentos (o PV para baixo; o mínimo para cima) são do texto da Executora no pedido de formato, e o do mínimo só pesa nas centopeias (250 ÷ 4).
- Origem: P10 de `../tmp/arquiteto/PERGUNTAS.md`; P13 de `../tmp/executora/fase3/perguntas.md` (a contradição entre a massa física e o Tamanho equivalente); o texto do formato em `../tmp/executora/fase3/pedidos-formato.md`; a ordem do autor ao Arquiteto, 28/10/2026, para aplicar e registrar. A decisão de 20/10 mora em `../tmp/arquiteto/bestiario/decisoes-autor-2026-10-19.md` e não tinha entrada própria no registro até esta. As aspas internas do autor vão como «».
- Estado: **implementada** na branch `bestiario-implementacao` (`1a3074a0`), fora do site até a Fase 4; a parte da P13 (`tamanhoEquivalente` no lugar da massa) é **provisória** e vai à confirmação do autor na Fase 5; formato em `../tmp/arquiteto/bestiario/formato-json/formato-criatura.md` (seções 1, 2.2, 2.6 e 3). As oito fichas de enxame já escrevem a quantidade e o Tamanho equivalente na linha `PV base`; nenhum lote de ajuste.
- Fase 4: **no ar em 29/10/2026** (merge `4cb057fb` no `main`, deploy verde; migração 41 rodada no banco no mesmo dia). O que dela estava nas 324 fichas e no código da branch foi publicado junto. **A parte da P13 (`tamanhoEquivalente`) continua provisória e vai à Fase 5** (PLANO-FASE4, F4.6).
- Fase 5: **a P13 deixa de ser provisória** (F5.26, confirmada pelo autor em 29/10/2026, D-263); o Tamanho equivalente fica limitado a Pequeno e Médio até nova decisão (F5.3).
- Completada pelas D-311 (R32, ferir), D-312 (R33, dentro) e D-313 (R34, o Tamanho), de 04/11/2026: para atacar e ser atacado o quadrado cheio é Médio; o `tamanhoEquivalente` segue só para o PV. O item 138 (controle de enxame) é caso de ficha.

### D-258 · O JSON guarda dados, o site faz as contas (criatura e ficha do personagem); complemento da D-208 [tags: formato, json, criatura, ficha, motor, conta, d-208, d-216]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026): "É MUITO importante separar o que o json precisa guardar de informações e o que o site vai pegar de informação para os cálculos. Isso serve também para json de ficha de personagem." Complemento da D-208, do autor: "no corpo a corpo, o card calcula pelo maior entre Força e Destreza e a maior Habilidade entre Briga e Armas, mais o termo da Centelha; o JSON não guarda a Habilidade do corpo a corpo."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, "Princípio do autor, 29/10/2026"; auditoria do Arquiteto em `../tmp/arquiteto/json-guarda-calcula.md` (com as tabelas chave a chave em `json-guarda-calcula-tabelas.md`).
- Estado: **a implementar** (Fase 5, Executora). Estende a D-216 ("nenhum número que o motor calcula fica no JSON") à ficha do personagem. Na criatura, a `habilidade` do ataque corpo a corpo sai do JSON pela D-208 completada. As decisões A1 a A4 (D-259 a D-262) aplicam o princípio.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026): na criatura, a Habilidade do corpo a corpo saiu do JSON; na ficha, pela D-259 a D-261.

### D-259 · A1: a ficha do personagem guarda o item inteiro, com todos os números [tags: ficha, personagem, equipamento, arma, armadura, escudo, item, d-258]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, A1, opção a, ampliada): "vale para todo item com estatística (arma, armadura, escudo e outros). A ficha guarda o item inteiro, com todos os números, editáveis; o site soma na conta (ex.: `armas.espada.acerto = 1` soma 1 na jogada quando o personagem usa essa arma). O item do personagem não muda se o do livro mudar. O id do catálogo pode ficar só como origem."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, A1. Motivo: a auditoria (`json-guarda-calcula.md`, seção 2) achou que a ficha guarda a referência ao catálogo e só os campos trocados, e o resto muda quando o catálogo muda.
- Estado: **a implementar**, com migração da ficha (42 fichas) e mudança na `/ficha`, no `equip.ts` e na mesa. **Substitui, para o personagem, o modelo "referência + ajuste"** do `equip.ts` (`mod`/`ajuste`). Não vale para a criatura (D-262).
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026); a migração 42 rodou em produção em 30/10/2026 (carimbo `c5b845f7aa03a935`, 42 de 42 batem com o conversor, 0 peças sem item).

### D-260 · A2: a massa do personagem só fica guardada quando o jogador a escreve [tags: ficha, personagem, massa, corpo, migracao, d-234, d-258]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, A2, opção a): "a massa só fica guardada quando o jogador a escreve; vazia, o site calcula pelo padrão da raça. As 36 fichas que a migração 41 preencheu com o padrão voltam a ficar vazias (migração 42, junto com a próxima publicação; o estado de antes está no ficha-real.json)."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, A2.
- Estado: **a implementar**: migração 42 (as 36 fichas da lista de revisão da conferência da 41, `../tmp/arquiteto/passo6/04-confere-3.json`) e a `/ficha` calculando a massa vazia pelo padrão da raça.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026); a 42 apagou as 36 massas em produção em 30/10/2026.

### D-261 · A3: nenhuma ficha guarda combate; o resumo do banco perde as contas prontas [tags: ficha, personagem, criatura, combate, resumo, banco, d-190, d-258]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, A3): "nenhuma ficha (personagem ou criatura) guarda combate. Ticks, posição, quem está no combate e condições do combate ficam só nas tabelas do combate. Condições duradouras (cansado, doente, ferido, envenenado) talvez um dia na ficha, hoje não existem. O resumo do banco perde as contas prontas; Defesas, Iniciativa, deslocamento do personagem e as demais contas o site calcula. O deslocamento da criatura continua dado (D-190)."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, A3.
- Estado: **a implementar**: `personagens.resumo` sem contas prontas (migração), e a aba Grupo e o combate calculando a partir da ficha.
- Fase 5: **no ar na parte da ficha** (merge `6f67500e`, publicado em 30/10/2026): nenhuma ficha guarda combate. O `personagens.resumo` e as duas views ficam como estavam (P19: área do Mestre, fora desta fase).

### D-262 · A4: a criatura continua guardando a arma do livro pelo id; arma própria de criatura vira item do catálogo [tags: criatura, bestiario, equipamento, arma, catalogo, d-220, d-249]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, A4, opção a): "a ficha de criatura muda com a mudança do catálogo; continua guardando a arma do livro pelo id (D-220). Arma própria de criatura vira item do catálogo, como a glaive serrilhada."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, A4.
- Estado: **a implementar**. Confirma a D-220 para a criatura (e a diferença com o personagem, D-259). As armas próprias de criatura entram no `armas.json`, como a D-249 fez com a glaive serrilhada.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026).
- **Nota (12/11/2026, D-372):** a glaive serrilhada não é mais o exemplo desta decisão: pela I2 do autor, ela passa a ataque da própria ficha do diabo barbado. A I2 só trata da glaive.

### D-263 · Fase 5: as 86 perguntas, e as 9 que ficam como estão nas fichas [tags: bestiario, criatura, fase5, regra-da-ficha, lacunas-do-livro, d-081, d-087, d-243]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026): as 86 perguntas de `../tmp/bestiarista-fichas/fase5-perguntas-final.md` pela opção recomendada, com uma exceção na F5.1: "um valor próprio de não tem (nulo no JSON) cancela o meio herdado; a ficha e o card escrevem não anda, como na principal". Sobre o filtro do Arquiteto (`../tmp/arquiteto/fase5-filtro.md`), opção a: "as 9 ficam como estão nas fichas; as regras o autor cria depois, na trilha do livro (cada uma vai como proposta ao lacunas-do-livro.md). Na F5.34, a ficha segue a D-081 («o agarrado não age, não rola, e só se solta quando quem controla erra»), com o escape corrigido no texto das fichas de agarrar. As outras 77 vão pela recomendada; a F5.1 pela (b)."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, "F5-filtro"; o cabeçalho de `fase5-perguntas-final.md`.
- As regras gerais que saem das 77 e valem para várias criaturas:
  - **Forma que perde um meio** (F5.1, b): o nulo no JSON cancela o meio herdado da principal; a ficha e o card escrevem "não anda/voa/nada/escala", como na principal. Completa a D-217 e a nota da P15 na D-254.
  - **Área da forma** (F5.2): a forma que declara outro Tamanho declara a própria Área.
  - **Tamanho equivalente do enxame** (F5.3 e F5.26): só Pequeno e Médio, até nova decisão; a D-257 deixa de ser provisória na P13.
  - **`bonusPV` comum às formas** (F5.4): não muda entre formas.
  - **PV na troca de forma** (F5.15, a P14): a troca mantém o dano corrente e os ajustes salvos do encontro; o Mestre ajusta na mesa (D-087).
  - **Vigor do construto pelo material** (F5.28): confirmado (C-002, C-040).
  - **Classe do golpe natural pelo gesto** (F5.50) e **mergulho como ataque próprio, só descendo** (F5.54): confirmados.
  - **Zona de transição da tabela de PV** (F5.83): as escolhas das fichas confirmadas.
  - Os padrões de regra da ficha das outras perguntas ficam como estão nas fichas ("manter o efeito atual").
- Estado: **a aplicar** nas fichas, pelos lotes de `../tmp/bestiarista-fichas/plano-ajustes-fase5.md` (só os itens que mudam ficha: F5.1, F5.2, F5.34 e F5.84); no formato (F5.1 a F5.4); e no código, pela Executora (F5.1 e o nulo).
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026), com as fichas dos lotes fase5-01 a fase5-18.

### D-264 · R5: a migração 41 roda de novo, com o arquivo novo, para o carimbo bater [tags: banco, migracao, supabase, carimbo, migracao-41, fase5]
- Data: 2026-10-29
- Contexto: os commits `f20f1716` e `4d0230e5` da `fase5-correcoes` mudaram o `migracao-41.sql` depois de ele rodar em produção (29/10/2026). Os dados não divergem (a Revisora provou que o SQL novo dá o mesmo resultado), mas o carimbo gravado no banco (`de8d7707c1134b08`) não bate com o do arquivo novo (`9bca48e52d9c4711`).
- Decisão (autor, 29/10/2026, R5, opção c): "rodar a 41 de novo, com o arquivo novo, para o carimbo bater." Condições (do coordenador, sem objeção do autor): "1) antes, a Executora prova no Postgres local, sobre o estado de depois da primeira 41 aplicada ao ficha-real.json, que a segunda rodada não regrava a tabela de backup e não muda nenhuma das 42 fichas; se regravar, o SQL se conserta para não regravar; 2) só roda junto com a publicação da fase5-correcoes, depois do PROCEDE, para o banco não ter o carimbo de um arquivo que ainda não está no main; 3) quem roda é o Arquiteto, pelo roteiro do passo 6, com o token em arquivo naquele dia."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, "R5. A migração 41, que já rodou e cujo arquivo mudou na fase5-correcoes".
- Estado: **a implementar**, com a publicação da `fase5-correcoes`: a prova local da Executora (condição 1), o PROCEDE (condição 2), e a segunda rodada pelo Arquiteto pelo `../tmp/arquiteto/passo6-arquiteto.md` (condição 3). Não substitui a regra de não mexer em migração aplicada sem decisão: é a decisão.
- **Cumprida** em 30/10/2026: PROCEDE da Revisora, publicação (merge `6f67500e`, publicado em 30/10/2026), e a 41 rodada de novo pelo Arquiteto. Nenhuma ficha, backup, id de criatura nem `grupo_visivel` mudou; só o carimbo, de `de8d7707c1134b08` para `9bca48e52d9c4711`.

### D-265 · F5.2-b: o disfarce de tamanho variável ganha uma forma fixa, a humana [tags: bestiario, criatura, formas, variantes, tamanho, area, fase5, d-087, d-263]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, F5.2-b, opção a): "cada uma ganha uma forma de disfarce fixa e típica, a humana (Média, com a medida de um humano), com Área própria; o card diz que o Mestre pode escolher outra forma."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, "F5.2-b". Vale para o deva-astral, o dragão dourado adulto, o marid e a couatl, cujo disfarce imitava "a forma assumida". Completa a F5.2 da D-263 (a forma que declara outro Tamanho declara a própria Área).
- Estado: **a aplicar** nas quatro fichas, pelo lote `fase5-18` do `../tmp/bestiarista-fichas/plano-ajustes-fase5.md`.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026).

### D-266 · V1: a Força dobrada só na ação de Investida, e não no golpe comum (criatura e jogador) [tags: bestiario, criatura, ficha, ataque, forca, investida, mergulho, dano, veterana]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, V1, opção c): "a Força dobrada só quando a criatura usa a ação de Investida, e não no golpe comum. Vale para a Investida do livro (também do jogador). Os 21 ataques que somavam a Força duas vezes no golpe comum passam a Força × 1; na ação de Investida, Força × 2. A linha 104 do GUIA-FICHA («× 2 quando o corpo inteiro empurra») muda para isso."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, V1, do parecer da Veterana sobre o site no ar (`../tmp/veterana/parecer-f4.md`, G2).
- Estado: **no guia** (`../tmp/arquiteto/GUIA-FICHA.md`, linha 104, 29/10/2026); **a implementar** no texto do livro e no cabeçalho do bestiário (fase5-correcoes) e nas 21 fichas, pela Bestiarista (`../tmp/bestiarista-fichas/ajustes-parecer-f4.md`).
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026): o livro, o card e as 21 fichas.
- Completada pelo autor em 29/10/2026: as caudas e rabadas que varrem com o giro do corpo inteiro ficam com Força × 2 (como a F5.46 do tarrasque); só os 21 de investida e mergulho passam a Força × 1.

### D-267 · V2: o peso erguido do livro passa à fórmula da D-184 [tags: livro, corpo, peso-erguido, massa, r15, d-184, d-229, veterana]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, V2, opção a): "vale a D-184. A página do livro troca a tabela antiga pela fórmula (ou por uma tabela gerada dela), e explica a massa e o que é a R15."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, V2 (parecer da Veterana, G3).
- Estado: **a implementar** no livro (fase5-correcoes).
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026).

### D-268 · V3: o sopro segue a regra do livro de desviar de área [tags: bestiario, criatura, sopro, area, esquiva, veterana, d-263]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, V3): "o livro já tem a regra de desviar de ataque em área: a criatura se desloca para fora da área enquanto faz um teste. O sopro segue essa regra, como qualquer área; sai o «esquiva contra a jogada do sopro; quem passa leva metade» dos 24 cards, e o texto deixa de citar «a tabela» do guia. O Arquiteto localiza a regra no livro e cita o lugar."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, V3 (parecer da Veterana, M4). Não contradiz a D-263: lá o molde do Sopro ficou fora do livro; aqui o sopro só passa a usar uma regra de área que o livro já tem.
- Estado: **a implementar** nos 24 sopros, pela Bestiarista (`../tmp/bestiarista-fichas/ajustes-parecer-f4.md`, com o lugar da regra no livro).
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026): os 24 sopros.

### D-269 · P20: a Investida soma mais uma vez a Força (uma mão × 2, duas mãos × 3), com o +1d6; criatura e jogador [tags: combate, investida, forca, dano, arma, duas-maos, grid, d-266]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, P20, opção b): "a Investida soma mais uma vez a Força. Uma mão ou o corpo: de × 1 para × 2. Arma de duas mãos (montante, martelo de guerra, versátil com as duas): de × 2 para × 3. O +1d6 da Investida continua. Vale para criatura e jogador (complementa a V1). O Grid passa a aplicar a Força a mais da Investida (hoje soma só o +1d6): conserto."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, P20 (da Executora). Completa a D-266.
- Estado: **a implementar** na fase5-correcoes: o Grid, o texto da V1 no livro e o card. **Em parte substituída pela D-272** (30/10/2026): o +1d6 da Investida sai; a Força a mais continua.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026), com a D-272.

### D-270 · L1: o card da criatura separa "Poderes" de "Habilidades" [tags: bestiario, card, habilidades, poderes, vocabulario, leitora]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, L1, opção a): "o card ganha dois painéis, um «Poderes» (os poderes da criatura, o que hoje aparece em «Habilidades») e um «Habilidades» (as Habilidades de treino: Armas, Esquiva, Furtividade...), para a palavra querer dizer no card o mesmo que no livro."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, L1, do parecer da Leitora-novata (`../tmp/leitora/parecer-f4.md`, achado 5).
- Estado: **a implementar** na fase5-correcoes.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026).

### D-271 · P18: a peça órfã "cota-de-malha" sai das 4 fichas de teste [tags: ficha, personagem, armadura, migracao-42, d-259]
- Data: 2026-10-29
- Decisão (autor, 29/10/2026, P18): "pode descartar; essas fichas são só teste. A migração 42 não cria item para a peça órfã."
- Origem: `../tmp/arquiteto/PERGUNTAS.md`, P18 (da Executora).
- Estado: **a implementar** na migração 42 (fase5-correcoes).
- Fase 5: **no ar**: a 42 descartou as 4 `cota-de-malha` em produção em 30/10/2026.

### D-272 · P20-b: a Investida perde o +1d6 e soma só mais uma Força [tags: combate, investida, forca, dano, grid, d-269, d-266]
- Data: 2026-10-30
- Decisão (autor, 30/10/2026, P20-b): "a Investida deixa de somar +1d6; soma só mais uma Força (uma mão ou o corpo: × 1 vira × 2; duas mãos: × 2 vira × 3). Motor, card, Grid e o texto da Investida no livro."
- Origem: `../tmp/arquiteto/PERGUNTAS.md` (fim), respostas do autor de 30/10/2026.
- Substitui: a frase "O +1d6 da Investida continua" da D-269. O resto da D-269 vale.
- Estado: **aplicada** na fase5-correcoes (`e15e8995`, `d27d8734`), a publicar.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026).

### D-273 · P23: o chifre do minotauro soma com as duas mãos ocupadas; o solar de arco não leva o −2 [tags: bestiario, criatura, bloqueio, defesa, g4, d-262]
- Data: 2026-10-30
- Decisão (autor, 30/10/2026, P23): "o chifre do minotauro soma mesmo com as duas mãos ocupadas (−2 da arma e +1 do chifre: −1, Defesa 9 vira 8); o solar só leva o −2 com o montante em uso, não de arco."
- Conferência (autor, 30/10/2026): a Defesa do minotauro fica 7, e não 8, porque o 9 de antes já tinha o +1 do chifre (8 − 2 + 1). Pela mesma regra, o merfolk fica 12 com a lança e 10 com a besta.
- Origem: `../tmp/executora/fase3/perguntas.md`, P23; respostas do autor de 30/10/2026.
- Estado: **aplicada** na fase5-correcoes (`fe832a44`), a publicar.
- Fase 5: **no ar** (merge `6f67500e`, publicado em 30/10/2026).

### D-274 · R1: Os poderes das criaturas: cinco categorias, e como cada uma se paga [tags: bestiario, criatura, poder, substancia, inato, sobrenatural, similar-a-magia, milagre, energia, mana, c-001, c-037, c-046]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R1. Como o poder de uma criatura se paga (03/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  Respostas do autor até aqui:
  - Além dos efeitos naturais e sobrenaturais, a criatura pode ter Proezas e Artes (magias) próprias. Os efeitos abaixo são outra coisa.
  - Os efeitos se dividem em categorias (podem ser juntadas ou eliminadas depois; o autor prefere separar agora, porque juntar depois é mais fácil que separar):
    1. Substância produzida pelo corpo (veneno, tinta, ácido, teia, sopro). O corpo guarda X doses e produz 1 dose a cada Y horas; só se usa o que o corpo já produziu, gasta só a substância e nada acelera a produção.
    2. Inato à criatura (da raça; normalmente sem limite de uso ou sempre ativo; não gasta nada). Usar muito causa esforço e pode levar ao cansaço ou exaustão; a mecânica vem depois, por ora só se descreve. Exemplo: o salto etéreo da aranha das fases, à vontade.
    3. Ação sobrenatural (o que a criatura faz para caçar, atacar ou se defender: o canto da harpia, o olhar da medusa). Um ou alguns usos grátis por cena ou dia; os usos seguintes custam Energia ou Mana.
    4. Efeito semelhante a magia. Como a ação sobrenatural, com usos grátis, e pode ainda ter o efeito ampliado com Energia ou Mana (o aasimar canaliza luz com facilidade e amplia gastando).
    5. Nova categoria, a nomear: poderes que mudam a história (desejos, feitiços supremos, comandar o clima). Muito situacionais, exigem um conjunto de fatores para serem conjurados e não se usam de maneira leviana.
  - Só quem tem Centelha ou Mana pode ter usos extras pagos em Energia ou Mana.
  - Sopro de dragão: é substância, com X usos a cada Y horas. Um sopro a cada 24 Ticks é exagerado; não deveria haver tantos sopros numa luta. O dragão pode ter também uma Arte de sopro, paga em Mana.
  - Muda a C-001 ("NÃO usa Mana") e a C-037 nos usos extras: o autor confirmou.
  - Limite por alvo (03/11/2026):
    - Uso contínuo que deixa o alvo imune por um tempo (auras, fedor, olhar do bodak, beleza da ninfa): é poder inato, sem limite de uso e podendo causar cansaço; a diferença é que o alvo fica imune por um período depois de ser afetado ou não.
    - Uso ilimitado mas uma vez por alvo (cura da fênix, toque do unicórnio, confusão do glabrezu, olhar da naga espírita, sondagem do doppelganger): deixa de ser ilimitado. Vira ação sobrenatural com X usos por cena ou dia; o uso grátis não repete o alvo, e repetir o alvo custa Energia ou Mana.
    - A imunidade temporária só vale para os efeitos cuja descrição diz que resistir deixa imune por um tempo; normalmente são efeitos mentais ou sociais. Aura de dano (fogo do dragão e do balor, calor da salamandra) fere a cada exposição, sem imunidade.
    - O cansaço do inato vale para o uso ativo (salto etéreo, mudar de forma); a aura passiva não cansa quem a tem (anotado por Claude, sem objeção do autor).
  - Categoria 5 (03/11/2026): a ficha lista as condições (quem pede, o que se paga ou aceita, o tempo de preparo); o limite é fixo (por história, semana ou dia); nunca se compra uso extra nem se amplia com Energia ou Mana. Entram: conceder desejos (efreeti), desejo traiçoeiro (glabrezu), feitiços supremos (diabo do fosso), comandar o clima (gigante da tempestade).
  - Ginosfinge (03/11/2026): o enigma mortal entra na categoria 5; a sabedoria ancestral é efeito semelhante a magia (uso grátis por dia, extra pago em Mana).
  - Nomes das categorias (03/11/2026): Substâncias produzidas; Poderes inatos; Ações sobrenaturais; Efeito similar à magia; Milagres.
  - Consequências aprovadas pelo autor: a C-001 muda (o poder pode usar Mana nos usos extras, nos casos que a ficha especificar); a C-037 segue para as Artes de classe; o "Poder Especial" da C-046 sai do livro e o ataque extra de criatura vai ao multiataque (item 022, tema de combate); a Bestiarista reclassifica os poderes, dá doses e ritmo às substâncias e tira o sopro a cada 24 Ticks, e a bancada refaz o desafio de dragões, linnorms, cães infernais e quimera.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas).
- Muda: a C-001 muda (o poder pode usar Mana, e Energia, nos usos extras, quando a ficha especificar) e tira da C-046 o "Poder Especial" (o ataque extra de criatura vai ao multiataque, item 022, tema de combate, ainda não decidido). A C-037 continua para as Artes de classe. Nas fichas, a Bestiarista reclassifica os poderes, dá doses e ritmo às substâncias e tira o sopro a cada 24 Ticks; a bancada refaz o desafio de dragões, linnorms, cães infernais e quimera.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.
- O item 022 (multiataque), "ainda não decidido" acima, foi decidido pela D-314 (R35, 05/11/2026).
- **Frase da base de Arte substituída pela D-345** (L4, 05/11/2026): a base é um Efeito Especial de Arte num nível; o nível dá a referência de potência e a Velocidade.

### D-275 · R2: O alcance dos poderes de criatura: sem padrão, cada poder escreve o seu [tags: bestiario, criatura, poder, alcance, d-263]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R2. O alcance dos poderes de criatura (03/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. Sem alcance padrão no livro; cada poder escreve o seu. A Bestiarista usa uma escala de referência só para criaturas, com os degraus já usados nas fichas: toque, 3, 9, 18, 36 m, e "até onde vê" ou "até onde ouve".
  - Consequências: as fichas quase não mudam; mantém a D-263 (F5.79, os 18 m da naga negra; F5.85, os 18 m do gigante das nuvens); acaba a contradição da telepatia contra a leitura de pensamentos (cada poder diz o seu). O poder de criatura pode alcançar mais longe que a Arte do jogador de mesmo grau (aceito).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas).
- Muda: mantém a D-263.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.

### D-276 · R3: A Velocidade dos poderes: o efeito similar à magia segue a régua da Arte [tags: bestiario, criatura, poder, velocidade, arte]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R3. A Velocidade de ativação dos poderes (03/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. O efeito similar à magia segue a régua da Arte pelo grau da base (grau 1 a 3: Velocidade 5; grau 4: 6; grau 5 e 6: 7) e sai no Tick do Golpe, como a Arte. As outras categorias escrevem a sua Velocidade na ficha; referência para a Bestiarista: ataque com o corpo (olhar, canto, toque) 6; sopro e jato 7; transformação, teleporte e convocação 8.
  - Hoje só 31 de 163 poderes de ação batem com a régua da Arte; a classificação da R1 passa a decidir a Velocidade.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.

### D-277 · R4: A recarga em Ticks acaba; os poderes viram uso por cena ou por dia [tags: bestiario, criatura, poder, recarga, ticks, sopro]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R4. Recarga em Ticks (03/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. A recarga em Ticks acaba. Os poderes "a cada 12 ou 24 Ticks" que não são sopro (raios do buscador, rajada cortante do bralani, muralha de chamas da fênix, emaranhar da vinha assassina) viram uso por cena ou por dia pela categoria da R1, com o extra pago em Energia ou Mana. O choque do lagarto elétrico vira substância produzida (cargas e tempo para recarregar).
  - Consequência: o desafio dessas criaturas volta à bancada, junto do dos dragões. Caso de borda para a Bestiarista: o sopro do golem de gelo (constructo não produz, C-002) provavelmente é efeito similar à magia.
  - Sem texto próprio no livro: as categorias da R1 já cobrem (nenhuma delas tem recarga em Ticks).
- No livro: nada; sem texto próprio no livro: as categorias da D-274 já cobrem.
- Muda: o desafio das criaturas com recarga em Ticks volta à bancada, junto do dos dragões.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.

### D-278 · R5: Resistir a poder de mente: vale a regra do livro (Defesa Mental e Resistir) [tags: bestiario, criatura, poder, mente, defesa-mental, resistir, d-001]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R5. Resistir a poder de mente (03/11/2026, JÁ DECIDIDA NO LIVRO, aplicada sem pergunta)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Já está no livro (defesas.md, "Ataques e influências mentais"; D-001): o poder mental é um ataque contra a Defesa Mental do alvo; antes do teste, 1 ponto de Vontade dá +4 na Defesa (no máximo 1 por ação); depois que o ataque passou, pagar 1 + Margem de Vontade (teto 4) recusa o efeito, e com Margem 1 ou mais pode pagar só 1: o efeito pega, mas dura um grau a menos na régua de Duração. A intimidação numa conversa é Defesa Social; o medo imposto e a dominação são Defesa Mental (acoes-resistir.md, "Medo, dominação e imposição").
  - As cinco formas dos estudos (recusa sem jogada, 056; Empatia + Adestramento, 057 e 138; 10 + Centelha, 123; Defesa Mental sem o Resistir, 068, 120 e 125) caem: todas passam à regra do livro. Comunicação com quem aceita (o gigante das nuvens falando com os aliados, F5.85) não é ataque e não pede resistência.
  - Para as fichas: o campo "Resistência: mente, contra X" passa a dizer a jogada da criatura contra a Defesa Mental do alvo, com o Resistir do livro.
- No livro: nada; sem texto novo: a regra já está em `defesas.md`, "Ataques e influências mentais" (D-001).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.

### D-279 · R6: Corpo nas jogadas que não são de ataque: Tamanho +3 por categoria, anatomia +1d6 [tags: tamanho, anatomia, jogada, d-077, d-226]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R6. A moeda da vantagem fora do ataque (03/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. Separar pelo que é: Tamanho é +3 fixo por categoria, a mesma régua do ataque (D-077) e da D-226; vantagem de anatomia ou adaptação (corpo flexível no Escapismo, aderência na Escalada, adaptação de perseguição) é +1d6.
  - Resolve a contradição 8 do 00-contexto (itens 001 contra 004 e 006). A dúvida da D-226 (Tamanho na Furtividade relativo a quem procura ou fixo contra o Médio) vai ao tema do Tamanho.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/acoes-e-sistema.md` (Cap. VIII, A Régua Comum, "De onde sai a Dificuldade").
- Muda: a ordem do autor de 03/11/2026 não listava a R6 entre os blocos do livro; o texto aprovado entrou na Régua Comum.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- **Mudada pela D-309 (R30, 04/11/2026):** o Tamanho conta a partir do Médio (Médio 0, cada categoria menor +3, cada maior −3, seja quem for o observador), e não pela diferença "como no ataque". A anatomia (+1d6) fica como está.

### D-280 · R7: Resistência à magia: três graus, +2, +4 e +6, dentro do teto de +6 [tags: bestiario, criatura, resistencia-a-magia, defesa, d-078, d-256]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R7. Resistência à magia (03/11/2026, DECIDIDA; itens 105 e 107)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada da primeira rodada (pensou em +2 a +12, voltou atrás depois de ver o teto da D-078 e a soma com a Centelha). Três graus, +2, +4 e +6, contra Arte e efeito similar à magia, nas Defesas e na Dificuldade de resistir, dentro do teto comum de +6 (D-078). Conversão do X da fonte: até 15, grau 1; 16 a 25, grau 2; 26 ou mais, grau 3.
  - Substitui o "sem regra ainda" da D-255. Resolve a contradição 9 do 00-contexto (105 contra 107). O constructo imune à magia (106) é outro mecanismo.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas).
- Muda: substitui a D-256 ("Resistência à magia X · sem regra ainda"). A seção R7 e a ordem do autor de 03/11/2026 dizem D-255; no registro, o "sem regra ainda" da resistência à magia é a D-256, e a D-255 (o bônus da fonte na escala do autor) continua.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.

### D-281 · R8: Abalado e Amedrontado: −2 nas jogadas; Recompor [tags: condicoes, abalado, amedrontado, medo, recompor]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R8. Abalado (03/11/2026, DECIDIDA; item 075)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. Abalado dá −2 nas jogadas (não nas Defesas) até o fim da cena ou até Recompor. Recompor é uma ação de Velocidade 5, sem teste. Não acumula com outro Abalado. Escada do medo: Abalado −2, sai com Recompor; Amedrontado −2, não avança em direção à fonte e não sai com Recompor enquanto ela estiver à vista.
  - Muda o painel (condicoes.json, Abalado −1 vira −2) e define o "se recompor". O 086 usa este número; o fim do Enfurecido se decide com o Frenesi.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Muda: o painel (`condicoes.json`): Abalado de −1 para −2.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- **Completada pela D-349** (L6, 05/11/2026): falhar no teste de Bravura deixa Amedrontado; o estado dura até o fim da cena, ou até a fonte sair da vista e um Recompor; o que vem de um poder dura o que o poder disser.

### D-282 · R9: Enfurecido usa o bloco da fúria do Frenesi [tags: condicoes, enfurecido, frenesi, furia]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R9. Enfurecido e o Frenesi (03/11/2026, DECIDIDA "por enquanto"; item 081)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: uma fúria só, por enquanto. O Enfurecido usa o bloco "O que a fúria dá e o que ela tira" do Frenesi (+2 nas ações físicas, menos o tiro; −2 em Esquiva e Bloqueio; só ações físicas; não pode ser convencido). A entrada e a saída da criatura ficam na ficha (o gatilho; o fim, como o fim da cena ou ficar sem inimigo à vista); se ignora ferimento, e até onde, também. O orc mantém o Frenesi inteiro (Temperança, manutenção, ressaca), sem mudança.
  - Cai a proposta do item 081 (+1d6, −4, Recompor contra 12).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).

### D-283 · R10: Paralisado [tags: condicoes, paralisado, paralisia, defesa, destreza, d-250]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R10. Paralisado (03/11/2026, DECIDIDA "no momento"; item 078; substitui o "sem regra ainda" da D-250 para a paralisia)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: um estado só, no momento. O corpo não se move nem faz ação física; Defesas Físicas 0, como no Imobilizado; a mente segue livre (percebe, gasta Vontade, faz ações só mentais); sem Escapismo (não há amarra); dura o que o poder ou o veneno diz, e nova aplicação renova sem somar. Destreza 0 deixa Paralisado.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Muda: substitui a D-250 na paralisia.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).

### D-284 · R11: Atordoado: Vigor + Resistência contra 10 + 5 × Margem, atraso de 3 a 18 Ticks [tags: condicoes, atordoado, atordoamento, margem, ticks, d-250]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R11. Atordoado (03/11/2026, DECIDIDA; item 082; substitui o "sem regra ainda" da D-250 para o atordoamento)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Respostas do autor: Atordoado não é Paralisado (a vítima se move e não larga o que segura). A Margem conta de 6 em 6 acima da Defesa; atordoar vai até Margem 6 (adiamento de 18 Ticks), o que já é praticamente sobrenatural. A vítima testa Vigor + Resistência contra Dificuldade 10 + 5 × Margem (Margem 1: 15; 2: 20; 3: 25; 6: 40). Passar evita; cada 5 abaixo da Dificuldade sobe um grau, de 3 em 3 Ticks de adiamento, até 18. Até a próxima ação começar, −4 nas Defesas Físicas; pagar 1 de Força de Vontade ignora essa penalidade, mas nada reduz o adiamento. Atordoamento não é efeito banal nem de uso constante.
  - Assumido por Claude, sem objeção do autor: Margem 0 não atordoa; um novo atordoamento vale o maior, sem somar; constructo não é atordoado (C-002).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Muda: substitui a D-250 no atordoamento.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- Ajuste de 04/11/2026: no Atordoado, "Constructos não ..." passa a "Constructos e mortos-vivos não ...", consequência da D-298 (R21; seção "Ajustes de redação de 04/11/2026" de `DECISOES-AUTOR.md`).
- **Completada pela D-345** (L3, 05/11/2026): atordoado no Preparo perde a ação em curso; fora dele, a próxima começa o atraso depois do momento em que começaria. E pela D-346 (K1): o teto de Margem 6 vale mesmo contra Defesa zerada; o ponto de Vontade vale pelo atordoamento inteiro.

### D-285 · R12: Petrificação: um membro por falha, a cada 6 Ticks [tags: condicoes, petrificacao, petrificando, vigor, d-250, d-087]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R12. Petrificado (03/11/2026, DECIDIDA; item 083; substitui o "sem regra ainda" da D-250 para a petrificação)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Respostas do autor: regra muito específica (só duas criaturas hoje). Jogada de Vigor + Resistência contra um número fixo escrito no poder de cada criatura (a Bestiarista sugere pela régua de 5); falhar inicia a petrificação; testa de novo a cada 6 Ticks fixos (escolha pela simplicidade, para o jogador ter algumas ações); cada falha petrifica um membro e tira 1 ponto temporário de Vigor; passar vai resistindo, mas são precisos vários sucessos.
  - Proposto por Claude dentro da base do autor, sem objeção: 3 sucessos somados param; Vigor 0 é estátua; o Vigor perdido não recalcula PV nem Absorção; desfazer só com Arte de grau 5 (Matéria ou Cura) ou equivalente; constructo não petrifica. Efeito do intervalo fixo: o Vigor mede quantas falhas a vítima aguenta, não a velocidade da pedra.
  - O olhar devolvido pelo espelho (basilisco) e a medusa diante do próprio reflexo ficam ao Mestre (D-087), com uma frase no livro.
- No livro: o "Texto aprovado" da seção, como está, com o primeiro parágrafo ajustado pela D-296, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Muda: substitui a D-250 na petrificação. A frase do espelho entrou no texto do livro.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- Completada pela D-296 (P2, 04/11/2026): vale para todo efeito que petrifica (olhar, bicada, sopro, raio), com a Dificuldade fixa de cada criatura; são seis criaturas, e não duas.
- Ajuste de 04/11/2026: na Petrificação, "Constructos não ..." passa a "Constructos e mortos-vivos não ...", consequência da D-298 (R21; seção "Ajustes de redação de 04/11/2026" de `DECISOES-AUTOR.md`).
- **Completada pela D-350** (L9, 05/11/2026): enquanto houver membro livre, cada falha petrifica um; depois, as falhas só tiram Vigor até o 0 fazer a estátua; Vigor 1 vira estátua na primeira falha; num corpo de outro feitio, o Mestre decide o que conta como membro.

### D-286 · R13: Enjoado [tags: condicoes, enjoado, enjoo, resistencia]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R13. Enjoo (03/11/2026, DECIDIDA; item 076, a parte do enjoo; a parte do medo já saiu na R5 e na R8)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. Estado novo, Enjoado: −2 em todas as jogadas enquanto exposto e por mais 6 Ticks depois de sair; resiste com Vigor + Resistência contra o número fixo do poder; quem passa fica imune àquela fonte pela cena, se o poder disser (R1); constructo não enjoa (C-002).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- Ajuste de 04/11/2026: no Enjoado, "Constructos não ..." passa a "Constructos e mortos-vivos não ...", consequência da D-298 (R21; seção "Ajustes de redação de 04/11/2026" de `DECISOES-AUTOR.md`).

### D-287 · R14: Ofuscado e Cego [tags: condicoes, ofuscado, cego, visao, defesa]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R14. Ofuscado e Cego (03/11/2026, DECIDIDA; item 077)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. Ofuscado: −2 nas ações que dependem da visão (ataque incluído), sem mexer nas Defesas; dura enquanto o estímulo existir (um clarão, 6 Ticks). Cego: as Defesas do livro (Esquiva −4, Bloqueio −8, sabendo do ataque; sem saber, Surpreso) e −1d6 no ataque e em toda ação que dependa da visão; atirar exige saber onde o alvo está, a critério do Mestre. Não acumulam: vale o Cego. A sensibilidade à luz (drow, duergar) é Ofuscado sob sol forte.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).

### D-288 · R15: Confuso: 1d6 a cada ação [tags: condicoes, confuso, mente]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R15. Confuso (03/11/2026, DECIDIDA; item 079)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a vítima escolhe a ação e depois rola 1d6: 1 a 3, faz o que escolheu; 4 e 5, o Mestre escolhe a ação e o alvo (pode ser um aliado); 6, perde a ação. Dura o que o poder disser; resiste-se pela Defesa Mental, com o Resistir do livro (R5).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).

### D-289 · R16: Dominado: o poder descreve; a vítima recusa ordem pagando Vontade [tags: condicoes, dominado, mente, resistir, d-001]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R16. Dominado (03/11/2026, DECIDIDA; item 080)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: o efeito depende muito do poder; como funciona fica descrito no poder, não na regra geral. A regra geral diz no máximo que a vítima pode pagar Força de Vontade para resistir a uma ou algumas ordens.
  - Assumido por Claude, para o autor conferir: o pagamento é o Resistir do livro (1 + Margem, até 4; D-001), por ordem recusada.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- **Completada pela D-349** (L7, 05/11/2026): o grau a menos de quem paga 1 é do domínio, na régua da Arte da base do poder.

### D-290 · R17: Retardado e Acelerado: ±1 Tick na Recuperação [tags: condicoes, retardado, acelerado, recuperacao, ticks]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R17. Retardado e Acelerado (03/11/2026, DECIDIDA; item 084)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: Retardado, +1 Tick na Recuperação; Acelerado, −1 Tick na Recuperação. Talvez suba para 2 se ficar fraco demais (rever no teste de mesa).
  - Assumido por Claude, para o autor conferir: a Recuperação pode chegar a 0 com Acelerado (a Arte, de Recuperação 1, fica sem Recuperação); os dois se anulam; duas aplicações do mesmo não somam; o Deslocamento não muda. Muda o painel (hoje ±2 Ticks na ação inteira).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Muda: o painel (`condicoes.json`): de ±2 Ticks na ação inteira para ±1.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).

### D-291 · R18: Atributo enfraquecido: o dreno vira Atributo reduzido [tags: condicoes, atributo, dreno, enfraquecido]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R18. Dreno de Atributo e "Enfraquecido" (03/11/2026, DECIDIDA; item 085)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. "Enfraquecido" deixa de ser estado; o dreno vira Atributo reduzido. O efeito tem de dizer qual ou quais Atributos enfraquece: normalmente os físicos ou os mentais, mas pode haver efeito que sirva a qualquer dos 9. Sabedoria da fonte vira Percepção ou Raciocínio, pela ficha. O ponto perdido vale em toda conta que usa o Atributo, menos PV e Absorção; volta 1 por dia de descanso; Atributo em 0 tem o efeito do livro (Destreza 0, Paralisado, R10).
  - Vale também para o dreno de nível do espectro e para o 086 (Definhar).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- Definhar (`efeitos.json`), 04/11/2026: deixa de tirar PV e Absorção, pela própria R18 (resposta do autor ao Bloqueia-1 da Revisora, opção recomendada). O texto era "com tudo o que isso arrasta atrás (dano, carga, PV, Absorção natural)".
- **Completada pela D-346** (K5 e K6, 05/11/2026): o Atributo em 0 tem o efeito que o poder disser; se não disser, incapacita naquele eixo, como em Resistir; a petrificação tem regra própria.
- **Completada pela D-349** (L5, 05/11/2026): Vigor 0 mata, como no veneno, a não ser que o efeito diga outra coisa; na petrificação, Vigor 0 é a estátua.

### D-292 · Item 086: O Abalado do Definhar é efeito comprado na Arte [tags: bestiario, criatura, arte, abalado, definhar, c-037, d-087]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "Item 086. Abalado adicional no Definhar (03/11/2026, aplicado sem pergunta)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - O cultista conjura Arte com Mana; somar um efeito à Arte se paga pela regra das Artes, não por regra de criatura (R1 e C-037). Se a ficha quiser o Abalado, ele entra como efeito comprado na Arte, e o Abalado é o da R8 (−2). Caso de ficha, para a Bestiarista (D-087).
- No livro: nada; caso de ficha, para a Bestiarista.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.

### D-293 · R19: Sono sobrenatural leva ao estado Dormindo [tags: condicoes, sono, dormindo, d-078]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R19. Sono sobrenatural (03/11/2026, DECIDIDA; item 087; resolve a contradição 4 do 00-contexto com o 114)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Resposta do autor: a recomendada. Dois sonos, o mesmo estado no fim. O sono por cansaço segue o livro (Desgaste 4). O sono sobrenatural, de poder ou de veneno, leva ao estado Dormindo do livro (Defesas 0, D-078); o poder resiste-se pela Defesa Mental com o Resistir (R5), o veneno pela regra de veneno (tema 11). Dura o que o poder ou o veneno disser; acaba com qualquer dano ou com um aliado que gasta uma ação de Velocidade 5 sacudindo a vítima.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/condicoes.md` (Cap. IX, Condições).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- Completada pela D-305 (R27, 04/11/2026): o veneno de sono enche a sonolência até o Vigor e então leva ao Dormindo.

### D-294 · R20: Os nomes dos estados: Caído, Inconsciente, Surpreso, Flanqueado, Preso [tags: condicoes, caido, prono, inconsciente, incapacitado, surpreso, flanqueado, preso, glossario]
- Data: 2026-11-03
- Decisão (autor, 03/11/2026; seção "R20. Os nomes dos estados (03/11/2026, DECIDIDA; contradição 12 do 00-contexto)" de `DECISOES-AUTOR.md`, copiada como está, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - Respostas do autor:
    1. "Caído" no lugar de "Prono" (livro, glossário, painel e fichas).
    2. Inconsciente é não estar acordado. Incapacitado é a faixa de Vida (≤ 0) e nem sempre é desmaio: em combate normalmente significa desmaiar, mas, pela ação do jogador ou do Mestre, o personagem pode ficar acordado. Aplicado ao livro: chegar a Incapacitado normalmente deixa Inconsciente; as exceções são as que o livro já tem (Proezas como Não Vou Cair, Último Suspiro, Não Sentir Dor) e o Mestre. O "desacordado" da tabela de Defesas passa a "Inconsciente".
    3. Surpreso é Defesas 0 (vale o livro; o painel se corrige).
    4. Flanquear é penalidade de Defesa (modificador, não estado).
    5. Preso: tudo o que gruda ou enreda à distância (teia, fio do laçador) usa o Preso da Rede; Agarrado só no corpo a corpo.
- No livro: a seção não tem texto aprovado; os nomes entraram em `combate.md` (Caído, Inconsciente na tabela de Defesas, o passo 6, a teia no Preso), `vida-ferimentos-cura.md` (Queda e Morte e a tabela de Limiares), `quase-acerto.md`, `condicoes.md`, `regras.json`, `tecnicas.json` e `condicoes.json`. O glossário (`glossario.json`) não tem verbete de estado, e nada mudou nele. As fichas e os gerados (`monsters.json`, os JSON do bestiário) seguem por lote de ajuste.
- Muda: dá nuance à decisão do autor de 02/10/2026 de que em 0 PV se desmaia sem teste (aplicada em `5598adeb`, Veterana 1d, T1a; sem entrada própria no registro): chegar a Incapacitado normalmente deixa Inconsciente, com as exceções das Proezas e do Mestre.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 03/11/2026 (tema 07 e réguas comuns).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- Painel, 04/11/2026 ("Aplicados sem pergunta" de `DECISOES-AUTOR.md`): Inconsciente e Imobilizado também com Defesas 0, como o livro (marca `zeraDefesa`; as telas, no N23).
- Glosa, 04/11/2026 (Depois-2 da Revisora, ordem do autor): o "(prono)" saiu do painel e fica só no Derrubar (`combate.md`), de propósito, como a única glosa do termo antigo.
- Painel, 05/11/2026 (D-346): o Caído e o Imobilizado sem o −2 de ação, o "Na escuridão" como lembrete da penumbra, e a nota de que o painel é lembrete e vale o livro.
- Painel, 05/11/2026 (D-347, K9): Invisível, Em chamas, Terreno difícil e Ação preparada com "Lembrete de mesa"; o Sufocando segue o relógio de ar de Resistir, sem o dano por 6 Ticks.

### D-295 · P1: Atributo em 0: nenhum nasce em 0, e só um efeito o leva a 0 [tags: atributos, zero, condicoes, d-283, d-285, d-291]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "P1. Atributo em 0 (04/11/2026, DECIDIDA; conflito levantado pelo Arquiteto contra atributos.md:18)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. A frase "Nenhum Atributo chega a 0 num personagem vivo e desperto" é reescrita. Concilia R10 (Destreza 0, Paralisado), R12 (Vigor 0, estátua) e R18 (dreno até 0).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/atributos.md` (Cap. II, Atributos), no lugar de "Nenhum Atributo chega a 0 num personagem vivo e desperto.".
- Muda: concilia as D-283 (R10), D-285 (R12) e D-291 (R18) com o capítulo de Atributos.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (as perguntas que o Arquiteto e a Bestiarista levantaram sobre as R1 a R20).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`).
- **Completada pela D-349** (L5, 05/11/2026): depois da frase da P1, "**Vigor 0 mata**, como no veneno, a não ser que o efeito diga outra coisa; na petrificação, Vigor 0 é a estátua."

### D-296 · P2: a Petrificação vale para todo efeito que petrifica, com a Dificuldade fixa de cada criatura [tags: condicoes, petrificacao, bestiario, criatura, d-285, d-250]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "P2. A petrificação nas outras criaturas (04/11/2026, DECIDIDA; caso da Bestiarista)" de `DECISOES-AUTOR.md`, copiada como está):
  - A premissa da R12 ("só duas criaturas") estava errada: são seis (medusa, basilisco, cocatriz, dracolisk, górgona, buscador). Resposta do autor: a recomendada. A Petrificação da R12 vale para todo efeito que petrifica; o poder muda só o jeito de chegar (olhar, bicada, sopro, raio) e a Dificuldade fixa de cada criatura. Os quatro "sem regra ainda" (cocatriz, dracolisk, górgona, raio de pedra do buscador) passam à R12.
- No livro: em `src/content/chapters/condicoes.md`, Petrificação: "olhares, toques, sopros e raios" e "a Dificuldade escrita no poder, fixa para cada criatura" (a seção não tem texto aprovado; a frase é a da ordem do autor de 04/11/2026).
- Muda: corrige a premissa da D-285 (R12, "só duas criaturas"): são seis (medusa, basilisco, cocatriz, dracolisk, górgona e o raio de pedra do buscador); os quatro "sem regra ainda" passam à D-285.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (as perguntas que o Arquiteto e a Bestiarista levantaram sobre as R1 a R20).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.
- A frase, na ordem do autor de 04/11/2026 (Depois-9 da Revisora): "vale também para sopro e raio, e a Dificuldade é fixa por criatura".
- **Completada pela D-350** (L9, 05/11/2026): a conta dos membros vale para todo efeito que petrifica; num corpo de outro feitio (a serpente, o basilisco), o Mestre decide o que conta como membro.

### D-297 · P3: o sopro do golem de ferro e o ferrão do homúnculo são efeito similar à magia; a C-002 fica intacta [tags: bestiario, criatura, constructo, substancia, similar-a-magia, c-002, d-274]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "P3. Substância em constructo (04/11/2026, DECIDIDA; caso da Bestiarista)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: opção 2. O sopro de gás venenoso do golem de ferro e o ferrão sonífero do homúnculo viram efeito similar à magia (usos por cena ou dia), como o sopro do golem de gelo. A C-002 fica intacta: constructo não produz substância.
- No livro: nada; caso de ficha.
- Muda: nenhuma: a C-002 fica intacta (constructo não produz substância).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (as perguntas que o Arquiteto e a Bestiarista levantaram sobre as R1 a R20).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r1-r20`, publicada em `d796a36d`). As fichas seguem por lote de ajuste da Bestiarista.

### D-298 · R21: Corpos que não vivem: constructo, morto-vivo, elemental e incorpóreo [tags: bestiario, criatura, constructo, morto-vivo, elemental, incorporeo, imunidade, c-002, c-008]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R21. Corpos que não vivem (04/11/2026, DECIDIDA; item 089; fecha para esses corpos os itens 088, 090, 092, 093 e 095)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Quatro tipos de corpo, cada um com a sua lista; o que não estiver na lista segue a regra comum.
    - Constructo: a C-002, como está.
    - Morto-vivo: como a C-002 (não come, não respira, não dorme, não faz teste de corpo, não cura sozinho), mas se recupera pelo que a ficha disser (energia negativa, sangue, tempo), não por conserto.
    - Elemental: não respira, não come e não dorme; faz os testes de corpo normalmente, salvo o que a ficha disser.
    - Incorpóreo: resistência a dano físico (não imunidade, decisão anterior); não come, não respira, não dorme; não é agarrado nem derrubado.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), seção *Corpos que não vivem*.
- Muda: a C-002 continua: a R21 a repete para o constructo e a estende ao morto-vivo (que se recupera pelo que a ficha disser, não por conserto). O incorpóreo segue a C-008 (resistência, não imunidade, ao dano físico).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 08, imunidades, e as perguntas da Bestiarista e da Revisora).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r21-r25`, publicada em `c11d5e9b`). As fichas seguem por lote de ajuste da Bestiarista.
- Ajustes de 04/11/2026: completada pela D-304 (R26), com a frase do sono depois do Incorpóreo; e, por consequência da própria R21, o Atordoado, a Petrificação e o Enjoado passam a "Constructos e mortos-vivos não ..." (D-284, D-285 e D-286; seção "Ajustes de redação de 04/11/2026" de `DECISOES-AUTOR.md`).

### D-299 · R22: Imunidade mental: a ficha diz as famílias; nenhuma pelo tipo de corpo [tags: bestiario, criatura, imunidade, mental, medo, sono, dominio, inteligencia-zero, d-186]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R22. Imunidade mental (04/11/2026, DECIDIDA; item 091; vale também para as famílias dos itens 092, 094 e 099)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. A ficha declara quais famílias a criatura ignora (medo, sono, domínio, leitura de mente, confusão); não há imunidade mental por tipo de corpo (o morto-vivo inteligente só é imune ao que a ficha declarar). A imunidade nunca protege contra dano físico de Arte nem contra conversa comum. A Inteligência 0 segue a D-186 (Defesa Social e Mental imunes).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), seção *Imunidades*, com o link para *Quem tem cada muralha* (Defesas).
- Muda: nada substituído: a Inteligência 0 segue a D-186 e a tabela *Quem tem cada muralha* de `defesas.md`.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 08, imunidades, e as perguntas da Bestiarista e da Revisora).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r21-r25`, publicada em `c11d5e9b`). As fichas seguem por lote de ajuste da Bestiarista.
- Limitada pela D-304 (R26, 04/11/2026): constructo, morto-vivo e elemental não caem no sono sobrenatural por fisiologia; a ficha deles não precisa declarar o sono.

### D-300 · R23: Imunidades são estreitas: medo, morte e maldição, golpe certeiro e flanco, liberdade de movimento [tags: bestiario, criatura, imunidade, medo, morte, maldicao, flanqueado, agarrado, preso, imobilizado]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R23. Imunidade estreita (04/11/2026, DECIDIDA; itens 094, 096, 097 e 098)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Toda imunidade é estreita e cobre só o que a ficha nomeia. Medo: só o das fontes que a ficha diz (com Centelha, compara antes; "Centelha menor" não protege da igual; não protege do Abalado de golpe social ou do corpo). Morte e maldição: só o efeito que mata sem dano ou instala maldição; o dano comum e a Vida abaixo de 0 continuam. Golpe certeiro e flanco: só o dano extra por ponto vital, ou o −2 do Flanqueado, se a ficha nomear; surpresa e Tamanho continuam. Liberdade de movimento: não fica Agarrado, Preso nem Imobilizado por algo de fora; parede, Paralisado e Atordoado continuam.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), seção *Imunidades*, com links para Condições, Combate Físico e *Queda e Morte*.
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 08, imunidades, e as perguntas da Bestiarista e da Revisora).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r21-r25`, publicada em `c11d5e9b`). As fichas seguem por lote de ajuste da Bestiarista.
- Ajuste de redação de 04/11/2026 (seção "Ajustes de redação de 04/11/2026" de `DECISOES-AUTOR.md`): "a Vida abaixo de 0 mata como sempre" foi erro de redação de Claude, não decisão do autor (o livro mata em Vida ≤ −(PV máximo ÷ 2)); passa a "e a Vida que chega à morte (Queda e Morte) mata como sempre". O "dano extra de ponto vital" fica: vale para a Proeza, a Arte ou a ficha que trouxer esse dano (D-087).
- **Completada pela D-347** (K6, 05/11/2026): a imunidade ao medo cobre o Abalado que vem do medo, e não o de um golpe social; a regra de somar da L1 só junta os dois na conta.

### D-301 · Itens 088 e 090: veneno e doença: imunidade estreita, portador e resistência extraordinária +1d6 [tags: bestiario, criatura, imunidade, veneno, doenca, resistir, d-279]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "Itens 088 e 090. Veneno e doença (04/11/2026, aplicados sem pergunta)" de `DECISOES-AUTOR.md`, copiada como está):
  - Para os corpos que não vivem, a R21 já resolve. Para os vivos: a imunidade a veneno ou a doença é estreita (R23), cobre só o que a ficha nomeia (imunidade ao próprio veneno é só àquela secreção); o ferimento do golpe continua; quem é imune à doença ainda pode carregar o agente e expor outros (o Mestre julga). A "resistência extraordinária" (sem imunidade) é vantagem de anatomia: +1d6 no teste de Vigor + Resistência contra veneno ou doença (R6).
- No livro: um parágrafo, *Veneno e doença*, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), seção *Imunidades* (a seção não tem texto aprovado; a redação é do Arquiteto, pela ordem do autor de 04/11/2026: "imunidade estreita; quem é imune à doença ainda pode carregar o agente; a resistência extraordinária é +1d6 no teste de Vigor + Resistência").
- Muda: nada substituído: a resistência extraordinária é a vantagem de anatomia da D-279 (R6).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 08, imunidades, e as perguntas da Bestiarista e da Revisora).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r21-r25`, publicada em `c11d5e9b`). As fichas seguem por lote de ajuste da Bestiarista.

### D-302 · R24: Resistência mental sem imunidade, em três graus, como a Resistência à magia [tags: bestiario, criatura, resistencia, mental, defesa-mental, d-280]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R24. Resistência mental sem imunidade (04/11/2026, DECIDIDA; tarrasque e pescador-das-cavernas, pergunta da Bestiarista)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Mesma escala da R7: graus de +2, +4 e +6 na Defesa Mental, dentro do teto comum de +6; a ficha diz o grau e, se for o caso, a família (ex.: "+4 contra domínio").
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), logo depois da Resistência à magia (a seção passou a *Resistência à magia e à mente*).
- Muda: nada substituído: a mesma escala da D-280 (R7).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 08, imunidades, e as perguntas da Bestiarista e da Revisora).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r21-r25`, publicada em `c11d5e9b`). As fichas seguem por lote de ajuste da Bestiarista.

### D-303 · R25: a Corrida: o −4 vale até a próxima ação começar; Recompor é só a ação da R8 [tags: combate, corrida, defesa, recompor, abalado, d-281]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R25. A Corrida e o "se recompor" (04/11/2026, DECIDIDA; Depois-4 da Revisora)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. O −4 da Corrida dura enquanto corre e até a próxima ação começar; "Recompor" fica sendo só a ação da R8.
- No livro: o "Texto aprovado" da seção em `src/content/chapters/combate.md` (Corrida), no lugar de "enquanto corre e até se recompor"; a mesma troca em `src/data/regras.json` (a Corrida) e no painel (`condicoes.json`, Correndo).
- Muda: nada substituído. As duas notas de tela que ainda dizem "até se recompor" (`combate-tempo.ts` e `grid.astro`) ficam no N23 (D-054).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 08, imunidades, e as perguntas da Bestiarista e da Revisora).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r21-r25`, publicada em `c11d5e9b`).
- **Completada pela D-352** (06/11/2026): a Técnica Recompor-se ganha "Não é o Recompor do Abalado (Condições).", sem renomear.

### D-304 · R26: Quem não dorme não pode ser posto para dormir [tags: bestiario, criatura, sono, dormindo, constructo, morto-vivo, elemental, imunidade, d-298, d-299, d-292]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R26. Quem não dorme não pode ser posto para dormir (04/11/2026, DECIDIDA; conflito 3 do Arquiteto entre R21 e R22)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Constructo, morto-vivo e elemental (os três que "não dormem" pela R21) não caem no Sono sobrenatural (R19): falta o corpo que adormece. É fisiologia, não imunidade mental; a R22 segue para medo, domínio, leitura e confusão. A família "sono" do ghast e do ghoul fica redundante e sai das fichas.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), *Corpos que não vivem*, depois do Incorpóreo.
- Muda: completa a D-298 (R21) e limita a D-299 (R22): para os três corpos que não dormem, o sono sai da imunidade mental e vira fisiologia; a R22 segue para medo, domínio, leitura e confusão.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (conflito 3 do Arquiteto na rodada R21 a R25).
- Estado: **no ar** desde 04/11/2026 (branch `regras-r21-r25`, publicada em `c11d5e9b`). A família "sono" do ghast e do ghoul sai das fichas por lote de ajuste da Bestiarista.
- **Completada pela D-347** (K5, 05/11/2026): o incorpóreo entra na frase ("Constructos, mortos-vivos, elementais e incorpóreos não dormem"); a omissão foi erro de Claude, e a R21 já dizia que o incorpóreo não dorme.

### D-305 · R27: Veneno de sono: o pool enche a sonolência até o Vigor, e a vítima fica Dormindo [tags: resistir, veneno, sono, sonolencia, dormindo, d-293]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R27. Veneno de sono (04/11/2026, DECIDIDA; item 114; fecha a contradição 4 do 00-contexto com a R19)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. O veneno de sono tem Tipo "sono": cada pulso, pela tabela do livro (0 a 3), soma à sonolência da vítima; quando a sonolência alcança o Vigor, ela fica Dormindo (R19) pelo tempo que o veneno disser. Resistência, tratamento e penalidade mínima como em qualquer veneno.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/acoes-resistir.md` (Resistir, seção *Veneno*), depois do Atributo drenado, com o link para o *Sono sobrenatural* de Condições.
- Muda: completa a D-293 (R19): o veneno de sono leva ao Dormindo por um terceiro Tipo de pool, a sonolência, ao lado de PV e Atributo.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 11, venenos e doenças).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`).

### D-306 · R28: Quando o golpe inocula, e o veneno na lâmina [tags: resistir, veneno, inocular, absorcao, arma, destreza, atributo-puro]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R28. Quando o golpe inocula, e o veneno na lâmina (04/11/2026, DECIDIDA; itens 109 e 113)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Inocula o golpe que causa pelo menos 1 PV depois da Absorção. Passar veneno numa arma é ação de Velocidade 5; sem Habilidade de Cura ou de Ofício ligada a venenos, quem aplica faz um teste de Destreza e, se falhar, é exposto ao próprio veneno. A dose na lâmina vale até o primeiro golpe que inocula ou até o fim da cena.
  - Assumido por Claude, para o autor conferir: o teste do leigo é Destreza pura (jogada de Atributo puro, como decide o Mestre) contra Dificuldade 10.
- Suposição: a de Claude, logo acima (Destreza pura contra 10), fica registrada como está; o autor não a contestou ao aprovar o texto (04/11/2026).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/acoes-resistir.md` (Resistir, seção *Veneno*), depois das quatro vias de entrada.
- Muda: nada substituído. "Todo dano de veneno ignora a Absorção" continua: a Absorção só decide se o golpe inoculou; o pool, depois, a ignora.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 11, venenos e doenças).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`).

### D-307 · R29: Peçonha com elemento: o elemento é a imagem, o veneno é o pool [tags: resistir, veneno, elemento, imunidade, linnorm, d-300]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R29. Peçonha com elemento (04/11/2026, DECIDIDA; item 111; os três linnorms)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada (contra a A do Codex). O elemento é só a imagem do veneno: não há dano a mais além do pool; imunidade ao elemento não protege do veneno, salvo o que a ficha disser.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/acoes-resistir.md` (Resistir, seção *Veneno*), depois do Veneno de sono.
- Muda: nada substituído: segue a imunidade estreita da D-300 (R23); ser imune ao elemento não é ser imune ao veneno.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 11, venenos e doenças).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`). As fichas dos três linnorms seguem por lote de ajuste da Bestiarista.

### D-308 · Itens 110, 112, 115 e 116: doença de parasita e esporo, veneno só nomeado, doença de cadáver e o frio do gigante do gelo [tags: resistir, doenca, parasita, esporo, veneno, catalogo, imunidade, frio, d-087, d-300]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "Itens 110, 112, 115 e 116 (04/11/2026, aplicados sem pergunta)" de `DECISOES-AUTOR.md`, copiada como está):
  - 110 (parasitas, esporos, carne que apodrece): usa o relógio de doença do livro; a ficha declara exposição, incubação e Virulência; Cura ou cirurgia adequada retira o agente e para a progressão. Caso de ficha.
  - 112 (veneno só nomeado): o veneno próprio declara via, Potência, início, intervalo, tipo do pool e penalidade mínima; sem isso, a ficha usa um veneno do catálogo, nomeado como provisório. Caso de ficha.
  - 115 (doença de cadáver): só transmite se o Mestre identificar o agente e a via (D-087).
  - 116 (imune ao frio do gigante do gelo): imunidade estreita (R23): ignora o frio do clima, não o dano de gelo nem a lentidão mágica.
  - 109, a reserva de doses: já decidida na R1 (substância: doses guardadas e tempo por dose); o "três por cena" da recomendação do Codex cai.
- No livro: uma frase em `src/content/chapters/acoes-resistir.md` (Resistir, seção *Doença*), depois da Ajuda: "**Parasita e esporo** · Cura ou cirurgia adequada retira o agente e para a progressão." O capítulo de doença não cobria a retirada do agente (a cirurgia ali só apoia a jogada contra a Virulência). O resto são casos de ficha.
- Muda: nada substituído: o 115 segue a D-087, o 116 a D-300 (R23), e o 109 já está na R1.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 11, venenos e doenças).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`). As fichas seguem por lote de ajuste da Bestiarista.

### D-309 · R30: Tamanho nas jogadas que não são de ataque: fixo contra o Médio, seja quem for o observador [tags: tamanho, jogada, furtividade, anatomia, d-226, d-279]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R30. Tamanho nas jogadas que não são de ataque (04/11/2026, DECIDIDA; item 001; fecha a dúvida da D-226)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: fixo contra o Médio. Médio é 0; +3 para cada categoria menor; −3 para cada categoria maior, qualquer que seja o observador. Vale para toda jogada que não seja de ataque (D-226), a Furtividade incluída.
  - Muda o texto da R6 (que dizia "a diferença de Tamanho"), já publicado na Régua Comum.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/acoes-e-sistema.md` (Cap. VIII, A Régua Comum), no lugar do bloco da R6 (D-279). O texto aprovado diz que substitui a primeira frase do bloco; ele traz o bloco inteiro, e a segunda frase (a anatomia) é igual à da R6.
- Muda: **muda a D-279 (R6)**: "A diferença de Tamanho soma ou tira 3 por categoria, como no ataque" passa a "contado a partir do Médio". Fecha a dúvida da D-226 (fixo contra o Médio, e não relativo a quem procura).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 01, Tamanho).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`).

### D-310 · R31: Duas posturas, dois Tamanhos: vale o da postura atual; asas sem custo, outra troca 1 Tick [tags: tamanho, segundo-tamanho, postura, voador, tick, d-213, d-215]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R31. Segundo Tamanho e troca de postura (04/11/2026, DECIDIDA; item 002; completa a D-213 e a D-215)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Vale o Tamanho da postura atual. Abrir as asas ao voar e fechá-las ao pousar faz parte do movimento, sem custo; as outras trocas (abrir a gola, esticar os braços) custam 1 Tick e valem até serem desfeitas. O autor não pediu restringir o sinal da R30 às jogadas em que ser pequeno ajuda: a R30 fica para toda jogada que não é de ataque.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Tamanho: o grande é fácil de acertar, o pequeno é difícil*), depois da Nota ao Mestre.
- Muda: completa a D-213 e a D-215: elas dizem qual postura é o Tamanho principal da ficha; a R31 diz qual vale na mesa (a atual) e quanto custa trocar.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 01, Tamanho).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`).

### D-311 · R32: Ferir um enxame: a ficha diz se arma comum fere; golpe num quadrado, área com dano inteiro por quadrado [tags: bestiario, criatura, enxame, area, arma, d-257]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R32. Ferir um enxame (04/11/2026, DECIDIDA; item 135; completa a D-257)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. A ficha diz se arma comum fere o enxame (ratos, morcegos, aranhas grandes: sim; insetos, mosquitos: não). Quando fere, o golpe atinge um quadrado; o ataque de área aplica o dano inteiro a cada quadrado coberto. A conta de PV e a dispersão seguem a D-257.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Tamanho: o grande é fácil de acertar, o pequeno é difícil*), junto do enxame.
- Muda: completa a D-257: a conta de PV e a dispersão continuam as dela.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 16, enxame).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`).

### D-312 · R33: Dentro do enxame: o pulso da ficha, sem jogada de ataque, no máximo uma vez a cada 6 Ticks [tags: bestiario, criatura, enxame, pulso, absorcao, veneno, d-306]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R33. Ficar dentro do enxame (04/11/2026, DECIDIDA; item 136)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Quem começa uma ação dentro de um quadrado ocupado sofre o dano de pulso que a ficha declara, no máximo uma vez a cada 6 Ticks, sem jogada de ataque; a Absorção conta; o veneno entra pela R28; sair evita os próximos pulsos.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Tamanho: o grande é fácil de acertar, o pequeno é difícil*), junto do enxame.
- Muda: nada substituído: o veneno do pulso entra pela D-306 (R28).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 16, enxame).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`).

### D-313 · R34: O Tamanho do enxame: o quadrado cheio é Médio para atacar e ser atacado [tags: bestiario, criatura, enxame, tamanho, acerto, d-077, d-257]
- Data: 2026-11-04
- Decisão (autor, 04/11/2026; seção "R34. O Tamanho do enxame (04/11/2026, DECIDIDA; item 137)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. O quadrado cheio de enxame é Médio para atacar e para ser alvo; o Tamanho do indivíduo é só anatomia (onde cabe, por onde passa). PV e dispersão seguem a D-257.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Tamanho: o grande é fácil de acertar, o pequeno é difícil*), no lugar da frase "Um **enxame** usa o tamanho que **apresenta**, nos dois papéis, como alvo e como atacante.", junto do enxame; a mesma troca em `src/data/regras.json` (`porteAcerto.nota` e `porteAcerto.reforma.enxame`) e no teste que prendia a frase velha (`scripts/test-capitulo-armas.mjs`).
- Muda: completa a D-257 (o `tamanhoEquivalente` segue só para o PV) e substitui a frase do enxame da D-077 no livro. O Grid ainda usa o Tamanho do indivíduo no acerto (Minúsculo nos oito enxames): fica no N23 (D-054).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04/11/2026 (tema 16, enxame).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r27-r29`, publicada em `2274aed5`).

### D-314 · R35: Multiataque de criatura: uma Rajada com partes diferentes do corpo, só quando a ficha diz [tags: combate, rajada, multiataque, criatura, guarda, c-046, r1]
- Data: 2026-11-05
- Decisão (autor; seção "R35. Multiataque (04/11/2026, DECIDIDA; item 022; substitui o "Poder Especial" da C-046, que a R1 tirou)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. O multiataque é poder inato escrito na ficha: uma Rajada com partes diferentes do corpo, com a forma e as penalidades da Rajada (−1d6 acumulado por golpe extra; cada golpe conta para a Guarda sob pressão), teto de 3 golpes; a ficha pode subir até 4 só para corpos de muitas partes (hidra, marilith). Não acumula com a Rajada comum; como inato ativo, usar muito cansa (R1). O normal continua sendo um ataque por ação.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Rajada*), no fim da seção.
- Muda: **substitui em parte a C-046**: o "Poder Especial" que dava múltiplos ataques (a R1 o tirou) passa a ser o multiataque escrito na ficha. O resto da C-046 continua.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 04, combate e manobras).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-315 · R36: Projéteis do corpo: o maior entre Vigor, Destreza e Percepção + Atirador; a Habilidade Disparo deixa de existir [tags: combate, tiro, atirador, criatura, projetil, area, disparo]
- Data: 2026-11-05
- Decisão (autor; seção "R36. Projétil natural (04/11/2026, DECIDIDA; item 023)" de `DECISOES-AUTOR.md`, copiada como está):
  - Respostas do autor: o projétil natural com alvo rola o maior entre Vigor, Destreza e Percepção + Atirador. A Habilidade "Disparo" deixa de existir. Vale só para projétil natural com alvo; o arqueiro segue o Atributo de sempre. Ataque em área não tem jogada de ataque, só a dos alvos (como o livro já diz).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Distância e tempo de voo*), no fim.
- Muda: nada substituído no livro. "Disparo" só existe nas fichas de criatura (`monsters.json` e 15 arquivos de `src/data/bestiario/`, nunca em `habilidades*.json`): sai delas por lote de ajuste da Bestiarista.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 04, combate e manobras).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **No motor e no conversor desde 06/11/2026** (branch `executora`, publicada em `ce1fc1c2`): a Jogada do projétil natural é a do maior entre Vigor, Destreza e Percepção + Atirador, e o ataque de área que a ficha diz "Sem jogada de ataque" (R36) sai sem jogada (o mephit e os 22 do lote r-sopros-06-11).

### D-316 · R37: Golpe na brecha: +1d6 de dano só com Proeza ou poder escrito, uma vez por ação [tags: combate, surpreso, flanqueado, dano, proeza, d-300]
- Data: 2026-11-05
- Decisão (autor; seção "R37. Dano extra na brecha (04/11/2026, DECIDIDA; item 025)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Sem regra geral: o dano extra na brecha só existe quando escrito (poder inato na ficha, ou Proeza). Valor padrão: +1d6 no primeiro golpe que fere um alvo Surpreso ou Flanqueado, uma vez por ação. A imunidade da R23 ("dano extra de ponto vital") vale contra ele.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Quando a Defesa zera, e quando o alvo não vê*), no fim.
- Muda: nada substituído: a imunidade ao golpe certeiro da D-300 (R23) vale contra ele.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 04, combate e manobras).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-317 · R38: Golpe que mutila ou extermina: sem regra, o Mestre decide [tags: combate, mutilacao, morte, mestre, d-087]
- Data: 2026-11-05
- Decisão (autor; seção "R38. Golpe que mutila ou extermina (04/11/2026, DECIDIDA; item 037)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: sem regra. As três fichas (mordida do cão de guerra nessiano, gume que amputa, flecha exterminadora) só descrevem o efeito, e o Mestre decide (D-087). Nada entra no livro além, se o Arquiteto achar útil, uma frase de que mutilação e morte instantânea ficam ao Mestre.
- No livro: a seção não tem texto aprovado; pela ordem do autor de 05/11/2026 ("se achar útil, uma frase dizendo que mutilação e morte instantânea ficam ao Mestre"), um parágrafo do Arquiteto, *Mutilar ou matar de um golpe*, em `src/content/chapters/combate.md` (Combate Físico, *Dano e Armadura*), depois do Derrubar sem matar.
- Muda: nada substituído (D-087).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 04, combate e manobras).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-318 · R39: Derrubar sem matar: declarar antes; a Vida não cai abaixo de 0 [tags: combate, dano, incapacitado, inconsciente, queda-e-morte]
- Data: 2026-11-05
- Decisão (autor; seção "R39. Dano que derruba sem matar (04/11/2026, DECIDIDA; item 042)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Regra geral: quem declara antes do golpe que quer derrubar sem matar (punho, arma contundente, cabo da arma, choque) não leva a vítima abaixo de 0 PV; ela fica Incapacitada e Inconsciente, sem risco de morte. A arma de corte usada de lado tem −1d6 no acerto. O choque do lagarto elétrico é sempre assim.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Dano e Armadura*), antes dos três modos de dano.
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 04, combate e manobras).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **Completada pela D-352** (06/11/2026): "Derrubar sem matar" ganha "(não é a Manobra)", e a arma de corte usada de lado fere de Impacto.

### D-319 · R40: Atropelar e Pisoteio: 3 Ticks de Preparação, Golpe a cada Tick correndo, 3 de Recuperação; Esquivar ou Parar [tags: combate, atropelar, pisoteio, forca, atributo-puro, tamanho, caido, centelha]
- Data: 2026-11-05
- Decisão (autor; seção "R40. Pisoteio e Atropelar (05/11/2026, DECIDIDA; item 101)" de `DECISOES-AUTOR.md`, copiada como está):
  - Respostas do autor: Pisoteio é pisar num alvo (cavalo, elefante): ataque natural comum da ficha, contra um alvo; pode entrar no multiataque (R35) se a ficha disser. Atropelar é ação ao longo do trajeto, típica de quadrúpede mas aberta a qualquer um: ataque de Força pura, sem Habilidade, com bônus de Tamanho. Defesa ativa, à escolha do alvo: Esquivar (Destreza + Esquiva) ou Parar (Força pura). O bônus de Tamanho é do atacante, contra as duas defesas (o alvo não soma o dele). Para Parar, empate não serve: o alvo tem de superar. A Força pura soma a Centelha inteira por ora; o autor quer calcular se 2 × Centelha fica melhor, para que uma criatura de Centelha alta consiga parar criaturas grandes (pendente da bancada).
  - Assumido por Claude, sem objeção: rola uma vez contra todos; no Esquivar, o empate fica com o defensor; quem não supera sofre o dano (golpe da ficha ou Encontrão) e fica Caído, e o atropelamento continua.
  - Correção do autor (05/11): o Atropelar não é Velocidade 7. São 3 Ticks de Preparação; do terceiro Tick em diante, cada Tick correndo é Tick de Golpe, com a penalidade do Golpe, até parar por vontade ou ser parado; depois, 3 Ticks de Recuperação. Assumido por Claude, para o autor conferir: o avanço por Tick é o da Corrida.
  - Pendente: calibrar na bancada se a Força pura do Atropelar soma a Centelha inteira ou 2 × Centelha. O autor confirmou (05/11): a Centelha entra nos dois lados, no ataque de quem atropela e na defesa de quem quer Parar, com o mesmo fator.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico), numa subseção nova *Atropelar e Pisoteio*, depois da Investida.
- Muda: nada substituído. As duas suposições de Claude ficam registradas como estão, acima. O fator da Centelha (inteira ou 2 ×) é pendência da bancada (B23).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 09, sopro e área).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **Dano mudado pela D-340** (R40c, 05/11/2026): sai "o golpe da ficha ou, para quem não tem, o do Encontrão", que era erro de redação de Claude; entra o dano próprio do atropelamento.
- **Corrigida pela D-352** (06/11/2026): "do terceiro Tick em diante" foi erro de redação de Claude; o autor disse "depois do terceiro": os Ticks 1 a 3 são Preparação, e o primeiro Golpe é o quarto. Contra quem não se defende, a Margem é contra 0.
- **Completada pela D-370** (A1, 08/11/2026): o fator da Centelha no Atropelar é 2 × Centelha nos dois lados (quem atropela e quem tenta Parar), exceção escrita à regra do Atributo puro; a pendência da bancada (B23) fecha.

### D-320 · R41: Depois da área: nada de dano que fica, a não ser que o efeito diga; o Mestre decide as consequências [tags: combate, area, sopro, mestre, d-087]
- Data: 2026-11-05
- Decisão (autor; seção "R41. O que fica depois do sopro (05/11/2026, DECIDIDA; item 103)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a não ser que o efeito especifique, não há resquício de dano depois. Alguns efeitos podem ter consequências mesmo assim (um incêndio depois de um sopro de fogo, um líquido congelado depois de um sopro de gelo); isso fica a cargo do Mestre.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico), depois de *O sopro das criaturas é área*.
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 09, sopro e área).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-321 · R42: Outros planos existem e ainda não estão fechados [tags: lore, planos, etereo, convocacao, pendencia]
- Data: 2026-11-05
- Decisão (autor; seção "R42. Outros planos (05/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: existem outros planos, mas ainda não estão fechados. Pode haver criaturas de outros planos; o autor acerta os planos depois.
  - Consequência: os poderes que dependem da cosmologia ficam "aguarda o lore dos planos" (não é regra que falte, é cenário): passeio etéreo (cauchemar), passagem entre planos (bebilith, xill), estado etéreo (item 060), e a origem dos convocados. O livro não ganha estado Etéreo agora. Teleporte dentro do mesmo plano, ilusões, anular magia e convocar como mecânica seguem como perguntas de regra.
- No livro: nada (o livro não ganha o estado Etéreo agora).
- Muda: nada substituído. Os poderes que dependem da cosmologia ficam "aguarda o lore dos planos".
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 05).
- Estado: **pendência, não regra** (`docs/pendencias/B-bestiario.md`, B22).

### D-322 · R43: Teleporte: efeito similar à magia, Velocidade 8, ponto que vê ou conhece [tags: bestiario, criatura, teleporte, velocidade, agarrao, r1, r3]
- Data: 2026-11-05
- Decisão (autor; seção "R43. Teleporte (05/11/2026, DECIDIDA; babau, glabrezu, hezrou, nalfeshnee, planetar; também o passo arbóreo da dríade)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Teleporte é efeito similar à magia (R1), Velocidade 8 (R3). Reaparece num ponto que vê ou conhece bem, até o alcance da ficha, com o que carrega; outros seres só vão se voluntários e tocando nele, até o número da ficha. Quem agarra ou é agarrado pode sair do agarrão assim, mas não leva o outro sem querer (o "leva quem agarra" do hezrou volta só como exceção escrita). Usos grátis por cena ou dia, extra em Energia ou Mana; o "à vontade" do nalfeshnee passa a ter usos.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), numa seção nova *Teleporte*, depois de *Alcance e Velocidade*.
- Muda: nada substituído. O "à vontade" do nalfeshnee e o "leva quem agarra" do hezrou mudam nas fichas, por lote de ajuste da Bestiarista.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 05).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-323 · R44: Feitiço que volta (o rakshasa): ação sobrenatural escrita na ficha [tags: bestiario, criatura, rakshasa, arte, resistir, r1]
- Data: 2026-11-05
- Decisão (autor; seção "R44. Feitiço que volta (05/11/2026, DECIDIDA; item 108; o rakshasa)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Ação sobrenatural (R1): quando o rakshasa resiste a uma Arte dirigida a ele, pode devolvê-la ao conjurador com a mesma potência e o mesmo total; o conjurador resiste normalmente. Um uso grátis por cena, extra em Energia. Arte de área e cura não voltam. Caso de ficha: nada novo no livro além do que a R1 já diz.
- No livro: nada: caso de ficha (a R1 já cobre).
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 05).
- Estado: **caso de ficha**, por lote de ajuste da Bestiarista.

### D-324 · R45: Golens e a magia: ignoram as Artes de corpo e de mente; o dano de elemento segue [tags: bestiario, criatura, golem, constructo, magia, arte, d-256, d-299]
- Data: 2026-11-05
- Decisão (autor; seção "R45. Golem imune à magia (05/11/2026, DECIDIDA; item 106; substitui o "sem regra ainda" da D-256 para os golens)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a opção do Codex. O golem ignora as Artes que mexem no corpo ou na mente; o dano elemental segue a resistência e a Absorção. As exceções do material (o raio que cura o de carne, a eletricidade que deixa o de ferro lento) ficam escritas na ficha.
  - Leitura com a R22: não é imunidade mental por tipo de corpo; vale para os golens porque as fichas deles a declaram (todas as famílias mentais e os efeitos de corpo).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas, *Corpos que não vivem*), no fim, depois da frase do sono (R26), para não partir o bloco dos quatro corpos da R21.
- Muda: substitui, para os golens, o "sem regra ainda" da D-256 (que já estava substituída pela D-280 na resistência à magia em geral). Pela R22 (D-299), vale porque as fichas dos golens declaram as famílias.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 10, resistência à magia).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-325 · R46: Regeneração N: diretriz do autor; a regra sai da bancada [tags: bestiario, criatura, regeneracao, bancada, d-246, pendencia]
- Data: 2026-11-05
- Decisão (autor; seção "R46. Regeneração N (05/11/2026, DIRETRIZ do autor; item 117; a regra sai da bancada)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a regra não é decisão dele; sai de testes de combate (bancada). Diretriz: a regeneração natural é muito lenta, a ponto de não afetar de verdade um combate, a não ser em níveis muito altos; os níveis baixos não podem fazer diferença no combate rápido. As propostas de N PV a cada 6 Ticks são aceleradas demais.
  - Até a bancada: a D-246 segue ("Regeneração N · sem regra ainda"). A bancada propõe a unidade (por exemplo, por minuto ou por hora nos níveis baixos) e o nível a partir do qual a regeneração passa a pesar na luta, e traz ao autor.
  - Consequência apontada por Claude: o trol (N 5) deixa de regenerar de forma visível na luta; a fraqueza ao fogo perde peso no combate e fica para o pós-luta (o trol caído que se levanta horas depois).
- No livro: uma linha do Arquiteto, *Regeneração N · sem regra ainda*, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas, seção nova *Regeneração*), só para dar lugar à R47 (D-326).
- Muda: nada substituído: a D-246 segue.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 12, regeneração).
- Estado: **pendência, não regra** (`docs/pendencias/B-bestiario.md`, B21). A linha do livro está **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- Redação de 05/11/2026 (ordem do autor): a linha que abre a seção *Regeneração* diz só que a regra do ritmo está pendente; sai "o Mestre resolve o que a ficha descrever até lá".
- Redação de 05/11/2026 (depois da Revisora, ok do autor): a frase da ficha ganha "Por ora," ("Por ora, a ficha dá o nível de regeneração só para comparar uma criatura com a outra."), porque a R46 ainda vai dar ritmo ao nível.
- **Completada em 07/11/2026 pela D-362** (B1 e B2 do autor): a Regeneração N passa a ter regra, N PV por minuto, fracionado em N/10 PV a cada 6 Ticks a partir do Tick do primeiro dano; o "sem regra ainda" sai do livro com a aplicação da D-362.

### D-326 · R47: Fraqueza da criatura na regeneração: interrompe tudo, ou não se regenera [tags: bestiario, criatura, regeneracao, fraqueza, d-246]
- Data: 2026-11-05
- Decisão (autor; seção "R47. Fraqueza da criatura na regeneração (05/11/2026, DECIDIDA; item 118)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: duas formas, e a ficha diz qual vale: (a) o dano da fraqueza interrompe toda a regeneração por um tempo que a ficha diz, e depois tudo volta a fechar (ex.: criatura de regeneração mágica); (b) o dano da fraqueza não se fecha naturalmente, só com outras curas (Arte, Cura, descanso), e o resto se regenera normalmente (ex.: o trol, com fogo e ácido).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas), seção nova *Regeneração*. A fonte diz "quando a bancada fechar a R46"; entrou agora pela ordem do autor de 05/11/2026 ("R47 (Fraqueza da criatura, junto da regeneração, que segue «sem regra ainda» pela R46)"). A linha que abre a seção é redação do Arquiteto.
- Muda: completa a D-246; a R46 (D-325) segue pendente.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 12, regeneração).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **Completada em 07/11/2026 pela D-367** (G5): o "atrasar" é a primeira forma (interrompe por um tempo, escrito na ficha); a lista fechada dos tipos de fraqueza vai ao livro junto desta regra.
- **Completada em 17/11/2026 pela D-377** (T4): o tipo que a regeneração lista vale só como fraqueza da regeneração, mesmo que a criatura o tenha também como Fraqueza das Artes (o fogo e o ácido do trol).

### D-327 · R48: Engolir: o passo seguinte do agarrão, Velocidade 7 [tags: combate, engolir, agarrao, imobilizado, sufocamento, acido]
- Data: 2026-11-05
- Decisão (autor; seção "R48. Engolir (05/11/2026, DECIDIDA; item 127)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Engolir é o passo seguinte do agarrão: vítima já Agarrada e menor que quem engole, ação de Velocidade 7. Dentro: Imobilizada para o corpo, mas pode atacar com arma curta; sufocamento do livro e dano interno da ficha uma vez a cada 6 Ticks; a armadura vestida não conta contra o ácido. Saídas: abrir uma ferida interna de tantos PV quanto a ficha diz (por dentro, ou um aliado por fora) ou escapar pela garganta como no escape do agarrão; se quem engoliu morre, a vítima sai com uma ação.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Manobras*), depois do Agarrar (antes do Derrubar).
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 14, engolir).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-328 · R49: Quanto a Couraça protege: nível único, três perfis (Rígida, Couro, Mole) [tags: combate, couraca, absorcao, criatura, perfuracao, d-180, d-183]
- Data: 2026-11-05
- Decisão (autor; seção "R49. Couraça natural (05/11/2026, DECIDIDA; item 012; substitui o "sem regra ainda" do livro, combate.md, Couraça)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: um nível único (0 a 12, a escala do livro), com três perfis de cobertura; a ficha diz o nível e o perfil. Rígida (casco, carapaça, escama dura, pedra, metal): Corte N, Perfuração N, Impacto N/2. Couro (couro grosso, pele densa): Corte N, Perfuração N/2, Impacto N/2. Mole (gel, borracha, gordura, corpo sem ossos): Impacto N, Corte N/2, Perfuração N/2. Metades arredondadas para cima. Criatura mágica usa o perfil do que a pele dela é. Não cria Nível de Perfuração extra.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (Combate Físico, *Couraça*), no lugar de "Quanto cada nível vale na Absorção: sem regra ainda". A nota da conta antiga da mesa fica até o Grid mudar (N23). **A nota saiu em `c207c972` (06/11/2026):** a conta antiga já não existia no código desde `5da94c0d` (28/10/2026), e nenhuma criatura publicada a leva (prova da Executora em `../tmp/executora/b2/conta-antiga.txt`).
- Muda: substitui o "sem regra ainda" do valor do nível na Absorção (D-183, item 1, e D-180, ponto 4). "Não cria Nível de Perfuração" convive com a frase do livro de que a ficha pode dar Perfuração natural: a Perfuração natural é campo próprio da ficha, e não sai do nível de Couraça.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (temas 02, 03, 06 e 15).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **No motor de criaturas desde 06/11/2026** (branch `executora`, `f30e1078` e `b549ae92`, publicada em `ce1fc1c2`): a Couraça soma à Absorção pelo nível e pelo perfil; 187 criaturas com perfil. A criatura sem perfil na fonte soma 0.

### D-329 · R50: Resistência que depende da arma: metade do dano que passa da Absorção [tags: bestiario, criatura, resistencia, prata, ferro-frio, absorcao, d-300]
- Data: 2026-11-05
- Decisão (autor; seção "R50. Proteção que depende do material da arma (05/11/2026, DECIDIDA; item 013)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. A resistência corta o dano à metade, depois da Absorção, a não ser que o golpe venha do material ou da origem listados (prata, ferro frio, arma abençoada); a arma certa tira só a metade, não a Absorção. Não é imunidade (R23).
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/poderes-das-criaturas.md` (Cap. IX, Os Poderes das Criaturas, *Imunidades*), no fim.
- Muda: nada substituído: não é imunidade (D-300, R23).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (temas 02, 03, 06 e 15).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-330 · R51: Integridade do equipamento: inteira, avariada, quebrada; o desgaste pelo uso é regra extra [tags: equipamento, arma, armadura, escudo, conserto, ferreiro, carpintaria]
- Data: 2026-11-05
- Decisão (autor; seção "R51. Integridade do equipamento (05/11/2026, DECIDIDA; item 015)" de `DECISOES-AUTOR.md`, copiada como está):
  - Respostas do autor: três graus para arma, armadura e escudo: inteira, avariada, quebrada. Avariada: −1 a −2 em um número (arma: acerto ou dano; escudo: Bloqueio; armadura: Absorção ou penalidade). Quebrada: −2 a −4 em um ou mais números (continua usável, bem pior). O desgaste pelo uso comum (manutenção e conserto periódico) é regra extra, opcional, se o Mestre quiser. A escala vale sempre para o que uma criatura ou uma Arte estraga de propósito (corrosão, ferrugem, ácido).
  - Assumido por Claude, sem objeção: o valor exato dentro da faixa fica com a peça ou com o Mestre; o conserto (Ferreiro; Carpintaria na madeira) repõe um grau por trabalho.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/armas-e-armaduras.md`, numa seção nova *Integridade do equipamento*, antes de *A Interação Arma × Armadura*.
- Muda: nada substituído. A suposição de Claude fica registrada como está, acima.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (temas 02, 03, 06 e 15).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **Completada pela D-352** (L14 e L14a, 06/11/2026): *Consertar equipamento* (o nível exigido, abaixo do nível e quanto tempo); Integridade e Reparar são réguas diferentes.

### D-331 · R52: Relações iniciais do Humano: vale o capítulo de Raças [tags: racas, humano, relacoes-sociais, dados]
- Data: 2026-11-05
- Decisão (autor; seção "R52. Relações iniciais do Humano (05/11/2026, DECIDIDA; item 128)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Vale o capítulo de Raças, com as três exceções não recíprocas (Elfo e Meio-Elfo em +1, Simpatia; Orc e o que o capítulo listar em −1). O arquivo de dados da raça e as 15 fichas de humano se corrigem para o capítulo.
- No livro: nada no capítulo (ele já tem as três exceções). O `src/data/racas.json` (descrição e traço do Humano) passa a dizer as exceções, como o capítulo.
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (temas 02, 03, 06 e 15).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`) (dados). As 15 fichas de humano se corrigem por lote de ajuste da Bestiarista.

### D-332 · R53: Centelha inicial: combinada com o Mestre, sem XP; Centelha 1 como referência da campanha heroica [tags: criacao, centelha, mestre, d-055]
- Data: 2026-11-05
- Decisão (autor; seção "R53. Centelha inicial (05/11/2026, DECIDIDA; item 129)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. A Centelha inicial se escolhe com o Mestre e não custa XP; cada campanha declara o seu teto antes da criação (no Veil, 3); o livro dá uma referência para quem não definir: Centelha 1.
- No livro: o "Texto aprovado, corrigido" da seção "R53, correção (05/11/2026, DECIDIDA; pergunta 1 do Arquiteto)", como está, em `src/content/chapters/criacao-de-personagem.md` (*Custos de XP*), depois de *O portão da Centelha*:
  **Centelha inicial.** A Centelha não se compra com XP: o Mestre e o grupo a combinam antes da criação. Se ninguém definir, a referência de uma campanha heroica é **Centelha 1**.
- Muda: nada substituído: segue a D-055 (o teto 3 da Centelha caiu na criação). O texto aprovado primeiro foi substituído pela correção.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (temas 02, 03, 06 e 15).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- Correção (autor, 05/11/2026; seção "R53, correção (05/11/2026, DECIDIDA; pergunta 1 do Arquiteto)"): A R53 foi montada por Claude sobre premissa errada do estudo: Veil é exemplo de personagem na Criação, não campanha com teto; a D-055 já tirou o teto 3 da criação; o piso é Centelha 0. Resposta do autor: tirar o "(no Veil, 3)" e trocar "comece em Centelha 1" por "a referência de uma campanha heroica é Centelha 1". A premissa do "(no Veil, 3)" foi erro de Claude, e não do autor.
- Ajuste de 05/11/2026 (ordem do autor): a frase da abertura de *Custos de XP* que dizia "na criação, é o Mestre quem a dá, pela campanha (0 numa campanha mortal; de 1 a 3 numa heroica)" passa a "na criação, o Mestre e o grupo a combinam pela campanha (0 numa campanha mortal; de 1 a 3 numa heroica, com referência 1)". "O Mestre e o grupo" segue a R53; a faixa de 1 a 3 é texto do autor e fica, com a referência 1 dentro dela.

### D-333 · Tema 04, itens aplicados: arrastar a presa, golpe que derruba ou agarra, firme, emboscada, esmagar contra obstáculo e os outros [tags: combate, manobras, agarrao, empurrar, criatura, d-019, d-081]
- Data: 2026-11-05
- Decisão (autor; seção "Tema 04, itens aplicados sem pergunta (04/11/2026; seguem a recomendação do Codex, ajustada às R já decididas)" de `DECISOES-AUTOR.md`, copiada como está):
  - 024 Arrastar a presa agarrada: quem mantém o agarrão se desloca com ela a metade do Deslocamento de Batalha, se ela couber no peso que arrasta; é o movimento da manutenção, sem teste de escape novo (D-081).
  - 026 e 027 Golpe que derruba ou que já agarra: só se o golpe causar ao menos 1 PV depois da Absorção (mesmo limiar da R28); então resolve a manobra normal (com as travas de massa), dispensando só a ação separada; manutenção e saída pela D-081.
  - 029 Firme contra derrubar e empurrar: anatomia firme dá +4 na Defesa de agarrão só contra Derrubar e Empurrar (a equivalência de +1d6 da R6 numa Defesa); travas de massa continuam.
  - 030 Alcance natural longo: caso de ficha (distância útil da parte declarada, medida da borda do corpo).
  - 032 Emboscada e perseguição: adaptação dá +2 na Iniciativa na entrada da cena, sem ação extra.
  - 033 Golpe que ignora Absorção: a ficha declara quanto e de que Absorção (natural ou sobrenatural, até 4); a armadura vestida continua, salvo texto próprio.
  - 034 e 035 Levar a presa em voo e arremessar um ser vivo: decola com presa de até metade do peso que ergue, a metade da Batalha; arremessa como carga pela tabela de Arremesso; queda e colisão pelo livro, sem dano duplicado.
  - 036 Arma e parte do corpo: contam como as duas armas da empunhadura dupla, com os custos dela (ou como multiataque, R35, se a ficha disser).
  - 038 Anatomia que dissuade (espinhos, voo ágil): +4 na Defesa só contra a direção ou o modo indicado.
  - 039 Fio ou muco que prende: Preso, pela Rede do livro (R20); a ficha declara alcance e ruptura.
  - 041 Contra-ataque por brecha (1 ficha): ação sobrenatural pela R1 (usos grátis por cena, extra em Energia), escrito na ficha.
  - 043 Ambidestria natural: tira só a penalidade de mão inábil; o resto da empunhadura dupla continua.
  - 044 Esmagar contra obstáculo: Empurrar que termina contra o que não cede dá 1d6 de Impacto a mais, uma vez por ação; prensar exige manter o agarrão.
  - 045 Ignorar cobertura leve: tira só o bônus da cobertura parcial.
  - 046 Sugar sangue: exige manter o agarrão; 1 PV a cada 6 Ticks, ignorando a Absorção de armadura; soltar encerra.
  - 047 Encontrão Relâmpago: Força + Atletismo contra a Defesa Física, uma Investida normal com Empurrar ou Derrubar depois de ferir (caso de Técnica, para o Arquiteto conferir no livro).
  - 040 Rajada de projéteis naturais (2 fichas): vira multiataque à distância pela R35 (mesma forma e penalidades, teto 3), e cada disparo gasta uma dose da substância (R1).
  Ficam como pergunta ao autor: 023 (Disparo como Habilidade), 025 (golpe na brecha), 037 (ferimento grave e amputação), 042 (dano que derruba sem matar).
- No livro: dois itens, por completarem regra geral do livro, em `src/content/chapters/combate.md` (Combate Físico, *Manobras*): o 024 no *Deslocamento no agarrão*, no lugar de "Os dois podem se mover, e o Mestre julga. É só descrição, sem regra."; e o 044 no fim do *Empurrar* (o recuo contra o que não cede dá 1d6 de Impacto). Os outros (026, 027, 029, 030, 032 a 036, 038 a 041, 043, 045 a 047) são casos de ficha.
- Muda: **muda a D-019, item 26** ("Deslocamento durante o agarrão: só descrição"), pelo 024. O 047 aponta uma diferença com o livro que fica para o autor: a Técnica Encontrão Relâmpago (`tecnicas.json`) diz "Força+Corrida vs Defesa", e o item diz Força + Atletismo contra a Defesa Física.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 04, combate e manobras).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- Ajustes de 05/11/2026: o 044 diz que o 1d6 de Impacto a mais passa pela Absorção, como todo dano (ordem do autor); o 047 se resolveu pela D-342 (P7).
- **Nota (15/11/2026, D-375, T3 do autor):** no item 029, o +4 da anatomia firme sai da Defesa de agarrão e vai na Defesa comum do alvo (a melhor entre Esquiva e Bloqueio), só contra Derrubar e Empurrar. As sete fichas trocam a frase pela lista da Bestiarista.

### D-334 · Tema 09, itens aplicados: o molde do sopro, a tinta na água e a descarga coletiva [tags: criatura, sopro, area, substancia, r1, r3, r4]
- Data: 2026-11-05
- Decisão (autor; seção "Tema 09, itens aplicados sem pergunta (04/11/2026)" de `DECISOES-AUTOR.md`, copiada como está):
  - 100 Molde do sopro: a recarga de 24 Ticks do Codex cai (R1, R4). Sopro é substância com doses, Velocidade 7 (R3), sem jogada de ataque; quem está na área usa a saída de área do livro (R36). Dano, elemento, forma e alcance na ficha.
  - 102 Tinta na água: substância (R1). Nuvem de raio 3 m que impede ver através dela (Cego para quem olha por dentro), por 6 Ticks; corrente forte dispersa ao fim do Tick seguinte.
  - 104 Descarga coletiva dos lagartos: caso de ficha; três ou mais lagartos juntos fazem uma descarga de área, e cada um gasta a própria carga (R4).
- No livro: nada: casos de ficha (o sopro já é área no livro).
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 09, sopro e área).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-335 · Tema 05, itens aplicados: mudar de forma, sentidos, invisibilidade, magia inata, incorpóreo e os outros [tags: criatura, forma, sentidos, invisibilidade, magia-inata, desejo, r1, r2, r3]
- Data: 2026-11-05
- Decisão (autor; seção "Tema 05, itens aplicados sem pergunta (05/11/2026; recomendação do Codex ajustada às R já decididas)" de `DECISOES-AUTOR.md`, copiada como está):
  - 049 Mudar de forma: Velocidade 8 (R3, transformação), não 6; usa o perfil declarado da forma e preserva o que não muda; equipamento só acompanha se o poder disser; forma gasosa não ataca nem conjura. Categoria pela R1 (inato à vontade, com cansaço do uso ativo).
  - 051 Visão verdadeira: percebe disfarce, ilusão e invisibilidade até o alcance da ficha (R2), sem custo; não atravessa parede nem vence a Furtividade comum.
  - 052 Invisibilidade natural: ativar é ação (Velocidade pela R3); dura até atacar ou desfazer; não apaga som, cheiro nem rastro; a "sempre ativa" é exceção escrita, que volta ao fim da próxima ação sem ataque. Quem ataca invisível usa o teste de saber do ataque do livro (Furtividade contra Percepção Passiva).
  - 053 Magia inata sem Arte: o pacote só permite efeitos listados um a um (R1: cada um com categoria, base, alcance, duração, resistência e usos); descrição sem esses dados fica descritiva.
  - 054 Sentido cego: localiza corpos em contato com o meio até o alcance da ficha (padrão 9 m); parede ou ruptura do meio bloqueia; ignora a cegueira visual.
  - 055 Incorpóreo: atravessa matéria sem levar corpos materiais, não agarra nem empurra; o resto pela R21.
  - 058 Feitiço rápido e comando de horda: feitiço rápido tira 2 Ticks de uma conjuração por cena (mínimo 1); comando antecipa em 2 Ticks a próxima ação dos aliados, sem ação extra. Casos de ficha.
  - 059 Crescer e encolher: cada grau muda a área em 4 vezes e a massa em 8, recalcula Tamanho e alcance; Atributos e Couraça só mudam se o efeito disser. Objetos animados têm perfil próprio.
  - 061 Verbo verdadeiro: compreende e fala qualquer idioma falado; não lê escrita nem código, não lê pensamento, não dá obediência.
  - 062 Conceder desejos: Milagre (R1). O efeito não passa de uma Arte de nível 6 que o concedente possa descrever; não muda o passado, não cria outro desejo, não traz mortos além do que a Cura permite; preço e alvo declarados antes de aceitar.
  - 063 Detectar magia e rastro de teleporte: presença e direção de magia até 18 m, ação de Velocidade 5; rastro de teleporte dura 6 Ticks e dá direção, não destino.
  - 065 Visão no escuro e vibração: formas sem cor até 18 m, sem atravessar obstáculo; vibração no mesmo solo até 18 m, não percebe quem voa.
  - 066 Aprender idiomas depressa (1 ficha): caso de ficha; o Mestre julga o tempo (D-087).
- No livro: nada: casos de ficha.
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 05).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-336 · Poderes "aguarda regra própria" do tema 05: cada um aponta a sua R ou a sua Arte [tags: criatura, teleporte, ilusao, dissipar, lentidao, fascinacao, r42]
- Data: 2026-11-05
- Decisão (autor; seção "Poderes "aguarda regra própria" do tema 05 (05/11/2026, aplicados sem pergunta, pela lista PENDENTES-TEMAS-05-06-13.md)" de `DECISOES-AUTOR.md`, copiada como está):
  - Teleporte (babau, glabrezu, hezrou, nalfeshnee, planetar) e passo arbóreo (dríade): R43.
  - Ilusões feéricas (ghaele): o efeito Ilusão das Artes ("quem duvida e testa fura a mentira"), como efeito similar à magia.
  - Anular magia (babau): o efeito Dissipar das Artes, como efeito similar à magia.
  - Feitiço sem gastar ação (dragões vermelhos): item 058 (feitiço rápido).
  - Truques, poderes infernais, ígneos, sombrios e arcanos, feitiços arcanos e de área (barghest, mite, diabo chifrudo, diabo espinhoso, nabasu, nalfeshnee, ginosfinge, kraken, glabrezu): item 053; cada efeito listado um a um pela R1, ou fica descritivo.
  - Onda de lentidão (golem de pedra): Retardado (R17).
  - Canto encantado (lillend) e fascinar pela beleza (ghaele): Fascinação, pela R1 e pela imunidade temporária quando escrita.
  - Cacofonia enlouquecedora (shoggoth): Confuso (R15). Grito ensurdecedor (roc): efeito similar à magia ou substância, que deixa Atordoado (R11) ou surdo, pela ficha.
  - Correntes dançantes (kyton): Preso à distância (R20), como efeito similar à magia.
  - Arma enfeitiçada fere inteira (barghest): fere incorpóreo sem a resistência a dano físico; caso de ficha.
  - Assombrar sonhos (bruxa noturna) e ladrão de corpos (devorador de intelecto): Dominado (R16) descrito no poder; o que for de alma vai ao tema 13.
  - Passeio etéreo e passagem entre planos: aguardam o lore dos planos (R42).
  - Devorar almas, roubo de vida, ressurreição, autorressurreição, renascer da fúria, maldição da morte, ritual da morte, criação de zumbi, convocar: tema 13.
  - Feitiço que volta (rakshasa): pergunta R44.
- No livro: nada: casos de ficha.
- Muda: nada substituído. Passeio etéreo e passagem entre planos aguardam o lore (R42, B22).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 05).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-337 · Item 119: a duração da Técnica Regeneração fica com o Mestre [tags: tecnica, regeneracao, mestre, d-246]
- Data: 2026-11-05
- Decisão (autor; seção "Item 119. Duração da Técnica Regeneração (05/11/2026, aplicado sem pergunta)" de `DECISOES-AUTOR.md`, copiada como está):
  - A decisão 2b-0 já deixou a duração ao Mestre: antes de pagar, o Mestre declara a duração em Ticks; sem duração declarada, a ativação dá um pulso só, depois de 6 Ticks.
- No livro: nada.
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 12, regeneração).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-338 · Tema 13, itens aplicados: possuir, consumir almas, convocar, maldição da morte, ressurreição, sonhos e erguer morto [tags: criatura, alma, morte, convocacao, possessao, r5, r16]
- Data: 2026-11-05
- Decisão (autor; seção "Tema 13, itens aplicados sem pergunta (05/11/2026; recomendação do Codex ajustada às R já decididas; o autor pode vetar qualquer um)" de `DECISOES-AUTOR.md`, copiada como está):
  - 120 Possuir um corpo (fantasma, devorador de intelecto e outros): é um Dominado (R16) descrito no poder, contra a Defesa Mental com o Resistir (R5). Exige alvo indefeso; o possuidor usa o corpo e os sentidos do hospedeiro, com a própria mente; dano dá nova resistência; a morte do hospedeiro expulsa o possuidor ali.
  - 121 Consumir almas (barghest e outros): poder inato. Cada alma elegível dá uma carga, até três; gastar uma dá +1d6 numa jogada da criatura ou cura 1d6 PV. Sem ganho permanente de Atributo; uma alma rende uma carga só.
  - 122 Convocar reforços (hezrou, solar e outros): efeito similar à magia (R1), Velocidade 8 (R3), usos por cena. Traz um aliado de perfil declarado, com Centelha até a metade da de quem chama, até o fim da cena. A origem dos convocados de outros planos aguarda o lore (R42).
  - 123 Maldição disparada pela morte (linnorms e outros): pega quem deu o golpe final; Vigor + Resistência contra o número fixo da ficha (como na petrificação e no enjoo); falhar aplica a maldição descrita, que só sai com Proteção 5 ou a cura apropriada.
  - 124 Ressurreição e retorno próprio (solar, fênix, fantasma): a ressurreição feita por outro segue a Cura 6 do livro; o retorno próprio só existe onde a ficha diz, com a frequência e o vínculo dela, e volta com 1 PV; sem prazo escrito, um dia; destruir a âncora ou resolver o vínculo impede novo retorno.
  - 125 Assombrar sonhos e prender a alma (bruxa noturna): uma noite com acesso ao alvo e falha dele contra a Defesa Mental; cada noite dá Desgaste 1 e avança um relógio de quatro noites; na quarta, a alma fica presa na gema, se ninguém interromper; tirar a gema rompe o acesso.
  - 126 Erguer morto (cultista, trepadeira): exige Morte 4 ou um poder da R1 de grau igual; ritual de nível menor só prepara o cadáver.
- No livro: nada: casos de ficha.
- Muda: nada substituído. A origem dos convocados de outros planos aguarda o lore (R42, B22).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (tema 13, almas, morte e convocação).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-339 · Temas 02, 03, 06 e 15, itens aplicados: embarcação, tolerância a ferimento, cabeças de hidra, dano de som e os outros [tags: combate, dano, som, criatura, racas, xp]
- Data: 2026-11-05
- Decisão (autor; seção "Temas 02, 03, 06 e 15, itens aplicados sem pergunta (05/11/2026; o autor pode vetar)" de `DECISOES-AUTOR.md`, copiada como está):
  - 005 Embarcação: seções com PV e Absorção declarados pelo Mestre; um golpe fere uma seção; virar o barco exige vencer Força + Briga contra a resistência declarada.
  - 007 Tolerância a ferimento e último estertor: a tolerância tira um degrau da penalidade de ferimento, sem curar PV; não se somam duas tolerâncias (vale a maior). O último estertor é poder inato da ficha: uma vez por cena, fica com 1 PV e ganha Desgaste 1.
  - 008 Vulnerabilidade de corpo (sal, estaca): Desgaste 1 por intervalo de exposição declarado na ficha; aplicar por contato é uma ação; sem morte automática.
  - 009 Sem reflexo nem sombra: descrição; o Mestre usa como pista (D-087).
  - 010 Cabeças de hidra: a cabeça cortada rebrota em duas se o coto não for cauterizado em 6 Ticks; o teto do multiataque continua o da ficha (R35, até 4).
  - 018 Armadura de criatura: usa os números de uma peça do catálogo; custa o dobro por faixa de massa acima da humana; só serve à anatomia para a qual foi feita.
  - 070 Fusão e divisão: a fusão soma os PV atuais e máximos; a divisão reparte os PV atuais; o conjunto tem uma só sequência de ações até o fim da cena.
  - 071 Armas que atacam sozinhas: usam a ação de quem comanda e contam como multiataque (R35); arrancar uma é Desarmar contra o comandante.
  - 072 Armadilha de teia: 10 minutos e material do corpo; gatilho, área e efeito (Preso ou dano) declarados antes; achar e desarmar contra o total de construção.
  - 073 Dano de som: dano físico de vibração, com Absorção de Impacto; resistência ou imunidade a som não protege de efeito mental de música.
  - 074 Proteção contra convocados: só afeta quem veio por convocação (R42 para a origem); ao cruzar a barreira, testa a resistência declarada contra o total da proteção.
  - 132 Modificador racial: muda o valor inicial e o teto; entra antes das compras; o XP incide só no que o jogador sobe depois (o +1 racial pode levar a 7, decisão de 02/10).
  Ficam como pergunta ao autor: 012 (Couraça natural), 013 (proteção que depende de material), 015 (desgaste de equipamento), 128 (relações do Humano), 129 (Centelha inicial), 133 (orçamento de XP).
- No livro: um item, por completar regra geral do livro: o 073, num parágrafo *Som*, em `src/content/chapters/combate.md` (Combate Físico, *Os três modos de dano*). O 132 (modificador racial) o livro já cobre (Raças e Criação: o `+1` move o valor inicial e o teto). Os outros (005, 007 a 010, 018, 070 a 072, 074) são casos de ficha.
- Muda: nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisões do autor de 04 e 05/11/2026 (temas 02, 03, 06 e 15).
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-340 · R40c: o dano do atropelamento: 1d6 no Médio, +1d6 por categoria acima, + Margem + 2 × Força + Centelha [tags: combate, atropelar, dano, tamanho, forca, centelha, d-319]
- Data: 2026-11-05
- Decisão (autor; seção "R40c. Dano do Atropelar (05/11/2026, DECIDIDA; pergunta 2 do Arquiteto)" de `DECISOES-AUTOR.md`, copiada como está):
  - O livro não tem "dano de Encontrão" (erro de redação de Claude na R40). Resposta do autor: o dano do atropelamento vem do tamanho mais 2 × Força; Médio 1d6, +1d6 por categoria acima. Ajustes de Claude aceitos: a Centelha e a Margem entram, como em todo dano do livro; o Pequeno atropela sem dado (2 × Força + Centelha, um degrau de 1d6 abaixo do Médio, igual ao dano do agarrão); quem é menor que Pequeno não atropela. O autor escolheu "sem dado" contra "1d6 − 4" e "só Força".
  - Sai da R40 a frase "o golpe da ficha ou, para quem não tem, o do Encontrão".
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/combate.md` (*Atropelar e Pisoteio*), no lugar da frase "Quem não consegue sofre o dano do atropelamento (o golpe da ficha ou, para quem não tem, o do Encontrão) e fica Caído, e você continua o trajeto."
- Muda: **muda a D-319 (R40)** no dano: o "dano de Encontrão" era erro de redação de Claude.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, respostas do autor de 05/11/2026 às perguntas do Arquiteto na rodada R35 a R54.
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **Completada pela D-352** (06/11/2026): contra quem não se defende, a Margem do dano do atropelamento é contra 0.

### D-341 · P6: a prata e o lobisomem: o exemplo sai da fraqueza das Artes; o lobisomem fica com a R50 e a R47 [tags: artes, fraqueza, resistencia, prata, lobisomem, d-329, d-326]
- Data: 2026-11-05
- Decisão (autor; seção "P6. A prata e o lobisomem (05/11/2026, DECIDIDA; pergunta 3 do Arquiteto; resolve o item 069)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. Na página das Artes ("Fraqueza e resistência", regras.json), o exemplo do lobisomem sai e entra outra criatura (por exemplo, fogo contra criatura de gelo); a fraqueza das Artes (ignora a Absorção e agrava) continua existindo. O lobisomem fica com a R50 (a prata tira a metade da resistência) e a R47 (o dano de prata não se regenera).
- No livro: em `src/data/regras.json` (`arcano.fraquezas.nota`) e em `src/pages/artes/regras.astro` (*Fraqueza e resistência*), o lobisomem e a prata dão lugar ao elemental de gelo e ao fogo.
- Muda: nada substituído: a fraqueza das Artes continua. Fecha o item 069 de `99-sem-decisao.md`.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, respostas do autor de 05/11/2026 às perguntas do Arquiteto na rodada R35 a R54.
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- **Completada em 17/11/2026 pela D-377** (T4): quando a criatura tem o mesmo tipo como fraqueza da regeneração e como Fraqueza das Artes, vale a regeneração para esse tipo (o trol, que a T4 manda tratar como esta decisão tratou o lobisomem); a Fraqueza das Artes continua valendo para os outros tipos. A ficha do lobisomem ainda não tem Regeneração e mantém a prata em Elementos (RT-038, ponta da Bestiarista), então ela não é caso da D-377 hoje.

### D-342 · P7: o Encontrão Relâmpago rola Força + Atletismo contra a Defesa [tags: tecnica, encontrao-relampago, atletismo, d-333]
- Data: 2026-11-05
- Decisão (autor; seção "P7. Jogada do Encontrão Relâmpago (05/11/2026, DECIDIDA; pergunta 4 do Arquiteto)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. A Técnica passa de "Força + Corrida" (Corrida não é Habilidade) para "Força + Atletismo contra a Defesa".
- No livro: em `src/data/tecnicas.json` (`encontrao-relampago`), "Força+Corrida vs Defesa" passa a "Força + Atletismo contra a Defesa".
- Muda: corrige a Técnica (o item 047 da D-333 apontou a diferença).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, respostas do autor de 05/11/2026 às perguntas do Arquiteto na rodada R35 a R54.
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-343 · P8: Anticoagulante: o Sangramento comum, mas estancar pede Raciocínio + Cura [tags: vida, sangramento, anticoagulante, cura, criatura, d-248]
- Data: 2026-11-05
- Decisão (autor; seção "P8. Anticoagulante e Sangramento (05/11/2026, DECIDIDA; item 031)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada. A mordida usa o Sangramento do livro (D-248); o anticoagulante é exceção de tratamento: a ferida não para sozinha, e estancar exige Raciocínio + Cura em vez do cuidado simples. O resto é o Sangramento comum.
- No livro: o "Texto aprovado" da seção, como está, em `src/content/chapters/vida-ferimentos-cura.md` (*Sangramento e Estabilização*), depois do Estabilizar.
- Muda: nada substituído: o Sangramento segue a D-248. Fecha o item 031 de `99-sem-decisao.md`.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, respostas do autor de 05/11/2026 às perguntas do Arquiteto na rodada R35 a R54.
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).
- Redação de 05/11/2026 (ordem do autor, depois da Revisora): "o cuidado simples não basta" passa a "o Estabilizar comum não basta", sem mudar o sentido: o Estabilizar comum não para a ferida do anticoagulante, e é preciso o teste de Raciocínio + Cura.
- **Corrigida pela D-352** (06/11/2026): "o Estabilizar comum não basta" foi erro de redação de Claude; o livro diz que só o Raciocínio + Cura estanca, e que o Vigor + Resistência de quem sangra e a cura de PV não.

### D-344 · Itens editoriais separados pelo Arquiteto: 003, o catálogo de armas e o exemplo de Bram [tags: livro, peso-erguido, catalogo, armas, bram, d-053, d-267]
- Data: 2026-11-05
- Decisão (autor; seção "Itens editoriais separados pelo Arquiteto (05/11/2026, aplicados sem pergunta)" de `DECISOES-AUTOR.md`, copiada como está):
  - 003: a R15 (peso erguido pela massa) já está decidida; publicar no lugar da tabela antiga (Arquiteto e Executora, a tabela é gerada por script).
  - 014, 016, 017, 019, 020, 021: entradas de catálogo. Por ora, as fichas usam a equivalência que já têm (tridente como Lança, florete como espada curta, forcado como bordão, besta pesada como Média, rocha como arremesso pesado, armas de gigante como variantes de tamanho); o catálogo vai à revisão de armas (Comerciante).
  - 134: o exemplo do Bram fica congelado (D-053) até o recálculo do orçamento (R54).
- No livro: nada. O 003 já está no ar: o capítulo *Corpo e Movimento* traz a R15 no bloco gerado `gen:peso-erguido` desde a D-267 (V2), e a tabela antiga por FAH saiu do capítulo; nada vai à Executora.
- Muda: nada substituído. O catálogo de armas vira a pendência B24; o 134 fica congelado (D-053) até a R54 (D19).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, respostas do autor de 05/11/2026 às perguntas do Arquiteto na rodada R35 a R54.
- Estado: **no ar** desde 05/11/2026 (branch `regras-r35-r54`, publicada em `442e6188`).

### D-345 · L1 a L4: condições que se juntam, Dormindo e a mente, Atordoado no Preparo e a base de Arte dos poderes [tags: condicoes, acumulo, dormindo, defesa-mental, atordoado, preparo, poderes, base, efeito-especial, leitora, d-284, d-274, d-276]
- Data: 2026-11-05
- Decisão (autor; seções L1 a L4 de `DECISOES-AUTOR.md`, copiadas como estão, com o que a seção marca como assumido por Claude, sem objeção do autor):
  - "L1. Acúmulo das penalidades leves (05/11/2026, DECIDIDA; leitura da Leitora)":
    - Resposta do autor: condições de mesma origem ou a mesma condição não somam (vale a maior); condições diferentes, de origens diferentes, somam, sem teto. Abalado e Amedrontado (ambos medo) não somam; medo, enjoo e vista somam (até −6 com os três; o Desgaste é outra régua).
    - Texto aprovado: "**Quando as condições se juntam.** A mesma condição, ou duas da mesma origem (Abalado e Amedrontado são ambas medo), não somam: vale a maior. Condições diferentes, de origens diferentes, somam todas: quem está com medo, enjoado e ofuscado sofre as três penalidades."
  - "L2. Dormindo e as Defesas da mente (05/11/2026, DECIDIDA; leitura da Leitora)":
    - Resposta do autor: a recomendada. Dormindo zera só as Defesas Físicas (Esquiva e Bloqueio), como a tabela do combate; a Mental continua; a Social não se aplica (não se conversa com quem dorme). O assombrar sonhos (item 125) segue contra a Defesa Mental.
    - Texto aprovado: "Dormindo zera as **Defesas Físicas** (Esquiva e Bloqueio). A mente continua se defendendo: um poder de mente contra quem dorme ainda enfrenta a **Defesa Mental**."
  - "L3. Atordoado no meio de uma ação (05/11/2026, DECIDIDA; leitura da Leitora; completa a R11)":
    - Resposta do autor: atordoado durante o Preparo perde a ação em curso, e a próxima começa X Ticks depois (X do grau). Assumido por Claude: fora do Preparo, a próxima ação começa X Ticks depois do momento em que começaria; o −4 dura até essa ação começar.
    - Texto aprovado: "Se o golpe pega a vítima no **Preparo** de uma ação, essa ação se perde, e a próxima começa o atraso da tabela depois. Fora do Preparo, a próxima ação começa esse mesmo atraso depois do momento em que começaria."
  - "L4. A base de Arte dos poderes (05/11/2026, DECIDIDA; leitura da Leitora; aplica a decisão antiga de que os poderes naturais usam os Efeitos Especiais das Artes como base)":
    - Respostas do autor: a "base X" é o equivalente a um Efeito Especial de uma Arte do nível da base (a Rajada cortante do bralani é como um efeito especial de Vento 3); não dá a Arte à criatura. Os números não precisam bater com o nível do Efeito Especial: os efeitos de criatura podem ser mais livres. O que a ficha escreve vence; o nível da base serve de referência de potência e dá a Velocidade (R3). A ficha nomeia o Efeito Especial quando houver um que sirva (sugestão de Claude, sem objeção).
    - Texto aprovado: "A **base** de um poder é um Efeito Especial de Arte num nível ("base: Vento 3"): o poder funciona como um efeito daquele tipo e daquela força. Não é conjuração, não gasta Mana e não dá a Arte a quem tem o poder. Os números do poder são os da ficha, que pode fugir um pouco do efeito; o nível da base serve de referência de potência e dá a Velocidade."
- No livro: os quatro "Texto aprovado", como estão. Em `src/content/chapters/condicoes.md`: a L1 na abertura; a L2 no Dormindo (*Os estados que já estão no livro*, onde o Dormindo ganhou linha própria, separado do Inconsciente, que segue com Defesas 0) e no *Sono sobrenatural*, no lugar do "(Defesas 0)"; a L3 no Atordoado, depois da tabela. Em `src/content/chapters/poderes-das-criaturas.md`: a L4 no lugar de "A Arte citada como base de um poder indica só a potência dele: não é conjuração e não dá a Arte a quem tem o poder." No painel (`src/data/condicoes.json`), o Dormindo diz Defesas Físicas 0 e a Mental continua.
- Muda: a L3 completa a D-284 (R11); a L4 substitui a frase da base de Arte da D-274 (R1); a L2 diz o que o "Defesas 0" do Dormindo era.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, triagem do autor de 05/11/2026 sobre a leitura da Leitora-novata (`../tmp/leitora/leitura-condicoes-poderes.md`, 43 itens, lida em `d796a36d`).
- Estado: **no ar** desde 05/11/2026 (branch `regras-leitora`, publicada em `a4cc6fa5`).
- Acréscimo à L4 (autor, 05/11/2026): depois de "Não é conjuração, não gasta Mana", o livro diz que isso é a ativação: "o uso grátis não custa nada; os usos extras, quando a ficha diz, custam Energia ou Mana, como nas categorias acima".
- Redação corrigida (autor, 05/11/2026): no acréscimo da L4, "como nas categorias acima" passa a "como nas categorias abaixo", porque as categorias vêm depois do parágrafo de abertura; o erro de redação foi de Claude.
- **Completada pela D-347** (05/11/2026): K7, o "o Mestre decide quais" de `combate.md` passa a remeter à L1; K8, a L3 vale no sistema P/G/R, e no Normal o atordoamento no Preparo ainda não tem regra. E pela D-348: C1, C2 e C6.
- **Completada pela D-349** (C5, 05/11/2026): o Inconsciente segue a L2: zera só as Defesas Físicas, e a Mental continua.
- **Completada pela D-352** (06/11/2026): Caído e "sem equilíbrio" são da mesma família, o equilíbrio do corpo, e não somam (L1).

### D-346 · Triagem da Leitora: os itens aplicados sem pergunta [tags: condicoes, poderes, painel, atordoado, atributo-enfraquecido, paralisado, petrificacao, cego, dominado, confuso, sono, leitora, d-284, d-291, d-294, d-282, d-001]
- Data: 2026-11-05
- Decisão (autor; seção "Triagem da leitura da Leitora-novata (leitura-condicoes-poderes.md, 43 itens, lida em d796a36d), 05/11/2026" de `DECISOES-AUTOR.md`, copiada como está):
  Resolvidos pelas fichas (lote da Bestiarista e entrada da Executora): K2 (Velocidade dos poderes, R3), K3 (campo categoria, R1), K4 (resistência à magia em graus, R7), a Dificuldade do basilisco (15, P2).
  Aplicados sem pergunta (redação para o Arquiteto):
  - K1: o teto do atordoamento é Margem 6 (Dificuldade 40, 18 Ticks), decisão do autor na R11, mesmo contra Defesa zerada; a Margem sem teto vale para o dano, não para o atordoamento. Uma frase em condicoes.md.
  - K5 e K6: vale a P1 (cada efeito diz o que acontece). O texto do Atributo enfraquecido (R18) passa de "o efeito do livro" a "o que o efeito disser; se não disser, o Atributo em 0 incapacita naquele eixo (Resistir: Vigor 0 desliga o corpo, Destreza 0 paralisa, Inteligência 0 é delírio), e o Mestre aplica a mesma ideia aos outros". A petrificação tem regra própria (Vigor 0 é estátua).
  - K7: o livro está errado contra a decisão de 03/10 (Agarrado não se desloca, mas age; Imobilizado não age). Corrigir combate.md ("Agarrado: não age") para "não se desloca, mas age". O painel segue o livro corrigido.
  - K8 a K11 e "estados do painel que faltam no livro": o painel é lembrete, e vale o livro (R20). Caído sem −2 nas próprias jogadas; Imobilizado não age (o −2 sai); "Na escuridão" vira lembrete da penumbra a critério do Mestre (escuro total é Cego); Enfurecido segue a R9.
  - Abalado por qualquer poder: sim, a abertura é descritiva.
  - Amedrontado não mexe nas Defesas (só jogadas), como o Abalado; deixar explícito.
  - Enfurecido: só o bloco "dá e tira" do Frenesi; acalmar fica ao Mestre.
  - Paralisado: não fala (fala é corpo); Arte só se não exigir gesto nem fala; a Defesa de agarrão também vai a 0 (Defesas Físicas); por Destreza 0, dura até o ponto voltar.
  - Atordoado: pagar 1 de Vontade ignora o −4 pelo atordoamento inteiro, e é outro gasto, não o +4 da Defesa.
  - Petrificação: o primeiro reteste vem 6 Ticks depois da falha inicial; a falha inicial não petrifica membro; perna de pedra conta como perna presa para a Esquiva.
  - Zumbi, limo e planta: pela R21 (o morto-vivo não atordoa, não petrifica, não enjoa; limo e planta são vivos, salvo a ficha).
  - Enjoado por veneno dura o que a regra do veneno dá (pool).
  - Compostura enfraquecida baixa a Defesa Social (R18: vale nas Defesas).
  - Cego no corpo a corpo: pode golpear onde acha que o alvo está, com −1d6, e o Mestre julga se sabe o quadrado.
  - Dominado: o Resistir é o do livro (D-001), com a opção de pagar 1 e encurtar; a Margem é a do poder que dominou.
  - Confuso com 6: passa o tempo da ação declarada.
  - Sono: o acerto que a Absorção engole também acorda (sacudida); Defesas voltam ao normal a partir do golpe seguinte.
  - Retardado e Acelerado: só no sistema P/G/R por ora (o sistema Normal fica de lado, decisão do autor).
  - Poderes: "esforço e cansaço" aguardam mecânica (R1); a fera sem Centelha nem Mana para nos usos grátis; a frase de Defesas vale para os poderes; o "não repete o alvo" vale pelo período dos usos (cena ou dia); não há uso que volte por hora fora das substâncias (R4); grau e nível de Arte são a mesma coisa (uniformizar).
  Perguntas ao autor: Dormindo e as Defesas Mental e Social; acúmulo das penalidades leves (−2); Atordoado no meio do Preparo; como se lê a potência da base de Arte; bônus de resistência à magia com cobertura no teto.
- Ordem do autor para a redação (05/11/2026): "redija o mínimo necessário em cada página"; nos demais, "uma frase onde a Leitora tropeçou, só se a página não responder".
- No livro: em `condicoes.md`, uma frase em cada ponto: o teto de Margem 6 contra Defesa zerada (K1); o Atributo em 0 pelo efeito e, se ele não disser, o "incapacita naquele eixo" de Resistir, com link, e a estátua da petrificação (K5, K6); o Abalado por qualquer poder; o Amedrontado sem mexer nas Defesas; o Enfurecido com o +1 na soma e o Intimidar do bloco da fúria, e o acalmar ao Mestre; o Paralisado que não fala, a Arte sem gesto nem fala, a Defesa de agarrão em 0 e o da Destreza 0 até o ponto voltar; o ponto de Vontade pelo atordoamento inteiro; o primeiro reteste da Petrificação e a perna de pedra como perna presa; "Arte de nível 5"; o Enjoado por veneno; a Compostura e a Defesa Social; o Cego no corpo a corpo; o Dominado com o Resistir dos ataques mentais (link a Defesas), a opção de pagar 1 e a Margem do poder; o Confuso com 6; o sono que acorda com o acerto que a Absorção engole e as Defesas do golpe seguinte; o Retardado e o Acelerado só no P/G/R. Em `poderes-das-criaturas.md`: o esforço e o cansaço pendentes; nenhum uso volta por hora fora das substâncias; quem não tem Centelha nem Mana para; a frase de Defesas para os poderes; o alvo que não se repete pelo período dos usos; "mesmo nível".
- Painel (`src/data/condicoes.json`): o Caído e o Imobilizado perdem o −2 de ação; o Imobilizado diz que não age; o "Na escuridão" perde o −2 e vira lembrete da penumbra a critério do Mestre (o escuro total é Cego), com o mesmo nome, porque as fichas o citam; o Atordoado diz que o ponto de Vontade vale pelo atordoamento inteiro; o Amedrontado diz "não nas Defesas"; o Morrendo remete ao Incapacitado do livro; a nota geral diz que o painel é lembrete e que vale o livro, e os estados que só existem no painel (Em pânico, Surdo, Congelado, Eletrizado, Amaldiçoado, Abençoado, Inspirado, Protegido, Marcado, Voando) dizem "Lembrete de mesa, sem regra no livro". O que as telas ainda fazem vai à Executora no N23.
- **Não aplicado, à espera do autor: o K7.** A ordem diz "combate.md, 'Agarrado: não age' passa a 'não se desloca, mas age' (decisão de 03/10: Agarrado age, Imobilizado não)". O registro diz o contrário: a decisão de 03/10 com "Agarrado (não se desloca, mas age)" foi SUBSTITUÍDA pela D-019 (item 23, "O agarrado não age"), e a D-081 (corrigida em 10/10/2026) confirma: "Continua valendo o resto do item 23: **o agarrado não age, não rola, e só se solta quando quem controla erra.**" O livro e o painel do Agarrado ficam como estão até o autor decidir.
- Já respondidos, sem frase nova: o zumbi, o limo e a planta (a R21, D-298: o morto-vivo está nos *Corpos que não vivem*, e o que não está na lista segue a regra de todos); o Enfurecido do painel (R9, D-282, marca `ataqueDist`); K2, K3, K4 e a Dificuldade do basilisco (fichas).
- Muda: completa a D-284 (R11), a D-291 (R18), a D-294 (R20, o painel), a D-282 (R9) e a D-276 e D-277 (R3 e R4) nos pontos acima; nada substituído.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, triagem do autor de 05/11/2026 sobre a leitura da Leitora-novata (`../tmp/leitora/leitura-condicoes-poderes.md`, 43 itens, lida em `d796a36d`).
- Estado: **no ar** desde 05/11/2026 (branch `regras-leitora`, publicada em `a4cc6fa5`).
- **K7 seguiu o registro** (autor, 05/11/2026, opção 1): a ordem vinha de uma decisão de 03/10 já substituída pela D-019, item 23, e pela D-081; o erro foi de Claude, não do autor. O livro fica como está ("Agarrado: não age"). No painel, o Agarrado perde "Só ações de força, arma curta ou escapar" e o −2, e passa a dizer "não age; contra quem ataca de fora, Esquiva −8 e Bloqueio −4".
- P6 da Leitora (autor, 05/11/2026): o livro já põe a cobertura e a postura no teto de +6 dos bônus de Defesa (`combate.md`, a Defesa reflexiva de Proeza). A resistência à magia e a mental, quando somam numa Defesa, entram nesse mesmo teto; na jogada de resistir, valem sozinhas. Uma frase em *Os Poderes das Criaturas*, junto das duas resistências.
- As três Artes que aplicam "Na escuridão" (Mordaça de Treva, Devorar a Luz, Noite) vão à pendência A35, para a revisão das Artes, sem número por agora (autor, 05/11/2026).
- A frase "Na jogada de resistir, valem sozinhas" da nota P6 (redação de Claude) passa, pela D-349 (P4, 05/11/2026), a "Na jogada de resistir, não somam a cobertura nem a postura, mas continuam no teto de +6, também quando as duas valem juntas".
- **Nota (15/11/2026, D-373, T1 do autor):** a frase "grau e nível de Arte são a mesma coisa (uniformizar)" vale só para os poderes de criatura. Para a Arte do personagem, a Velocidade conta o maior grau investido entre os Parâmetros do Efeito.

### D-347 · Releitura da Leitora: K5 a K9 (incorpóreo e o sono, o Abalado e a imunidade ao medo, a regra de somar no Combate, o Atordoado no Preparo só no P/G/R, o painel) [tags: condicoes, poderes, incorporeo, sono, abalado, medo, acumulo, atordoado, preparo, painel, sufocamento, leitora, d-304, d-300, d-345, d-294]
- Data: 2026-11-05
- Decisão (autor, 05/11/2026, mensagem ao Arquiteto, copiada como está):
  - "K5: o Incorpóreo entra na frase da R26 ("Constructos, mortos-vivos, elementais e incorpóreos não dormem..."). A omissão foi erro de Claude; a R21 já diz que o Incorpóreo não dorme."
  - "K6: uma frase junto da imunidade ao medo: ela cobre o Abalado que vem de medo, não o de um golpe social; a regra de somar da L1 só agrupa os dois para a conta."
  - "K7: a L1 é mais recente. No Combate Físico, o "o Mestre decide quais se substituem" passa a remeter à L1 ("Quando as condições se juntam")."
  - "K8: o autor trata só o sistema P/G/R por enquanto. A L3 vale nele; no sistema Normal, uma nota de que o atordoamento no Preparo ainda não tem regra."
  - "K9: Invisível, Em chamas, Terreno difícil e Ação preparada ganham a marca "Lembrete de mesa"; o Sufocando do painel passa a seguir o relógio de ar de Resistir."
  - "K1 a K4 e os itens de ficha (categoria, Velocidade, teleporte, resistência à magia, a Dificuldade sem número, a petrificação com Vigor 1 ou acima de 4): vão para o lote da Bestiarista, como a D-346 já diz."
- No livro: em `poderes-das-criaturas.md`, a frase da R26 com os incorpóreos (K5) e, na imunidade ao medo, "Cobre o Abalado que vem do medo, e não o de um golpe social; a regra de somar das Condições só junta os dois na conta" (K6). Em `combate.md`, *Restrição de corpo e de lugar*, "e o Mestre decide quais" passa a remeter a *Quando as condições se juntam* (âncora nova `#quando-as-condicoes-se-juntam` em `condicoes.md`) (K7). Em `condicoes.md`, depois da L3: o caso do Preparo vale só no P/G/R, e no Normal ainda não tem regra (K8).
- Painel (`src/data/condicoes.json`): Invisível, Em chamas, Terreno difícil e Ação preparada ganham "Lembrete de mesa, sem regra no livro"; o Sufocando perde o dano por 6 Ticks (`porSeisTicks: 2`) e passa a dizer o relógio de ar de Resistir (K9). O que a mesa deixa de fazer vai ao N23.
- Fichas: K1 a K4 e os itens de ficha vão à Bestiarista, na lista `../tmp/arquiteto/bestiarista-releitura-leitora.md`.
- Muda: completa a D-304 (R26, K5), a D-300 (R23, K6), a D-345 (L1 e L3; K7 e K8) e a D-294 (R20, o painel; K9); nada substituído.
- Origem: mensagem do autor de 05/11/2026 sobre a releitura da Leitora-novata (`../tmp/leitora/releitura-condicoes-poderes.md`, lida em `a4cc6fa5`).
- Estado: **no ar** desde 05/11/2026 (branch `regras-leitora-3`, publicada em `f294e7c9`).

### D-348 · Releitura da Leitora: os itens resolvidos pelo registro ou pelo Mestre [tags: condicoes, poderes, acumulo, amedrontado, paralisado, atordoado, petrificacao, enjoado, retardado, resistencia-a-magia, incorporeo, golem, golpe-na-brecha, leitora, d-087, d-345, d-281, d-280, d-298, c-008, d-324, d-299, d-316, d-300, d-322, d-346]
- Data: 2026-11-05
- Decisão (Arquiteto, por ordem do autor de 05/11/2026: "passe os 32 itens novos e os 6 que continuam iguais pelos três filtros (registro, Veterana, bom senso do Mestre), aplique o que já tem decisão e me traga só o que sobrar"). Cada item, com a decisão que o resolve:
  - C1 ("vale a maior" entre Abalado e Amedrontado): vale o Amedrontado, o degrau de cima da "Escada do medo" da D-281.
  - C2 (o que é "origem"): a família do estado, e não a fonte; a resposta da L1 (D-345) dá as famílias ("medo, enjoo e vista somam"), e a K6 da D-347 junta na conta o Abalado de golpe social e o Amedrontado de aura, de fontes diferentes.
  - C4 (Arte sem gesto nem fala): o Mestre julga, Arte por Arte (D-087).
  - C6 ("depois" de quê, no Preparo): depois do golpe; é o único ponto de partida quando a ação se perde (D-345, L3).
  - C8 (as duas pernas de pedra e a Esquiva): o Mestre escolhe a linha da tabela de restrição, que já é "Para o Mestre" (D-087).
  - C11 (Retardado e Acelerado no Normal): já decidido ("Retardado e Acelerado: só no sistema P/G/R por ora", triagem do autor de 05/11/2026, D-346); o painel passa a dizer "Só no sistema P/G/R, por ora".
  - C12 (Enjoado por veneno): "Enjoado por veneno dura o que a regra do veneno dá (pool)" (D-346), e "o Desgaste é outra régua" (L1, D-345): dura enquanto o pool não zera, e soma com o Desgaste.
  - P1 ("acima"): corrigido em `2bf258ae` (D-345, nota).
  - P2 ("não gasta Mana" e os usos extras): texto do autor (D-345, acréscimo à L4); sem mudança.
  - P5 ("às Defesas": quais): a Defesa que a Arte ataca; a D-280 diz "nas Defesas e na Dificuldade de resistir" contra a Arte, e cada Arte ataca uma Defesa.
  - P7 (quanto o incorpóreo resiste): a C-008 deu "resistências a corte, perfuração e impacto (regra de resistência do regras.json)", e a Resistência do Bestiário corta o dano pela metade; a teia que o prenda fica ao Mestre (D-087).
  - P8 (todo constructo é golem?): não; vale para quem a ficha chama de golem, porque as fichas dos golens declaram as famílias (D-324, pela D-299).
  - P9 (golpe certeiro e Golpe na brecha): o "dano extra de ponto vital" é o Golpe na brecha (D-316: "A imunidade da R23 ('dano extra de ponto vital') vale contra ele"); pega de surpresa, a criatura fica com as Defesas 0 e sem o dano extra.
  - P10 (a remissão da resistência extraordinária): âncora nova `#corpo-nas-jogadas` em `acoes-e-sistema.md`.
  - K3 (Teleporte em Velocidade 8): a D-322 (R43) fixa a Velocidade 8; o livro diz que é exceção à régua. As fichas seguem na lista da Bestiarista.
  - Consequência do P6 da D-346: o teto de +6 de `combate.md` passa a citar as resistências à magia e à mente das criaturas (a P4 da releitura notou que quem lê só o Combate Físico não sabia).
  - Para as fichas (lista da Bestiarista): P3 (a ficha nomeia o Efeito Especial quando houver um que sirva, sugestão sem objeção na L4) e P6 (as substâncias em "três vezes por cena, recarga de uma hora" passam a doses e tempo de produção, R1).
- Perguntas ao autor, sem aplicação: C3 (a duração do Amedrontado e a falha na Bravura), C5 (Inconsciente e a Defesa Mental), C10 (Vigor 0 fora da petrificação), C13 (o "grau a menos" do Dominado num poder de criatura) e P4 (as duas resistências juntas na jogada de resistir).
- No livro: `condicoes.md` (C1, C2, C4, C6, C8, C12), `poderes-das-criaturas.md` (P5, P7, P8, P9, P10, K3), `acoes-e-sistema.md` (âncora), `combate.md` (o teto de +6); painel: Retardado e Acelerado "Só no sistema P/G/R, por ora".
- Muda: completa a D-345, a D-281, a D-280, a D-298, a D-324, a D-300 e a D-322 nos pontos acima; nada substituído.
- Origem: mensagem do autor de 05/11/2026 sobre a releitura da Leitora-novata (`../tmp/leitora/releitura-condicoes-poderes.md`, lida em `a4cc6fa5`).
- Estado: **no ar** desde 05/11/2026 (branch `regras-leitora-3`, publicada em `f294e7c9`).
- As perguntas C3, C5, C10, C13 e P4 foram respondidas pela D-349 (05/11/2026).
- Ajustes de 05/11/2026, depois da Revisora na `regras-leitora-3` (ordem do autor): no C1, "o degrau de cima na escada do medo" passa a "o mais forte dos dois" (o termo é da D-281 e não está no livro); no P9, o parêntese passa a cobrir a Proeza, a Arte e a ficha que trouxer o dano (D-300), e não só o Golpe na brecha. O C7 virou regra do livro pela D-350.

### D-349 · L5 a L7, C5 e P4: Vigor 0 mata, o Amedrontado e a Bravura, o grau a menos do Dominado, o Inconsciente e a mente, as duas resistências no teto [tags: condicoes, vigor, atributo-enfraquecido, amedrontado, bravura, dominado, duracao, inconsciente, defesa-mental, resistencia-a-magia, resistencia-mental, teto, leitora, d-291, d-295, d-281, d-289, d-014, d-345, d-280, d-302, d-346, d-348]
- Data: 2026-11-05
- Decisão (autor; seção "Releitura da Leitora (releitura-condicoes-poderes.md), perguntas que sobraram da triagem do Arquiteto (05/11/2026)" de `DECISOES-AUTOR.md`, copiada como está):
  - C5, aplicado sem pergunta: Inconsciente zera só as Defesas Físicas; a Mental continua (a tabela de combate já põe "Dormindo ou desacordado" na mesma linha; segue a L2).
  - P4, aplicado sem pergunta: contra efeito mágico e mental, as duas resistências juntas param em +6 (os textos da R7 e da R24 dizem que o bônus entra no teto comum de +6, na Defesa e na jogada de resistir). A frase "Na jogada de resistir, valem sozinhas" (redação de Claude na P6) passa a "Na jogada de resistir, não somam a cobertura nem a postura, mas continuam no teto de +6, também quando as duas valem juntas".
  - "L5. Vigor 0 fora do veneno e da petrificação (05/11/2026, DECIDIDA; C10 da releitura)":
    - Resposta do autor: a recomendada. Vigor 0 mata, como diz Resistir, salvo se o efeito disser outra coisa; na petrificação, Vigor 0 é a estátua (R12). A Bestiarista confere cada dreno de Vigor das fichas.
    - Texto aprovado: "**Vigor 0 mata**, como no veneno, a não ser que o efeito diga outra coisa; na petrificação, Vigor 0 é a estátua."
  - "L6. Duração do Amedrontado e falha na Bravura (05/11/2026, DECIDIDA; C3 da releitura)":
    - Resposta do autor: a recomendada. Falhar no teste de Bravura (o medo da cena) deixa Amedrontado. O estado dura até o fim da cena, ou até a fonte sair da vista e a pessoa fazer um Recompor (R8). Quando vem de um poder, dura o que o poder disser.
    - Texto aprovado: "Quem **falha no teste de Bravura** diante do medo da cena fica Amedrontado. O estado dura até o fim da cena, ou até a fonte do medo sair da vista e você fazer um Recompor. O Amedrontado que vem de um poder dura o que o poder disser."
  - "L7. O "grau a menos" do Dominado (05/11/2026, DECIDIDA; C13 da releitura; ajusta a leitura da D-014 para os poderes)":
    - Resposta do autor: a recomendada. O grau a menos conta na régua de Duração da Arte da base do poder (L4). A ordem instantânea paga com 1 pega; o grau a menos encurta o domínio, não a ordem. Num poder sem base, o Mestre decide.
    - Texto aprovado: "O grau a menos é do **domínio**, não da ordem: conta na régua de Duração da Arte da base do poder (sem base, o Mestre decide). Uma ordem instantânea paga com 1 é cumprida; o que encurta é o tempo em que o controlador continua mandando."
- No livro: em `condicoes.md`, o Inconsciente com as Defesas Físicas 0 e a Mental (C5); o texto aprovado da L6 no fim do Amedrontado; o da L7 depois de "dura um grau a menos" no Dominado; o da L5 no Atributo enfraquecido, no lugar de "Vigor 0 desliga o corpo" e da frase "A petrificação tem regra própria: nela, Vigor 0 é a estátua", que o texto aprovado já diz. Em `atributos.md`, o texto da L5 depois da frase da P1 ("cada efeito diz o que acontece"). Em `poderes-das-criaturas.md`, a frase nova da P4 no lugar de "Na jogada de resistir, valem sozinhas". No painel, o Inconsciente diz Defesas Físicas 0 e a Mental continua.
- Fichas: a L5 manda a Bestiarista conferir cada dreno de Vigor (lista `../tmp/arquiteto/bestiarista-releitura-leitora.md`, item 9).
- Muda: completa a D-291 e a D-295 (L5), a D-281 (L6), a D-289 (L7), a D-345 (C5, pela L2); ajusta a leitura da D-014 para os poderes de criatura (L7); substitui a frase "valem sozinhas" da nota P6 da D-346 (P4, redação de Claude). Responde as perguntas da D-348.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, seção "Releitura da Leitora (releitura-condicoes-poderes.md), perguntas que sobraram da triagem do Arquiteto (05/11/2026)", decisões do autor de 05/11/2026 sobre as perguntas da releitura da Leitora-novata (D-348).
- Estado: **no ar** desde 05/11/2026 (branch `regras-leitora-3`, publicada em `f294e7c9`).

### D-350 · L9: Petrificação com Vigor alto, Vigor 1 e corpos de outro feitio [tags: condicoes, petrificacao, vigor, membros, mestre, leitora, d-285, d-296, d-087, d-348]
- Data: 2026-11-05
- Decisão (autor; seção "L9. Petrificação com Vigor alto, Vigor 1 e corpos de outro feitio (05/11/2026, DECIDIDA; C7 da releitura; completa a R12)" de `DECISOES-AUTOR.md`, copiada como está):
  - Resposta do autor: a recomendada (do Arquiteto). Cada falha tira 1 de Vigor e petrifica um membro enquanto houver membro; depois, as falhas só tiram Vigor (o corpo endurece por dentro) até o 0 fazer a estátua. Com Vigor 1, a estátua vem na primeira falha. Corpos de outro feitio (basilisco, serpente), o Mestre ajusta.
  - Texto aprovado: "Enquanto houver membro livre, cada falha petrifica um. Quando os membros acabam e ainda sobra Vigor, as falhas seguintes só tiram Vigor: o corpo endurece por dentro, até o 0 fazer a estátua. Quem tem Vigor 1 vira estátua na primeira falha. Num corpo de outro feitio (a serpente, o basilisco), o Mestre decide o que conta como membro."
- No livro: o "Texto aprovado", como está, em `src/content/chapters/condicoes.md`, *Petrificação*, depois de "Cada **falha** transforma um membro em pedra e tira 1 ponto de Vigor temporário."
- Fichas: o item da petrificação sai da lista da Bestiarista (`../tmp/arquiteto/bestiarista-releitura-leitora.md`), porque virou regra do livro.
- Muda: completa a D-285 (R12) e a D-296 (P2); responde o C7 da releitura, que a D-348 tinha mandado às fichas e a Revisora mostrou ser também de livro (um personagem pode ter Vigor 5 ou 6).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, decisão do autor de 05/11/2026 sobre o item 2 de depois da Revisora na `regras-leitora-3`.
- Estado: **no ar** desde 05/11/2026 (branch `regras-leitora-4`, publicada em `814e6cc2`).

### D-351 · Leitura da Leitora em Combate, Resistir, Integridade, Criação e Atributos: os itens resolvidos pelo registro ou pelo próprio livro [tags: combate, corrida, painel, sangramento, escondido, horda, atropelar, engolir, resistir, desgaste, doenca, ambiente, integridade, criacao, centelha, atributos, leitora, d-087, d-303, d-294, d-346, d-319, d-327, d-330, d-332, d-345]
- Data: 2026-11-05
- Decisão (Arquiteto, por ordem do autor de 05/11/2026: "passe os itens pelos três filtros (registro, Veterana, bom senso do Mestre), como na regras-leitora-3: aplique o que já tem decisão (...) e me traga só as perguntas que sobrarem"). Triagem completa em `../tmp/arquiteto/triagem-leitura-combate-05-11.md`. Aplicados aqui:
  - K-COMB-1: Correndo vale o −4 (D-303); "correndo não se apara nem se esquiva" passa a "correndo, apara e esquiva mal", no livro, no painel e no espelho de `regras.json` (`combate.movimento.corrida.texto`); o `test-capitulo-armas.mjs` passa a cobrar os dois lados.
  - K-COMB-2: no painel, a Guarda quebrada dura "até a sua próxima ação" (Guarda sob pressão), e não 6 Ticks; o painel é lembrete e vale o livro (D-294, D-346).
  - K-COMB-3: no painel, o Sangrando diz o Sangramento N (N de dano, até 5); o número 1 fica, e o Mestre soma o resto.
  - K-COMB-4: no painel, o Escondido diz a regra do livro (Furtividade contra a Percepção Passiva de quem vigia; quem procura de propósito rola Procurar).
  - C-COMB-3: no exemplo do Kael, "investida" (que é regra) passa a "ação".
  - C-COMB-7: o Engolir ganha o link para Sufocamento.
  - C-COMB-8, em parte: a esquiva do Atropelar é rolada, e não passiva (a D-319 diz "Defesa ativa").
  - C-COMB-11: o "piso de durabilidade de 25" é o 25 fixo da fórmula do PV, com link.
  - C-COMB-12 não entrou: a tabela de fases ("Arte, graus 0 a 3") é guardada pelo `test-capitulo-armas.mjs`, que cobra o rótulo; trocar por "níveis" (D-346) pede mudar o teste junto, numa rodada própria.
  - K-RES-1: o Desgaste 2 do afogamento "sai em duas noites, como todo Desgaste" (o topo da página dá um degrau por noite).
  - C-RES-8: o −2 que vale para até três doentes é o do curandeiro.
  - C-RES-9: "sobem o intervalo" quer dizer testar menos vezes.
  - C-RES-12: o teto de 4 é só do Desgaste; as Condições são outra régua (resposta do autor na L1, D-345: "o Desgaste é outra régua").
  - C-ARM-1: o valor exato dentro da faixa da Integridade fica com a peça ou com o Mestre (D-330, assumido sem objeção).
  - C-CRI-1: no Passo 8, "O Mestre escolhe pela campanha" passa a "O Mestre e o grupo combinam pela campanha" (D-332).
  - K-ATR-1: a conta do exemplo (Força 2 e Armas 5 não somam 5) passa a Força 2 e Armas 3.
- Ficam para depois, na triagem: os itens a conferir no registro (seção D) e as perguntas ao autor (seção E).
- Origem: `../tmp/leitora/leitura-combate-resistir-armas.md` (lida em `bc3cfd28`).
- Estado: **no ar** desde 05/11/2026 (branch `regras-leitora-6`, publicada em `f41ab729`).
- Completada em 05/11/2026 (branch `regras-leitora-7`): C-COMB-1, o dano do exemplo da Sora soma a Centelha (a fórmula do livro, *Dano e Armadura*); C-COMB-5, o ciclo de 7 Ticks da dupla é do P/G/R, e no Normal a dupla tem a mesma Velocidade (D-083); C-RES-3, a remissão do toque aponta o +4 da dose dobrada, que é o que a Circunstância abaixo tem.

### D-352 · L13 a L15 e as respostas de 05/11 (17:41): merge no fim, lotes pelo acumulado, Caído e equilíbrio, anticoagulante, Atropelar, Derrubar sem matar, consertar equipamento [tags: merge, lotes, validacao, combate, caido, equilibrio, anticoagulante, atropelar, derrubar, integridade, reparar, conserto, oficios, veil, recompor, leitora, d-053, d-303, d-319, d-330, d-343, d-345, d-351]
- Data: 2026-11-06
- Decisão (autor; seções "L13. Merge da validação de categoria (05/11/2026, DECIDIDA)", "Respostas aplicadas sem pergunta às perguntas do Arquiteto de 05/11 (17:41)", "L14. Consertar equipamento (06/11/2026, DECIDIDA; Integridade contra Reparar)" (com a L14a) e "L15. Descrição do comando /arquiteto (06/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiadas como estão):
  - "L13. Merge da validação de categoria (05/11/2026, DECIDIDA)":
    - Resposta do autor: terminar tudo antes; o merge vem no fim, de uma vez. A entrada dos lotes segue na branch da Executora.
  - "Respostas aplicadas sem pergunta às perguntas do Arquiteto de 05/11 (17:41)":
    - Lotes: entram direto pelo r35-r54 (acumulado), mais as fontes fora dele.
    - Visão verdadeira sempre ativa: a validação ignora a menção à Técnica do livro.
    - Pulso do enxame: segue a R33 (D-312); a validação aceita.
    - Números de uso: a validação cobra também da classe "sem regra ainda" (R1), como aviso até a Bestiarista preencher.
    - Teto do Veil: fica até o fim da revisão (D-053), com uma linha no registro.
    - Técnica "Recompor-se": ganha a frase de que não é o Recompor do Abalado (D-303); sem renomear.
    - Caído e "sem equilíbrio": mesma família (equilíbrio do corpo), não somam (L1).
    - Anticoagulante: erro de redação de Claude na P8; as outras saídas (o Vigor + Resistência de quem sangra, cura de PV) não estancam; só o teste de Raciocínio + Cura.
    - Atropelar: erro de redação de Claude; o primeiro Golpe é o quarto Tick ("depois do terceiro"); contra quem não se defende, a Margem é contra 0.
    - "Derrubar sem matar": ganha "(não é a Manobra)"; a arma de corte usada de lado fere de Impacto.
  - "L14. Consertar equipamento (06/11/2026, DECIDIDA; Integridade contra Reparar)":
    - Respostas do autor: as réguas são diferentes (Reparar: objetos em geral; Integridade: armas, armaduras, escudos). Quem julga se a peça tem conserto é o Mestre. Ofícios Gerais exige grau maior que o ofício específico (Carpintaria 2 pede Ofícios Gerais 3, talvez 4). Dá para tentar com grau menor, com mais tempo e teste; falhar mantém ou piora. O autor aprovou a regra montada por Claude.
    Texto aprovado (vai ao livro, Armas e Armaduras, junto da Integridade):
    > **Consertar equipamento.** A Integridade e o Reparar são réguas diferentes: o Reparar é para objetos em geral; a Integridade, para armas, armaduras e escudos. Quem julga se uma peça ainda tem conserto é o Mestre.
    >
    > **Nível exigido.** Cada grau a recuperar pede um nível mínimo no ofício da peça (Ferraria para o metal, Carpintaria para a madeira, e assim por diante): de avariada para inteira, **ofício 1**; de quebrada para avariada, **ofício 2**; peças de qualidade superior pedem 1 nível a mais. Com **Ofícios Gerais**, o nível exigido é 1 acima do ofício específico (o Mestre pode pedir 2 acima numa peça muito trabalhada): o escudo de madeira que pede Carpintaria 2 pede Ofícios Gerais 3, ou até 4. Quem tem o nível exigido conserta sem teste, no tempo normal do ofício.
    >
    > **Abaixo do nível.** Dá para tentar com nível menor, mas o trabalho demora mais e pede teste. O tempo dobra a cada nível que falta; no fim, teste de **Raciocínio + o ofício usado, contra 10 + 5 por nível que falta**. Passou: a peça recupera o grau. Falhou por menos de 5: fica como estava, e o tempo se perdeu. Falhou por 5 ou mais: a peça piora um grau (a avariada quebra; a quebrada perde o conserto, se o Mestre julgar).
    - L14a (06/11/2026): o tempo do conserto, o Mestre decide; referência do autor (diretriz, não regra fixa): 1 dia para reparos simples, 2 ou 3 dias para reparos maiores, 1 semana para reparos muito difíceis. Abaixo do nível, esse tempo dobra a cada nível que falta.
    Texto aprovado (acrescenta ao Consertar equipamento):
    > **Quanto tempo.** O Mestre decide pelo estrago. Como referência: **1 dia** para um reparo simples, **2 ou 3 dias** para um reparo maior, **1 semana** para um reparo muito difícil.
  - "L15. Descrição do comando /arquiteto (06/11/2026, DECIDIDA)":
    - Resposta do autor: fica como está ("Abre o papel de Arquiteto e a Leitora-novata"); o teste F5-baixo-comando não muda.
- No livro: em `combate.md`, o exemplo do Caído diz que ele e o "sem equilíbrio" são da mesma família, o equilíbrio do corpo; o Atropelar diz "depois do terceiro Tick (...) (o primeiro é o quarto)" e "com a Margem contada contra 0"; o "Derrubar sem matar" ganha "(não é a Manobra)" e "fere de Impacto". Em `vida-ferimentos-cura.md`, o Anticoagulante diz que só o Raciocínio + Cura estanca, e que o Vigor + Resistência de quem sangra e a cura de PV não. Em `armas-e-armaduras.md`, os textos aprovados da L14 e da L14a, como estão, depois da Integridade, antes da *Regra extra*. Em `tecnicas.json`, a Técnica Recompor-se ganha "Não é o Recompor do Abalado (Condições)." O teto do Veil (`criacao-de-personagem.md`) fica como está até o fim da revisão (D-053): esta linha é o registro dele.
- Fora do livro: a validação de categoria (visão verdadeira, pulso do enxame, números de uso como aviso) e a entrada dos lotes pelo r35-r54 vão à Executora, na branch `executora`. A descrição do `/arquiteto` fica como está.
- Muda: completa a D-345 (L1, a família do Caído), a D-319 e a D-340 (Atropelar; o "do terceiro Tick em diante" foi erro de redação de Claude), a D-343 (o "o Estabilizar comum não basta" foi erro de redação de Claude na P8), a D-318 (Derrubar sem matar), a D-330 (Integridade: o conserto ganha regra), a D-303 (Recompor-se) e a D-351.
- Ponto aberto, para o autor: o texto aprovado da L14 diz "Ferraria para o metal", e o ofício do livro é "Ferreiro" (`acoes-oficio-e-mundo.md`, a lista dos ofícios). Entrou como está. **Respondido pela D-354 (06/11/2026):** passa a "Ferreiro para o metal".
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`, respostas do autor de 05 e 06/11/2026 às 13 perguntas do relatório do Arquiteto das 17:41 de 05/11.
- Estado: **no ar** desde 06/11/2026 (branch `regras-leitora-8`, publicada em `b9c616a9`, no merge do fim da L13).
- **A L13 (o merge no fim, de uma vez) foi substituída pela D-356** em 06/11/2026: o merge volta a sair por rodada pronta, com o PROCEDE da Revisora antes do push.

### D-353 · Triagem da leitura de Combate e Resistir: os itens que ficaram por conferir [tags: combate, arte, nivel, golpes-simultaneos, resistir, sede, fome, leitora, d-087, d-346, d-351]
- Data: 2026-11-06
- Decisão (Arquiteto, por ordem do autor de 06/11/2026: "passe pelos três filtros, aplique o que tiver decisão e me traga só o que sobrar"):
  - C-COMB-12: "Arte, graus 0 a 3", "grau 4" e "graus 5 e 6" passam a "níveis" na tabela de fases (D-346: "grau e nível de Arte são a mesma coisa (uniformizar)"), em `combate.md`, no `regras.json` (os nomes das três linhas) e no `test-capitulo-armas.mjs` (os mutantes), que confere os dois lados.
  - C-COMB-10: no exemplo dos golpes no mesmo instante, a espada do Normal já rolou no Tick 2 contra a guarda de então, e o Tick 4 só marca a Defesa dela (o livro: no Normal "o acerto e o dano valem no Tick da declaração, e o Preparo e o Golpe que vêm depois só marcam a Defesa").
  - C-RES-10: sede e fome rolam uma vez por dia (a Severidade sobe "por dia").
  - A frase da dupla no Normal passa a "a Velocidade da arma mais lenta, 6" (sugestão da Revisora, ordem do autor).
- Perguntas ao autor, sem aplicação: C-RES-1 (Potência efetiva 0), C-RES-2 (o Curare de efeito único com pool 3), C-RES-4 (a régua do Tratar) e C-REG-2 (o "−1 físico" e a Dificuldade do líder no Teste Coletivo).
- Origem: `../tmp/leitora/leitura-combate-resistir-armas.md` e `../tmp/arquiteto/triagem-leitura-combate-05-11.md`.
- Estado: **no ar** desde 06/11/2026 (branch `regras-leitora-8`, publicada em `b9c616a9`, no merge do fim da L13).
- As perguntas C-RES-1, C-RES-2, C-RES-4 e C-REG-2 foram respondidas pela D-354 (06/11/2026).
- **Nota (15/11/2026, D-373, T1 do autor):** desfeita só na tabela de fases da Arte: os rótulos voltam a "maior grau" (0 a 3, 4, 5 ou 6), porque a frase da D-346 vale só para criatura. Aplicação no ramo `revisao-textos` (RT-060).

### D-354 · Respostas de 06/11 (00:53), L16, L17 e L18: Ferreiro, o veneno sem efeito, o Curare, o Tratar, o Teste Coletivo, o texto do Grid e a lista da Bestiarista [tags: oficios, ferreiro, conserto, resistir, veneno, curare, tratar, teste-coletivo, grid, d-054, bestiarista, leitora, d-352, d-353]
- Data: 2026-11-06
- Decisão (autor; seções de `DECISOES-AUTOR.md`, copiadas como estão, e a L18 da mensagem do autor de 06/11/2026):
  - "Respostas aplicadas sem pergunta às perguntas do Arquiteto de 06/11 (00:53)":
    - "Ferraria" no texto da L14: erro de redação de Claude; o ofício do livro é Ferreiro.
    - Potência efetiva 0 (C-RES-1): o veneno não faz efeito (nem pulso, nem penalidade), leitura do livro ("pode nem chegar a exigir teste").
    - Tratar do veneno (C-RES-4): a régua se lê ao contrário; passar raspando tira 1 do pool, uma Margem tira 2, duas ou mais tiram 3.
    - Teste Coletivo (C-REG-2): o exemplo troca "−1 físico" por uma penalidade do livro (Machucado −2); o líder rola contra a Dificuldade já com os +2.
    - R49 no motor de criaturas (132 fichas): etapa própria da Executora (motor do bestiário, esquema, conversor, depois as 132), com a Revisora; não é o Grid (D-054).
    - Leituras do conversor (105 fichas): base com Efeito Especial nomeado (L4), Tipo de corpo (R21), Jogada da D-315, Tamanho do enxame (R34), e parada para chave desconhecida no bloco Corpo; etapa própria antes da C.
    - fichas-v3: o Arquiteto copia as 83 quando a Revisora aprovar a etapa B.
  - "L16. O Curare (06/11/2026, DECIDIDA; C-RES-2)":
    - Resposta do autor: a recomendada. Uma rolagem só: pela régua de resistir, o Curare tira de 0 a 3 de Destreza, de uma vez, pela cena (Destreza 0 deixa Paralisado, R10).
  - "L17. Texto do Grid antes de descongelar (06/11/2026, DECIDIDA; exceção escrita à D-054)":
    - Resposta do autor: a recomendada. As duas frases do Correndo no Grid ("até a sua próxima ação começar", em combate-tempo.ts e grid.astro) e o comentário do mesa-core.ts (Retardado e Acelerado ±1) entram num commit só, como exceção escrita à D-054: é texto, sem número do motor. O resto do N23 fica para a passada única do Grid.
  - "L18" (mensagem do autor, 06/11/2026): "a lista dela fica com você em arquivo, como a bestiarista-entrada-r35-06-11.md, e quem manda a ela é o autor. Quando ela devolver as fichas corrigidas, a Executora faz a entrada delas como na etapa B."
- No livro: em `armas-e-armaduras.md`, "Ferraria para o metal" passa a "Ferreiro para o metal" (o texto aprovado da L14, com a correção do autor). Em `acoes-resistir.md`: com Potência efetiva 0, nem pulso nem penalidade; o Curare com uma rolagem só, de 0 a 3 de Destreza pela cena (L16); o Tratar com a régua lida ao contrário. Em `acoes-e-sistema.md` (Teste Coletivo): o líder rola contra a Dificuldade já com os +2, e o exemplo passa a "um dançarino Machucado (−2) pesa −2".
- Fora do livro: a R49 no motor de criaturas, as leituras do conversor e a etapa C do Grid (L17) vão à Executora; a L17 fica anotada na D-054 como exceção escrita.
- Muda: completa a D-352 (L14, Ferreiro) e a D-353 (as perguntas C-RES-1, C-RES-2, C-RES-4 e C-REG-2); abre a exceção escrita da L17 na D-054.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 06/11/2026.
- Estado: **no ar** desde 06/11/2026 (branch `regras-leitora-8`, publicada em `b9c616a9`, no merge do fim da L13).

### D-355 · L20: Investida e Atropelar são ataques diferentes; as 13 fichas retidas ganham o Atropelar e mantêm a Investida da fonte; o gigante do gelo fica como a Bestiarista fez [tags: bestiario, investida, atropelar, pisoteio, r40, d-269, d-319, gigante-do-gelo, imunidade, bestiarista]
- Data: 2026-11-06
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "L20. Investida e Atropelar nas 13 fichas retidas (06/11/2026, DECIDIDA)":
    - Resposta do autor: são ataques diferentes. Investida é o ataque em um alvo; Atropelar é o ataque em linha (R40). As 13 (auroque, besouro-veado-gigante, bisão, boi, braquiossauro, cavalo, elefante, estegossauro, mamute, mastodonte, pônei, rinoceronte, tricerátops) ganham o Atropelar, e quem tinha Investida própria na fonte (elefante, rinoceronte, auroque, bisão, boi, tricerátops e o que mais a fonte trouxer) mantém a Investida. O teste da D-269 passa a contar o número novo.
    - Gigante do gelo: segue o item 116 (imunidade ao frio do clima, não ao dano de gelo); o autor não vetou.
- Também do autor (mensagem de 06/11/2026): "A Bestiarista refaz as 13 num lote novo; quando o lote chegar, a Executora faz a entrada delas como na etapa c), e o teste da D-269 passa a contar o número novo." E: "O texto 'o gelo não o fere' da seção 'No jogo' (...) vai para ela corrigir."
- Fora do livro: as 13 ficaram retidas, com o JSON publicado intacto, até o lote novo da Bestiarista (lista dela em `../tmp/arquiteto/bestiarista-entrada-r35-06-11.md`); o lote r-retidas-06-11 as trouxe (ver o Estado). O mephit com "Ataque: 0d6" na mesa fica na lista do Grid (D-054), pelo parecer da Revisora de que não segura a ficha.
- Muda: completa a D-319 (R40) e a D-269 (a contagem de Investidas do teste muda com o lote novo).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 06/11/2026.
- Estado: **no ar** desde 06/11/2026: o lote r-retidas-06-11 entrou na branch `executora` (`9f0eaeab`), publicada em `ce1fc1c2`, no merge do fim da L13; o teste da D-269 conta 30 Investidas.

### D-356 · O merge volta a sair por rodada pronta, com o PROCEDE da Revisora antes do push; substitui a L13 [tags: merge, push, revisora, procede, branch, l13, d-352]
- Data: 2026-11-06
- Decisão (autor; resposta à pergunta do Arquiteto sobre o merge `9dc8a021`, que já estava no ar quando chegou a ordem de segurar o push, copiada como está):
  - "Resposta do autor: opção 1. O merge 9dc8a021 fica no ar; não reverta nada nem force push."
  - "Nova regra, que substitui a ordem anterior e a L13: você pode fazer o merge de cada rodada pronta, como antes, sempre com o PROCEDE da Revisora antes do push. O autor segue decidindo as regras em paralelo. A branch merge-fim-06-11 pode ser apagada, porque o main já tem os três commits."
  - "Com isso, as duas frentes do último prompt (o campo da justificativa e das notas no card, pela F1, e a bancada) saem em branches a partir do main atual (9dc8a021), e cada uma vai ao ar quando a Revisora aprovar."
- Fora do livro: o trabalho segue em branch a partir do `main`; cada rodada pronta vai ao `main` por merge, e o push só sai depois do PROCEDE da Revisora sobre a versão final. A branch `merge-fim-06-11` foi apagada (apontava para `9dc8a021`, que já é o `main`).
- Muda: substitui a L13 da D-352 ("terminar tudo antes; o merge vem no fim, de uma vez").
- Origem: resposta do autor de 06/11/2026 no chat do Arquiteto.
- Estado: **em vigor** desde 06/11/2026.
- **A ordem anterior que a D-356 substitui** está na seção "L21 e L22. Ordem do merge (06/11/2026, DECIDIDA)" de `DECISOES-AUTOR.md`, copiada como está:
  - "L21 e L22. Ordem do merge (06/11/2026, DECIDIDA)":
    - O autor quer fechar todas as decisões antes do merge: primeiro a frente 2 (formato das observações), depois a 3 (bancada) e a 4 (regras abertas); só então o merge vai ao ar. O Grid não entra agora (D-054). Depois da frente 4, o autor quer olhar a formatação do site e o layout da página de criaturas. O merge já feito na pasta do Arquiteto fica guardado em branch própria, sem push.
- **O registro do autor** (seção "Merge contínuo (06/11/2026, substitui a L13)" de `DECISOES-AUTOR.md`, copiada como está):
  - "Merge contínuo (06/11/2026, substitui a L13)":
    - O push do merge saiu antes da ordem de segurar (9dc8a021 no ar). O autor: deixar no ar, e o Arquiteto segue fazendo o merge de cada rodada pronta, com o PROCEDE da Revisora, enquanto o autor decide as regras.

### D-357 · F1, F1a e F1b: a justificativa dos ataques chega ao JSON e aparece no card (os poderes não ganham); as Notas de observação continuam fora do JSON (provisória) [tags: bestiario, card, justificativa, notas, observacao, conversor, layout, f1, f1a, d-219, d-222, d-224]
- Data: 2026-11-06
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está, já com a F1a):
  - "F1. Observações das fichas no card (06/11/2026, DECIDIDA, provisória)":
    - Resposta do autor: pode colocar no card; quando chegar a revisão de layout, ele decide como fica e se fica. A justificativa de ataques e poderes passa a chegar ao JSON e aparece no card.
    - F1a (06/11/2026): a extensão às Notas de observação foi um acréscimo de Claude que contradizia a D-219, a D-222 e a D-224. Resposta do autor: só a justificativa entra; as Notas continuam fora do JSON (D-219, D-222 e D-224 ficam como estão), e o que mostrar delas se decide na revisão de layout.
  - "F1b. Justificativa dos poderes (06/11/2026, DECIDIDA)":
    - Resposta do autor: "não acho que precisa de explicativa". Os poderes ficam sem justificativa no card (a linha do poder já descreve o que ele faz); só os ataques ganham a justificativa (F1). Nenhum pedido à Bestiarista; as notas "habilidadesEspeciais.<poder>" continuam fora do JSON (D-219).
- Também do autor (resposta à pergunta do Arquiteto, 06/11/2026): "Pode soltar a F1 com essa correção: esquema, conversor e card só para a justificativa, Revisora confere, e merge com o PROCEDE."
- Fora do livro: é trabalho do conversor e do card (`scripts/conversor-criatura.mjs`, `BestaCard.astro`), só para os 520 ataques com a célula Justificativa; nada é pedido à Bestiarista. A forma final fica para a revisão de layout.
- Muda: nada. A D-219, a D-222 e a D-224 ficam como estão (a primeira redação da F1, que levava também as Notas de observação ao JSON, foi um acréscimo de Claude, corrigido pela F1a; achado da Revisora sobre `a518d65e`).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e as mensagens do autor de 06/11/2026.
- Estado: **no ar** desde 07/11/2026 (branch `f1-justificativa`, publicada em `13ca3942`). **Substituída em parte pela D-520 (07/12/2026, T153): a "forma final" que esta decisão deixava para a revisão de layout é esconder a justificativa do ataque do Bestiário que o jogador vê; o campo continua nos dados e no editor.**

### D-358 · F2: a recalibração das Proezas entra depois das regras soltas, e leva a D18 (Ambidestria) e o cansaço do poder inato [tags: proezas, recalibracao, ambidestria, d18, poder-inato, cansaco, f2, escopo]
- Data: 2026-11-06
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "F2. Escopo da frente 4 (06/11/2026, DECIDIDA)":
    - Resposta do autor: a recalibração das Proezas entra depois que decidirmos as regras soltas. A D18 (Ambidestria) e o cansaço do poder inato vão com ela.
- Fora do livro: nada a aplicar agora; é ordem de trabalho.
- Muda: o escopo da frente 4 (DECISOES-AUTOR.md, "Frente 4: FECHADA em 06/11/2026").
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 06/11/2026 ("Frente 4 fechada pelo autor").
- Estado: **adiada** pelo autor, até a recalibração das Proezas.

### D-359 · A35: as nove Artes e a Técnica com nome de condição valem pelo próprio texto; o marcador do Grid só usa a condição quando o efeito é ela [tags: arte, tecnica, condicao, definhar, soco-trovejante, paralisia, passo-lento, bolha-temporal, peso, mordaca, devorar-a-luz, noite, cego, ofuscado, atordoado, r10, r11, r14, r17, r18, d-274, d-054, a35]
- Data: 2026-11-06
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "A35. As nove Artes e a Técnica com nome de condição (06/11/2026, aplicado sem pergunta; princípio: a Arte vale pelo próprio texto, D-274, e o marcador do Grid só usa uma condição quando o efeito é aquela condição)":
    - definhar: é Atributo enfraquecido (R18), não Retardado; o marcador passa a ser o do Atributo enfraquecido.
    - soco-trovejante (Técnica): "atordoa" segue a R11 (Vigor + Resistência contra 10 + 5 × Margem, graus de atraso), porque a R11 vale "se a arma ou o poder disser que atordoa".
    - paralisia (Arte): o efeito é a penalidade de 2 × nível, não o Paralisado (R10); o marcador deixa de ser Imobilizado e passa a nomear o próprio efeito.
    - passo-lento (+2 Ticks por nível) e bolha-temporal (tempo ao dobro ou à metade): valem pelo próprio texto, que é mais forte e escala com o nível; o marcador deixa de ser Retardado ou Acelerado e nomeia o efeito.
    - peso ("anda devagar, não salta e não corre"): restrição de movimento, não atraso de ação; o marcador deixa de ser Retardado.
    - mordaça (Mordaça de Treva), devorar-a-luz e noite: escuridão total deixa Cego quem está nela (a tabela de combate: "Cego, vendado ou no escuro total"); penumbra parcial fica Ofuscado, a critério do Mestre. O marcador "Na escuridão" deixa de ser usado por eles.
    - O que mexe no grid.condicao vai à passada do Grid (D-054); o texto das Artes e da Técnica pode entrar já.
- Fora do livro: o `grid.condicao` destes efeitos vai para a passada única do Grid (D-054), na N23; o texto das Artes e da Técnica entra já.
- A Mordaça de Treva: o texto dela é só de silêncio ("Nenhum som sai da área [...] Quem está dentro ouve normalmente."), e a escuridão vinha só do `grid.condicao`. Pelo princípio da A35 ("o marcador do Grid só usa uma condição quando o efeito é aquela condição") e pela frase "O marcador 'Na escuridão' deixa de ser usado por eles", ela não ganha a frase de Cego nem de Ofuscado, e na N23 o marcador passa a nomear o silêncio (consequência direta, informada ao autor em 06/11/2026). A Devorar a Luz e a Noite recebem a frase do autor (escuridão total deixa Cego, penumbra parcial deixa Ofuscado, a critério do Mestre) sem classificação: o texto da Devorar a Luz diz "Só se enxerga o que estiver encostado", e qual das duas vale em cada ponto da área fica com o Mestre; o da Noite diz "Ninguém enxerga nada lá dentro" (correção da Revisora sobre `d96f82da`).
- Muda: fecha a A35 das pendências; segue a D-274 (a Arte vale pelo próprio texto) e as R10, R11, R14, R17 e R18.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 06/11/2026 ("Frente 4 fechada pelo autor").
- Estado: **no ar** desde 07/11/2026 (branch `a35-artes`, publicada em `ec8606e8`); o marcador do Grid, na N23.

### D-360 · F3: seis armas entram no catálogo com números de combate, sem preço: armas de gigante, rocha arremessada, tridente, besta pesada, florete e forcado [tags: armas, catalogo, gigante, rocha, tridente, besta-pesada, florete, forcado, d-197, f3, bestiario, equivalencia]
- Data: 2026-11-06
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "F3. Catálogo de armas (06/11/2026, DECIDIDA; itens 014, 016, 017, 019, 020, 021)":
    - Resposta do autor: as seis entram agora no catálogo, com números de combate; o preço vem depois, na revisão econômica. São: armas de gigante, rocha arremessada, tridente, besta pesada, florete e forcado. Os números saem por analogia com as classes do catálogo (D-197: número é decisão da instância, escrito para revisão).
- Fora do livro: os números saem por analogia com as classes do catálogo e ficam escritos para revisão (D-197). Se algum exigir regra nova (por exemplo, a escala das armas de gigante pelo Tamanho), a Executora para e o Arquiteto leva a pergunta ao autor.
- Também do autor (mensagem de 06/11/2026, item 2): "Depois, as fichas que hoje usam equivalência (o tridente como Lança, o florete como espada curta etc.) passam a usar a arma nova: liste-as num arquivo para a Bestiarista (L18)." A troca nas fichas é da Bestiarista, pela lista; a Executora só lista.
- Muda: os itens 014, 016, 017, 019, 020 e 021; o preço fica para a revisão econômica. O "não recalcular fichas neste estudo" do item 014 (`99-sem-decisao.md`) vale para o estudo; a troca vem pela lista acima.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 06/11/2026 ("Frente 4 fechada pelo autor").
- Estado: **no ar em parte** desde 07/11/2026: Tridente, Florete e Forcado (branch `f3-armas`, publicada em `93295741`) e a regra da arma de gigante com o passo a definir (publicada em `47c45241`); o resto pelas D-363 a D-366.
- **Respostas do autor às perguntas da Executora (06/11/2026, mensagem do autor, copiadas como estão):**
  - "Armas de gigante (014): nenhuma das suas três opções. A arma de gigante não muda o multiplicador da Força; muda o dado de dano base da arma (o 1d6−2, o 1d6, o 2d6). A Força continua ×1 com uma mão e ×2 com duas, como no livro. Não use 'Pesada com Força × 2' como regra da arma de gigante; o ×2 vem só das duas mãos."
  - "Rocha arremessada (016): a rocha é arma de arremesso improvisada. O arremesso pode usar Força ou Destreza (não só Destreza + Arremesso), e a distância vem da fórmula de arremesso, pela massa (a sua opção 1, sem número fixo de massa nem de alcance). O dano depende do tamanho da rocha. O quanto o dano base muda por categoria de Tamanho, que vale para a arma de gigante e para a rocha, ainda está com o autor. Não fixe a escala; prepare a entrada para receber um passo por categoria, e o número vem no próximo prompt."
  - "Também com o autor: quem pode empunhar uma arma maior que o próprio corpo, e a besta pesada (019). Não decida esses dois."
- Estado parcial: Tridente, Florete e Forcado entraram na branch `f3-armas` (`14415e9a`); a arma de gigante e a rocha esperam o passo de dano por categoria de Tamanho; a besta pesada e quem empunha arma maior que o corpo seguem com o autor.
- Estado (08/11/2026): **no ar por inteiro**, pelas D-363 a D-366 (o lote `r-listas-07-11`, publicado em `9455a024`); falta só o preço, na revisão econômica. As duas linhas de Estado acima ficam como história.
- **A F3a do autor** (seção de `DECISOES-AUTOR.md`, copiada como está; é o registro dele das respostas acima):
  - "F3a. Armas de gigante e rocha arremessada (06/11/2026, DECIDIDA em parte; itens 014 e 016)":
    - Respostas do autor: a arma de gigante não muda o multiplicador da Força; muda o dado de dano base (o 1d6−2, 1d6, 2d6 da arma). A Força é ×1 com uma mão e ×2 com duas, como no livro. Arremessar pode usar Força ou Destreza; a distância vem da fórmula de arremesso. A rocha é arma de arremesso improvisada, e o dano depende do tamanho dela.
    - Pendente: quanto o dano base muda por categoria de Tamanho (G1), quem pode empunhar arma maior que o corpo, e a besta pesada (019).
- **Completada em 07/11/2026** pelas D-363 (G1, o passo por Tamanho), D-364 (G2, o arremesso), D-365 (G3, a besta pesada) e D-366 (G4, quem empunha).

### D-361 · B1: a forma candidata da Regeneração é N PV por minuto, sempre ativa, até o PV máximo; a bancada mede antes de virar regra [tags: regeneracao, bancada, b1, r46, r47, d-246, desafio, trol, tarrasque, tick]
- Data: 2026-11-06
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "B1. Forma candidata da regeneração, para a bancada (06/11/2026, DECIDIDA como candidata; completa a diretriz da R46)":
    - Resposta do autor: Regeneração N = N PV por minuto, sempre ativa, até o PV máximo. A bancada mede o efeito em todas as criaturas com regeneração e traz quem ficou forte ou fraco demais (atenção ao meio-termo de N 20 a 30). A fraqueza segue a R47.
- Também do autor (mensagem de 06/11/2026): "A fraqueza segue a R47 (interrompe toda a regeneração por um tempo, ou o dano da fraqueza não se regenera, conforme a ficha)." Em resumo do Arquiteto, o restante da mensagem pede que a bancada converta o minuto em Ticks pelo que o livro diz da duração do Tick (se o livro não fixar, vira pergunta), diga como fica o pulso no motor, compare o desafio com e sem regeneração em todas as criaturas que a têm (o trol, N 5, e a tarrasque, N 40, como as duas pontas) e traga o resultado como pergunta de regra, com os números; e, nas palavras dele: "Não mude ficha nem livro antes da resposta."
- Fora do livro: a D-246 segue ("Regeneração N · sem regra ainda") até a resposta do autor.
- Muda: completa a diretriz da R46; nada muda no livro nem nas fichas por ora.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 06/11/2026.
- Estado: **candidata**, em medição na bancada.
- **Completada em 07/11/2026 pela D-362**: a candidata vira regra, com o pulso fracionado.

### D-362 · B2: a Regeneração N fica fracionada, N/10 PV a cada 6 Ticks a partir do Tick do primeiro dano; um minuto são 60 Ticks; a marilith e o linnorm-dos-penhascos esperam a B14 [tags: regeneracao, bancada, b1, b2, pulso, tick, minuto, r46, r47, d-246, d-325, d-361, marilith, linnorm-dos-penhascos, b14, d-054, n23]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "B2. O pulso da regeneração (07/11/2026, DECIDIDA; completa a B1)":
    - Resposta do autor: fracionado, N/10 PV a cada 6 Ticks (o motor guarda a fração), e a contagem começa no Tick em que a criatura sofreu o primeiro dano.
    - Aplicados sem pergunta: um minuto são 60 Ticks (o livro diz que o Tick é "cerca de um segundo"; a régua das Artes já usa 60 Ticks), sem frase nova; a marilith (N 9) e o linnorm-dos-penhascos (N 10), que caem um pouco abaixo de 80% no C6, ficam com o N como está até a B14 recalibrar o desafio com a regeneração na conta.
    - Texto aprovado (vai ao livro, Os Poderes das Criaturas, Regeneração, no lugar de "a regra do ritmo ainda está pendente"):
    > **Regeneração N.** A criatura recupera **N PV por minuto**, até o PV máximo, sempre ativa: na luta, isso vale **N/10 PV a cada 6 Ticks**, contados a partir do Tick em que ela sofreu o primeiro dano. A regeneração baixa quase não aparece numa luta rápida; a alta muda o combate.
- Também do autor (mensagem de 07/11/2026): "Executora: o pulso no motor de criaturas (bestiário), com teste e controle negativo. No Grid, nada muda (D-054): a regeneração no Grid vai para a N23. Marque a D-325 como completada pela D nova. Revisora confere, e merge com o PROCEDE." E: "Anote as duas na lista da B14, com os números medidos (81,5% e 83,8% caindo para 76,8% e 78,4% no C6, em 2000 lutas)."
- Fora do livro: a medição está em `../tmp/bancada/regeneracao-b1.md` (20 criaturas com regeneração; nenhuma luta mediana chega a 60 Ticks; a faixa de N 20 a 30 não tem criatura, e foi medida só no linnorm-dos-penhascos com o N trocado à mão). Nas fichas, a classe "sem regra ainda" dos 20 poderes "Regeneração N" e dos 7 "X param/atrasam a regeneração" é da Bestiarista: não se corrige por cima no gerador, e a troca para a regra do livro vai a ela por lista, pelo autor (L18); até lá o card mostra o rótulo antigo. A forma da fraqueza (R47) também não tem campo na ficha (só aparece na prosa): o motor a recebe de quem chama, e o campo vai na mesma lista. Achado da bancada: `scripts/sim/desafio-bancada.mjs` lê `attrs` desde `58db84be` e não carrega as fichas de hoje.
- Muda: completa a D-325 (R46) e a D-361 (B1); a D-246 ("Regeneração N · sem regra ainda") deixa de valer no livro; a D-326 (R47, a fraqueza) segue.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026.
- Estado: **no ar** desde 07/11/2026 (branch `regen-b2`, publicada em `a57dd53b`): o texto no livro e o pulso no motor de criaturas; a troca da classe nas fichas entrou com o lote `r-listas-07-11` da Bestiarista (branch `lote-listas`, publicada em `9455a024`, 08/11/2026); o Grid, na N23.
- **Completada em 07/11/2026 pela D-367** (G5): o "atrasa a regeneração" do tarrasque é a primeira forma da R47, e os tipos de fraqueza viram lista fechada.
- **Correção de medição (08/11/2026):** A medição de 07/11/2026 da marilith tinha dois defeitos, achados no conserto da bancada (branch `bancada-fichas`, `8f9c6787` e `f0abeecb`; provas em `docs/bestiario/bancada-carga.md` e `../tmp/executora/bancada/causa.txt`): a carga lia o tipo de dano da Espada longa como impacto (é corte), e a cópia do laço contava o pulso desde a entrada na luta, e não desde o primeiro dano, como manda esta decisão. Com o motor e a carga certos, a marilith dá **94,7% sem regeneração e 94,2% com ela** no C6, em 2000 lutas: não cai abaixo de 80%. O linnorm-dos-penhascos reproduz 78,4%. Os números do autor acima ficam como ele os disse. O defeito do tipo de dano também atingiu o diabo-barbado, o diabo-chifrudo, o planetar e o solar naquela medição (`../tmp/bancada/regeneracao-b1.md`, nota no topo); a B14 mede todas de novo com a carga certa. A marilith continua na lista da B14 pelo traço de regeneração.

### D-363 · G1: a arma de outro tamanho muda o dado base, +1d6 por categoria acima de Médio e −2 por categoria abaixo; a rocha segue a mesma régua pelo tamanho dela [tags: armas, tamanho, gigante, rocha, arremesso, dano, g1, f3a, r40c, d-319, d-360]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "G1. Passo do dano base por Tamanho (07/11/2026, DECIDIDA; completa a F3a)":
    - Resposta do autor: a recomendada. +1d6 no dano base por categoria de Tamanho acima de Médio, e −2 por categoria abaixo. Vale para a arma de gigante e para a rocha (a de mão é 1d6−4; a que um humano arremessa, 1d6; cada categoria acima soma +1d6). Mesma escala do Atropelar (R40c).
    - Texto aprovado (vai ao livro, Armas e Armaduras, na regra da arma de gigante e na rocha):
    > **Armas de outro tamanho.** Uma arma feita para um corpo maior ou menor muda só o dado de dano base: **+1d6 por categoria de Tamanho acima de Médio**, e **−2 por categoria abaixo**. A espada pesada (2d6) feita para um Grande dá 3d6; para um Enorme, 4d6. A Força segue a regra de sempre: ×1 com uma mão, ×2 com duas. A rocha arremessada segue a mesma régua pelo tamanho dela: a pedra de mão dá 1d6−4, a que um humano arremessa, 1d6, e cada categoria acima soma +1d6.
- Também do autor (mensagem de 07/11/2026, item 1): "Texto 'Armas de outro tamanho' em Armas e Armaduras, no lugar de 'o passo por Tamanho a definir'. [...] A Velocidade e o Acerto dela saem por analogia com o Arremesso pesado (D-197)."
- Fora do livro: o passo de `regras.json` (`combate.escalaPorTamanho`) deixa de ser null; a rocha entra no catálogo; as 6 fichas de gigante e as 6 de rocha vão à Bestiarista por lista (L18).
- Muda: completa a D-360 (F3 e F3a); usa a mesma escala do Atropelar (R40c, D-319).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026 ("Respostas do autor às perguntas que ficaram abertas da F3 e da regeneração").
- **Ajustada em 07/11/2026 pelo autor** (mensagem de 07/11/2026, item 2): "A rocha: o autor já disse que ela é 'arma de arremesso improvisada'. Fica fora da loja (não se compra), mas não é arma só de criatura: qualquer um pode arremessar uma, o jogador inclusive, pela régua da G1 (dano pelo tamanho) e da G2 (Força ou Destreza). Ajuste o texto e registre na D da G1." Desfaz a escolha do Arquiteto em `6c17d092` (rocha como arma só de criatura, `soCriatura`, fora da lista de armas da ficha do jogador): a rocha sai da loja e entra na ficha. A parte da G2 (Força ou Destreza) entra com a D-364, no lote da Bestiarista; até lá a jogada da rocha segue a regra de hoje do arremesso, como toda arma de arremesso.
- **Corrigida no mesmo dia pela D-368** (G6): a rocha é "arma improvisada" de criatura e não entra no catálogo de armas, na loja nem na ficha de jogador. O ajuste acima fica desfeito, e volta a valer o que está no ar desde `6c17d092`: a rocha aparece só na ficha das criaturas que a arremessam. Em `armas.json` ela é só dado do motor para a ficha da criatura (`soCriatura`), sem linha na tabela do Cap. XIII, fora da loja e fora da lista de armas da ficha do jogador. O texto da G1 sobre a rocha fica no livro como régua de dano para a ficha da criatura.
- Estado: **no ar** desde 07/11/2026: o passo no motor e o texto "Armas de outro tamanho" (branch `g-armas-fraqueza`, publicada em `72287ef4`), a rocha como arma de criatura (`6c17d092`, publicada em `585713cd`) e, com o lote `r-listas-07-11` da Bestiarista (branch `lote-listas`, publicada em `9455a024`, 08/11/2026), as fichas de gigante com as armas do catálogo no Tamanho e as 6 rochas como a rocha do catálogo; o conversor lê o Tamanho da arma.

### D-364 · G2: arremessar é com Força ou Destreza, à escolha de quem arremessa, normalmente o maior dos dois, para toda arma de arremesso [tags: arremesso, atirador, forca, destreza, g2, f3a, d-360, d-315]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "G2. Arremesso com Força ou Destreza (07/11/2026, DECIDIDA; já dito pelo autor na F3a)":
    - Resposta do autor: arremessar pode ser com Força ou Destreza. Leitura: à escolha de quem arremessa, como no corpo a corpo ("Destreza ou Força, à escolha de quem ataca, normalmente o maior dos dois"), para toda arma de arremesso.
- Também do autor (mensagem de 07/11/2026, item 2): "Corrija o texto do Arremesso e do Atirador onde disser só Destreza."
- Fora do livro: o motor de arremesso passa a ler o maior entre Força e Destreza; a Jogada do projétil natural (D-315) é outra regra e não muda.
- Muda: substitui em parte a D-208 (o pedaço "tiro e arremesso seguem o livro (combate.md:156: arco pela Percepção, arremesso pela Destreza)", para o arremesso; o tiro segue) e completa a D-360; corrige o texto do livro que dizia só Destreza para o arremesso. Fica como está o "Pegar o de retorno Cortante pede Destreza + Arremesso" da D-076, que é pegar o bumerangue de volta, e não atacar (achado da Revisora sobre `d4bb62ab`).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026 ("Respostas do autor às perguntas que ficaram abertas da F3 e da regeneração").
- Estado: **no ar** desde 08/11/2026, com o lote `r-listas-07-11` da Bestiarista (branch `lote-listas`, publicada em `9455a024`, 08/11/2026): o motor de arremesso pelo maior entre Força e Destreza (cherry-pick do `61832b57`, sem o `e0837b71`), o texto do Arremesso (`combate.md`, `atributos.md`, a Habilidade Arremesso e o `efeitos.json`; o do Atirador não dizia só Destreza e não mudou) e as 7 jogadas reescritas pela Bestiarista.
- **Escolha do autor em 07/11/2026** (pergunta do Arquiteto, a partir do achado da Revisora): o card das 7 criaturas que mudam (o centauro e seis gigantes) se contradiria, porque a justificativa do ataque vem da ficha e diz a jogada antiga ("Jogada: Destreza 2 + Arremesso 3 ..."; no centauro, "Arremesso é sempre Destreza"). O autor escolheu "Esperar o lote", com o texto da opção: "O motor e o texto da G2 esperam o lote da Bestiarista. Ela reescreve as 7 jogadas e justificativas, e aí tudo muda junto. Até lá o livro continua dizendo só Destreza para o arremesso."

### D-365 · G3: a besta pesada não é arma nova; é o nome que a fonte dá à Besta Média [tags: armas, besta, besta-media, besta-pesada, merfolk, g3, d-360]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "G3. Besta pesada (07/11/2026, DECIDIDA; item 019)":
    - Resposta do autor: a recomendada. Não entra arma nova; "besta pesada" passa a ser o nome que a fonte dá à Besta Média, escrito na descrição dela. Acréscimo do autor: a ficha do merfolk passa a dizer Besta Média, no nome e nas estatísticas da arma (lista para a Bestiarista, L18).
- Fora do livro: a descrição da Besta Média ganha o nome da fonte; a ficha do merfolk vai à Bestiarista por lista (L18).
- Muda: completa a D-360 (item 019).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026 ("Respostas do autor às perguntas que ficaram abertas da F3 e da regeneração").
- Estado: **no ar** desde 07/11/2026 (branch `g-armas-fraqueza`, publicada em `72287ef4`); o merfolk com Besta Média entrou com o lote `r-listas-07-11` da Bestiarista (branch `lote-listas`, publicada em `9455a024`, 08/11/2026).

### D-366 · G4: quem empunha arma de outro tamanho: o dano é da arma, e uma categoria de diferença desloca a classe um degrau; além da Pesada, o Mestre julga [tags: armas, tamanho, classe, empunhar, forca, peso, g4, d-087, d-360]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "G4. Quem empunha arma de outro tamanho (07/11/2026, DECIDIDA como princípio; regra fina depois)":
    - Respostas do autor: por ora, o Mestre julga se o personagem consegue usar a arma. Haverá uma regra pelo peso de cada arma: uma faixa de peso que quem tem Força X consegue levantar e usar (depende do peso das armas no catálogo, ainda a fazer). Princípio: o dano da arma não muda com quem a empunha; muda a classe dela em relação ao corpo. A espada longa de uma criatura Média é uma espada média (mais leve) para uma Grande; a adaga de uma criatura Grande pode ser uma espada longa para uma Pequena.
    - Leitura para o livro: uma categoria de Tamanho de diferença desloca a arma um degrau na escada de classes (Leve, Média, Pesada), para mais leve se quem empunha é maior, e para mais pesada se é menor; o dado de dano fica o da arma (G1). Além da Pesada, o Mestre julga. A regra por peso e Força fica pendente do catálogo com peso.
    - Texto aprovado (vai ao livro, Armas e Armaduras, depois de "Armas de outro tamanho"):
    > **Quem empunha.** O dano é da arma, não de quem a segura. O que muda com o corpo é a classe: para quem é uma categoria maior, a arma fica um degrau mais leve (a espada longa de um humano é uma arma média para um ogro); para quem é uma categoria menor, um degrau mais pesada (a adaga de um ogro é uma espada para um halfling). Além da Pesada, e enquanto o catálogo não tiver o peso das armas, o Mestre julga se o personagem consegue usá-la.
- Fora do livro: a regra por peso e Força fica pendente (a faixa de peso por Força; ver a nota abaixo).
- Muda: completa a D-360 ("quem pode empunhar uma arma maior que o próprio corpo").
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026 ("Respostas do autor às perguntas que ficaram abertas da F3 e da regeneração").
- Estado: **no ar** desde 07/11/2026 (branch `g-armas-fraqueza`, publicada em `72287ef4`), com o texto corrigido pelo autor; a faixa de peso por Força na B25.
- **Texto corrigido pelo autor em 07/11/2026** (respostas às perguntas do Arquiteto, a partir do achado da Revisora sobre `d4bb62ab`): os exemplos do texto aprovado não batiam com o catálogo (a espada longa já é classe Média, e o ogro é Grande, uma categoria acima do humano; do ogro ao halfling são duas categorias); o autor escolheu "Trocar os exemplos". E o catálogo já tem o peso de cada arma (`armas.json`, campo `peso`); o autor escolheu "Cortar a cláusula" do peso. O texto que vai ao livro fica:
  > **Quem empunha.** O dano é da arma, não de quem a segura. O que muda com o corpo é a classe: para quem é uma categoria maior, a arma fica um degrau mais leve (a espada longa, Média, de um humano é uma arma Leve para um ogro); para quem é uma categoria menor, um degrau mais pesada (a adaga, Leve, de um ogro é uma arma Média para um humano). Além da Pesada, o Mestre julga se o personagem consegue usá-la.
- A regra por peso e Força fica nas pendências do catálogo: a faixa de peso que cada Força consegue usar, sobre o peso que o catálogo já tem.

### D-367 · G5: o "atrasa a regeneração" é a primeira forma da R47, com o tempo na ficha; os tipos de fraqueza viram lista fechada (prata, ferro frio, arma abençoada, fogo, ácido, luz do sol) [tags: regeneracao, fraqueza, r47, d-326, d-362, tarrasque, vocabulario, prata, ferro-frio, arma-abencoada, fogo, acido, luz-do-sol, g5]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "G5. A fraqueza que 'atrasa' a regeneração, e o vocabulário (07/11/2026, DECIDIDA)":
    - Resposta do autor: a recomendada. O "atrasar" do tarrasque é a primeira forma da R47 (interrompe a regeneração por um tempo), com o tempo escrito na ficha (curto). O vocabulário das fraquezas vira lista fechada: prata, ferro frio, arma abençoada, fogo, ácido, luz do sol, e o que mais o Mestre quiser acrescentar.
- Também do autor (mensagem de 07/11/2026, item 5): "Ponha a lista no livro, junto da R47, e no esquema do conversor; nome fora da lista vira aviso."
- Fora do livro: o esquema do conversor ganha a lista; o tarrasque e as fichas com nome fora da lista vão à Bestiarista por lista (L18).
- Muda: completa a D-326 (R47) e a D-362.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026 ("Respostas do autor às perguntas que ficaram abertas da F3 e da regeneração").
- Estado: **no ar** desde 07/11/2026 (branch `g-armas-fraqueza`, publicada em `72287ef4`): a lista no livro e o campo preparado no conversor; o campo da fraqueza nas fichas e o tarrasque (fogo ou ácido interrompem por 6 Ticks) entraram com o lote `r-listas-07-11` da Bestiarista (branch `lote-listas`, publicada em `9455a024`, 08/11/2026). A lista mora em `regras.json` (`criatura.fraquezasDaRegeneracao`) e foi ampliada pela D-369.
- **Completada em 07/11/2026 pela D-369** (G7): a lista fechada ganha "água" e "maligno" e passa a: prata, ferro frio, arma abençoada, fogo, ácido, luz do sol, água, maligno. Não entra "gelo".

### D-368 · G6: a rocha é arma improvisada de criatura, fora do catálogo de armas, da loja e da ficha de jogador; a seção de armas improvisadas fica para depois [tags: armas, rocha, arremesso, improvisada, criatura, ficha, loja, g6, g1, d-363, b26]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "G6. A rocha e as armas improvisadas (07/11/2026, DECIDIDA)":
    - Resposta do autor: a rocha é "arma improvisada" de criatura, não é arma de verdade; aparece na ficha de uma criatura. Não entra no catálogo de armas, na loja nem na ficha de jogador. (Corrige a leitura de Claude, que tinha dito ao Arquiteto que o jogador também a usaria como arma do catálogo.) A frase "a rocha não se compra" não entra no livro.
    - Pendência nova (para depois): uma seção de "armas improvisadas" no livro, que ensine o Mestre a calcular o dano de objetos que normalmente não são armas (cadeira, mesa, barril, rocha, carroça, árvore, parede).
- Também do autor (mesma mensagem): "A sua escolha original (só arma de criatura) estava certa; desfaça o que abriu para o jogador por causa da minha mensagem (o ajuste 61a48025 da D-363, se for isso)." E: "Com a rocha fora da ficha de jogador, a pergunta do quarto número do card ("Defesa +0") deixa de existir para ela. Se o mesmo problema aparecer em outra arma de arremesso sem distância fixa, traga de novo."
- Fora do livro: o `61a48025` (branch `rocha-jogador`) não vai ao main; a rocha fica como em `6c17d092`. A seção de armas improvisadas é a pendência B26.
- Muda: corrige o ajuste da D-363 registrado em `3f8ea38c` (que abria a rocha para o jogador) e confirma a escolha do Arquiteto em `6c17d092`.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026 ("Resposta do autor sobre a rocha (G6, em DECISOES-AUTOR.md), que corrige a minha mensagem anterior").
- Estado: **no ar** desde `6c17d092` (nada a mudar no código); a seção de armas improvisadas **pendente** (B26).

### D-369 · G7: a lista fechada das fraquezas da regeneração ganha "água" e "maligno" (arma, efeito, artefato ou magia de origem maligna, a ficha diz qual); não entra "gelo" [tags: regeneracao, fraqueza, r47, vocabulario, agua, maligno, gelo, fenix, planetar, solar, g5, g7, g7a, d-367]
- Data: 2026-11-07
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "G7. Termos novos na lista de fraquezas (07/11/2026, DECIDIDA)":
    - Resposta do autor: não entra fraqueza a gelo. O contrário de fogo é água: a fraqueza de regeneração da fênix passa a ser água (no lugar do "cold" da fonte). "Água" entra na lista fechada da G5.
    - G7a (07/11/2026): o "mal" entra como um termo só, "maligno", que cobre arma, efeito, artefato ou magia de origem maligna; a ficha diz qual se aplica. A lista fechada da G5 passa a: prata, ferro frio, arma abençoada, fogo, ácido, luz do sol, água, maligno.
    - Fichas: fênix (água ou maligno não se regenera), planetar (maligno: arma ou efeito), solar (maligno: artefato, efeito ou magia).
- Também do autor (mesma mensagem): "Não entram 'gelo' nem os seis termos da proposta anterior." E: "Quando ela relatar, as três fichas e o patch entram junto com o resto do lote. Atualize a lista no livro (junto da R47) e no esquema do conversor."
- Fora do livro: o esquema do conversor ganha os dois termos; o `g5-regras.jsonpatch` do lote `r-listas-07-11` (com os seis termos) não entra, e a Bestiarista o refaz só com "água" e "maligno"; a fênix, o planetar e o solar entram com o resto do lote.
- Muda: completa a D-367 (G5).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 07/11/2026 ("Resposta do autor sobre o vocabulário das fraquezas (G7, em DECISOES-AUTOR.md)").
- Estado: **no ar** desde 08/11/2026, com o lote `r-listas-07-11` da Bestiarista (branch `lote-listas`, publicada em `9455a024`, 08/11/2026): a lista com "água" e "maligno" em `regras.json` e no livro, junto da R47; a fênix (água ou maligno não se regenera), o planetar e o solar (maligno interrompe por 6 Ticks).

### D-370 · A1: o Atropelar soma 2 × Centelha nos dois lados, quem atropela e quem tenta Parar (exceção escrita à regra do Atributo puro); fecha a pendência da R40 (B23) [tags: combate, atropelar, parar, centelha, atributo-puro, r40, d-319, b23, bancada, a1]
- Data: 2026-11-08
- Decisão (autor; seção de `DECISOES-AUTOR.md`, copiada como está):
  - "A1. Fator da Centelha no Atropelar (08/11/2026, DECIDIDA; fecha a pendência da R40)":
    - Resposta do autor: 2 × Centelha, nos dois lados (quem atropela e quem tenta Parar). Bancada: com Centelha inteira, nem C12 passa de 38% para um Médio parar um elefante; com 2 × Centelha, C8 dá 69%. Exceção escrita à regra do Atributo puro (centelha.md:46).

    Texto (substitui, no Atropelar, "soma a Centelha inteira, como toda jogada de Atributo puro"):

    > A jogada é de **Força pura**, sem Habilidade, e soma **2 × Centelha** (uma exceção à regra do Atributo puro), mais 3 por categoria de Tamanho que você tem acima do alvo. Quem tenta **Parar** também soma 2 × Centelha à Força pura.

    - Prioridade do autor (08/11): primeiro o que depende mais das decisões dele e tem pouco código, para poupar tokens.
- Também do autor (mensagem de 08/11/2026): "No Atropelar (combate.md:452-460), troque 'soma a Centelha inteira, como toda jogada de Atributo puro' pelo texto aprovado da A1, e registre fechando a pendência da R40 (B23). Revisora confere, merge com o PROCEDE."
- No livro: o texto aprovado em `src/content/chapters/combate.md` (*Atropelar e Pisoteio*), no lugar da frase da jogada. O "(menos 3 por categoria abaixo)" da frase antiga fica depois de "acima do alvo": o texto aprovado não o repete, e ele é regra da D-319 que a A1 não tocou. O dano do atropelamento (D-340, "+ Centelha") não muda: a A1 trata da jogada.
- Fora do livro: a conta da bancada está em `../tmp/bancada/atropelar-prep.md` e `../tmp/bancada/atropelar-tabelaB.md` (conta de dado exata, sem desafio). As 13 fichas com Atropelar têm Centelha 0, então do lado de quem atropela nada muda hoje. O motor de criaturas e o Grid não modelam o Atropelar (Grid congelado, D-054); nada de código muda.
- Muda: completa a D-319 (R40) no fator da Centelha, que era "a Centelha inteira por ora"; fecha a B23.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 08/11/2026.
- Estado: **no ar** desde 08/11/2026 (`6e98fcad`, publicado em `0fc04bcd`): o texto no livro.
- **Redação do item Parar (10/11/2026, aprovada pelo autor):** na lista das defesas do Atropelar, "Parar, com Força pura: precisa superar o seu total" passa a "Parar, com Força pura + 2 × Centelha: precisa superar o seu total". Nas palavras do autor: "Só deixa explícito o que a A1 (D-370) já diz no parágrafo de cima; não muda regra."

### D-371 · I1: cada arma do catálogo continua um item só e ganha sete estilos de imagem por raça, cada um com a imagem normal e a de Relíquia; a ficha guarda o estilo (só registro, a implementar depois da Curadora) [tags: armas, catalogo, imagens, estilo, raca, reliquia, ficha, curadora, i1]
- Data: 2026-11-11
- Decisão (autor; seção "Imagens no site, estilos por raça (11/11/2026)" de `DECISOES-AUTOR.md`, copiada como está):
  - "I1. Versões por raça na lista de armas (DECIDIDA)":
    - Resposta do autor: a recomendada. Cada arma continua um item só no catálogo, com os mesmos números, e ganha sete estilos (comum, élfico, anão, orc, halfling, humano, gnomo), cada um com a imagem normal e a de Relíquia. A lista pode mostrar cada estilo como uma linha ("Sabre élfico"), mas por baixo é o mesmo item; a ficha guarda o estilo que o personagem escolheu. Estilos: art déco = anões; art nouveau = elfos; cottage = halflings; gótico ou renascentista = humanos; rococó (steampunk_rococo) = gnomos; nórdico = orcs; armorium sem sufixo = comum. Em cada imagem do armorium, a peça da esquerda é a comum e a da direita é a Relíquia.
    - Começa só pelas armas. A Curadora (tmp\curadora) faz o inventário e os recortes; quem implementa no site é o Arquiteto.
- Também do autor (mensagem de 11/11/2026): "Cada arma do catálogo continua um item só, com os mesmos números, e ganha sete estilos de imagem: comum, élfico, anão, orc, halfling, humano e gnomo. Cada estilo tem a imagem normal e a de Relíquia. A lista pode mostrar cada estilo como uma linha ("Sabre élfico"), mas é o mesmo item. A ficha do personagem guarda o estilo escolhido. Começa só pelas armas." E: "Quem prepara as imagens é a Curadora, uma instância nova, fora da sua equipe (pasta C:\Users\Neves\ClaudeCode\centelha\tmp\curadora): inventário, ligação de cada imagem ao id do catálogo e recortes da peça normal e da de Relíquia. Ela entrega um mapeamento.json por id de arma. Quando estiver pronto e conferido pelo autor, a implementação vem para você."
- No livro e no site: nada por ora. Os números das armas não mudam (o estilo é só a imagem).
- Fora do livro: a Curadora prepara o inventário, a ligação imagem → id de `src/data/armas.json` e os recortes, em `../tmp/curadora/`, e entrega um `mapeamento.json` por id de arma. A implementação (o campo de estilo no catálogo, as imagens, a lista com uma linha por estilo e o estilo guardado na ficha) espera esse mapeamento conferido pelo autor. Pendência: G78.
- Muda: nenhuma decisão anterior. Começa só pelas armas.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` e a mensagem do autor de 11/11/2026.
- Estado: **a implementar** (registro só; espera o `mapeamento.json` da Curadora, conferido pelo autor).

### D-372 · I2: a Glaive Serrilhada do catálogo vira a Glaive lisa (id `glaive`), com os números da Haste de Guerra e sem Sangramento; a glaive serrilhada do diabo barbado passa a ataque da própria ficha [tags: armas, catalogo, glaive, haste-de-guerra, sangramento, diabo, bestiario, imagens, curadora, i2, d-249, d-262]
- Data: 2026-11-12
- Decisão (autor; seção "Imagens no site, estilos por raça" de `DECISOES-AUTOR.md`, copiada como está):
  - "I2. A glaive (12/11/2026, DECIDIDA; pergunta C1 da Curadora)":
    - As imagens do armorium (glaive.png, nos sete estilos) são de uma glaive de lâmina lisa. O item glaive-serrilhada do catálogo passa a se chamar **Glaive**.
    - A Glaive perde a tag Sangramento e fica com os números da classe Haste de Guerra: Velocidade 7, 1d6+2, Acerto +0, Defesa +0, duas mãos, alcance (como a Alabarda). O livro já cita a Glaive como exemplo dessa classe.
    - O diabo barbado mantém a glaive serrilhada como ataque da própria ficha, com o Sangramento escrito na ficha dele (não vem mais do item).
    - Preço: fica para a revisão econômica (B24).
    - A imagem glaive.png vira a imagem da Glaive.
- Também do autor (mensagem de 12/11/2026), os seis pontos: (1) o item `glaive-serrilhada` passa a se chamar 'Glaive', perde a tag sangramento e fica com os números da classe Haste de Guerra, "Velocidade 7, 1d6+2, Acerto +0, Defesa +0, duas mãos, alcance, pesada (como a Alabarda)", e a descrição "deixa de falar em serrilha e em feridas que sangram"; (2) "troque glaive-serrilhada por glaive e atualize todas as referências (src/data, src/content, scripts de teste e fixtures)"; (3) "Preço: não mexa agora. Fica para a revisão econômica (B24). Na tabela de custo-qualidade-e-equipamento.md, só troque o nome."; (4) o ataque do diabo barbado "deixa de apontar para o item e vira ataque da própria ficha, com os números que tem hoje (Velocidade 7, 1d6 + 2, Acerto −1, duas mãos, alcance, Força × 2) e com o Sangramento escrito na ficha. Os números do diabo não mudam, então não precisa passar pela Bancada. Reescreva a justificativa sem citar o item do catálogo e sem nome de arquivo ou número de decisão."; (5) conferir que `vida-ferimentos-cura.md` continua certo; (6) "A imagem glaive.png do armorium vira a imagem do item Glaive. Isso entra junto com a G78, quando você implementar as imagens; por ora, só registre."
- No catálogo: em `src/data/armas.json` o item passa a `glaive`, 'Glaive', Acerto 0, tags `alcance` e `pesada`, com o bloco `arma` igual ao da Alabarda e descrição nova sem serrilha nem sangue. O preço (280 pc) e o peso ficam. O id troca também em `regras.json` (a lista da Haste de Guerra) e no teste do capítulo de armas; a tabela de preços do Cap. XIV é gerada e só troca o nome.
- Na ficha salva: `RENOMES_ARMA` (`src/lib/ficha-migra.ts`) ganha `glaive-serrilhada` → `glaive`, como os Dardos viraram Plumbata. O limite é o mesmo: a mesa lê a ficha gravada direto do banco, então uma ficha antiga com a glaive só se conserta na mesa depois de aberta e salva na ficha (N22). Ao migrar, o jogador fica com a Glaive nova (Acerto +0, sem Sangramento), porque o item mudou.
- No diabo barbado: o ataque 'Glaive serrilhada' passa a ataque próprio (classe `haste`, Velocidade 7, 1d6+2, Força × 2, corte, Acerto −1), e o Sangramento entra como traço 'lâmina serrilhada' ("a tag Sangramento", ligado ao ataque), na forma das garras do girallon. Os números gerados (`inimigos.json`, `monsters-mesa.json`) não mudam um byte; a fixture `criaturas-esperado.json` segue a ficha.
- No livro: `vida-ferimentos-cura.md` continua certo ("armas com a tag Sangramento: lâminas serrilhadas, garras"): a Espada Serrilhada e a Corrente Farpada seguem com a tag no catálogo. A Glaive já é exemplo da Haste de Guerra em `armas-e-armaduras.md` e `combate.md`.
- Muda: substitui a D-249 na parte da glaive serrilhada (o item do catálogo); a corrente farpada e o chicote ficam. A D-262 perde a glaive como exemplo de "arma própria de criatura vira item do catálogo"; a I2 só fala da glaive, e a regra geral da D-262 fica como está. A D-248 continua valendo para a glaive do diabo, agora pela ficha e não pelo item.
- A imagem: `glaive.png` do armorium vira a imagem da Glaive, com a G78 (D-371). Anotado na G78.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (I2, pergunta C1 da Curadora) e a mensagem do autor de 12/11/2026.
- Estado: **aplicada** no commit desta decisão (o catálogo, a ficha do diabo e a migração da ficha salva); a imagem espera a G78.
- **A ficha .md do diabo fica para trás, à vista (12/11/2026, CORRIGE da Revisora):** o JSON do diabo barbado foi editado em 12/11 antes da ficha .md da Bestiarista, que ainda aponta para `glaive-serrilhada`. Até o lote dela, reconverter o diabo para no conversor ("a arma glaive-serrilhada não está no armas.json"), e a fixture `scripts/fixtures/criaturas-esperado.json` traz a entrada do diabo de 12/11 com o sha256 da .md de antes. A troca vai à Bestiarista por lista, pelo autor (`../tmp/arquiteto/lista-bestiarista-glaive.md`). Pendência: B27.
- **A ficha .md alcançou o JSON (12/11/2026):** a Bestiarista aplicou a lista, a reconversão do diabo sai igual ao publicado nos campos de jogo, o JSON do site passou a ser o reconvertido (a `revisao` vem só da .md, e a nota antiga saiu) e a fixture foi regenerada com o sha256 novo. A B27 fecha.

### D-373 · T1: a Velocidade da Arte do personagem conta o maior grau investido entre os Parâmetros do Efeito, e a frase "grau e nível são a mesma coisa" da D-346 vale só para criatura; a tabela de fases volta a falar em grau [tags: arte, velocidade, grau, nivel, parametros, pgr, criatura, personagem, d-346, d-353, d-082, d-060, rt-060, t1, rev-textos]
- Data: 2026-11-15
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T1. Velocidade da Arte do personagem (15/11/2026, DECIDIDA; RT-060 da revisão de textos)":
    - A Velocidade da Arte do personagem depende do maior grau investido entre os Parâmetros do Efeito conjurado, não do nível da Arte de quem conjura. O que se conta é o grau do maior Parâmetro do Efeito; o nome ("grau" ou "nível") importa menos do que deixar claro o que se conta.
    - A frase da D-346 ("grau e nível de Arte são a mesma coisa (uniformizar)") vale só para os poderes de criatura.
    - A tabela de fases do combate volta a falar em grau ("Arte, maior grau 0 a 3", "maior grau 4", "maior grau 5 ou 6"), desfazendo nessa tabela a troca da D-353. A D-082 e a D-060 seguem valendo.
    - Diretriz do autor: o livro precisa diferenciar com clareza o que é regra de Personagem e o que é regra de Criatura.
- Também do autor (mensagem de 15/11/2026): a tabela de fases volta aos rótulos "Arte, maior grau 0 a 3", "Arte, maior grau 4", "Arte, maior grau 5 ou 6", em `combate.md`, em `regras.json` (`combate.pgr.reforma.arte.graus`) e nos mutantes de `test-capitulo-armas.mjs`; e `arcano.feiticoTicks[0].nivel` passa de "1–3" a "0–3". "A D-082 e a D-060 seguem valendo; a D-353 fica desfeita só nessa tabela." A RT-060 da revisão de textos sai de PENDENTE AUTOR e vira "registrada", com base na T1, e se aplica na fase 2, no lugar normal da reescrita.
- Diretriz que vale para toda a revisão de textos (mesma mensagem): "o livro precisa diferenciar com clareza o que é regra de Personagem e o que é regra de Criatura". Na fase 2, toda regra que valha só para um dos dois diz isso na própria frase ou no título da seção; e as decisões de poderes de criatura (R1 a R54 e as D-xxx ligadas) são varridas atrás de texto que foi parar em regra de jogador, cada caso numa entrada nova do `contradicoes.md` da revisão.
- Muda: desfaz a D-353 só na tabela de fases da Arte (a frase da D-346 deixa de valer para o personagem). A D-346 continua valendo para os poderes de criatura. A D-082 e a D-060 seguem.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T1) e a mensagem do autor de 15/11/2026; RT-060 de `../tmp/revisao-textos/contradicoes.md`.
- Estado: **a implementar** no ramo `revisao-textos` (fase 2, RT-060); vai ao ar com o merge da revisão, depois que o autor ler o registro.

### D-374 · T2: Técnica de nível maior que repete o bônus de uma menor diz se aumenta ou substitui; o preço fica a C15a e sai o "subir paga a diferença" da C-054 [tags: proeza, tecnica, preco, xp, c15a, c-054, d-047, criacao, recalibracao, rt-010, t2, rev-textos]
- Data: 2026-11-15
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T2. Técnica de nível maior: aumenta ou substitui, e o preço (15/11/2026, DECIDIDA; RT-010 da revisão de textos)":
    - Proeza é o Caminho (a árvore); Técnica é cada compra dentro dela, de nível 1 a 6.
    - Quando uma Técnica de nível maior dá o mesmo bônus de uma de nível menor, o texto dela diz se aumenta ou substitui. Se não substitui, valem as duas. Se substitui, vale a de nível maior.
    - Preço: fica a C15a. Cada Técnica custa o preço cheio do seu nível, e as de nível menor que o Requer exige continuam na ficha. A frase "Subir uma Proeza de nível paga só a diferença" (resto da C-054) sai.
    - O custo das Técnicas que substituem entra na recalibração das Proezas, que já está pendente.
- Pedido de aplicação (prompt 002 do coordenador das regras, 15/11/2026, pela ponte de arquivos): a RT-010 da revisão de textos sai de PENDENTE AUTOR e vira "registrada", com base na T2; a frase sai de `regras.json` (`xp.tecnica.nota`) e do comentário de `src/lib/motor.ts:393`, sem mudar número de preço; a regra do "aumenta ou substitui" entra em texto curto perto da regra do preço, no capítulo que explica a compra de Técnicas; e as Técnicas que repetem o bônus de uma menor sem dizer se aumentam ou substituem são levantadas e anexadas à pendência da recalibração das Proezas, sem mudar o texto delas agora.
- Muda: completa a C-054 (sai o "subir paga a diferença"; o "nível N custa o preço total do nível N" fica) e confirma a C15a (Estado da D-047). O custo das Técnicas que substituem vai para a recalibração das Proezas (D-358).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T2) e `../tmp/ponte/para-arquiteto/lidas/002.md`; RT-010 de `../tmp/revisao-textos/contradicoes.md`.
- Levantamento (15/11/2026): 89 pares em 46 Caminhos (64 Técnicas de nível maior) e 23 duvidosos, em `docs/calibracao/proezas-t2-aumenta-ou-substitui.md`, anexado à pendência D20 (recalibração das Proezas). O texto das Técnicas não muda antes dela.
- Estado: **a implementar** no ramo `revisao-textos` (fase 2, RT-010); vai ao ar com o merge da revisão, depois que o autor ler o registro.

### D-375 · T3: o +4 da anatomia firme vai na Defesa comum do alvo, só contra Derrubar e Empurrar; a D-048 fica [tags: criatura, bestiario, anatomia-firme, derrubar, empurrar, defesa, agarrao, d-048, d-333, teto, rt-050, t3, rev-textos]
- Data: 2026-11-15
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T3. Anatomia firme contra Derrubar e Empurrar (15/11/2026, DECIDIDA; RT-050 da revisão de textos)":
    - O +4 da anatomia firme vai na Defesa comum do alvo (a melhor entre Esquiva e Bloqueio), só quando o golpe é Derrubar ou Empurrar.
    - A D-048 fica como está: Derrubar e Empurrar atacam a Defesa comum; só o agarrão tem a Defesa de agarrão.
    - As sete fichas (braquiossauro, carcaju, elefante, hidra-5-cabecas, jiboia, serpente-venenosa, triceratops) trocam "Defesa de agarrão só contra Derrubar e Empurrar" por "Defesa contra Derrubar e Empurrar", pela lista da Bestiarista.
- Pedido de aplicação (prompt 003 do coordenador das regras, 15/11/2026, pela ponte de arquivos): a RT-050 da revisão de textos sai de PENDENTE AUTOR e vira "registrada", com base na T3; no livro nada muda (`combate.md:275`, "ou na Defesa contra derrubar e empurrar", já está de acordo), e a reescrita deixa claro que o +4 é poder de criatura (T1); as sete fichas vão por lista à Bestiarista, pelo autor.
- O teto (conferido, sem regra nova): o +4 é bônus de Defesa e entra no teto de +6 dos bônus de Defesa, pela D-078 (Estado: "sem teto nas penalidades, +6 nos bônus"), o "teto comum de +6" que a R7 e a R24 citam, e pelo livro (`combate.md:515`: "os bônus de Defesa (...) somam no máximo +6").
- Muda: corrige a D-333, item 029 (o +4 sai da Defesa de agarrão e vai na Defesa comum contra Derrubar e Empurrar). A D-048 fica.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T3) e `../tmp/ponte/para-arquiteto/lidas/003.md`; RT-050 de `../tmp/revisao-textos/contradicoes.md`; a lista das fichas em `../tmp/revisao-textos/bestiario/lista-bestiarista-anatomia-firme.md`.
- Estado: **a implementar**: o texto do livro no ramo `revisao-textos` (fase 2, RT-050), que vai ao ar com o merge da revisão; as sete fichas pelo lote da Bestiarista (fase 4).
- **Lote da Bestiarista entregue (15/11/2026):** as sete fichas trocaram a frase (12 linhas). Reconvertidas pelo `conversor-criatura.mjs`: sete gravadas, nenhuma parada, e cada JSON difere do publicado só no `efeito` da capacidade da anatomia firme. Entram no ramo `revisao-textos` pela fase 4, com a fixture regenerada, e vão ao ar com o merge da revisão.

### D-376 · Imagem do bestiário: proporção única 3:2; as novas em 1536x1024; o quadro do card em 3:2 [tags: bestiario, imagens, proporcao, card, site, d-102, d-179, b20]
- Data: 2026-11-17
- Decisão (autor, 17/11/2026, na conversa das imagens; confirmada pelo autor na conversa das regras e registrada como I3 em `DECISOES-AUTOR.md`): "Imagem do bestiário: proporção única 3:2; novas geradas em 1536x1024; quadro do card em 3:2. Tamanho no site segue o commit ac06dded (maior lado 600 px, webp). Decisão do autor, 17/11/2026."
- Contexto: antes desta, nenhuma decisão fixava proporção (relatório do prompt 009, `../tmp/ponte/para-claude/008.md`). A D-102 decide de onde vêm as imagens novas e o guia de estilo; a D-179 (itens 11, 14 e 16), o webp e os nomes. O maior lado de 600 px, a qualidade 50 e o alfa 30 eram escolha do Arquiteto pelo peso (`ac06dded`); o tamanho passa a ser do autor por esta decisão.
- Fora do escopo, pelo prompt: as imagens atuais não são convertidas nem cortadas (as 400x600 e 600x600 continuam inteiras no quadro, com sobra); os 31 PNG zerados de `imagens-padronizadas` esperam decisão do autor.
- Muda: nada no registro (nenhuma decisão anterior tratava proporção). No código: `src/pages/bestiario.astro`, o quadro `.arte` do card passa de `aspect-ratio: 4 / 3` para `3 / 2`.
- Origem: o primeiro prompt 010 da ponte, da conversa das imagens (cópia em `../tmp/ponte/para-arquiteto/lidas/010-card-3x2-sobrescrito.md`; o arquivo `010.md` foi sobrescrito pelo 010 da fase 3 da revisão de textos); confirmação no prompt `011-regras.md`; I3 em `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md`.
- Estado: em parte: o quadro do card em 3:2 (`bb75bdb1`, `bestiario.astro`); as imagens novas na geração do Codex.

### D-377 · T4: o fogo no trol: quando o mesmo tipo é fraqueza da regeneração e Fraqueza das Artes, vale a regeneração [tags: bestiario, criatura, regeneracao, fraqueza, artes, agravado, trol, vampiro, d-326, d-341, rt-113, t4, rev-textos]
- Data: 2026-11-17
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T4. O fogo no trol (17/11/2026, DECIDIDA; RT-113 da revisão de textos)":
    - Faz-se com o trol o mesmo que a D-341 fez com o lobisomem: fogo e ácido valem só como fraqueza da regeneração (R47, D-326). O dano desses tipos não se regenera e fecha com outras curas (Arte, Cura, descanso).
    - A Fraqueza das Artes (ignora a Absorção e agrava) não vale para esses tipos no trol.
    - Regra geral que sai daí: quando a criatura tem o mesmo tipo como fraqueza da regeneração e como Fraqueza das Artes, vale a regeneração para esse tipo. As fichas com esse caso vão por lista à Bestiarista.
- Pedido de aplicação (prompt 012-regras do coordenador das regras, 17/11/2026, pela ponte de arquivos): a RT-113 sai de PENDENTE AUTOR; a regra geral entra na Regeneração (Cap. IX, Os Poderes das Criaturas) e na Fraqueza das Artes (`regras.json`, `arcano.fraquezas`), cada uma remetendo à outra; a frase da RT-111 no Cap. IV ganha a ressalva; as fichas vão por lista à Bestiarista.
- Complemento (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T4a. Maligno e profano (17/11/2026, DECIDIDA; complemento da T4)":
    - "Maligno" (lista das fraquezas da regeneração, G7) e "profano" (Elementos, Fraqueza das Artes) são o mesmo tipo de dano.
    - Pela T4, no planetar e no solar vale só a regeneração: o dano maligno interrompe a regeneração por 6 Ticks; o profano sai das fraquezas de Elementos dos dois.
    - O exemplo "anjo com o profano" sai do texto da Fraqueza das Artes.
- Pedido de aplicação do complemento (prompt 014-regras): os termos não mudam de nome nesta revisão; a equivalência se diz no texto, nos dois lugares, com link de um para o outro; os exemplos da Fraqueza das Artes passam a ser só criaturas sem regeneração (ou tipos que não estejam na regeneração da criatura), conferidos na ficha publicada.
- Consequência direta (Arquiteto, sem regra nova): na nota da Fraqueza das Artes, "vampiro com sol, prata e fogo; elemental de gelo com fogo; demônio com o sagrado; anjo com o profano" passa a "a múmia com o fogo, a luz e o sagrado; o vrock, um demônio, com a luz e o sagrado; o golem de gelo com o fogo", conferido nas fichas publicadas (nenhuma das três tem regeneração).
- Complemento 2 (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T4b. Arma abençoada e sagrado (17/11/2026, DECIDIDA; complemento da T4 e da T4a; RT-118)":
    - "Arma abençoada" (lista das fraquezas da regeneração) e "sagrado" (Elementos, Fraqueza das Artes) são tipos diferentes.
    - A arma abençoada é propriedade da arma, como prata e ferro frio. O golpe dela não é dano sagrado, salvo se a arma ou a Arte disser. O sagrado é elemento de dano (Arte ou efeito).
    - Nada muda nas sete fichas que têm os dois (diabo barbado, diabo chifrudo, diabo do fosso, diabrete, kyton, quasit, lêmure).
    - A diferença para a T4a: o maligno cobre arma, efeito, artefato ou magia; a arma abençoada é só arma.
- Pedido de aplicação do complemento 2 (prompt 015-regras): a RT-118 sai de PENDENTE AUTOR; uma frase curta perto da equivalência maligno/profano, na Regeneração e na Fraqueza das Artes, sem renomear termo.
- Muda: completa a D-326 e a D-341 (nenhuma das duas fica substituída: a D-326 continua a regra da regeneração, e a D-341 continua mantendo a Fraqueza das Artes onde a regeneração não tem o mesmo tipo).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T4 e T4a), `../tmp/ponte/para-arquiteto/lidas/012-regras.md` e `../tmp/ponte/para-arquiteto/lidas/014-regras.md` e `../tmp/ponte/para-arquiteto/lidas/015-regras.md`; RT-118; RT-113 de `../tmp/revisao-textos/contradicoes.md`; a lista das fichas em `../tmp/revisao-textos/bestiario/lista-bestiarista-t4-regeneracao.md` (trol, vampiro, planetar e solar).
- Estado: **a implementar**: o texto do livro e o `regras.json` no ramo `revisao-textos` (fase 3), que vão ao ar com o merge da revisão; as fichas pelo lote da Bestiarista (fase 4).

### D-378 · T5: descer a partir da Simpatia na Régua de Relação: o Neutro é uma trilha de três passos e a posição fica guardada [tags: relacoes-sociais, regua, neutro, simpatia, antipatia, e3, e4, a-004, d-027, rt-121, t5, rev-textos]
- Data: 2026-11-19
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T5. Descer a partir da Simpatia na Régua de Relação (19/11/2026, DECIDIDA; RT-121 da revisão de textos; toca as pendências E3 e E4)":
    - O Neutro é uma trilha de três passos, e a posição fica guardada. Quem desce um passo a partir de +1 (Simpatia) fica Neutro, mas a um passo de voltar à Simpatia.
    - Abaixo do centro, cada nível é um passo, como o exemplo do Nêmesis já publicou. O Neutro é desigual de propósito: três passos para subir, um para cair na Antipatia.
    - Nenhum número muda; entra uma frase no Cap. X (Relações Sociais, perto do "meio largo").
    - Não fecha a E3 (faixa neutra de 5 ou 3 posições, e para onde a relação decai).
- Pedido de aplicação (RT-121 de `../tmp/revisao-textos/contradicoes.md`, opção 1 da Leitora-novata): uma frase em `src/content/chapters/relacoes-sociais.md`, depois de "Depois de romper o Neutro, cada nível seguinte é só um passo", dizendo que o Neutro é desigual (três passos para subir do centro à Simpatia, um só para cair na Antipatia) e que a posição fica guardada.
- Toca:
  - A-004 (2026-09-20, no ar): "Nível N tira N dos 3 passos que separam do Neutro; com 3 ou mais, rompe de cara em +1 Simpatia." A T5 só complementa: confirma os três passos na subida e diz o que acontece na descida. Nenhum número da A-004 muda.
  - D-027 (2026-10-03, no ar): os traços do Antecedente descontam na régua pela metade, para baixo; "só o nível 6 chega a 3 passos". Trata só da subida; a T5 complementa e não mexe nele.
  - A-006 (2026-09-20, sem decisão do autor): lista "os três passos do Neutro (E3)" entre as perguntas que ficaram na mesa do humano. A T5 responde só a descida (a metade E4) e diz expressamente que não fecha a E3 (5 ou 3 posições, e o decaimento). A A-006 continua valendo como "E3 em aberto". Não é caso de "substituída".
  - Sem entrada própria no registro: a oração "abaixo do Neutro cada nível é um passo" (a rodada 85 a publicou e o `contradicoes.md` diz que "ninguém decidiu explicitamente"); a T5 é a primeira decisão do autor que a confirma.
  - Nota: a RT-121 cita a leitura simétrica da Veterana (`veterana-1c.md`, "+1 (Simpatia) → 0 (Neutro)"). A T5 escolhe a opção 1 e descarta a opção 3 (Neutro simétrico); nenhum registro tinha adotado a leitura simétrica, então nada fica "substituída".
- Muda: nada substituído. Complementa A-004, D-027 e A-006 (a E4 sai da mesa; a E3 fica).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T5); RT-121 de `../tmp/revisao-textos/contradicoes.md`; `docs/pendencias/E-social-mental-antecedentes.md` (E3, E4).
- Estado: aplicada no ramo `revisao-textos` (`5cbca68e`, RT-121, PROCEDE da Revisora); no ar após o merge do ramo.

### D-379 · T6: contra quem vale o dano de Luz: a metade contra quem não tem fraqueza a luz, o inteiro mais a Fraqueza das Artes contra quem tem [tags: artes, luz, dano, fraqueza, fraqueza-das-artes, metade, julgamento, aura, aurora, arma-elemental, d-329, d-341, d-377, rt-123, t6, rev-textos]
- Data: 2026-11-19
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T6. Contra quem vale o dano de Luz (19/11/2026, DECIDIDA; RT-123 da revisão de textos)":
    - Contra quem não tem fraqueza a luz, o dano de Luz vale a metade.
    - Contra quem tem fraqueza a luz, vale o dano inteiro, mais o efeito da fraqueza (Fraqueza das Artes), salvo quando a regeneração manda (T4).
    - As descrições ("fere o que teme a luz") passam a dizer isso; o "fere pouco" do Julgamento passa a ser essa metade.
    - Ordem e arredondamento: seguir o que o livro já usa para cortar dano à metade (resistência que depende da arma, R50: metade do dano que passa da Absorção). Se o livro não disser como arredondar, volta como pergunta.
- Pedido de aplicação (RT-123 de `../tmp/revisao-textos/contradicoes.md`): as descrições "fere o que teme a luz" do sabor da Luz (Arma Elemental, Aura, Aurora e as que o levantamento achar) passam a dizer que a Luz fere todos e que só quem a teme leva o dano inteiro; o "fere pouco" do Julgamento vira essa metade; a linha de dano da ficha não muda; a regra geral entra nas Regras das Artes (`regras.json`), junto da frase "O dano de Fogo, Raio, Luz e Sombra só a Centelha de quem recebe absorve".
- Toca:
  - D-329 (R50, 2026-11-05, no ar): "A resistência corta o dano à metade, depois da Absorção". É o molde que a T6 manda seguir para a ordem e o arredondamento. A T6 complementa e não substitui.
  - D-341 (P6, 2026-11-05, no ar): "a fraqueza das Artes (ignora a Absorção e agrava) continua existindo". A T6 usa essa fraqueza como o "efeito da fraqueza" do dano inteiro. Complementa.
  - D-377 (T4, 2026-11-17): quando o mesmo tipo é fraqueza da regeneração e Fraqueza das Artes, vale a regeneração. A T6 cita a T4 na ressalva ("salvo quando a regeneração manda"). Complementa.
  - C-008 (2026-09-26, no ar não conferido): incorpóreos, "Fraquezas a luz e sagrado continuam". A T6 não mexe; só define o que "fraqueza a luz" faz diante do dano de Luz. Complementa.
  - C-041 (2026-09-28): "Fantasma e Sombra: o dano é fenômeno (armadura não absorve, só a Centelha)". Respondido pelo autor na D-383 (T9, RT-134.1): a metade da Luz vem ANTES da Absorção natural (a Centelha), pela ordem de toda resistência (`regras.json`, `arcano.fraquezas.resistencia`); o "R50: metade do dano que passa da Absorção" da T6 falava da Absorção da armadura.
  - D-324 (R45, 2026-11-05): golens, "o dano de elemento segue a resistência e a Absorção". Respondido pelo autor na D-383 (T9, RT-134.2): a metade da Luz se soma a uma resistência à Luz (leva um quarto); vale só para a Luz.
  - D-367 e D-369 (G5, G7): a "luz do sol" é tipo da lista fechada de fraquezas da REGENERAÇÃO (vampiro). A fraqueza `luz` da T6 é a de Elementos (`elementos.fraquezas`). Nota: são dois termos de dois campos, e a T6 fala só do segundo. A D-377 já usa "a luz" como exemplo da múmia, em Elementos.
- Muda: nada substituído. Complementa D-329, D-341, D-377 e C-008; a ordem da metade, a soma com resistência à Luz e o Projétil Conjurado de Luz são complementados pela D-383. Fecha a RT-123 (sai de PENDENTE AUTOR).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T6); RT-123 de `../tmp/revisao-textos/contradicoes.md`.
- Estado: aplicada no ramo `revisao-textos` (`87da2bc8`, `2df60bf4`, `85d6304d`, `aadbd187`, `0c072c23`, `f199ce2a`; RT-123, PROCEDE da Revisora); a ordem, a soma e o Projétil da D-383 também (shas na D-383); no ar após o merge do ramo.

### D-380 · T7: Efeitos de custo 0: o defeito é de parâmetro, não de fórmula; o nível do Efeito entra no custo (leitura do coordenador do "manter o custo na soma de Mana"); os seis Efeitos recebem parâmetros e os outros 26 vão para a lista de recalibração (T7a e os seis, por delegação de 23/11) [tags: artes, efeitos, custo, mana, nivel-do-efeito, parametros, parar, oraculo, convocar, refazer-o-corpo, instante, transferir-dor, recalibracao, rt-124, rt-056, t7, t7a, rev-textos]
- Data: 2026-11-19 (a decisão e o custo); 2026-11-23 (o resto, por delegação)
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T7. Efeitos de custo 0: o defeito é de parâmetro, não de fórmula (19/11/2026, DECIDIDA; o resto por delegação em 23/11/2026; RT-124 e RT-056 da revisão de textos)":
    - Resposta do autor: "esses Efeitos Especiais estão sem um ou mais Parâmetros corretos. Parar, por exemplo, está com duração 'alguns ticks', isso não é um Parâmetro. Mesma coisa com Oráculo, etc. O certo é entender o Efeito e colocar parâmetros condizentes."
    - Não entra piso. O que se corrige é o Efeito, com parâmetros que meçam o que ele faz.
    - Custo (autor, 19/11/2026, 14:49): "Vamos manter o custo do efeito na soma de Mana para conjurar o efeito." (Leitura do coordenador, não palavra do autor:) o nível do Efeito entra na soma, como o motor do Grid já faz (custo = nível do Efeito + soma dos parâmetros, menos a Centelha). Fecha a RT-056 contra a escolha do Arquiteto: saem do livro as frases "o nível do Efeito não entra" (regras.json arcano.efeitos.custo e os três exemplos, efeitos.astro, verbete Mana do glossário).
    - Diretriz para o Parar (exemplo do autor, julgamento caso a caso, não regra fixa): uma Duração, uma Área e um modificador de desaceleração, que diz o quanto desaceleram as criaturas dentro da área, menos quem conjura.
    - Correção dos seis da RT-124 (Oráculo, Parar, Convocar, Refazer o Corpo, Instante, Transferir Dor): depois das 18h de 19/11/2026, a pedido do autor.
    - Lista dos 26 Efeitos com parâmetro do catálogo fixo e não pago: mostrada ao autor em 19/11/2026; o que fazer com eles (T7a) segue em aberto.
    - Delegação (autor, 23/11/2026, 18:26): "faça tudo de maneira recomendada". O que segue é a recomendada do coordenador; o autor lê no registro, no fim.
    - T7-1, Parar (opção 1): só para, sem modificador de desaceleração. Área pelo molde Explosão, nascida onde quem conjura está e parada ali; Duração na régua breve até o grau 3 (24 Ticks); quem conjura fica fora do tempo; o texto do toque e "o corpo cobra depois" ficam. O meio-termo continua sendo da Bolha Temporal.
    - T7a (opção 1): agora, só os seis. Os outros 26 vão para uma lista própria de recalibração dos Efeitos, separando defeito de escolha de desenho, para depois das regras soltas, como a das Proezas.
    - Oráculo: ganha "Distância no tempo", pela régua da Duração longa (grau 1 = 10 minutos ... grau 6 = 1 mês); o texto diz até onde a pergunta alcança.
    - Instante: RT-127 opção 1 (Alcance fixo "em você e em quem estiver ao seu lado", como o Manto Alheio; Alvos conta quantos). O dobro da repetição vale sobre o total, antes do desconto da Centelha.
    - Convocar: Alvos vira escolhível (quantos objetos) e ganha Volume escolhível pela régua da matéria (até que tamanho). "Qualquer distância" fica fixo: é o que o nível 5 paga.
    - Refazer o Corpo e Transferir Dor: a Cura vira escolhível pela régua da Cura (arcano.cura.graus), a 2 de Mana por grau, como a RT-126 faz com a Cura Guardada. Refazer o Corpo: Alvos escolhível. O que só eles fazem (recompor membro; o dano passar para quem conjura) é o que o nível paga.
- Pedido de aplicação (RT-124 e RT-056 de `../tmp/revisao-textos/contradicoes.md`): (1) o custo: `src/pages/artes/efeitos.astro` e o verbete Mana de `src/data/glossario.json` passam a "nível do Efeito mais a soma dos níveis dos parâmetros escolhidos, com o desconto da Centelha por cima"; `regras.json` (`arcano.efeitos.custo`, `arcano.nota` e os três exemplos) volta ao nível do Efeito na soma e as contas se refazem; nada no Grid. (2) os seis Efeitos em `efeitos.json` ganham os parâmetros acima. (3) a lista de recalibração dos 26 se abre em arquivo próprio.
- Toca:
  - Nenhuma decisão do registro tratava do custo de conjurar: a RT-056 era "SEM DECISÃO ANTERIOR", escolha do Arquiteto em 15/11/2026 ("sem o nível do Efeito"), que a T7 reverte. Essa escolha nunca foi entrada de `decisoes.md` (buscado "nível do Efeito", "custo de conjurar", "soma de Mana", "Mana para conjurar", "custo do efeito"), então nenhuma D-xxx fica "substituída". O que a T7 desfaz são os commits `72cf0dfc` e `afa072d1`, que aplicaram a escolha do Arquiteto.
  - D-054 (2026-10-04, em vigor): o Grid fica congelado; o livro manda; divergências vão para `docs/pendencias/N-grid-pendencias.md`. O custo da T7 é o que o motor do Grid já calcula (`custoDe`, `base = efeito.nivel`), então a regra de custo não mexe no Grid. Conferido em 24/11/2026: `f199ce2a` registra a N24 (os parâmetros novos dos seis Efeitos) nas pendências do Grid; `gen-grid-artes --check` passa e o bloco `grid` não mudou.
  - D-373 (T1, 2026-11-15): a Velocidade da Arte do personagem conta o maior grau investido entre os Parâmetros do Efeito. Respondido pelo autor na D-383 (T9, RT-134.4): a Distância no tempo do Oráculo conta para a Velocidade como qualquer parâmetro, sem exceção. Complementa, sem contradição.
  - D-359 (A35, 2026-11-06): Bolha Temporal e Passo Lento valem pelo próprio texto. A T7-1 diz que "o meio-termo continua sendo da Bolha Temporal". Complementa.
  - D-061 (2026-10-04, em vigor): a Bola de Fogo e outros Efeitos "ficam para a recalibração das Artes". A T7a abre uma lista própria de recalibração dos Efeitos para os 26; complementa a D-061 (mesma ideia, escopo novo) e segue o mesmo molde da D-358 (a recalibração das Proezas entra depois das regras soltas).
  - D-358 (F2, 2026-11-06, adiada): a recalibração das Proezas entra depois das regras soltas. A T7a pede o mesmo tempo para os 26 Efeitos ("como a das Proezas"). Complementa.
  - D-014, D-018 e D-046 (régua de Duração): as réguas citadas pela T7 existem em `regras.json`: `arcano.improviso.graus.duracaoBreve` (grau 3 = 24 Ticks), `duracaoLonga` (grau 1 = 10 minutos, grau 6 = 1 mês) e `arcano.cura.graus` (`custoPorNivel` = 2). Conferido em 23/11/2026; nada a corrigir.
  - Instante e Convocar: a RT-127 (Alcance do Instante) entra por esta decisão e pela D-381 (T8). O dobro do Instante "antes do desconto da Centelha" é número novo desta entrada.
- Muda: nada substituído. Reverte a escolha do Arquiteto da RT-056 (que não era entrada do registro). Complementa D-054, D-061, D-358, D-359 e D-373. O custo dos oito Efeitos redesenhados na Centelha mínima e o molde "cada uso extra custa 1 de Mana" das 20 fichas ficam decididos na D-383.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T7 e T7a); RT-124 e RT-056 de `../tmp/revisao-textos/contradicoes.md`; mensagens do autor de 19/11/2026 (14:49 e depois das 18h) e de 23/11/2026 (18:26).
- Estado: aplicada no ramo `revisao-textos` (`7216d33a`, `9711b3f4`, `2bfa7dd0` para o custo; `f9371e82` para os seis Efeitos, com a RT-126 e a RT-127; `f199ce2a` para as pendências do Grid; RT-056 e RT-124, PROCEDE da Revisora); no ar após o merge do ramo.

### D-381 · T8: a fila de perguntas da revisão pela recomendada: Arma Conjurada da Metamorfose, Cura Guardada, Instante e Aviso, Técnica ativa "contra a Defesa" e Sustentar (por delegação de 23/11) [tags: artes, metamorfose, arma-conjurada, cura-guardada, instante, aviso, tecnica, ativa, defesa, sustentar, acumulada, direta, d-069, d-358, d-342, rt-125, rt-126, rt-127, rt-128, rt-103, t8, rev-textos]
- Data: 2026-11-23 (por delegação do autor, 18:26: "faça tudo de maneira recomendada")
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T8. Fila de perguntas da revisão, pela recomendada (23/11/2026, DECIDIDA por delegação)":
    - Autor, 23/11/2026, 18:26: "faça tudo de maneira recomendada". Vale para o resto da fila; o autor lê no registro, no fim.
    - RT-125 (Arma Conjurada da Metamorfose), opção 1: uma frase só para a Metamorfose, "Na Metamorfose a arma é o seu corpo: não se entrega a outro e some quando a duração acaba".
    - RT-126 (Cura Guardada), opção 1: a Cura vira parâmetro escolhível pela régua da Cura, a 2 de Mana por grau, e a Cura Guardada só guarda.
    - RT-127 (Instante e Aviso), opção 1: Alcance fixo "em você e em quem estiver ao seu lado"; com o dobro do Instante antes do desconto (T7).
    - RT-128 (Técnica ativa "contra a Defesa"), opção (a), a da Veterana D2: Atributo do Caminho + Habilidade-âncora contra a Defesa escrita; a que não diz "contra" é estado ou capacidade, sai ao pagar a Energia, e em disputa vale o nível.
    - RT-103 (Sustentar), opção (a): vira Direta repetida a cada Tick, Vigor + Resistência contra a Dificuldade da fração de P; falhou, solta.
- Pedido de aplicação (RT-125, RT-126, RT-127, RT-128 e RT-103 de `../tmp/revisao-textos/contradicoes.md`, cada uma com a "Solução decidida (T8)" e a linha Trava): a frase da Metamorfose no Efeito Arma Conjurada; a Cura como parâmetro (régua `arcano.cura.graus`, 2 de Mana por grau) na Cura Guardada; o Alcance fixo no Instante e no Aviso; uma frase no "Como ler" de `src/pages/caminhos/index.astro` para a Técnica ativa; o Sustentar em `acoes-corpo-e-movimento.md` (Direta a cada Tick) e a frase de `acoes-e-sistema.md` que dava a ele dois números.
- Toca:
  - D-069 (2026-10-05, no ar): "o Efeito Arma Conjurada (efeitos.json:519) não muda" e as garras da Metamorfose contam como arma natural enquanto durarem. A RT-125 diz "D-069 fica". A T8 não muda o Efeito: acrescenta uma frase só para a Metamorfose. Complementa. Conferido em 24/11/2026: a D-069 diz que o Efeito "não muda", e não mudou. A frase entrou no `sabor` da Metamorfose dentro do Efeito Arma Conjurada (`979c00a0`); o texto comum do Efeito não mudou.
  - D-342 (P7, 2026-11-05, no ar): "Força + Atletismo contra a Defesa" para o Encontrão Relâmpago. A T8 (RT-128) generaliza o molde: Atributo do Caminho + Habilidade-âncora contra a Defesa escrita. Complementa; o Encontrão segue com a parada que já escreve.
  - D-358 (F2, adiada): a opção (c) da RT-128 era "fica para a recalibração (D-358)". O autor escolheu a (a), então a regra geral entra agora e a D-358 segue adiando só os números de cada Técnica. Complementa.
  - D-374 (T2, 2026-11-15): preço e leitura de Técnicas de nível maior. Nada a ver com a parada; sem choque.
  - D-380 (T7): a Cura de Refazer o Corpo e de Transferir Dor e o Instante usam as mesmas decisões da RT-126 e da RT-127. A D-380 e esta entrada se remetem uma à outra.
  - D-009 (+3 por nível da Arte de Cura) e D-062 (+1 por nível da Vida no Tratar): a T8 trata a Cura Guardada, outro Efeito. Sem choque, só vizinhança.
  - Sustentar (RT-103): nenhuma decisão do registro (buscado "Sustentar", "Acumulada", "Acúmulo"). D-012 (Arte dentro da Longa) e D-021 (Sustentado de Duração 1) tratam de Artes, não da ação Sustentar de Vigor + Resistência. Sem choque.
  - Conferido em 24/11/2026: `acoes-corpo-e-movimento.md:250` dá os dois números que a Direta pede (Vigor + Resistência contra a Dificuldade da fração de P; metade de P é Difícil).
- Muda: nada substituído. Complementa D-069, D-342 e D-358; remete à D-380. Fecha as RT-125, RT-126, RT-127, RT-128 e RT-103 (saem de PENDENTE AUTOR).
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T8); RT-125, RT-126, RT-127, RT-128 e RT-103 de `../tmp/revisao-textos/contradicoes.md`; mensagem do autor de 23/11/2026 (18:26).
- Estado: aplicada no ramo `revisao-textos` (RT-125 em `979c00a0`; RT-126 e RT-127 em `f9371e82`; RT-103 em `731757fc`; RT-128 em `cce1d2bf`; a cláusula "salvo a Técnica que escreve a própria jogada" no "Como ler" em `ac1f65b6` (24/11, prompt 022); PROCEDE da Revisora em cada um); no ar após o merge do ramo.

### D-382 · O corpo do grande wyrm vermelho: corpo de wyrm (sem asas, duas patas dianteiras, voa por magia), e a W1 tira o golpe de asas [tags: bestiario, criatura, dragao, wyrm, grande-wyrm-vermelho, asas, corpo, w1, imagens, rev-textos]
- Data: 2026-11-24
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "Corpo do grande wyrm vermelho (24/11/2026, DECIDIDA pelo autor na conversa das imagens; prompt 020-imagens)":
    - Tipos de corpo dracônico no Centelha: dragão, quatro patas e duas asas; wyvern, duas patas traseiras e duas asas (as asas são os membros dianteiros); wyrm, corpo longo de serpente como o dragão chinês, duas patas dianteiras e sem asas; drake, quatro patas e sem asas.
    - O grande wyrm vermelho (idade mais velha do dragão vermelho) tem corpo de WYRM: sem asas, duas patas dianteiras, e continua voando por magia, serpenteando no ar. Filhote, jovem, adulto e ancião do dragão vermelho seguem com quatro patas e asas.
    - Em aberto, para o autor: a linha Asas dos Ataques (o "golpe de asas" do multiataque do site) e "garras e asas de 28,5" em No jogo dependem de asas.
  - (Nota do Arquiteto, fora da citação: o ponto "em aberto" acima foi respondido pela W1, a seguir.)
  - "W1. O golpe de asas do grande wyrm vermelho (24/11/2026, DECIDIDA; complemento do "Corpo do grande wyrm vermelho")":
    - Resposta do autor: "Recomendada" (pergunta do relatório do 020-imagens, trazida pelo coordenador).
    - Sai o golpe de asas: a linha Asas dos Ataques e o "e asas" do No jogo. O multiataque fica garra, garra, mordida e cauda.
    - A linha da Cauda deixa a "cauda grossa que varre com o peso" e passa a falar do corpo de serpente que fustiga; o número não muda.
    - Conferir se o desafio da ficha continua na faixa dela sem o golpe. Se cair abaixo, vale a opção 2 em vez desta: golpe de corpo (a serpente fustiga com o corpo), Média, com a mesma jogada do golpe de asas.
- Aplicação (Arquiteto, 24/11/2026): na ficha do editor (`tmp\arquiteto\bestiario\fichas-v3\grande-wyrm-vermelho.md`, `editor\fichas-dados.json` e `editor\fichas-editor.html`), pelo método do corpo de serpente do linnorm do gelo (diâmetro pela massa, área = comprimento × diâmetro × 0,75, enrolado × 0,36). A ficha não tem campo de desafio, e o dragão vermelho ancião, abaixo dele, também não tem golpe de asas na tabela; o wyrm segue acima dele em Força (16 contra 14), PV (110 contra 95) e sopro (61,5 contra 49,0), então vale a opção 1 da W1 e a opção 2 (golpe de corpo) não entrou. A cópia da Bestiarista recebe o corpo novo e esta decisão no próximo lote dela. A imagem com asas fica para a conversa das imagens.
- Toca: nenhuma decisão do registro tratava do corpo do wyrm (buscado "wyrm", "wyvern", "asas"; conferir de novo na hora do commit). A fonte dos tipos de corpo dracônico é só esta decisão.
- Muda: nada substituído. A D-054 (Grid) não é tocada: o corpo e a ficha são do bestiário, não do Grid.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (seções "Corpo do grande wyrm vermelho" e W1); relatório do 020-imagens e prompt 021 do coordenador.
- Estado: aplicada na ficha do editor do Arquiteto (24/11/2026), fora do ramo `revisao-textos` e fora do site; a cópia da Bestiarista no próximo lote dela.

### D-383 · T9: as seis respostas da RT-134: a metade da Luz antes da Absorção, a soma com resistência à Luz, o Projétil de Luz que fere, a Distância no tempo que conta, o custo dos oito Efeitos mantido, o uso extra calculado [tags: artes, luz, dano, resistencia, absorcao, projetil-conjurado, oraculo, velocidade, custo, mana, uso-extra, bestiario, d-373, d-329, d-324, rt-134, rt-123, rt-124, t9, rev-textos]
- Data: 2026-11-24
- Decisão (autor; `DECISOES-AUTOR.md`, copiada como está):
  - "T9. RT-134, as perguntas que a aplicação de T5 a T8 deixou (24/11/2026, DECIDIDA)":
    - RT-134.5, custo dos Efeitos redesenhados na Centelha mínima: "Manter como está". Os custos dos oito (Parar, Oráculo, Instante, Convocar, Refazer o Corpo, Cura Guardada, Transferir Dor, Aviso) ficam como estão, por desenho. A recomendada também levava o caso da Centelha 0 (Mana máxima igual à Vontade) à recalibração; o autor respondeu "manter como está", então nada vai à recalibração por esta pergunta.
    - RT-134.1, ordem da metade da Luz: "Recomendado". A metade da Luz é uma resistência como as outras e segue a ordem do livro (regras.json arcano.fraquezas.resistencia): primeiro a armadura (que não absorve Luz), depois a metade, e só então a Absorção natural, que para a Luz é a Centelha. Com dano 10 e Centelha 2: 10 ÷ 2 = 5, menos 2 = 3. Corrige a referência da T6 ("R50: metade do dano que passa da Absorção"), em que a Absorção era a da armadura. Nenhuma outra resistência muda.
    - RT-134.2, a metade da Luz e uma resistência à Luz: "Soma" (contra a recomendada, que era não somar). Quem tem resistência à Luz leva um quarto: as duas metades se somam (armadura, depois as duas metades, depois a Centelha; com arredondamento para cima, dá o mesmo que um quarto arredondado para cima). Hoje nenhuma das 324 criaturas tem resistência à Luz, então nenhuma ficha muda.
    - RT-134.3, Projétil Conjurado de Luz: "Recomendado". O projétil de Luz fere como toda Luz (T6): metade em quem não a teme; dano inteiro mais a Fraqueza em quem teme. Quem quer só marcar compra o projétil com Dano no grau 0 ("nenhum dano"). A Sombra continua "não fere"; a nota do Dano passa a falar só da Sombra, e o sabor da Luz deixa o "atravessa sem ferir".
    - RT-134.4, Distância no tempo do Oráculo na Velocidade: "Recomendada". Conta como qualquer parâmetro, pela D-373 (o maior grau investido entre os Parâmetros do Efeito); nenhuma exceção.
    - RT-134.6, o "cada uso extra custa 1 de Mana" das 20 fichas de criatura: "Opção 2" (contra a recomendada, que era manter o molde). O custo do uso extra passa a ser calculado pela regra da T7 (nível do Efeito + parâmetros, menos a Centelha da criatura), em lote próprio da Bestiarista. Aviso dado ao autor antes da escolha: nas criaturas de Centelha alta o uso extra pode sair de graça.
    - RT-134 fechada: as seis respondidas em 24/11/2026.
- Pedido de aplicação (prompts 023 a 028 do coordenador, 24/11/2026): o custo dos oito Efeitos não muda (023); a ordem e a soma da Luz entram no `regras.json` e nas Regras das Artes, uma frase só para a Luz, sem regra geral de soma (024 e 025); o Projétil Conjurado de Luz em `efeitos.json` (026); a Distância no tempo do Oráculo conta sem frase nova, salvo se o texto der a entender o contrário (027); o método e a lista do uso extra calculado vão à Bestiarista, em lote próprio (028).
- Toca:
  - D-329 (R50, 2026-11-05): "A resistência corta o dano à metade, depois da Absorção". A T9 diz que a "Absorção" ali é a da armadura e que a metade da Luz segue a ordem do livro; a D-329 e a D-379 (T6) ficam complementadas, não substituídas.
  - D-379 (T6): a ordem e o arredondamento, a metade contra quem não tem fraqueza, o inteiro mais a Fraqueza das Artes contra quem tem (inalterado). Complementa.
  - D-373 (T1): a Distância no tempo do Oráculo é um Parâmetro como os outros. Complementa a D-380.
  - D-380 (T7): custo dos oito Efeitos mantido por desenho; nada vai à recalibração por esta pergunta; os 26 Efeitos de parâmetro fixo seguem na lista (T7a).
  - D-324 (R45): golens; a soma vale só para a Luz, e a ficha do golem não muda.
  - D-054: o Grid segue congelado; se o Grid precisar de ajuste para a ordem da Luz ou para o Projétil de Luz, vai para `docs/pendencias/N-grid-pendencias.md`.
- Muda: nada substituído. Complementa D-329, D-373, D-379 e D-380. Fecha a RT-134 e responde as seis perguntas que a D-379 e a D-380 deixavam a conferir.
- Origem: `../tmp/bestiarista-fichas/estudo-regras/DECISOES-AUTOR.md` (T9); RT-134, RT-123 e RT-128 de `../tmp/revisao-textos/contradicoes.md`.
- Estado: aplicada no ramo `revisao-textos` nos itens que mexem no livro (ordem e soma da Luz, Projétil, cláusula do "Como ler"); ordem e soma da Luz em `eb931a6f` (regras.json), `78b4ce72` (Regras das Artes) e `612a549d` (N25 do Grid, só texto); Projétil Conjurado de Luz em `7f81388a` (efeitos.json) e `b8c0f052` (N25, só texto); a cláusula do "Como ler" (RT-128) em `ac1f65b6`; a trava lê os dois arquivos de estado em `07012b2b`; Oráculo conferido, nada a mudar; o item 6 é lote da Bestiarista; no ar após o merge do ramo.


### D-384 · Regra permanente: nunca cortar imagem; as do bestiário seguem todas a mesma proporção, 3:2 (D-376) [tags: imagens, proporcao, bestiario, corte, sync, carrossel, d-376, t16]
- Data: 2026-11-25
- Decisão (autor; `DECISOES-AUTOR.md`, T16, copiada como está): "Coloque como uma regra para que nós nunca cortemos nenhuma imagem, a não ser que eu peça explicitamente para fazer isso. As imagens do bestiário devem seguir sempre a mesma proporção para todas. Outras imagens do site podem ter proporções diferentes, mas ainda não chegamos nessa parte."
- Contexto: a proporção do bestiário é a 3:2 da D-376 (quadro do card em 3:2, imagens novas em 1536x1024). Valia para o quadro, mas nada impedia um script de cortar uma imagem para caber (a Curadora cortava a ninfa verde-mar do pântano, em pé, dizendo que o autor autorizara; ele não autorizou) nem um CSS de esconder a borda (`object-fit: cover`, zoom no :hover dentro de moldura com `overflow: hidden`).
- Aplicação (ramo `carrossel-bestiario`): (1) o `sync-bestiario-imagens.mjs` RECUSA a imagem fora de 3:2, com tolerância de 2%: lista a imagem, não a copia, a tira do índice gravado e não corta nem redimensiona para caber (teste com uma imagem em pé na fixture); (2) no CSS do bestiário, as miniaturas e a grade do carrossel passam de `cover` para `contain`, e o zoom do `:hover` do card sai (a moldura cortava a borda); (3) a Curadora e a Ilustradora já têm a regra, e a ninfa em pé sai do índice.
- Escopo: só o bestiário. As outras imagens do site podem ter outras proporções, e a regra de proporção delas fica para quando o autor chegar nessa parte; a de nunca cortar vale para todas, salvo pedido explícito.
- Estado: aplicada no ramo `carrossel-bestiario`; no ar com o merge dele.
### D-385 · T24: Antecedente não custa XP, nenhum dos 14 [tags: antecedentes, xp, custo, mestre, d-087, d-332, t24]
- Data: 2026-11-26
- Decisão (autor; `DECISOES-AUTOR.md`, "T24. Antecedente não custa XP, nenhum dos 14 (26/11/2026, DECIDIDA)", consulta 032 item 4, prompt 088): "Não custa XP." Alcance: "Nenhum custa XP", os 14 Antecedentes, o Artefato incluído. O Mestre concede e ajusta o nível pela história e pela ficha (princípio do Mestre, D-087).
- Contexto: o capítulo e `regras.json` cobravam o Antecedente a ×3 por ponto (3·6·9·12·15·18, acumulado 63 no nível 6) e devolviam o XP como crédito quando a ficção o tirava; a Centelha era a única exceção "sem XP" do livro (D-332: só a Centelha inicial). Não há D anterior que crie o ×3; a origem era `Antecedentes.md` (raiz) e o capítulo.
- Aplicação (ramo `antecedentes-sem-xp`): `xp.antecedente` em `regras.json` vira `gratis`; os três "Amarra com" com crédito de XP (Artefato, Segredo, Dívida) dizem que o Mestre ajusta o nível; o capítulo de Antecedentes e a tabela de custos de `criacao-de-personagem.md` coerentes; a ficha sem o "× 3 por ponto" nem o crédito; teste `test-antecedente-gratis.mjs` no validate. Fichas de exemplo (D-059) sem mudança: gastaram 0 XP em Antecedentes.
- Substitui: o custo ×3 por ponto de Antecedente (capítulo VII, `regras.json` `xp.antecedente`), sem número de D a marcar. Complementa a D-332 (agora nenhum Antecedente custa XP, além da Centelha inicial). A A-003 (o Antecedente mexe no ponto de partida da régua) não é afetada.
- Efeito numa ficha salva: o gasto é recalculado a cada abertura (`recompute`), então o XP gasto cai pelo que havia em Antecedentes e o livre sobe na hora, sem migração e sem mexer nos níveis; ficha estourada por Antecedente deixa de estar.
- Fora do site: documentos de trabalho que ainda dizem o custo antigo estão na pendência E12.
- Estado: aplicada no ramo `antecedentes-sem-xp`; no ar com o merge dele.
### M-32 · Sem a Força, o Arco Composto rende como um Arco Longo (registro retroativo, achado na revisão 147) [tags: arco-composto, forca, forcaMin, calc, ficha]
- Data: 2026-09-15
- Decisão (texto completo em `docs/simulacao/caixa/jogador-novo-decisoes.md`, seção "M-32"): abaixo de Força 4, o Arco Composto soma `Força×1` e parte de `+0`, os números do Arco Longo; a arma não fica proibida, fica "um arco comum caro". O campo é `forcaMin: 4` em `armas.json`, lido por `calc.ts` (`comRequisitoDeForca`), `ficha-engine.ts` e `combate-resumo.ts`.
- Origem: decisão do autor de 15/09/2026 (jogador-novo)
- Estado: no ar. **Convive com a D-075**: a "Força mínima" da D-075 (Força máxima do arco − 3, só em arco com Força máxima definida) é outra regra, sobre armar o arco; o `forcaMin: 4` do Composto NÃO é essa Força mínima e não se remove por causa dela (revisão 147, ponto 6). Frase sugerida para o texto da rodada 2: "O Arco Composto só rende o dobro da Força, e o bônus de +2, com Força 4 ou mais; com menos, rende como um Arco Longo. Isso não é a Força mínima dos arcos reforçados, que é uma regra à parte."
