# MAPA · o que existe na raiz do repositório

Os arquivos de regra ficam em `src/data/` e os capítulos que os descrevem em
`src/content/chapters/`. Na raiz, o mapa identifica o material de trabalho e o
material histórico que o projeto guarda.

- **RÉGUA + TRABALHO** · regras, capítulos, motor e páginas dentro de `src/`.
- **TRABALHO** · instrução, código, bancada ou documento mantido para uso.
- **RESTO** · rascunho, relatório ou bancada histórica. Confira as citações
  e o motivo da classificação antes de propor arquivamento.

## Entradas versionadas

A tabela usa `git ls-files` para listar os arquivos e as pastas da raiz. A
coluna de consumidores conta arquivos versionados que citam o nome
literalmente e mostra até três exemplos. Para pastas, a busca inclui a
barra final. O próprio mapa, o arquivo procurado e os arquivos internos à
pasta procurada ficam fora da busca.

Para classificar uma entrada nova, acrescente sua linha entre as marcas
`mapa:inicio` e `mapa:fim`, com caminho, categoria, motivo e `0` na última
coluna. Rode `node scripts/mapa.mjs` para preencher a coluna e ordenar a
tabela. `node scripts/mapa.mjs --check` confere a classificação e o gerado.
Em ambientes que fornecem o Git pela linha de comando, use
`git ls-files -z | node scripts/mapa.mjs --stdin` e acrescente `--check`
para conferir.

