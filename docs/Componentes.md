# Componentes da Aplicação

## Objetivo

Toda a interface deverá ser construída utilizando componentes reutilizáveis.

Evitar repetição de código.

Cada componente deverá possuir responsabilidade única.

---

# Estrutura

components/

Button

Counter

ProductCard

ExtraCard

Input

Textarea

Select

Header

Footer

PageContainer

SectionTitle

OrderSummary

PriceTag

ToastProvider

---

# Header

Responsável por apresentar:

Logo

Nome do restaurante

Subtítulo

Não deverá possuir lógica.

---

# Footer

Responsável por apresentar:

Nome do restaurante

Mensagem de agradecimento

Ano

---

# Button

Botão reutilizável.

Deverá aceitar:

Texto

Ícone

Variante

Loading

Disabled

OnClick

---

# Counter

Responsável por controlar quantidades.

Botões:

-

*

Valor atual

Nunca permitir quantidade negativa.

---

# ProductCard

Representa uma feijoada.

Deverá receber:

Nome

Descrição

Itens inclusos

Preço

Quantidade

Imagem (opcional)

Controle de quantidade

---

# ExtraCard

Representa um extra.

Deverá conter:

Nome

Preço

Quantidade

Controle de quantidade

---

# Input

Componente reutilizável.

Utilizado para:

Nome

Telefone

Endereço

---

# Textarea

Responsável pelas observações.

Campo opcional.

---

# Select

Responsável pela forma de pagamento.

Opções sugeridas:

Dinheiro

PIX (caso exista)

Cartão de Débito

Cartão de Crédito

Outro

As opções poderão ser alteradas futuramente.

---

# SectionTitle

Responsável pelos títulos das seções.

Exemplos:

Produtos

Extras

Resumo

Dados do Cliente

---

# PriceTag

Exibe valores monetários.

Sempre utilizar o formato:

$ 18.000

$ 31.000

$ 44.000

Os valores deverão ser facilmente alteráveis através de uma constante.

---

# OrderSummary

Responsável por exibir:

Produtos

Extras

Quantidades

Subtotal

Total

Nunca realizar cálculos diretamente na interface.

---

# ToastProvider

Configuração central do React Toastify.

Todas as mensagens deverão passar por ele.

Nunca utilizar alert().

---

# Regras Gerais

Todos os componentes deverão:

- Ser escritos em TypeScript.
- Possuir tipagem completa.
- Utilizar CSS Modules.
- Possuir responsabilidade única.
- Ser reutilizáveis.
- Evitar código duplicado.
- Não conter regras de negócio complexas quando isso puder ser abstraído para hooks, utils ou contexts.

Cada componente deverá possuir seu próprio arquivo `.tsx` e seu respectivo arquivo `.module.css`, mantendo a organização e facilitando a manutenção do projeto.
