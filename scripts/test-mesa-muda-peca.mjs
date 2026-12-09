// test-mesa-muda-peca.mjs · o jogador não escreve em peça alheia (migração 43).
//
// O DEFEITO (segurança): `jogador_muda_peca` (migração 22) só conferia `eh_membro(mesa)`. Qualquer membro
// gravava `pv_atual`, `mana_atual`, `condicoes` e `ativo` de QUALQUER peça, com valor arbitrário. Fechar com
// "minha peça ou mestre" derrubava o que o jogador faz de verdade pelas Artes (condição num alvo, cura num
// aliado, dano num alvo), então a 43 fechou a função E criou os verbos relativos (`jogador_cura`,
// `jogador_condicao`; o dano segue em `jogador_dano`). Este teste prende as quatro camadas:
//
//   1. a ESCOLHA do verbo no cliente (`src/lib/mesa-escrita.ts`, pura);
//   2. o TEXTO da migração 43 (e a volta, e a conferência): a trava, os verbos, os grants;
//   3. o MOCK (`scripts/mesa-mock.mjs`), que imita a regra do banco: peça alheia nega, cura de aliado passa,
//      condição de Arte em inimigo passa, dano é relativo;
//   4. a FIAÇÃO nos dois lugares que escrevem (`artes-grid-mesa.ts`, `grid.astro`), por texto.
//
// O QUE NÃO COBRE, e o que prova no banco: o mock não é o Postgres (não há RLS nem `security definer`), e nenhum
// teste daqui tem um usuário logado. A prova no banco é o `migracao-43-confere.sql` (estrutura e grants) e o
// teste manual descrito no fim de `migracao-43.sql`: jogador cura um aliado por uma Arte e tenta mexer na Vida
// dele pelo console; a segunda tem de falhar com "So o mestre ou o dono mexe nesta peca.".
//
//   node scripts/test-mesa-muda-peca.mjs
import fs from 'node:fs';
import path from 'node:path';
import { carregarTS } from './lib-ts.mjs';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const ler = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const falhas = [];
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✘ ') + m); if (!c) falhas.push(m); };
const eq = (a, b, m) => {
  const bate = JSON.stringify(a) === JSON.stringify(b);
  console.log((bate ? '  ✓ ' : '  ✘ ') + m + (bate ? '' : ` · esperado ${JSON.stringify(b)}, veio ${JSON.stringify(a)}`));
  if (!bate) falhas.push(m);
};

// ===================================================================== 1 · a escolha do verbo
console.log('\n· 1. a escolha do verbo no cliente');
const E = await carregarTS('src/lib/mesa-escrita.ts');
const cond = { id: 'cego', ate: 30, porArte: true };
eq(E.escritaDeCondicao('c9', { condicoes: [cond] }, { minha: false, op: { poe: cond } }),
  { rpc: 'jogador_condicao', args: { p_comb: 'c9', p_op: 'poe', p_cond: cond } }, 'peça alheia, Arte PÕE uma condição: vai por jogador_condicao');
eq(E.escritaDeCondicao('c9', { condicoes: [] }, { minha: false, op: { tira: 'cego' } }),
  { rpc: 'jogador_condicao', args: { p_comb: 'c9', p_op: 'tira', p_cond: { id: 'cego' } } }, 'peça alheia, Arte TIRA uma condição: o id basta');