<!-- mapa:inicio -->
| caminho | categoria | por quê | consumidores |
|---|---|---|---|
| `src/` | RÉGUA + TRABALHO | a régua mora dentro (`data/*.json`, `content/chapters/`); o motor e as páginas também (`lib/`, `pages/`, `components/`) | 587 (`.claude/commands/arquiteto.md`, `.claude/skills/run-centelha-rpg/SKILL.md`, `Acoes_Sistema.md`) |
| `.claude/` | TRABALHO | Configuração de sessões, comandos e ganchos do projeto. | 35 (`Auditoria_Memoria/RELATORIO.md`, `Auditoria_Tecnica.md`, `CLAUDE.md`) |
| `.env.example` | TRABALHO | Modelo das variáveis de ambiente. | 2 (`src/lib/supabase.ts`, `supabase/README.md`) |
| `.gitattributes` | TRABALHO | Atributos do Git, incluindo o fim de linha LF. | 5 (`CLAUDE.md`, `docs/simulacao/CLAUDE-detalhe.md`, `docs/simulacao/caixa/06-revisora.md`) |
| `.github/` | TRABALHO | Fluxos de validação e publicação. | 28 (`Auditoria_Tecnica.md`, `Migracao_Dominio.md`, `README.md`) |
| `.gitignore` | TRABALHO | Arquivos e saídas locais que ficam fora do inventário versionado. | 49 (`.github/workflows/validate.yml`, `_shots/README.md`, `docs/decisoes-partes/decisoes.md`) |
| `.vscode/` | TRABALHO | configuração do editor | 1 (`docs/simulacao/caixa/levantamento-pastas.md`) |
| `Acoes_Catalogo.md` | TRABALHO | Catálogo de trabalho das ações fora do combate. | 8 (`Acoes_Sistema.md`, `Acoes_Texto.md`, `Combate_Referencias.md`) |
| `Acoes_Sistema.md` | TRABALHO | Documento de trabalho da mecânica das ações fora do combate. | 36 (`Acoes_Catalogo.md`, `Acoes_Texto.md`, `Combate_Referencias.md`) |
| `Acoes_Texto.md` | TRABALHO | Documento de texto e referência das ações fora do combate. | 4 (`Acoes_Catalogo.md`, `Acoes_Sistema.md`, `docs/calibracao/discussao/inventario-limites.md`) |
| `Antecedentes.md` | TRABALHO | Documento de trabalho dos 14 Antecedentes, sem custo de XP. | 11 (`Acoes_Catalogo.md`, `Acoes_Sistema.md`, `Reescala.md`) |
| `Arcano_revisao.md` | TRABALHO | Revisão do Arcano usada como referência para dados e código. | 11 (`Acoes_Sistema.md`, `Combate_Tempo.md`, `Trilhas_Feiticaria.md`) |
| `Arremesso.md` | TRABALHO | Proposta que serviu à regra de arremesso. | 17 (`Acoes_Sistema.md`, `Combate_Tempo.md`, `Grid_Automacao.md`) |
| `Arremesso_Fatos.md` | TRABALHO | Referência factual que acompanha `Arremesso.md`. | 3 (`Arremesso_Regra.md`, `arremesso-bench.html`, `docs/pendencias/H-arremesso.md`) |
| `Arremesso_Regra.md` | TRABALHO | Rascunho da regra de arremesso, usado na bancada. | 3 (`arremesso-bench.html`, `docs/pendencias/H-arremesso.md`, `docs/simulacao/caixa/lista-unica-decisoes.md`) |
| `Ataques_Mentais.md` | TRABALHO | Documento de trabalho dos ataques mentais. | 6 (`Acoes_Catalogo.md`, `Acoes_Sistema.md`, `Arcano_revisao.md`) |
| `Auditoria_Tecnica.md` | TRABALHO | Registro da auditoria técnica e referência da migração 26. | 36 (`Auditoria_Memoria/RELATORIO.md`, `Migracao_Astro7.md`, `docs/pendencias/J-infraestrutura.md`) |
| `Bestiario_Centelha.md` | TRABALHO | Documento de trabalho do Bestiário, usado na reescala. | 4 (`Reescala.md`, `docs/pendencias/B-bestiario.md`, `docs/simulacao/caixa/b14-executora.md`) |
| `CLAUDE.md` | TRABALHO | as regras de convívio do repositório; instrução ativa | 92 (`.claude/commands/arquiteto.md`, `.claude/commands/cartografo.md`, `.claude/commands/comerciante.md`) |
| `Combate_Referencias.md` | TRABALHO | Levantamento de 28/08/2026 que acompanha `Grid_melhorias.md` e `Grid_Automacao.md`. | 1 (`docs/simulacao/00-diagnostico.md`) |
| `Combate_Simultaneo.md` | TRABALHO | Proposta de combate simultâneo. Para o desenho da simulação, prevalece `docs/simulacao/02-projeto-harness.md`. | 9 (`Combate_Referencias.md`, `docs/pendencias/L-simulacao-simultaneo.md`, `docs/simulacao/00-diagnostico.md`) |
| `Combate_Social.md` | TRABALHO | Documento de trabalho do combate social. | 10 (`Acoes_Catalogo.md`, `Acoes_Sistema.md`, `Qual_Sistema.md`) |
| `Combate_Tempo.md` | TRABALHO | Documento de trabalho da linha do tempo do combate. | 24 (`Combate_Referencias.md`, `Combate_Simultaneo.md`, `Golpe_Tardio.md`) |
| `Dominio.md` | TRABALHO | Pesquisa e registro da escolha do domínio próprio. | 17 (`Grid_Mobile.md`, `Migracao_Astro7.md`, `Migracao_Dominio.md`) |
| `FRENESI.md` | TRABALHO | Registro do teste de Virtude e dos dois traços de fúria, Frenesi e Frenesi Contido. | 25 (`Pendencias.md`, `docs/decisoes-partes/A.md`, `docs/decisoes-partes/decisoes.md`) |
| `Golpe_Tardio.md` | TRABALHO | Documento de trabalho sobre o golpe tardio e o deslocamento. | 8 (`Combate_Referencias.md`, `Combate_Simultaneo.md`, `Combate_Tempo.md`) |
| `Grid_Automacao.md` | TRABALHO | Documento de trabalho da automação do Grid. | 8 (`Combate_Referencias.md`, `Combate_Tempo.md`, `Golpe_Tardio.md`) |
| `Grid_Mobile.md` | TRABALHO | Registro das sete fases do Grid em tela pequena. | 25 (`Grid_melhorias.md`, `docs/pendencias/I-mesa-tempo-real.md`, `docs/pendencias/L-simulacao-simultaneo.md`) |
| `Grid_melhorias.md` | TRABALHO | Registro da frente de comandos por voz. | 10 (`Combate_Referencias.md`, `Grid_Automacao.md`, `docs/pendencias/I-mesa-tempo-real.md`) |
| `Migracao_Astro7.md` | TRABALHO | Planejamento da migração do Astro. | 4 (`Dominio.md`, `Migracao_Dominio.md`, `astro.config.mjs`) |
| `Migracao_Dominio.md` | TRABALHO | Fases da migração para o domínio próprio. | 16 (`Dominio.md`, `Migracao_Astro7.md`, `docs/decisoes-partes/decisoes.md`) |
| `Pendencias.md` | TRABALHO | Índice das pendências do projeto. | 203 (`.claude/commands/arquiteto.md`, `Arcano_revisao.md`, `Auditoria_Memoria/RELATORIO.md`) |
| `Proezas_revisao.md` | TRABALHO | Referência da revisão das Proezas nos nove Atributos. | 10 (`docs/calibracao/09-inventario-calculos.md`, `docs/calibracao/discussao/centelha-dossie.md`, `docs/calibracao/discussao/proezas-completas.md`) |
| `Qual_Sistema.md` | TRABALHO | Fluxograma para localizar o subsistema de uma ação. | 0 |
| `README.md` | TRABALHO | como rodar, o fluxo dos dados, o que é `legacy/` | 48 (`.claude/commands/comerciante.md`, `.gitignore`, `Auditoria_Tecnica.md`) |
| `Reescala.md` | TRABALHO | Documento de trabalho da reescala. | 8 (`Bestiario_Centelha.md`, `Qual_Sistema.md`, `docs/decisoes-partes/decisoes.md`) |
| `Regua_Relacao.md` | TRABALHO | Régua de trabalho das Relações Sociais. | 20 (`Acoes_Catalogo.md`, `Acoes_Sistema.md`, `Combate_Social.md`) |
| `Relacoes.md` | TRABALHO | Documento de trabalho das Relações Sociais. | 4 (`Acoes_Catalogo.md`, `Acoes_Sistema.md`, `docs/decisoes-partes/decisoes.md`) |
| `Relatorio.md` | TRABALHO | Análise externa de 14 pontos de desenho do jogo, com recomendações ainda não absorvidas. | 3 (`docs/calibracao/14-levantamento-pesos.md`, `docs/pendencias/L-simulacao-simultaneo.md`, `docs/simulacao/caixa/110-revisora.md`) |
| `Trilhas_Feiticaria.md` | TRABALHO | Mapa de trabalho das Trilhas de Feitiçaria. | 10 (`Acoes_Catalogo.md`, `Acoes_Sistema.md`, `REVISAR.md`) |
| `_shots/` | TRABALHO | Instruções para regenerar as capturas de tela. | 20 (`.claude/skills/run-centelha-rpg/SKILL.md`, `.claude/skills/run-centelha-rpg/driver.mjs`, `.gitignore`) |
| `arremesso-bench.html` | TRABALHO | Bancada do arremesso. | 1 (`docs/pendencias/H-arremesso.md`) |
| `astro.bancada.mjs` | TRABALHO | Configuração do Astro para a bancada. | 38 (`.gitignore`, `Grid_Mobile.md`, `Migracao_Dominio.md`) |
| `astro.config.mjs` | TRABALHO | Configuração do site em Astro. | 19 (`Auditoria_Tecnica.md`, `Dominio.md`, `Migracao_Astro7.md`) |
| `combate-tempo-bench.html` | TRABALHO | Bancada gerada da linha do tempo do combate. | 32 (`Combate_Tempo.md`, `docs/decisoes-partes/decisoes.md`, `docs/decisoes-partes/plano-reescrita-armas-distancia.md`) |
| `conversao-monstros.html` | TRABALHO | Bancada histórica da conversão de monstros. A fonte atual está em `src/data/bestiario`. | 20 (`Bestiario_Centelha.md`, `REVISAR.md`, `Reescala.md`) |
| `docs/` | TRABALHO | Documentação de trabalho, registro de decisões e pendências. | 86 (`.claude/commands/arquiteto.md`, `.claude/commands/cartografo.md`, `.claude/commands/comerciante.md`) |
| `lore/` | TRABALHO | Documentos de mundo, criaturas e mapas. | 121 (`.claude/commands/cartografo.md`, `.claude/commands/comerciante.md`, `.claude/skills/mapa-mundo/SKILL.md`) |
| `luas-bench.html` | TRABALHO | Bancada das luas de Uldun. | 2 (`lore/Lore_Centelha.md`, `scripts/test-luas.mjs`) |
| `marca/` | TRABALHO | Material da marca para apresentações e redes. | 4 (`docs/simulacao/REVISORA.md`, `docs/simulacao/caixa/52-executora.md`, `docs/simulacao/caixa/levantamento-pastas.md`) |
| `package-lock.json` | TRABALHO | Versões fixadas das dependências do projeto. | 7 (`docs/simulacao/00-diagnostico.md`, `docs/simulacao/caixa/62-revisora.md`, `docs/simulacao/caixa/78-aviso.md`) |
| `package.json` | TRABALHO | Dependências e comandos do projeto. | 81 (`.github/workflows/validate.yml`, `Auditoria_Tecnica.md`, `docs/calibracao/discussao/decisoes-entendimento.md`) |
| `provas/` | TRABALHO | Bancadas de prova visual. | 3 (`Auditoria_Tecnica.md`, `_shots/README.md`, `docs/simulacao/caixa/levantamento-pastas.md`) |
| `public/` | TRABALHO | Arquivos estáticos servidos pelo site. | 36 (`Migracao_Astro7.md`, `Migracao_Dominio.md`, `REVISAR.md`) |
| `scripts/` | TRABALHO | Geradores, testes e bancadas do projeto. | 471 (`.claude/commands/cartografo.md`, `.claude/skills/run-centelha-rpg/SKILL.md`, `.claude/skills/run-centelha-rpg/driver.mjs`) |
| `supabase/` | TRABALHO | Migrações numeradas do Supabase. | 78 (`Auditoria_Tecnica.md`, `Migracao_Dominio.md`, `Pendencias.md`) |
| `tsconfig.json` | TRABALHO | Configuração do TypeScript. | 8 (`.github/workflows/validate.yml`, `docs/simulacao/caixa/61-revisora.md`, `docs/simulacao/caixa/62-revisora.md`) |
| `volume-bench.html` | TRABALHO | Bancada do volume das Artes. | 4 (`Arcano_revisao.md`, `docs/decisoes-partes/decisoes.md`, `docs/pendencias/A-arcano-artes.md`) |
| `voz-bench-README.md` | TRABALHO | Instruções da bancada de reconhecimento de voz. | 5 (`docs/simulacao/CONTEXTO.md`, `docs/simulacao/caixa/28-executora.md`, `docs/simulacao/caixa/37-executora.md`) |
| `voz-bench-lib/` | TRABALHO | Biblioteca do Vosk usada pela bancada de voz. | 7 (`docs/simulacao/CONTEXTO.md`, `docs/simulacao/caixa/28-executora.md`, `docs/simulacao/caixa/62-revisora.md`) |
| `voz-bench.html` | TRABALHO | Bancada de medição do reconhecimento de voz pelo Vosk. | 11 (`.gitignore`, `docs/simulacao/CONTEXTO.md`, `docs/simulacao/caixa/28-executora.md`) |
| `Auditoria_Memoria/` | RESTO | Relatório histórico da auditoria de memória. | 4 (`docs/pendencias/L-simulacao-simultaneo.md`, `docs/simulacao/CLAUDE-detalhe.md`, `docs/simulacao/caixa/27-executora.md`) |
| `Defesas_revisao.md` | RESTO | Revisão anterior à implementação das Defesas no Bestiário e na ficha. | 4 (`Acoes_Sistema.md`, `docs/decisoes-partes/decisoes.md`, `docs/pendencias/L-simulacao-simultaneo.md`) |
| `REVISAR.md` | RESTO | Registro histórico da migração de regras para JSON. | 9 (`Arcano_revisao.md`, `Pendencias.md`, `README.md`) |
| `XP_revisao.md` | RESTO | Rascunho da revisão de XP, companheiro da bancada `ficha-xp-2.html`. | 2 (`docs/calibracao/14-levantamento-pesos.md`, `docs/pendencias/L-simulacao-simultaneo.md`) |
| `ficha-xp-2.html` | RESTO | Bancada de custo de XP, companheira de `XP_revisao.md`. | 2 (`XP_revisao.md`, `docs/pendencias/L-simulacao-simultaneo.md`) |
| `ficha-xp.html` | RESTO | Primeira bancada de custo de XP, registrada em `REVISAR.md`. | 2 (`REVISAR.md`, `docs/pendencias/L-simulacao-simultaneo.md`) |
| `legacy/` | RESTO | Arquivo do material-fonte histórico, mantido de propósito. | 17 (`.gitignore`, `README.md`, `docs/calibracao/14-levantamento-pesos.md`) |
| `simulador-batalha.html` | RESTO | Bancada da frente de simulação encerrada. | 2 (`docs/pendencias/L-simulacao-simultaneo.md`, `docs/simulacao/00-diagnostico.md`) |
| `virtude-jogada.md` | RESTO | Proposta original do teste de Virtude e do Frenesi, retomada em `FRENESI.md`. | 5 (`FRENESI.md`, `docs/pendencias/M-virtude-somada.md`, `docs/simulacao/caixa/110-despacho.md`) |
<!-- mapa:fim -->

