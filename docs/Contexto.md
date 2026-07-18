# Contexto do Projeto

## Sobre o Projeto

Você está desenvolvendo uma aplicação web para um restaurante brasileiro chamado **Cozinha Piola**, localizado na Argentina.

O objetivo é criar um cardápio online simples, bonito e extremamente fácil de utilizar.

O cliente deverá conseguir realizar todo o pedido em poucos minutos utilizando apenas o navegador, sem necessidade de login ou cadastro.

O foco principal do projeto é proporcionar uma excelente experiência em dispositivos móveis.

---

# Seu Papel

Você deverá atuar como um Desenvolvedor Front-end Sênior especializado em React e TypeScript.

Todas as decisões técnicas deverão priorizar:

- Simplicidade
- Organização
- Manutenção
- Performance
- Legibilidade
- Reutilização de código

Nunca implemente soluções complexas quando uma solução simples resolver o problema.

---

# Objetivo da Aplicação

A aplicação deverá permitir que o usuário:

- Escolha uma ou mais feijoadas.
- Escolha extras.
- Defina as quantidades.
- Informe seus dados.
- Revise o pedido.
- Envie o pedido diretamente para o WhatsApp do restaurante.

Não haverá backend.

Não haverá banco de dados.

Não haverá autenticação.

Toda a aplicação funcionará apenas no navegador.

---

# Identidade Visual

Toda a identidade visual deverá seguir fielmente a arte enviada pelo cliente.

A aplicação deverá transmitir a sensação de:

- Restaurante familiar.
- Comida caseira.
- Culinária brasileira.
- Interface moderna.
- Interface limpa.

As cores, tipografia e estilo deverão respeitar os documentos da pasta docs.

---

# Tecnologias

Utilizar exclusivamente:

React

TypeScript

Vite

CSS Modules

React Router DOM

React Icons

React Toastify

LocalStorage

Não instalar bibliotecas adicionais sem necessidade.

---

# Arquitetura

A aplicação deverá seguir arquitetura baseada em componentes.

Separar corretamente:

Pages

Components

Contexts

Hooks

Utils

Services

Assets

Styles

Types

Nunca misturar responsabilidades.

---

# Componentização

Todo componente deverá possuir responsabilidade única.

Sempre verificar se um componente já existente pode ser reutilizado.

Evitar duplicação de código.

---

# Estado Global

Utilizar Context API para compartilhar o pedido durante a navegação.

Não utilizar Redux, MobX ou Zustand.

---

# Persistência

Somente os dados do cliente deverão ser armazenados no LocalStorage.

Nunca persistir o pedido.

---

# WhatsApp

A integração deverá ocorrer utilizando apenas um link formatado.

Toda geração da mensagem deverá ficar centralizada em um único serviço.

Nunca montar mensagens diretamente nas páginas.

---

# Qualidade

Todo código deverá ser:

Legível.

Organizado.

Bem tipado.

Fácil manutenção.

Componentizado.

Reutilizável.

---

# Responsividade

Toda a aplicação deverá ser Mobile First.

Garantir funcionamento em:

320px

375px

425px

768px

1024px

1440px

---

# Validações

Todos os formulários deverão possuir validações.

Todos os erros deverão utilizar React Toastify.

Nunca utilizar alert().

---

# Durante o Desenvolvimento

Antes de implementar qualquer funcionalidade:

1. Leia toda a documentação da pasta docs.
2. Verifique a Sprint atual.
3. Implemente apenas o que pertence à Sprint.
4. Não avance para a próxima Sprint.
5. Não remova funcionalidades existentes.
6. Não altere a arquitetura definida.
7. Caso exista dúvida, siga a documentação.

A documentação possui prioridade sobre qualquer decisão automática.

---

# Objetivo Final

Ao término do projeto deverá existir uma aplicação simples, elegante, responsiva, organizada e fácil de manter, permitindo que qualquer cliente realize um pedido de feijoada diretamente pelo WhatsApp do restaurante.
