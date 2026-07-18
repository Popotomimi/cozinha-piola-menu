# Integração com WhatsApp

## Objetivo

Após a confirmação do pedido, a aplicação deverá abrir automaticamente o WhatsApp do cliente contendo uma mensagem pronta para envio ao restaurante.

Não será utilizada nenhuma API oficial do WhatsApp.

A integração será realizada apenas através do link "wa.me".

---

# Número do Restaurante

O número do restaurante deverá ficar centralizado em uma constante para facilitar futuras alterações.

Exemplo:

549XXXXXXXXXX

Nunca repetir esse número em vários arquivos.

---

# Link

Formato:

https://wa.me/NUMERO?text=MENSAGEM

A mensagem deverá ser codificada utilizando:

encodeURIComponent()

---

# Estrutura da Mensagem

A mensagem deverá ser organizada da seguinte maneira:

---

🍛 NOVO PEDIDO

---

FEIJOADAS

• La Mía x1

• La Nuestra x2

• La Familia x1

---

EXTRAS

• Farofa x2

• Vinagrete x1

• Kale Crispy x3

---

DADOS DO CLIENTE

Nome:

Telefone:

Endereço:

Forma de pagamento:

Observações:

---

Valor Total

$ XX.XXX

---

Mensagem enviada pelo Cardápio Online da Cozinha Piola.

---

# Produtos

Mostrar apenas produtos cuja quantidade seja maior que zero.

---

# Extras

Mostrar apenas extras cuja quantidade seja maior que zero.

---

# Total

O valor total deverá ser exibido ao final da mensagem.

Sempre utilizar a formatação monetária da Argentina.

---

# Serviço

Criar um serviço.

Nome sugerido:

WhatsappService

Responsabilidades:

- Gerar mensagem
- Formatar texto
- Codificar URL
- Abrir WhatsApp

---

# Utils

Criar funções auxiliares.

Exemplos:

generateWhatsappMessage()

formatCurrency()

calculateTotal()

---

# Tratamento de Erros

Caso ocorra algum erro durante a geração da mensagem, apresentar um Toast informando que não foi possível gerar o pedido.

Nunca utilizar alert().

---

# Manutenção

Toda alteração futura no formato da mensagem deverá ocorrer apenas dentro do serviço do WhatsApp.

Nunca montar mensagens diretamente nas páginas.
