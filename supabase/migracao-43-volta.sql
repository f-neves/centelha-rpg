-- Volta da migracao 43: devolve a `jogador_muda_peca` ao corpo da migracao 22 (qualquer
-- membro da mesa escreve em qualquer peca: a FALHA DE SEGURANCA que a 43 fechou) e tira as
-- duas funcoes novas. So rode se a 43 quebrar a mesa; o cliente novo cai sozinho no
-- caminho antigo quando `jogador_cura` e `jogador_condicao` somem (PGRST202).
begin;
create or replace function public.jogador_muda_peca(p_comb uuid, p_dados jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_mesa uuid;
begin
  v_mesa := mesa_do_combatente(p_comb);
  if v_mesa is null or not eh_membro(v_mesa) then
    raise exception 'Esta peca nao e de uma mesa sua.';
  end if;
  update combatentes set
    pv_atual   = coalesce((p_dados->>'pv_atual')::int, pv_atual),
    mana_atual = coalesce((p_dados->>'mana_atual')::int, mana_atual),
    condicoes  = coalesce(p_dados->'condicoes', condicoes),
    ativo      = coalesce((p_dados->>'ativo')::boolean, ativo)
  where id = p_comb;
end;
$$;
drop function if exists public.jogador_cura(uuid, int);
drop function if exists public.jogador_condicao(uuid, text, jsonb);
delete from public.migracoes where numero = 43;
commit;
