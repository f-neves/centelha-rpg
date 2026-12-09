/**
 * Por qual função do banco o JOGADOR grava em `combatentes` (migração 43).
 *
 * Correção de SEGURANÇA, e só isso (D-518): a `jogador_muda_peca` deixou de aceitar peça alheia, então
 * o que o jogador faz de verdade em peça dos outros pelas Artes (por uma condição, curar um aliado, ferir
 * um alvo) ganhou verbo próprio: `jogador_condicao`, `jogador_cura` e `jogador_dano`. Esta escolha mora
 * aqui, pura, para ter teste; `grid.astro` só executa o que ela devolve.
 *
 * DEGRADA SEM QUEBRAR (o mesmo princípio do `carimbarSeFaltar`, migração 29): o push no main publica a
 * tela, e a migração é manual. Sem a 43 as duas funções novas não existem (`PGRST202`), e a tela cai no
 * caminho antigo, que a 22 ainda aceita, dizendo no console qual arquivo rodar.
 */
export const ARQUIVO_MIGRACAO_43 = 'supabase/migracao-43.sql';

/** Uma condição posta ou tirada pelo nome, no vocabulário de `jogador_condicao`. */
export type OpCondicao = { poe: Record<string, any> } | { tira: string };

export type Chamada = { rpc: string; args: Record<string, any> };

/**
 * `condicoes` de uma peça. Na PRÓPRIA peça (ou se a migração não rodou), continua o vetor inteiro por
 * `jogador_muda_peca`; em peça ALHEIA, com a operação conhecida, vai por `jogador_condicao`.
 */
export function escritaDeCondicao(
  cid: string, campos: Record<string, any>,
  o: { minha: boolean; op?: OpCondicao; tem43?: boolean | null },
): Chamada {
  const soCondicoes = Object.keys(campos).length === 1 && 'condicoes' in campos;
  if (soCondicoes && o.op && !o.minha && o.tem43 !== false) {
    const poe = 'poe' in o.op;
    return {
      rpc: 'jogador_condicao',
      args: { p_comb: cid, p_op: poe ? 'poe' : 'tira', p_cond: poe ? (o.op as any).poe : { id: (o.op as any).tira } },
    };
  }
  return { rpc: 'jogador_muda_peca', args: { p_comb: cid, p_dados: campos } };
}

/**
 * A Vida por uma quantidade RELATIVA: cura sobe até o `pv_max`, dano desce até o limite da morte, os dois
 * pelo valor do BANCO (a view do jogador esconde a Vida do inimigo, então o cliente não sabe o número
 * final). Devolve `null` quando não há caminho relativo (cura sem a migração 43): quem chama grava o
 * valor absoluto pelo caminho antigo.
 */
export function escritaDeVida(cid: string, quanto: number, tem43?: boolean | null): Chamada | null {
  if (!quanto) return null;
  if (quanto < 0) return { rpc: 'jogador_dano', args: { p_comb: cid, p_quanto: -quanto } };
  if (tem43 === false) return null;
  return { rpc: 'jogador_cura', args: { p_comb: cid, p_quanto: quanto } };
}

/** O erro de "função inexistente" do PostgREST: a migração 43 não rodou. */
export function semMigracao43(error: any): boolean {
  if (!error) return false;
  return error.code === 'PGRST202' || /Could not find the function|schema cache/i.test(String(error.message || ''));
}