eq(E.escritaDeCondicao('c0', { condicoes: [cond] }, { minha: true, op: { poe: cond } }).rpc, 'jogador_muda_peca', 'a PRÓPRIA peça segue no vetor inteiro, por jogador_muda_peca');
eq(E.escritaDeCondicao('c9', { condicoes: [cond] }, { minha: false }).rpc, 'jogador_muda_peca', 'sem operação conhecida, o caminho é o de sempre (e o banco nega em peça alheia)');
eq(E.escritaDeCondicao('c9', { condicoes: [cond], pv_atual: 1 }, { minha: false, op: { poe: cond } }).rpc, 'jogador_muda_peca', 'campo a mais além de condicoes: não é a operação de condição');
eq(E.escritaDeCondicao('c9', { condicoes: [cond] }, { minha: false, op: { poe: cond }, tem43: false }).rpc, 'jogador_muda_peca', 'SEM a migração 43 degrada para o caminho antigo, sem quebrar');
eq(E.escritaDeVida('c9', 5, null), { rpc: 'jogador_cura', args: { p_comb: 'c9', p_quanto: 5 } }, 'cura é RELATIVA: jogador_cura(quanto)');
eq(E.escritaDeVida('c9', -7, null), { rpc: 'jogador_dano', args: { p_comb: 'c9', p_quanto: 7 } }, 'dano é RELATIVO: jogador_dano(quanto)');
eq(E.escritaDeVida('c9', 5, false), null, 'sem a 43, a cura não tem verbo: quem chama grava o absoluto pelo caminho antigo');
eq(E.escritaDeVida('c9', -7, false)?.rpc, 'jogador_dano', 'o dano não depende da 43 (jogador_dano é da 22)');
eq(E.escritaDeVida('c9', 0, null), null, 'quantidade zero não escreve');
ok(E.semMigracao43({ code: 'PGRST202', message: 'x' }) && E.semMigracao43({ message: 'Could not find the function public.jogador_cura' }), 'função inexistente (PGRST202) é "a 43 não rodou"');
ok(!E.semMigracao43({ code: '42501', message: 'So o mestre ou o dono mexe nesta peca.' }) && !E.semMigracao43(null), 'a recusa do banco NÃO é "a 43 não rodou": o erro aparece para quem pediu');
ok(E.ARQUIVO_MIGRACAO_43 === 'supabase/migracao-43.sql', 'a mensagem diz qual arquivo rodar');

