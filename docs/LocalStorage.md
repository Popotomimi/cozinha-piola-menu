# LocalStorage

## Objetivo

A aplicação utilizará o LocalStorage apenas para armazenar as informações do cliente, tornando a experiência mais rápida em pedidos futuros.

Não haverá autenticação.

Não haverá banco de dados.

Nenhuma informação será enviada para servidores.

Todos os dados permanecerão apenas no navegador do usuário.

---

# Dados Persistidos

Somente os seguintes campos deverão ser armazenados:

Nome

Telefone

Endereço Completo

Forma de Pagamento

Observações

---

# Estrutura

customer

{
"name": "",
"phone": "",
"address": "",
"paymentMethod": "",
"observation": ""
}

---

# Dados que NÃO devem ser armazenados

Nunca salvar:

- Produtos escolhidos
- Quantidade de produtos
- Extras
- Quantidade dos extras
- Valor total
- Histórico de pedidos

Essas informações deverão existir apenas em memória durante a navegação.

Ao fechar a aplicação ou atualizar a página, o pedido poderá ser perdido.

---

# Carregamento

Ao abrir a página do formulário do cliente, o sistema deverá verificar se existe o objeto "customer" no LocalStorage.

Caso exista:

Preencher automaticamente todos os campos do formulário.

Caso não exista:

Exibir o formulário vazio.

---

# Atualização

Sempre que o usuário concluir o formulário, os dados deverão ser atualizados no LocalStorage.

Nunca criar múltiplas chaves para o mesmo tipo de informação.

Utilizar apenas uma chave.

---

# Remoção

O sistema não deverá apagar automaticamente os dados do cliente.

Esses dados deverão permanecer armazenados até que o usuário limpe manualmente os dados do navegador.

---

# Hook

Criar um hook reutilizável.

Nome sugerido:

useLocalStorage

Responsabilidades:

- Ler dados
- Salvar dados
- Atualizar dados
- Tratar erros de leitura

---

# Segurança

Nunca armazenar informações sensíveis.

Nunca armazenar dados bancários.

Nunca armazenar senhas.

A aplicação deverá respeitar a privacidade do usuário.
