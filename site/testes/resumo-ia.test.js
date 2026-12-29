const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { TETO_IA, RESUMO_IA } = require('../publico/assets/resumo-ia.js');
const ler = (a) => fs.readFileSync(path.join(__dirname, '../publico', a), 'utf8');

test('texto para a IA cabe no teto e termina na dúvida da pessoa', () => {
  assert.ok(RESUMO_IA.length <= TETO_IA, `${RESUMO_IA.length} letras`);
  assert.match(RESUMO_IA, /MINHA DÚVIDA: $/);
});
test('texto para a IA combina com o kit', () => {
  const link = /link: '([^']*)'/.exec(ler('assets/venda.js'))[1];
  assert.equal(/vendas do kit ainda não abriram/.test(RESUMO_IA), link === '', 'as vendas mudaram: atualize assets/resumo-ia.js');
  const preco = /R\$ (\d+)/.exec(ler('kit/index.html'))[1];
  assert.ok(RESUMO_IA.includes(`KIT DE R$ ${preco}`));
});
test('o botão está em todas as páginas de quem vende, e não na do cliente', () => {
  for (const p of ['index.html', 'cupom/index.html', 'pix/index.html', 'cardapio/index.html', 'kit/index.html']) assert.ok(ler(p).includes('assets/resumo-ia.js'), p);
  assert.ok(!ler('pedido/index.html').includes('resumo-ia'));
});
