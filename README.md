# Balcão Pronto

Site: https://digitalrobertlima.github.io/balcao-pronto/

Ferramentas grátis para pequeno comércio: cupom de 80 e 58 mm, QR Code Pix e cardápio com pedido no WhatsApp.

## Telas

Computador, tablet e celular.

![Página inicial do Balcão Pronto](docs/telas/balcao.webp)

### Página de venda do kit

Mostra a venda, o cupom com Pix e o fechamento do dia, e explica como o comprador recebe o arquivo. Telas de dezembro de 2026, com dados inventados. O botão de compra aparece quando `site/publico/assets/venda.js` tem o link de pagamento.

![Página do kit no computador, no tablet e no celular](docs/telas/kit.webp)

### Perguntar a uma IA

O botão **Perguntar a uma IA como funciona** mostra um texto de até 1.500 letras para colar em qualquer IA e tirar dúvidas. Fica no rodapé das páginas de quem vende (não na página de pedido do cliente) e não leva nada do que a pessoa digitou. O texto mora em `site/publico/assets/resumo-ia.js`. Os testes reprovam se o preço ou a abertura das vendas do kit mudar sem atualizar o texto.

![Caixa com o texto para a IA, no computador, no tablet e no celular](docs/telas/balcao-ia.webp)

## Por dentro

- `site/publico/` é o site inteiro, em HTML, CSS e JavaScript puros. Não há etapa de build.
- `site/publico/assets/nucleo.js` tem as regras de dinheiro, Pix, cardápio e cupom.
- `site/publico/assets/venda.js` guarda o link de pagamento do kit. Com ele vazio, a página do kit diz que as vendas abrem em breve.
- `site/testes/` roda com `node --test 'site/testes/*.test.js'`.

O endereço antigo, `digitalrobertlima.github.io/claude/`, encaminha para cá. Cupons e links de cardápio já distribuídos usam esse endereço, então o encaminhamento precisa continuar no ar.

Para ver no seu computador: `python3 -m http.server -d site/publico` e abra http://localhost:8000.

O código da versão paga não fica neste repositório, que é público. O cardápio e a mensagem de pedido são lidos por ela, então mudanças no formato de `textoPedido` ou `codificarCardapio` precisam continuar aceitando o formato antigo.

Fontes: Lilita One, Atkinson Hyperlegible e IBM Plex Mono (SIL OFL). QR Code: qrcode-generator, de Kazuhiko Arase (MIT).