// ===================================================================== 2 · o texto da migração
console.log('\n· 2. a migração 43, a volta e a conferência');
const m43 = ler('supabase/migracao-43.sql');
const m22 = ler('supabase/migracao-22.sql');
const corpo = (txt, nome) => { const i = txt.indexOf(`function public.${nome}(`); return i < 0 ? '' : txt.slice(i, txt.indexOf('$$;', txt.indexOf('$$', i) + 2)); };
const mud43 = corpo(m43, 'jogador_muda_peca');
ok(mud43.includes('jogador_muda_peca(p_comb uuid, p_dados jsonb)') && m22.includes('jogador_muda_peca(p_comb uuid, p_dados jsonb)'), 'jogador_muda_peca: a MESMA assinatura da 22 (os módulos e o Rust dependem dela)');
ok(/not \(eh_mestre\(v_mesa\) or minha_peca\(p_comb\)\)/.test(mud43), 'jogador_muda_peca exige minha_peca OU mestre da mesa');
ok(mud43.indexOf('eh_membro(v_mesa)') < mud43.indexOf('minha_peca(p_comb)') && mud43.indexOf('minha_peca(p_comb)') < mud43.indexOf('update combatentes'), 'a posse é conferida ANTES de qualquer escrita');
ok(mud43.includes("condicoes  = coalesce(p_dados->'condicoes', condicoes)") && !/condicoes\s*=\s*[^,]*\|\|/.test(mud43), 'condicoes continua SUBSTITUINDO na peça própria (somar quebraria a remoção, aviso do L87)');
ok(!corpo(m22, 'jogador_muda_peca').includes('minha_peca'), 'controle negativo: a função da 22 NÃO tinha a trava (é o defeito)');
const cura = corpo(m43, 'jogador_cura');
ok(cura.includes('eh_membro(v_mesa)') && /p_quanto is null or p_quanto <= 0 then return/.test(cura) && cura.includes('least(') && cura.includes('pv_max'), 'jogador_cura: membro da mesa, só para cima, capada em pv_max');
ok(cura.includes('greatest('), 'jogador_cura nunca baixa a Vida que já está acima do pv_max');
const cd = corpo(m43, 'jogador_condicao');
ok(cd.includes("p_op not in ('poe', 'tira')") && cd.includes("coalesce(p_cond->>'id', '') = ''") && cd.includes("coalesce(x->>'id', '') = v_id"), 'jogador_condicao: op conhecida, condição com id, remove só a condição nomeada');
ok(/case when p_op = 'poe'/.test(cd), 'jogador_condicao: PÕE troca a de mesmo id; TIRA remove (vocabulário de remoção, aviso do L87)');
ok(cd.includes('v_livre := eh_mestre(v_mesa) or minha_peca(p_comb)') && cd.includes("coalesce(p_cond->>'porArte', '') <> 'true'") && cd.includes("'id', 'ate', 'porArte', 'desde', 'pago', 'nome'") && cd.includes('octet_length(p_cond::text) > 512'), 'jogador_condicao: quem não é dono nem mestre só põe condição de Arte, com as chaves da Arte e até 512 bytes');
ok(/if not v_livre and p_op = 'poe' then[\s\S]*?raise exception 'So uma condicao de Arte[\s\S]*?octet_length\(p_cond::text\) > 512[\s\S]*?end if;\s*end if;/.test(cd), 'jogador_condicao: as travas de PÔR valem justamente para quem NÃO é dono nem mestre (o `if` que as guarda está ligado)');
ok(cd.includes("and (v_livre or coalesce(x->>'porArte', '') = 'true')"), 'jogador_condicao: em peça alheia TIRAR só remove a condição de Arte');
ok(cd.includes('foi posta pelo mestre'), 'jogador_condicao: não troca a condição que o mestre pôs à mão');
ok(/jogador_cura[\s\S]*REVIVE|REVIVE[\s\S]*jogador_cura/.test(m43) && /jogador_dano/.test(m43.slice(m43.indexOf('CONTINUA ABERTO'), m43.indexOf('O INVOCADO'))), 'o cabeçalho da 43 diz o que continua aberto (cura que revive, dano sem teto) e por quê');
for (const f of ['jogador_muda_peca(uuid, jsonb)', 'jogador_cura(uuid, int)', 'jogador_condicao(uuid, text, jsonb)']) {
  ok(m43.includes(`grant execute on function public.${f} to authenticated;`), `grant só a authenticated: ${f}`);
}
ok(m43.includes('revoke all on function public.jogador_cura(uuid, int) from public;') && m43.includes('revoke all on function public.jogador_condicao(uuid, text, jsonb) from public;'), 'as duas novas não ficam abertas a PUBLIC');
ok(/security definer set search_path = public/.test(cura) && /security definer set search_path = public/.test(cd), 'security definer com search_path fixo');
ok(m43.includes('-- >>> carimbo'), 'a 43 está carimbada (gen-carimbo-migracoes)');
const volta = ler('supabase/migracao-43-volta.sql');
ok(!corpo(volta, 'jogador_muda_peca').includes('minha_peca') && volta.includes('drop function if exists public.jogador_cura') && volta.includes('drop function if exists public.jogador_condicao'), 'a volta devolve o corpo da 22 e tira as duas funções');
ok(/from pg_proc/.test(ler('supabase/migracao-43-confere.sql')) && /anon/.test(ler('supabase/migracao-43-confere.sql')), 'a conferência existe e olha os grants de anon');

// ===================================================================== 3 · o mock imita a regra do banco
console.log('\n· 3. o mock (a regra do banco, vista pela tela do jogador)');
globalThis.location = { search: '?papel=jogador' }; globalThis.window = globalThis;
globalThis.localStorage = { getItem: () => null, setItem() {} };
const M = await carregarTS('scripts/mesa-mock.mjs');
const sb = M.createClient();
const peca = async (id) => ((await sb.from('combatentes').select('*')).data || []).find((c) => c.id === id);
const linhas = (await sb.from('combatentes').select('*')).data || [];
const minha = linhas.find((c) => c.personagem_id === 'p000');
const aliado = linhas.find((c) => c.tipo === 'pc' && c.personagem_id !== 'p000');
const inimigo = linhas.find((c) => c.tipo !== 'pc' && c.pv_max > 0 && c.pv_atual != null);
ok(minha && aliado && inimigo, 'a cena do mock tem a minha peça, um aliado e um inimigo com Vida');
const pvAliado = aliado.pv_atual;
let r = await sb.rpc('jogador_muda_peca', { p_comb: aliado.id, p_dados: { pv_atual: 1 } });
ok(r.error && /So o mestre ou o dono/.test(r.error.message), 'jogador_muda_peca em peça ALHEIA: NEGA');
eq((await peca(aliado.id)).pv_atual, pvAliado, '… e a Vida do aliado não mudou');
r = await sb.rpc('jogador_muda_peca', { p_comb: aliado.id, p_dados: { ativo: false, mana_atual: 0 } });
ok(r.error != null, 'também nega ativo e mana de peça alheia');
r = await sb.rpc('jogador_muda_peca', { p_comb: minha.id, p_dados: { mana_atual: 3 } });
ok(!r.error && (await peca(minha.id)).mana_atual === 3, 'jogador_muda_peca na PRÓPRIA peça: passa');
await sb.rpc('jogador_muda_peca', { p_comb: minha.id, p_dados: { pv_atual: 10 } });
r = await sb.rpc('jogador_cura', { p_comb: minha.id, p_quanto: 1000 });
eq((await peca(minha.id)).pv_atual, minha.pv_max, 'jogador_cura: sobe e para no pv_max');
r = await sb.rpc('jogador_cura', { p_comb: aliado.id, p_quanto: 2 });
eq((await peca(aliado.id)).pv_atual, Math.min(aliado.pv_max, pvAliado + 2), 'cura de ALIADO por Arte: passa, relativa');
const antesInimigo = inimigo.pv_atual;
r = await sb.rpc('jogador_dano', { p_comb: inimigo.id, p_quanto: 5 });
eq((await peca(inimigo.id)).pv_atual, Math.max(-Math.ceil(inimigo.pv_max / 2), antesInimigo - 5), 'dano de Arte em inimigo: RELATIVO, pelo valor que o banco tem');
// A ARMADILHA DO GOBLIN, medida: a view do jogador MASCARA a Vida do inimigo (`pv_atual` chega nulo, migração 27), e o
// caminho antigo da Arte (`morder`/`aplicarDano`) gravava `max(limite, (alvo.pv_atual ?? 0) - dano)`: com o nulo, o valor
// era `0 - dano`, por maior que fosse a Vida de verdade.
ok(/case when v\.vida = 'numero' then c\.pv_atual else null::int end as pv_atual/.test(ler('supabase/migracao-27.sql')), 'a view do jogador devolve pv_atual NULO do inimigo (migração 27)');
const antigo = (visto, liquido, limite) => Math.max(limite, (visto ?? 0) - liquido);
eq(antigo(null, 5, -Math.ceil(inimigo.pv_max / 2)), -5, `antes: o valor absoluto saía de 0 - dano (-5), e a Vida de verdade era ${antesInimigo}`);
ok((await peca(inimigo.id)).pv_atual === antesInimigo - 5, `agora: o banco desconta de ${antesInimigo} e fica ${antesInimigo - 5}, como a quantidade pedia`);
await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'cego', ate: 9, porArte: true, desde: 1, pago: 1 } });
await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'lento', ate: 9, porArte: true } });
eq(((await peca(inimigo.id)).condicoes || []).map((k) => k.id).sort(), ['cego', 'lento'], 'condição de Arte em INIMIGO: passa, e uma não apaga a outra');
await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'cego', ate: 20, porArte: true } });
eq(((await peca(inimigo.id)).condicoes || []).filter((k) => k.id === 'cego').map((k) => k.ate), [20], 'PÔR a de mesmo id troca, não duplica');
await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'tira', p_cond: { id: 'cego' } });
eq(((await peca(inimigo.id)).condicoes || []).map((k) => k.id), ['lento'], 'TIRAR remove só a nomeada');
r = await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'apaga', p_cond: { id: 'lento' } });
ok(r.error != null, 'operação desconhecida: erro');
// O RESÍDUO QUE A REVISORA ACHOU (0331cb5f): quem não é dono nem mestre só mexe em condição DE ARTE.
// O mestre pôs uma condição à mão no inimigo (sem `porArte`); o jogador não a apaga, não a troca, e não grava lixo.
await sb.from('combatentes').update({ condicoes: [{ id: 'cego', ate: 9, porArte: true }, { id: 'amarrado', ate: 50 }] }).eq('id', inimigo.id);
r = await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'tira', p_cond: { id: 'amarrado' } });
eq(((await peca(inimigo.id)).condicoes || []).map((k) => k.id), ['cego', 'amarrado'], 'TIRAR em peça alheia NÃO remove a condição que o mestre pôs à mão');
r = await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'amarrado', ate: 1, porArte: true } });
ok(r.error != null && ((await peca(inimigo.id)).condicoes || []).find((k) => k.id === 'amarrado').ate === 50, 'PÔR uma de Arte com o id de uma condição do mestre: nega, e a dele fica');
r = await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'veneno', ate: 9 } });
ok(r.error != null, 'PÔR em peça alheia sem `porArte`: nega');
r = await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'veneno', ate: 9, porArte: true, vida: 999 } });
ok(r.error != null, 'PÔR com chave que a Arte não grava: nega');
r = await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'veneno', ate: 9, porArte: true, nome: 'x'.repeat(600) } });
ok(r.error != null, 'PÔR grande demais (acima de 512 bytes): nega');
r = await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'poe', p_cond: { id: 'veneno', ate: 9, porArte: true, desde: 3, pago: 3 } });
ok(!r.error && ((await peca(inimigo.id)).condicoes || []).some((k) => k.id === 'veneno'), 'a condição que a Arte grava (id, ate, porArte, desde, pago): passa');
await sb.rpc('jogador_condicao', { p_comb: inimigo.id, p_op: 'tira', p_cond: { id: 'veneno' } });
ok(!((await peca(inimigo.id)).condicoes || []).some((k) => k.id === 'veneno'), 'e TIRAR a condição de Arte: passa');
r = await sb.rpc('jogador_condicao', { p_comb: minha.id, p_op: 'poe', p_cond: { id: 'manual', ate: 5 } });
ok(!r.error && ((await peca(minha.id)).condicoes || []).some((k) => k.id === 'manual'), 'o DONO da peça põe qualquer condição, sem as travas de peça alheia');
// Não trazemos de volta a Mana e o `ativo` de peça alheia, nem a cura que vira Vida absoluta: o que continua aberto está dito na 43.

