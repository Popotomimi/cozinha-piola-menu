# Sprint 02 - Sistema de Pedido

## Objetivo

Implementar toda a lógica responsável pela montagem do pedido.

Nesta Sprint o usuário deverá conseguir escolher produtos, extras e quantidades.

Ainda não será implementado o formulário do cliente.

---

# Antes de iniciar

Leia toda a documentação.

Não modificar funcionalidades implementadas anteriormente.

Implementar apenas esta Sprint.

---

# Order Context

Criar um OrderContext utilizando Context API.

O contexto será responsável por armazenar:

Produtos

Extras

Quantidades

Subtotal

Valor total

Métodos de atualização

---

# Produtos

Implementar os três produtos.

Cada produto deverá possuir:

Id

Nome

Descrição

Preço

Quantidade

---

# Extras

Implementar os extras.

Cada extra deverá possuir:

Id

Nome

Preço

Quantidade

---

# Counter

Criar um componente reutilizável.

Botões:

-

*

Nunca permitir quantidade negativa.

Sempre atualizar automaticamente o contexto.

---

# ProductCard

Substituir o placeholder da Sprint anterior pelo Counter funcional.

Atualizar automaticamente a quantidade.

---

# ExtraCard

Implementar o mesmo comportamento utilizando Counter.

---

# Cálculo

Criar utilitários responsáveis por:

Calcular subtotal.

Calcular total.

Formatar moeda.

Nunca realizar cálculos diretamente nos componentes.

---

# Navegação

Ao clicar em Próximo:

Caso exista pelo menos um item:

Navegar para:

/cliente

Caso contrário:

Exibir Toast informando que é necessário selecionar pelo menos um item.

---

# Toasts

Utilizar exclusivamente React Toastify.

Nunca utilizar alert().

---

# Critérios para concluir

✔ Produtos funcionando.

✔ Extras funcionando.

✔ Counter funcionando.

✔ Context API funcionando.

✔ Cálculo funcionando.

✔ Toast funcionando.

✔ Navegação funcionando.

✔ Sem erros de TypeScript.

✔ Sem erros de ESLint.
