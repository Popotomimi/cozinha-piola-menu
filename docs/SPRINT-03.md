# Sprint 03 - Formulário do Cliente

## Objetivo

Criar o formulário responsável por coletar os dados necessários para a entrega.

Ao finalizar esta Sprint os dados deverão permanecer salvos no LocalStorage.

---

# Antes de iniciar

Ler toda a documentação.

Não alterar funcionalidades existentes.

Implementar somente esta Sprint.

---

# Página Cliente

Implementar completamente a página.

Campos obrigatórios:

Nome

Telefone

Endereço completo

Forma de pagamento

Campo opcional:

Observações

---

# Componentes

Utilizar os componentes reutilizáveis criados anteriormente.

Input

Textarea

Select

Button

---

# Forma de Pagamento

Criar um Select contendo:

Dinheiro

Cartão de Débito

Cartão de Crédito

PIX (caso exista futuramente)

Outro

---

# Validações

Validar:

Nome obrigatório.

Telefone obrigatório.

Endereço obrigatório.

Forma de pagamento obrigatória.

Observações opcionais.

---

# LocalStorage

Criar um hook:

useLocalStorage

Responsável por:

Ler dados.

Salvar dados.

Atualizar dados.

Preencher automaticamente os campos quando existirem dados salvos.

---

# Navegação

Ao clicar em Próximo:

Caso todos os campos obrigatórios estejam válidos:

Salvar dados.

Navegar para:

/resumo

Caso contrário:

Exibir Toast informando os campos obrigatórios.

---

# Voltar

O botão Voltar deverá retornar para a Home.

Sem perder o pedido montado.

---

# Critérios para concluir

✔ Formulário funcionando.

✔ Validações funcionando.

✔ LocalStorage funcionando.

✔ Dados preenchidos automaticamente.

✔ Navegação funcionando.

✔ Toasts funcionando.

✔ Sem erros de TypeScript.

✔ Sem erros de ESLint.
