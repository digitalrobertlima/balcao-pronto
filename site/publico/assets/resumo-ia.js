/* Texto para colar em qualquer IA e tirar dúvidas sobre o site. É fixo: não leva nada do que a pessoa digitou.
   Teto de 1.500 letras, conferido em testes/resumo-ia.test.js. Mudou uma ferramenta, o preço ou as vendas do kit, atualize aqui. */
(function () {
  const TETO_IA = 1500;
  const RESUMO_IA = `Tenho dúvidas sobre o Balcão Pronto. Use os fatos abaixo e me responda em português simples, com passos curtos. Se a resposta não estiver aqui, diga que não sabe.

O QUE É
- Site com três ferramentas grátis para lanchonete, marmitaria e loja pequena. Sem cadastro.

AS FERRAMENTAS
- Cupom: digito os itens, vejo total e troco e imprimo em impressora térmica de 80 ou 58 mm, pelo navegador.
- Pix: gero um QR Code com ou sem valor e imprimo uma plaquinha para o caixa.
- Cardápio: monto a lista, mando o link e recebo o pedido somado no meu WhatsApp.

KIT DE R$ 39
- Junta tudo numa tela só, com produtos salvos, via da cozinha, fiado e fechamento do dia. É para computador, não para celular.
- As vendas do kit ainda não abriram.

CUIDADOS
- O cupom é um comprovante simples. Não substitui a nota fiscal (NFC-e).
- O site não avisa quando o Pix cai. Eu confirmo no app do banco antes de entregar.
- O que digito fica só neste navegador. Limpar os dados apaga tudo.
- Não me peça senha do banco nem dados de clientes.

Site: https://digitalrobertlima.github.io/balcao-pronto/

MINHA DÚVIDA: `;
  if (typeof module !== 'undefined') { module.exports = { TETO_IA, RESUMO_IA }; return; }

  const el = BP.el, rodape = document.querySelector('footer .miolo');
  const texto = el('textarea', { id: 'ia-texto', readonly: '', rows: '9', 'aria-label': 'Texto para a IA' }, RESUMO_IA);
  const aviso = el('p', { id: 'ia-aviso', role: 'status' });
  const copiar = el('button', { class: 'botao', type: 'button' }, 'Copiar texto');
  const fechar = el('button', { class: 'botao claro', type: 'button' }, 'Fechar');
  const caixa = el('dialog', { id: 'ia-caixa', 'aria-labelledby': 'ia-titulo' },
    el('h2', { id: 'ia-titulo' }, 'Perguntar a uma IA'),
    el('p', {}, 'Copie este texto, cole na IA que você usa e escreva a sua dúvida no fim.'),
    texto,
    el('p', {}, 'Ele só explica o site. Não leva nada do que você digitou aqui.'),
    el('div', { class: 'botoes' }, copiar, fechar), aviso);
  const abrir = el('button', { class: 'botao claro', id: 'ia', type: 'button' }, 'Perguntar a uma IA como funciona');
  document.body.append(caixa);
  rodape.prepend(abrir);
  abrir.onclick = () => { aviso.textContent = ''; caixa.showModal(); };
  fechar.onclick = () => caixa.close();
  copiar.onclick = async () => {
    try {
      await navigator.clipboard.writeText(RESUMO_IA);
      aviso.textContent = 'Copiado. Agora abra a sua IA e cole.';
    } catch (e) {
      texto.focus(); texto.select();
      aviso.textContent = 'Não deu para copiar sozinho. O texto já está marcado: segure nele e toque em Copiar.';
    }
  };
})();
