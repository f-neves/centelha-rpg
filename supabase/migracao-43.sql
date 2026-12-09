-- =====================================================================
-- Centelha - Migracao 43: o jogador deixa de poder escrever em qualquer peca da mesa.
-- Idempotente. Rode no SQL Editor depois da migracao-42.sql.
--
-- O DEFEITO (seguranca)
--
-- `jogador_muda_peca` (migracao-22) so conferia `eh_membro(mesa)`: qualquer
-- membro da mesa podia gravar `pv_atual`, `mana_atual`, `condicoes` e `ativo`
-- de QUALQUER peca (a dele, a de outro jogador, a do inimigo), com valor
-- arbitrario. Curar ou matar o vizinho, apagar a condicao de um inimigo,
-- desativar a invocacao de outro: tudo valido para a funcao.
--
-- POR QUE NAO BASTAVA TROCAR A CONFERENCIA
--
-- Exigir so `minha_peca(p_comb)` ou ser mestre derrubaria o que o jogador faz
-- DE VERDADE em peca alheia, pelas Artes do tabuleiro (src/lib/artes-grid-mesa.ts):
-- por a condicao de uma Arte em um alvo, curar um aliado e ferir um alvo. Isso
-- precisa de verbos que escrevam so aquilo, de forma RELATIVA, e nao um
-- `update` livre. Esta migracao os cria, e fecha a `jogador_muda_peca`.
--
-- O QUE MUDA
--
-- 1. `jogador_muda_peca(p_comb, p_dados)`: mesma assinatura, mesmo jsonb, mesma
--    mensagem de membro; passa a exigir `minha_peca(p_comb)` OU ser mestre da
--    mesa. Em peca alheia, o jogador usa os verbos abaixo e `jogador_dano`.
--    O `condicoes` continua SUBSTITUINDO (o cliente manda o vetor inteiro, nas
--    pecas dele): NAO transformar em soma, que e o conserto que quebraria a
--    remocao (docs/pendencias/L-simulacao-simultaneo.md, o aviso do L87/L45).
-- 2. `jogador_cura(p_comb, p_quanto)`: cura RELATIVA, so para cima, sem passar
--    do `pv_max` e sem baixar a Vida que ja esta acima dele. Qualquer membro da
--    mesa (curar um aliado, ou a si mesmo, e coisa de jogador). Nao decide a
--    trava da morte: ela continua do cliente (`curarPv`), como sempre foi.
-- 3. `jogador_condicao(p_comb, p_op, p_cond)`: poe ou tira UMA condicao, pelo
--    `id` dela. `p_op` e 'poe' (troca a de mesmo id por `p_cond`) ou 'tira'
--    (remove todas as de `p_cond->>'id'`). O vocabulario de remocao e este, no
--    mesmo arquivo em que a `jogador_muda_peca` muda, como o aviso do L87 exige.
--    So mexe em `condicoes`, e so na condicao nomeada: as outras ficam.
-- 4. O dano de Arte em alvo passa a usar `jogador_dano` (migracao-22/40), que ja
--    e relativo e calcula a Vida pelo valor do BANCO. Antes, a Arte mandava um
--    `pv_atual` absoluto calculado a partir do que o jogador enxerga, e a view
--    do jogador esconde a Vida do inimigo (`pv_atual` chega nulo): o valor saia
--    de `0 - dano`, e o goblin de 14 de Vida ia para -5. Nao muda esta migracao;
--    muda o cliente (ver abaixo).
--
-- O INVOCADO (item 4 do mapeamento): `ativo` agora so muda pelo dono da peca
-- (`minha_peca`, que inclui quem a invocou, por `criado_por`) ou pelo mestre.
-- Se outro jogador encerra o efeito que trouxe a invocacao, a invocacao fica
-- ativa ate o dono ou o mestre a tirarem. E a escolha mais segura, e nenhum
-- caminho legitimo de jogo depende do contrario.
--
-- ORDEM DE DEPLOY
--
-- O push no main publica a tela sozinho; esta migracao e manual. A tela nova
-- DEGRADA sem quebrar se a 43 ainda nao rodou: ao receber `PGRST202` (funcao
-- inexistente) de `jogador_cura` ou `jogador_condicao`, ela cai no caminho
-- antigo (que a 22 ainda aceita) e diz no console qual arquivo rodar:
-- supabase/migracao-43.sql. Rode a 43 o quanto antes: ate la, a falha de
-- seguranca continua aberta.
--
-- Volta: migracao-43-volta.sql. Conferencia (so leitura): migracao-43-confere.sql.
-- =====================================================================
begin;

do $$ begin
  if to_regprocedure('public.minha_peca(uuid)') is null
     or to_regprocedure('public.eh_mestre(uuid)') is null
     or to_regprocedure('public.jogador_muda_peca(uuid, jsonb)') is null then
    raise exception 'migracao 43: rode a migracao 22 antes';
  end if;
end $$;

