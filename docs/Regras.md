# Regras de Desenvolvimento

## Objetivo

Este documento define todas as regras obrigatórias que deverão ser seguidas durante o desenvolvimento deste projeto.

Essas regras possuem prioridade sobre qualquer decisão automática da IA.

---

# Tecnologias Permitidas

React

TypeScript

Vite

React Router DOM

CSS Modules

React Icons

React Toastify

LocalStorage

---

# Tecnologias Proibidas

Não utilizar:

Tailwind CSS

Bootstrap

Material UI

Chakra UI

Styled Components

Emotion

Redux

MobX

Zustand

jQuery

Axios (não haverá backend)

Qualquer biblioteca que não seja realmente necessária.

---

# TypeScript

Nunca utilizar:

any

Sempre utilizar:

Interfaces

Types

Enums quando fizer sentido

Tipagem completa em:

Componentes

Hooks

Utils

Contexts

Props

Eventos

---

# CSS

Toda estilização deverá utilizar exclusivamente CSS Modules.

Cada componente deverá possuir seu próprio arquivo:

Componente.tsx

Componente.module.css

Nunca utilizar CSS inline, exceto em casos extremamente específicos.

---

# Componentização

Todo componente deverá possuir responsabilidade única.

Evitar componentes com muitas responsabilidades.

Sempre reutilizar componentes antes de criar novos.

---

# Organização

Separar corretamente:

Pages

Components

Hooks

Utils

Types

Contexts

Services

Assets

Nunca criar arquivos desnecessários.

---

# Estado Global

Utilizar apenas Context API.

Não utilizar bibliotecas externas para gerenciamento de estado.

---

# Hooks

Sempre criar hooks reutilizáveis quando existir lógica compartilhada.

Exemplos:

useOrder

useLocalStorage

---

# Utils

Toda regra de negócio reutilizável deverá ficar em Utils.

Exemplos:

Calcular total

Formatar moeda

Formatar telefone

Gerar mensagem

Nunca repetir código.

---

# Toasts

Todos os feedbacks deverão utilizar React Toastify.

Nunca utilizar:

alert()

confirm()

prompt()

---

# Responsividade

Todo componente deverá funcionar perfeitamente em:

320px

375px

425px

768px

1024px

1440px

Priorizar Mobile First.

---

# Performance

Evitar renderizações desnecessárias.

Utilizar memoização apenas quando realmente necessária.

Não otimizar prematuramente.

Priorizar código simples.

---

# Código

Todo código deverá ser:

Limpo

Legível

Organizado

Componentizado

Reutilizável

Tipado

Documentado quando necessário

---

# Boas Práticas

Seguir princípios como:

Responsabilidade Única (SRP)

Don't Repeat Yourself (DRY)

Keep It Simple (KISS)

Evitar overengineering.

---

# Git

Cada Sprint deverá resultar em um projeto funcional.

Ao finalizar uma Sprint:

- Garantir que não existam erros de TypeScript.
- Garantir que não existam erros de lint.
- Garantir que a aplicação execute normalmente.
- Somente então considerar a Sprint concluída.

Nunca iniciar a próxima Sprint antes que a atual esteja completamente finalizada.

---

# Regra Mais Importante

A IA deverá respeitar rigorosamente toda a documentação presente na pasta `docs`.

Caso exista conflito entre uma implementação e a documentação, a documentação deverá prevalecer.
