-- Conferencia da migracao 43. SOMENTE LEITURA. Rode no SQL Editor depois da migracao-43.sql.

-- 1. As tres funcoes existem, sao security definer, e `authenticated` as executa.
--    Deve devolver 3 linhas, todas com definer = true e authenticated_executa = true.
select p.proname,
       p.prosecdef as definer,
       has_function_privilege('authenticated', p.oid, 'execute') as authenticated_executa,
       has_function_privilege('anon', p.oid, 'execute') as anon_executa
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public'
   and p.proname in ('jogador_muda_peca', 'jogador_cura', 'jogador_condicao')
 order by p.proname;

-- 2. `anon` NAO executa as duas novas (anon_executa = false nas linhas jogador_cura e
--    jogador_condicao do select acima). A jogador_muda_peca herda o grant da 22.

-- 3. O corpo de `jogador_muda_peca` agora confere a posse. Deve devolver 1 linha com
--    cita_minha_peca = true e cita_eh_mestre = true (antes da 43: as duas false).
select pg_get_functiondef(p.oid) like '%minha_peca%' as cita_minha_peca,
       pg_get_functiondef(p.oid) like '%eh_mestre%'  as cita_eh_mestre
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public' and p.proname = 'jogador_muda_peca';

-- 4. O carimbo: a linha 43 de `migracoes` existe depois de rodar a 43.
select numero, arquivo from public.migracoes where numero = 43;