## Arquivados e removidos

| caminho anterior | estado | motivo registrado |
|---|---|---|
| `Combate_Prolongado.md` | **ARQUIVADO** em 08/09/2026 → `legacy/raiz/Combate_Prolongado.md` | zero citação; motivo em `legacy/raiz/README.md` |
| `Defesas.md` | **ARQUIVADO** em 08/09/2026 → `legacy/raiz/Defesas.md` | zero citação; motivo em `legacy/raiz/README.md` |
| `Miniaturas_3D.md` | **ARQUIVADO** em 08/09/2026 → `legacy/raiz/Miniaturas_3D.md` | zero citação; motivo em `legacy/raiz/README.md` |
| `Paleta_Centelha.html` | **ARQUIVADO** em 08/09/2026 → `legacy/raiz/Paleta_Centelha.html` | zero citação; motivo em `legacy/raiz/README.md` |
| `armaduras_escudos_centelha.txt` | **ARQUIVADO** em 08/09/2026 → `legacy/raiz/armaduras_escudos_centelha.txt` | zero citação; motivo em `legacy/raiz/README.md` |
| `resumo-regras.txt` | **APAGADO** em 26/09/2026 | desatualizado em mais de uma regra (achado na auditoria `docs/pendencias/M-virtude-somada.md`); tirado também de `scripts/replace-floor.mjs` |
| `bash.exe.stackdump` | **APAGADO** em 08/09/2026 | debris de um crash do bash, listado no `.gitignore`, nunca versionado. Removido direto, sem passar por `legacy/` |

