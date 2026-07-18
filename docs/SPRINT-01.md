# Sprint 01 - Estrutura da Interface

## Objetivo

Construir toda a estrutura visual da aplicação, sem implementar regras de negócio.

Ao finalizar esta Sprint a aplicação deverá possuir todas as páginas criadas e navegáveis, porém nenhum botão precisará executar ações relacionadas ao pedido.

---

# Antes de iniciar

Leia todos os documentos da pasta docs.

Respeite toda a arquitetura definida.

Não implemente funcionalidades pertencentes às próximas Sprints.

---

# Criar o Layout Principal

Criar um MainLayout responsável por manter a estrutura visual da aplicação.

O Layout deverá conter:

- Header
- Conteúdo principal
- Footer

Todas as páginas deverão utilizar este Layout.

---

# Header

Criar um Header contendo:

- Logo do restaurante
- Nome "Cozinha Piola"
- Texto "Brazilian Food"
- "Est. 2026"

O Header deverá ser responsivo.

Não criar menus.

---

# Footer

Criar um Footer simples contendo:

- Nome do restaurante
- Ano atual
- Texto de agradecimento

---

# Página Home

Criar a página inicial.

A Home deverá conter:

Banner principal.

Título.

Descrição curta.

Seção Produtos.

Seção Extras.

Botão Próximo.

Ainda não implementar nenhuma regra de negócio.

Todos os dados podem ser mockados.

---

# Banner

Criar uma área para receber posteriormente a imagem principal.

Enquanto a imagem definitiva não existir utilizar um placeholder.

O componente deverá ser facilmente substituído futuramente.

---

# Cards dos Produtos

Criar três ProductCards.

La Mía

La Nuestra

La Familia

Cada card deverá exibir:

Nome

Descrição

Preço

Itens inclusos

Área para quantidade (placeholder)

---

# Extras

Criar a seção Extras.

Adicionar os quatro extras definidos na documentação.

Cada ExtraCard deverá exibir:

Nome

Preço

Área para quantidade (placeholder)

---

# Botão Próximo

Criar o botão.

Nesta Sprint ele apenas navegará para:

/cliente

Não validar nenhuma informação.

---

# Página Cliente

Criar apenas a estrutura visual.

Campos:

Nome

Telefone

Endereço

Forma de pagamento

Observações

Botões:

Voltar

Próximo

Sem validações.

---

# Página Resumo

Criar apenas o layout.

Adicionar placeholders para:

Produtos

Extras

Dados do cliente

Total

Botões:

Voltar

Enviar Pedido

Sem regras de negócio.

---

# Responsividade

Todas as páginas deverão funcionar corretamente em:

320px

375px

425px

768px

1024px

1440px

---

# Critérios para concluir

A Sprint somente estará concluída quando:

✔ Todas as páginas existirem.

✔ Navegação funcionando.

✔ Layout responsivo.

✔ Componentes reutilizáveis criados.

✔ Sem erros de TypeScript.

✔ Sem erros de ESLint.

Não implementar regras de negócio.
