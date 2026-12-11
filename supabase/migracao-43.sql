-- =====================================================================
-- Centelha - Migracao 43: o jogador deixa de poder escrever em qualquer peca da mesa.
-- Idempotente. Rode no SQL Editor depois da migracao-42.sql.
--
-- O DEFEITO (seguranca)
--
-- `jogador_muda_peca` (migracao-22) so conferia `eh_membro(mesa)`: qualquer
-- membro da mesa podia gravar `pv_atual`, `mana_atual`, `condicoes` e `ativo`
-- de QUALQUER peca (a dele, a de outro jogador, a do inimigo), com valor
-- arbitrario.
--
-- POR QUE NAO BASTAVA TROCAR A CONFERENCIA
--
-- Exigir so `minha_peca(p_comb)` ou ser mestre derrubaria o que o jogador faz
-- DE VERDADE em peca alheia, pelas Artes do tabuleiro (src/lib/artes-grid-mesa.ts):
-- por a condicao de uma Arte em um alvo, curar um aliado e ferir um alvo.
--
-- O QUE ESTA MIGRACAO FECHA (e so isto)
--
-- 1. `jogador_muda_peca(p_comb, p_dados)`: mesma assinatura, mesmo jsonb, mesma
--    mensagem de membro; passa a exigir `minha_peca(p_comb)` OU ser mestre da
--    mesa. Fecha, em peca alheia: `mana_atual`, `ativo` e o vetor `condicoes`
--    inteiro, alem de qualquer `pv_atual` ABSOLUTO (o valor que o jogador quisesse).
--    `condicoes` continua SUBSTITUINDO na peca propria (o cliente manda o vetor
--    inteiro): NAO transformar em soma, que quebraria a remocao (aviso do L87).
-- 2. `jogador_condicao(p_comb, p_op, p_cond)`: poe ou tira UMA condicao, pelo `id`.
--    Quem NAO e dono nem mestre so mexe em condicao DE ARTE: `poe` exige
--    `porArte = true`, so as chaves que a Arte grava (id, ate, porArte, desde,
--    pago, nome) e no maximo 512 bytes, e nao troca uma condicao que o mestre pos
--    a mao; `tira` so remove a condicao de Arte (a manual fica). Dono e mestre
--    seguem sem essas travas. Fecha: apagar a condicao manual do mestre de um
--    inimigo, e gravar condicao de conteudo arbitrario em peca alheia.
-- 3. `jogador_cura(p_comb, p_quanto)`: cura RELATIVA, so para cima, sem passar do
--    `pv_max` e sem baixar a Vida que ja esta acima dele. Substitui o `pv_atual`
--    absoluto que as Artes mandavam por `jogador_muda_peca`.
-- 4. O dano de Arte em alvo passa a usar `jogador_dano` (migracao-22/40), relativo e
--    calculado pelo valor do BANCO. Antes, a Arte mandava um `pv_atual` absoluto
--    calculado a partir do que o jogador enxerga, e a view do jogador esconde a Vida
--    do inimigo (`pv_atual` chega nulo): o valor saia de `0 - dano`, e o goblin de 28
--    de Vida ia para -5. Muda o cliente, nao esta migracao.
--
-- O QUE CONTINUA ABERTO, E POR QUE (nada disto e novo: so deixou de estar escondido)
--
-- * `jogador_cura` e RELATIVA e so para cima, mas qualquer membro da mesa a chama em
--   QUALQUER peca: leva um inimigo ao `pv_max` e REVIVE uma peca morta (`pv_atual`
--   <= 0), porque a trava da morte (`passouDoLimite`, `curarPv`) e so do cliente.
-- * `jogador_dano` (migracao-22 e 40) e relativa, sem teto, em qualquer peca, desde a
--   22: qualquer membro fere qualquer peca.
-- Os dois ficam abertos a qualquer membro porque as Artes os usam em peca alheia
-- (cura de aliado, dano em alvo). Fecha-los exige uma regra nova (por exemplo: cura so
-- em peca que nao e do mestre e que nao esta morta; reviver so o mestre ou o dono),
-- que e decisao do autor e esta levantada, nao implementada.
--
-- O INVOCADO: `ativo` agora so muda pelo dono da peca (`minha_peca`, que inclui quem
-- a invocou, por `criado_por`) ou pelo mestre. Se outro jogador encerra o efeito que
-- trouxe a invocacao, ela fica ativa ate o dono ou o mestre a tirarem. E a escolha
-- mais segura, e nenhum caminho legitimo de jogo depende do contrario.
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
declare v_mesa uuid; v_id text; v_livre boolean;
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
  -- Dono e mestre mexem em qualquer condicao da peca. Os outros membros so em
  -- condicao de ARTE (a que a Arte do tabuleiro grava: `porArte`).
  v_livre := eh_mestre(v_mesa) or minha_peca(p_comb);
  if not v_livre and p_op = 'poe' then
    if coalesce(p_cond->>'porArte', '') <> 'true' then
      raise exception 'So uma condicao de Arte se poe em peca alheia.';
    end if;
    if exists (select 1 from jsonb_object_keys(p_cond) k
                where k not in ('id', 'ate', 'porArte', 'desde', 'pago', 'nome')) then
      raise exception 'Condicao com campo que a Arte nao grava.';
    end if;
    if octet_length(p_cond::text) > 512 then
      raise exception 'Condicao grande demais.';
    end if;
    if exists (select 1 from combatentes c, jsonb_array_elements(coalesce(c.condicoes, '[]'::jsonb)) x
                where c.id = p_comb and x->>'id' = v_id and coalesce(x->>'porArte', '') <> 'true') then
      raise exception 'Esta condicao foi posta pelo mestre e so ele a troca.';
    end if;
  end if;
  update combatentes set condicoes =
      coalesce((select jsonb_agg(x order by i)
                  from jsonb_array_elements(coalesce(condicoes, '[]'::jsonb)) with ordinality t(x, i)
                 where not (coalesce(x->>'id', '') = v_id
                            and (v_livre or coalesce(x->>'porArte', '') = 'true'))), '[]'::jsonb)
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
  (43, 'migracao-43.sql', 'cb1d41894a1c0dc8', false)
  on conflict (numero) do update set arquivo = excluded.arquivo,
    sha256 = excluded.sha256, a_mao = false, aplicada_em = now();