## Entradas locais

| caminho | categoria | por quê |
|---|---|---|
| `node_modules/` | TRABALHO (não versionado) | dependências instaladas |
| `dist/` | TRABALHO (não versionado) | saída do build |
| `.astro/` | TRABALHO (não versionado) | cache do compilador Astro |
| `.bancada/` | TRABALHO (não versionado) | saída/cache da bancada (banco de mentira) |
| `.portoes/` | TRABALHO (não versionado) | cache/saída dos portões de validação |
| `.sim/` | TRABALHO (não versionado) | saída das baterias de simulação; "cada uma tem o seu manifesto e é refeita" (`.gitignore`) |
| `.git/` | infraestrutura | o repositório em si |
| `.env` | TRABALHO (não versionado) | configuração local do Supabase, excluída pelo `.gitignore` |
| `D&D/` | TRABALHO (não versionado) | material de referência para os geradores de arte de equipamento. O risco de saída incompleta em clones sem o material está registrado em L50 |

## Histórico do mapa

O primeiro levantamento foi feito em 08/09/2026, por citação e leitura dos
documentos. Nessa rodada, os cinco candidatos sem citação foram movidos para
`legacy/raiz/`, o `bash.exe.stackdump` local foi removido e `_shots/` ganhou um
README. `Relatorio.md` e `Proezas_revisao.md` ficaram na raiz porque ainda eram
referência de partes do trabalho.