// ===================================================================== 4 · a fiação, por texto
console.log('\n· 4. a fiação nos dois lugares que escrevem');
const artes = ler('src/lib/artes-grid-mesa.ts');
const grid = ler('src/pages/mesa/grid.astro');
ok(artes.includes('ctx.gravarCondicao(c.id, novas, { poe: nova })') && artes.includes('ctx.gravarCondicao(c.id, restam, { tira: id })'), 'porCondicao diz que PÔS e tirarCondicao diz que TIROU, pelo nome');
ok((artes.match(/ctx\.gravarDano/g) || []).length >= 4, 'morder e aplicarDano gravam o dano por ctx.gravarDano (a quantidade), com o caminho antigo só quando o contexto não o tem');
ok(/gravarDano: async \(cid: string, liquido: number, pv: number\) => \{\s*if \(MESTRE\) return await SB\.from\('combatentes'\)\.update\(\{ pv_atual: pv \}\)/.test(grid) && grid.includes('escritaDeVida(cid, -liquido, TEM_43)'), 'na aba: o mestre grava o valor, o jogador manda a quantidade');
ok(grid.includes('SB.rpc(via.rpc, via.args)') && grid.includes('escritaDeCondicao(cid, campos'), 'gravarPeca e curarPv executam a escolha de mesa-escrita.ts');
ok(grid.includes('semMigracao43(error)') && grid.includes('ARQUIVO_MIGRACAO_43'), 'sem a 43 a tela degrada e diz qual arquivo rodar');
ok(!grid.includes('O CONSERTO É A MIGRAÇÃO 34,') && !grid.includes('a\n   * migração 34 não precisa'), 'os comentários não prometem mais uma "migração 34" que não existe');

if (falhas.length) { console.error(`\n✘ mesa-muda-peca: ${falhas.length} falha(s)`); process.exit(1); }
console.log('\n✓ mesa-muda-peca · o jogador não escreve em peça alheia, e as Artes seguem por verbo próprio (migração 43)');
