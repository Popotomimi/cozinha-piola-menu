# Visão Geral do Projeto

## Nome do Projeto

Cozinha Piola - Cardápio Online

---

# Objetivo

Desenvolver uma aplicação web responsiva para um restaurante brasileiro localizado na Argentina chamado **Cozinha Piola**.

A aplicação permitirá que o cliente monte seu pedido de forma simples, rápida e intuitiva diretamente pelo celular ou computador.

Ao finalizar o pedido, todas as informações serão enviadas automaticamente para o WhatsApp oficial do restaurante utilizando um link formatado.

O sistema não possuirá backend nem banco de dados.

Todo o projeto será desenvolvido utilizando apenas tecnologias Front-end.

---

# Público Alvo

Clientes do restaurante Cozinha Piola que desejam realizar pedidos de feijoada para retirada ou entrega.

O principal acesso será através de dispositivos móveis.

---

# Objetivos da Aplicação

A aplicação deverá permitir que o cliente:

- Escolha uma ou mais feijoadas.
- Defina a quantidade de cada tamanho.
- Escolha extras.
- Defina a quantidade de cada extra.
- Informe seus dados para entrega.
- Revise o pedido antes do envio.
- Envie o pedido diretamente para o WhatsApp do restaurante.

---

# Produtos

O restaurante possui apenas três opções de feijoada.

## La Mía

Serve aproximadamente 1 pessoa.

Acompanha:

- Feijoada
- Arroz branco
- Kale crispy
- Mandioca frita
- Farofa
- Vinagrete

---

## La Nuestra

Serve aproximadamente 2 pessoas.

Acompanha:

- Feijoada
- Arroz branco
- Kale crispy
- Mandioca frita
- Farofa
- Vinagrete

---

## La Familia

Serve aproximadamente 3 pessoas.

Acompanha:

- Feijoada
- Arroz branco
- Kale crispy
- Mandioca frita
- Farofa
- Vinagrete

---

# Extras

Os extras disponíveis são:

- Farofa
- Vinagrete
- Mandioca frita
- Kale crispy

Cada extra possui sua própria quantidade.

---

# Fluxo da Aplicação

O fluxo deverá ser extremamente simples.

Home

↓

Seleção dos produtos

↓

Formulário do cliente

↓

Resumo do pedido

↓

Enviar para WhatsApp

---

# Persistência

A aplicação não utilizará banco de dados.

Somente as informações do cliente serão armazenadas no LocalStorage para facilitar pedidos futuros.

Os itens do pedido nunca deverão ser armazenados permanentemente.

---

# Integração

A única integração externa será com o WhatsApp utilizando um link formatado.

Nenhuma API externa será utilizada.

---

# Tecnologias

React

TypeScript

Vite

React Router DOM

CSS Modules

React Icons

React Toastify

LocalStorage

---

# Responsividade

Toda a aplicação deverá funcionar perfeitamente nos seguintes dispositivos:

- Celulares
- Tablets
- Notebooks
- Computadores

O Mobile First deverá ser priorizado.

---

# Objetivos Técnicos

O código deverá ser:

- Simples
- Limpo
- Organizado
- Reutilizável
- Componentizado
- Totalmente tipado
- Fácil manutenção

---

# Escopo

Este projeto não possui:

- Login
- Cadastro
- Banco de dados
- Backend
- Painel administrativo
- Integração com meios de pagamento
- Controle de estoque

A única finalidade da aplicação é facilitar a realização de pedidos pelo WhatsApp.
