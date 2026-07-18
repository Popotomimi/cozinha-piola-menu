# Interface do Usuário (UI)

## Objetivo

A interface deverá ser simples, bonita, moderna e intuitiva, transmitindo a sensação de comida caseira brasileira.

Toda a identidade visual deverá ser inspirada na arte fornecida pelo cliente.

A aplicação deverá funcionar perfeitamente tanto em dispositivos móveis quanto em computadores.

O desenvolvimento deverá seguir o conceito Mobile First.

---

# Estrutura Geral

Todas as páginas deverão utilizar o mesmo padrão visual.

Layout:

Header

↓

Conteúdo

↓

Footer

O conteúdo deverá ficar centralizado utilizando um container com largura máxima de aproximadamente 1200px.

---

# Header

O Header deverá conter:

- Logo do restaurante
- Nome "Cozinha Piola"
- Texto "Brazilian Food"
- Est. 2026

A logo deverá ficar centralizada.

Não utilizar menu de navegação.

---

# Home

A Home deverá conter:

## Banner Principal

Imagem contendo:

- Logo
- Feijoada
- Frase

"Hecha con amor y sabor casero"

Essa imagem ocupará toda a largura disponível do container.

---

## Produtos

Logo abaixo do banner deverão aparecer os três cards de produtos.

Cada card deverá conter:

Nome

Descrição

Itens inclusos

Preço

Controle de quantidade

Botão de adicionar/remover quantidade

---

## Extras

Abaixo dos produtos deverá existir uma seção chamada:

Extras

Cada extra deverá possuir:

Nome

Preço

Controle de quantidade

Todos deverão funcionar independentemente.

---

## Botão Próximo

Na parte inferior deverá existir um botão grande.

Texto:

Próximo

Caso nenhum item tenha sido escolhido, o botão continuará habilitado, porém ao clicar deverá aparecer um Toast informando que é necessário selecionar pelo menos um item.

---

# Página Cliente

Campos:

Nome

Telefone

Endereço completo

Observações

Forma de pagamento

Botão:

Voltar

Próximo

Os campos deverão possuir labels.

Todos deverão possuir foco destacado.

Campos obrigatórios deverão ser identificados.

---

# Página Resumo

Deverá apresentar:

Resumo dos produtos

Resumo dos extras

Dados do cliente

Valor total

Forma de pagamento

Observações

Botões:

Voltar

Enviar Pedido

---

# Footer

Footer simples contendo:

Nome do restaurante

Ano

Mensagem:

Obrigado por escolher a Cozinha Piola.

---

# Toasts

Todas as mensagens deverão utilizar React Toastify.

Exemplos:

Pedido vazio

Pedido enviado

Campos obrigatórios

Erro inesperado

Sucesso

Nunca utilizar alert().

---

# Loading

Caso exista qualquer processamento visual, utilizar um pequeno loading discreto.

Não utilizar telas de carregamento complexas.

---

# Espaçamentos

Utilizar espaçamentos consistentes.

Padding entre 16px e 24px.

Gap entre componentes entre 16px e 32px.

Nunca deixar elementos muito próximos.

---

# Bordas

Cards:

Border Radius entre 12px e 18px.

Botões:

Border Radius entre 10px e 14px.

Inputs:

Border Radius entre 8px e 12px.

---

# Sombras

Utilizar sombras leves.

Evitar sombras exageradas.

O foco deverá ser na leitura e facilidade de uso.

---

# Acessibilidade

Todos os botões deverão possuir texto.

Todos os inputs deverão possuir label.

Todos os ícones deverão possuir significado visual.

O contraste entre texto e fundo deverá ser adequado.

Toda navegação deverá funcionar utilizando teclado.
