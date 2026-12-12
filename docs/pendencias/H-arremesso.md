# H. Arremesso

Frente aberta em **2026-08-10** e até agora sem linha neste mapa. Três documentos:
`Arremesso_Fatos.md` é o levantamento do que se mediu no mundo real, `Arremesso.md` é a regra que
está no ar, e `Arremesso_Regra.md` é a **proposta nova**, em três regimes. A bancada
`arremesso-bench.html` compara as duas com gráfico.

- [x] **H1 · [FEITO, achado na auditoria de memória de 08/09] A regra nova foi adotada.**
  `src/data/regras.json` hoje tem `arremessoApice: 0.1` e `arremessoTeto: 0.25` (P ÷ 4), batendo com
  o que este item propunha. A curva do meio ficou como `Alcance = 7 × FAA^0,7 ÷ peso^0,4`
  (`arremessoConst`, `arremessoExpFaa`, `arremessoExpMassa`), uma calibração de dois expoentes em
  vez da raiz quadrada de expoente único escrita aqui (`2 × FAA ÷ √massa`); parece um refino
  posterior da mesma família de ajuste (`45,9 × massa^−0,488`), não uma regra diferente, mas ninguém
  atualizou este texto quando calibrou. **Conferir com o humano se o expoente 0,7/0,4 foi decisão
  consciente**, e então apagar a nota de "proposta" e deixar só o valor final.
- [x] **H2 · [FEITO] Portado.** Os campos antigos (`arremessoMassaBraco`, `arremessoParedeExp`,
  `arremessoR0`) não existem mais em `regras.json` (conferido em 08/09): só sobrou a régua nova.
- [x] **H3 · [DECIDIDO 2026-12-04 (T117 e T144, D-478: o quadro de uma mão ou duas, P/8 e a metade da Máxima com as duas mãos)] Os quatro assuntos que a proposta levanta e não fecha** (§7). **Funda e
  ferramentas que estendem o braço**: medido +30% a +70% na funda, +58% na correia grega, +81% no
  cabo do martelo, e a funda existe como arma do jogo sem número próprio (proposta: ×1,5, ao lado
  do fator de forma). **A energia que chega**: uma pedrinha de 2 g voa 94 m e entrega 2 J, que não
  machuca ninguém, e o corte da ponta leve é energia e não distância. **Limite de pegada**: acima
  de uns 13 cm de diâmetro não sai de uma mão. **Duas mãos**: no objeto leve saem 75% da velocidade
  de uma mão, no pesado empata, ou seja, é penalidade no leve e é a única opção no pesado.
  - **Nota de 10/10/2026: a D-074 responde a parte da Funda e das ferramentas que estendem o braço** (Funda
    ×2 na Máxima final; atlatl como item extra só com a azagaia, ×2 na Máxima, +1× Força no dano, +2 no
    Preparo). A energia que chega, o limite de pegada e as duas mãos seguem como estão aqui.
- [ ] **H4 · [ADIADO] [DECIDIR] O degrau de baixo do fator de forma: ÷2 ou ÷3?** Ressalva já medida na §3 da
  proposta. Pela densidade seccional, um baralho de cartas e uma bola de beisebol pesam quase o
  mesmo e o baralho chega a **22% do alcance**, não aos 50% que o ÷2 promete. Fica em ÷2 por
  simplicidade; se incomodar em mesa, o conserto é uma tecla.
  **Adiado na rodada 96 (23/09/2026), por proposta do humano:** refinamento que ninguém sentiu falta em mesa; o próprio item diz que o conserto é uma tecla, se incomodar.
- [x] **~~H5 · [FAZER] O Arco de Guerra não existe no catálogo.~~ FECHADA em 12/12/2026 (D-565):** O Arco de Guerra não existe no site: a D-075 fixou os três arcos (Curto, Longo e Composto) e `armas.json` não tem outro. A linha só sobrevive em `Arremesso.md` (tabela de Força e alcance dos arcos), documento de trabalho anterior à D-075, que não é livro e não foi editado.
  Histórico: Levantado em 24/09/2026, na
  revisão econômica (achado do Comerciante). A tabela de Força e alcance dos arcos em
  `Arremesso.md:251-256` tem a linha "Arco de Guerra" (Força 6, livre 100 m), e o `armas.json` não
  tem essa arma. Decidir se ela entra no catálogo ou sai do texto.
- [x] **H6 · [CONSERTAR] O teto de Força do Arco Curto diverge.** Levantado em 24/09/2026, na
  revisão econômica (achado do Comerciante). `Arremesso.md:253` dá ao Arco Curto Força 2; o
  `armas.json` (`arco-curto`) dá `forcaCap` 3 (`armas.json:470`) e a descrição diz "Soma Força até +3"
  (`armas.json:452`). A mesma linha da tabela dá o alcance livre (40 m), então a correção tem de dizer
  qual dos dois números esse alcance usa.
  - **Nota de 10/10/2026: respondida pela D-075.** Só o Arco Curto tem Força máxima padrão, e ela é 3 (como o
    `armas.json`); a Efetiva do Curto passa a ser 30 m, por arma (D-072), e a Máxima sai da tabela por Força no
    arco. O H5 (Arco de Guerra) segue aberto.
  Fechado em 26/11/2026 (varredura): D-075 "Só o Arco Curto tem Força máxima padrão (3)"; `armas.json:638` `forcaCap: 3`; `armas-e-armaduras.md:18,138` "Soma Força até 3"; Efetiva do Curto 30 m (`:46`). A linha velha (Força 2, 40 m) está em `Arremesso.md:253`, que o H5 já manda marcar
- [ ] **H7 · [DECIDIR] [GRID-CÓDIGO] [FRENTE RUST: código do harness de calibração (`scripts/sim`), não do Grid; vai com a frente Rust, T53 e D-423] A bancada de calibração não modela alcance.** Achado pela Executora em
  27/09/2026, ao decidir NÃO rodar a alavanca "Arremesso contra Atirador" do item 6c do despacho
  da Regra do Quase-Acerto. `scripts/sim/motor.mjs`/`cena.mjs` (o harness) e `decisaoAutomatica`
  não modelam alcance nem posição além da distância inicial fixa da cena (as peças sempre nascem
  adjacentes); a penalidade por faixa de distância é só EXIBIDA na mesa (`faixaNaFolha`,
  `grid.astro`, comentário "MOSTRA E NÃO APLICA"), o mestre soma à mão. Rodar um duelo
  Arremesso × Atirador na cena adjacente de hoje mediria o mesmo duelo corpo a corpo com nomes
  diferentes de arma, não a identidade tática dos dois (que é operar a distância). Decidir se vale
  a pena modelar alcance no harness antes de comparar essas duas Habilidades.

---