-- ------------------------------------------------------- a funcao que fecha
create or replace function public.jogador_muda_peca(p_comb uuid, p_dados jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_mesa uuid;
begin
  v_mesa := mesa_do_combatente(p_comb);
  if v_mesa is null or not eh_membro(v_mesa) then
    raise exception 'Esta peca nao e de uma mesa sua.';
  end if;
  -- A trava da migracao 43: peca alheia nao se escreve por aqui. Cura, condicao
  -- de Arte e dano tem verbos proprios (jogador_cura, jogador_condicao, jogador_dano).
  if not (eh_mestre(v_mesa) or minha_peca(p_comb)) then
    raise exception 'So o mestre ou o dono mexe nesta peca.';
  end if;
  update combatentes set
    pv_atual   = coalesce((p_dados->>'pv_atual')::int, pv_atual),
    mana_atual = coalesce((p_dados->>'mana_atual')::int, mana_atual),
    condicoes  = coalesce(p_dados->'condicoes', condicoes),
    ativo      = coalesce((p_dados->>'ativo')::boolean, ativo)
  where id = p_comb;
end;
$$;

-- -------------------------------------------------------------- cura relativa
create or replace function public.jogador_cura(p_comb uuid, p_quanto int)
returns void language plpgsql security definer set search_path = public as $$
declare v_mesa uuid;
begin
  v_mesa := mesa_do_combatente(p_comb);
  if v_mesa is null or not eh_membro(v_mesa) then
    raise exception 'Esta peca nao e de uma mesa sua.';
  end if;
  if p_quanto is null or p_quanto <= 0 then return; end if;
  -- Sobe ate o pv_max e nunca baixa o que ja esta acima dele. Sem pv_max nao ha
  -- teto (o mesmo caso que o cliente ja trata: `pv_max ?? antes + quanto`).
  update combatentes
     set pv_atual = greatest(
           coalesce(pv_atual, 0),
           least(coalesce(pv_max, coalesce(pv_atual, 0) + p_quanto), coalesce(pv_atual, 0) + p_quanto))
   where id = p_comb;
end;
$$;

-- ---------------------------------------------------- condicao: poe ou tira
create or replace function public.jogador_condicao(p_comb uuid, p_op text, p_cond jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_mesa uuid; v_id text;
begin
  v_mesa := mesa_do_combatente(p_comb);
  if v_mesa is null or not eh_membro(v_mesa) then
    raise exception 'Esta peca nao e de uma mesa sua.';
  end if;
  if p_op is null or p_op not in ('poe', 'tira') then
    raise exception 'Operacao de condicao desconhecida.';
  end if;
  if p_cond is null or jsonb_typeof(p_cond) <> 'object' or coalesce(p_cond->>'id', '') = '' then
    raise exception 'Condicao sem id.';
  end if;
  v_id := p_cond->>'id';
  update combatentes set condicoes =
      coalesce((select jsonb_agg(x order by i)
                  from jsonb_array_elements(coalesce(condicoes, '[]'::jsonb)) with ordinality t(x, i)
                 where x->>'id' is distinct from v_id), '[]'::jsonb)
      || (case when p_op = 'poe' then jsonb_build_array(p_cond) else '[]'::jsonb end)
   where id = p_comb;
end;
$$;

-- ------------------------------------------------------------------ acesso
revoke all on function public.jogador_cura(uuid, int) from public;
revoke all on function public.jogador_condicao(uuid, text, jsonb) from public;
grant execute on function public.jogador_muda_peca(uuid, jsonb) to authenticated;
grant execute on function public.jogador_cura(uuid, int) to authenticated;
grant execute on function public.jogador_condicao(uuid, text, jsonb) to authenticated;

commit;

-- ----------------------------------------------------------------- conferir
-- Rode migracao-43-confere.sql (so leitura). Resumo do que ele mostra:
--   1. as tres funcoes existem, sao security definer, e `authenticated` as executa;
--   2. `anon` NAO executa as duas novas;
--   3. o texto de `jogador_muda_peca` agora cita `minha_peca` e `eh_mestre`.
-- A prova de COMPORTAMENTO (membro que nao e dono nao escreve, mestre e dono
-- escrevem) pede um usuario logado, que o SQL Editor nao tem: ela esta em
-- scripts/test-mesa-muda-peca.mjs (contra o mock) e, em producao, e so entrar na
-- mesa como jogador, curar um aliado por uma Arte e tentar mexer na Vida dele
-- pelo console: a segunda tem de falhar com "So o mestre ou o dono mexe nesta peca."

-- >>> carimbo (gerado por scripts/gen-carimbo-migracoes.mjs · não editar à mão)
--
-- O `on conflict` ATUALIZA, e é de propósito: rerodar o arquivo tem de
-- corrigir o hash e tirar o `a_mao` da carga histórica da migração 36. Quem
-- rerodou sabe mais do que quem escreveu a carga de memória.
insert into public.migracoes (numero, arquivo, sha256, a_mao) values
  (43, 'migracao-43.sql', '52d8ec9747103e4a', false)
  on conflict (numero) do update set arquivo = excluded.arquivo,
    sha256 = excluded.sha256, a_mao = false, aplicada_em = now();