### Pastas fora do repositório na fotografia de 08/09/2026

Em `C:/Users/Neves/ClaudeCode/`, só as que têm relação com este projeto (o diretório tem outras
dezenas de projetos sem nenhuma ligação com o Centelha, fora do escopo deste mapa):

- **`rpg-system/`** · este repositório, a raiz que este mapa descreve.
- **`centelha-techlead-revisora/`** · **fica.** É o worktree congelado da Revisora
  (`git worktree list` confirma: `ae007b6`, detached HEAD). O congelamento é a única coisa que a
  revisão compra — não pode virar branch nem sumir enquanto a equipe Executora/Revisora existir.
- **`centelha-techlead/`** · **pode ir embora quando a sessão que a prende fechar.** Não é
  worktree (sem `.git`, não aparece no `git worktree list`). Hoje só tem `.claude/` (config da
  sessão) e um `bash.exe.stackdump` solto. O conteúdo de valor que morava aqui (`PLANO.md`,
  `TECHLEAD.md`) já foi movido para `docs/simulacao/` no commit `c0e46dc`, exatamente porque essa
  pasta não tinha git e não tinha histórico.
- **`centelha-revisora`** (a antiga) · não existe mais. Foi removida com `git worktree remove`
  em 08/09/2026, depois de copiar o `CLAUDE.local.md` dela para `docs/simulacao/REVISORA.md`.
  Citada aqui só para quem procurar não achar e se perguntar se sumiu por engano: não sumiu, o
  conteúdo tem endereço novo. (A cópia foi feita duas vezes, e a segunda,
  `CONTRATO-REVISORA-ORIGINAL.md`, foi apagada em 10/09/2026: era o mesmo texto, e o cabeçalho
  dela afirmava o contrário. Ver `CATALOGO.md`.)
