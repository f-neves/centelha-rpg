import assert from 'node:assert/strict';
import { carregarTS } from './lib-ts.mjs';
// O uid que vem da ficha guardada (link, arquivo importado) só entra no HTML com o formato que a ficha gera,
// e o valor de atributo sai escapado.
const { UID_VALIDO, uidSeguro, escaparAtributo } = await carregarTS('src/lib/uid-seguro.ts');
let n = 0; const novo = () => 'novo' + (++n);
assert.equal(uidSeguro('pabc123xyz', novo), 'pabc123xyz', 'o uid que a ficha gera passa como está');
assert.equal(uidSeguro('a_b-C9', novo), 'a_b-C9');
assert.equal(uidSeguro('a<b>c', novo), 'novo1', 'texto com marcação ganha uid novo');
assert.equal(uidSeguro('a"b', novo), 'novo2', 'aspas ganham uid novo');
assert.equal(uidSeguro('a~b', novo), 'novo3', 'o separador "~" da chave não pode estar no uid');
assert.equal(uidSeguro('', novo), 'novo4');
assert.equal(uidSeguro(undefined, novo), 'novo5');
assert.equal(uidSeguro({ x: 1 }, novo), 'novo6');
assert.equal(uidSeguro('x'.repeat(41), novo), 'novo7', 'comprimento acima do teto');
assert.ok(UID_VALIDO.test('p' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3)), 'o formato do novoUid() da ficha é válido');
assert.equal(escaparAtributo('a<b>c'), 'a&lt;b&gt;c');
assert.equal(escaparAtributo('a"b\'c&d'), 'a&quot;b&#39;c&amp;d');
console.log('✓ test-ficha-uid · o uid da ficha só entra no HTML com formato válido, e o atributo sai escapado · 12 asserções');
