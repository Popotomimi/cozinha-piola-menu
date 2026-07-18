# Sprint 05 - Integração com WhatsApp

## Objetivo

Implementar o envio do pedido através do WhatsApp utilizando um link formatado.

Não utilizar APIs externas.

---

# Antes de iniciar

Ler toda a documentação.

Não alterar funcionalidades anteriores.

Implementar apenas esta Sprint.

---

# WhatsappService

Criar um serviço responsável por:

- Gerar mensagem
- Formatar mensagem
- Codificar URL
- Abrir WhatsApp

Toda a lógica deverá permanecer centralizada neste serviço.

---

# Mensagem

Gerar automaticamente uma mensagem contendo:

Produtos

Quantidade

Extras

Quantidade

Nome

Telefone

Endereço

Forma de pagamento

Observações

Valor total

Utilizar emojis apenas para melhorar a leitura.

Nunca exagerar.

---

# URL

Utilizar:

https://wa.me/

A mensagem deverá utilizar:

encodeURIComponent()

Nunca montar a URL diretamente dentro das páginas.

---

# Botão Enviar Pedido

Ao clicar:

Gerar a mensagem.

Abrir automaticamente o WhatsApp.

Caso ocorra algum erro:

Exibir Toast.

---

# Tratamento

Caso o pedido esteja vazio:

Impedir o envio.

Caso não exista cliente:

Impedir o envio.

Sempre informar o motivo utilizando React Toastify.

---

# Critérios para concluir

✔ WhatsApp funcionando.

✔ Mensagem corretamente formatada.

✔ URL corretamente codificada.

✔ Toasts funcionando.

✔ Sem erros de TypeScript.

✔ Sem erros de ESLint.
