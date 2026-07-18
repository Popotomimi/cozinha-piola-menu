# Fluxo da Aplicação

## Objetivo

A navegação da aplicação deverá ser extremamente simples para que qualquer usuário consiga realizar um pedido em poucos minutos.

Todo o fluxo deverá acontecer em apenas três páginas principais.

---

# Fluxo Geral

Home

↓

Formulário do Cliente

↓

Resumo

↓

WhatsApp

---

# Página Home

Objetivo:

Permitir que o cliente monte seu pedido.

A página deverá conter:

- Logo do restaurante
- Banner principal
- Três opções de feijoada
- Contador de quantidade para cada opção
- Seção de extras
- Contador para cada extra
- Botão "Próximo"

---

## Regras

O usuário poderá comprar:

- apenas uma opção
- várias opções
- várias quantidades da mesma opção

Exemplos:

2 La Nuestra

1 La Família

3 La Mía

Tudo ao mesmo tempo.

Os extras são opcionais.

Cada extra possui sua própria quantidade.

Caso nenhum item seja selecionado, o sistema deverá impedir o avanço e exibir uma mensagem amigável utilizando React Toastify.

---

# Página Cliente

Objetivo:

Coletar os dados necessários para entrega.

Campos obrigatórios:

Nome

Telefone

Endereço completo

Forma de pagamento

Campo opcional:

Observações

Exemplos de observações:

Sem cebola

Tocar a campainha

Entregar na portaria

Todos os campos obrigatórios deverão ser validados antes de permitir o avanço.

Os dados deverão ser salvos automaticamente no LocalStorage.

---

# Página Resumo

Objetivo

Permitir que o cliente revise completamente o pedido.

Deverá apresentar:

Produtos escolhidos

Quantidade de cada produto

Extras

Quantidade dos extras

Subtotal

Total

Dados do cliente

Forma de pagamento

Observações

Botão Voltar

Botão Enviar Pedido

---

# Envio

Ao clicar em "Enviar Pedido"

O sistema deverá:

Gerar uma mensagem formatada.

Codificar utilizando encodeURIComponent.

Abrir automaticamente o WhatsApp.

Não haverá integração com API.

Não haverá backend.

---

# Fluxo de Erros

Caso o usuário tente:

Avançar sem selecionar produtos.

Avançar sem preencher os dados obrigatórios.

Enviar pedido vazio.

O sistema deverá impedir a ação e apresentar mensagens amigáveis utilizando React Toastify.

---

# Fluxo de Sucesso

Pedido válido

↓

Resumo correto

↓

Clique em Enviar Pedido

↓

WhatsApp aberto automaticamente

↓

Cliente envia a mensagem para o restaurante

---

# Experiência do Usuário

O usuário deverá conseguir realizar um pedido completo em menos de dois minutos.

Toda a navegação deverá ser intuitiva, rápida e responsiva.

A aplicação deverá possuir poucos cliques, botões claros e feedback visual em todas as ações importantes.
