# Arquitetura do Projeto

## Objetivo

Este projeto será desenvolvido utilizando React com TypeScript seguindo boas práticas de arquitetura Front-end.

A aplicação deverá ser simples, organizada, reutilizável e de fácil manutenção.

---

# Stack

React

TypeScript

Vite

React Router DOM

CSS Modules

React Icons

React Toastify

---

# Estrutura de Pastas

```
src/

assets/
components/
contexts/
hooks/
layouts/
pages/
services/
styles/
types/
utils/

App.tsx
main.tsx
```

---

# Descrição das Pastas

## assets

Armazenará:

- imagens
- ícones personalizados
- logo
- background
- fontes (caso necessário)

---

## components

Componentes reutilizáveis da aplicação.

Exemplos:

- Button
- Card
- Counter
- Input
- Select
- TextArea
- Header
- Footer
- SummaryCard

Nenhum componente deverá conter regras de negócio complexas.

---

## contexts

Responsável pelo gerenciamento global da aplicação.

Inicialmente deverá existir:

OrderContext

Responsável por armazenar:

- produtos
- quantidades
- extras
- totais

---

## hooks

Hooks personalizados.

Exemplos:

- useLocalStorage
- useOrder
- useWhatsapp

---

## layouts

Layouts compartilhados.

Exemplo:

MainLayout

Responsável por:

Header

Footer

Container

---

## pages

Cada página representa uma rota.

Inicialmente deverão existir:

Home

Cliente

Resumo

---

## services

Funções responsáveis por integrações externas.

Inicialmente conterá:

WhatsappService

---

## styles

Arquivos globais.

Exemplos:

reset.css

variables.css

globals.css

---

## types

Todas as interfaces e tipos.

Exemplos:

Order

Customer

Product

Extra

PaymentMethod

---

## utils

Funções auxiliares.

Exemplos:

currency.ts

formatPhone.ts

generateWhatsappMessage.ts

calculateTotal.ts

---

# Navegação

React Router DOM.

Rotas:

/

Home

/cliente

Formulário

/resumo

Resumo

---

# Estado Global

O estado deverá ser centralizado utilizando Context API.

Não utilizar Redux.

Não utilizar Zustand.

Não utilizar MobX.

---

# Persistência

LocalStorage.

Somente os dados do cliente deverão ser persistidos.

Exemplo:

Nome

Telefone

Endereço

Forma de pagamento

Observação

O pedido deverá existir apenas durante a navegação.

---

# Componentização

Cada componente deverá possuir responsabilidade única.

Evitar componentes muito grandes.

Sempre reutilizar componentes.

---

# Estilização

Toda estilização deverá utilizar exclusivamente CSS Modules.

Não utilizar:

- Tailwind CSS
- Bootstrap
- Styled Components
- Emotion

---

# Responsividade

Todo componente deverá funcionar em:

320px

375px

425px

768px

1024px

1440px

O desenvolvimento deverá seguir o conceito Mobile First.

---

# Organização do Código

Toda função deverá possuir um único objetivo.

Evitar repetição de código.

Criar funções reutilizáveis.

Criar componentes reutilizáveis.

Evitar arquivos gigantes.

Sempre utilizar TypeScript corretamente.

Nunca utilizar any.
