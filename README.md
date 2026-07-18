# Cozinha Piola - Cardápio Online

Aplicação web responsiva para o restaurante brasileiro **Cozinha Piola**, localizado na Argentina.

O cliente monta seu pedido de feijoada de forma simples e rápida, e envia diretamente para o WhatsApp do restaurante. Sem necessidade de login, cadastro ou backend.

## Stack

- **React 19** — Biblioteca para construção de interfaces
- **TypeScript 6** — Tipagem estática
- **Vite 8** — Bundler e dev server
- **React Router DOM 7** — Roteamento SPA
- **CSS Modules** — Estilização encapsulada por componente
- **React Icons** — Ícones (Hero Icons)
- **React Toastify** — Notificações toast
- **LocalStorage** — Persistência de dados do cliente

## Como executar

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

Para verificar lint:

```bash
npm run lint
```

## Estrutura de pastas

```
src/
├── assets/          # Imagens, ícones, logo (futuro)
├── components/      # Componentes reutilizáveis
│   ├── Button       # Botão com variantes primary/secondary, loading, disabled
│   ├── Counter      # Controle de quantidade (+/-)
│   ├── Input        # Campo de texto reutilizável
│   ├── Textarea     # Campo de texto multilinha
│   ├── Select       # Select de forma de pagamento
│   ├── Header       # Cabeçalho com logo e nome
│   ├── Footer       # Rodapé com ano e agradecimento
│   ├── Banner       # Banner principal (placeholder)
│   ├── ProductCard  # Card de feijoada
│   ├── ExtraCard    # Card de extra
│   ├── PriceTag     # Exibição de valor monetário (ARS)
│   ├── SectionTitle # Título de seção
│   ├── PageContainer# Container centralizado com padding
│   ├── OrderSummary # Resumo do pedido (produtos, extras, totais)
│   └── ToastProvider# Provedor de notificações toast
├── contexts/        # Context API (estado global do pedido)
│   └── OrderContext  # Produtos, extras, quantidades, totais
├── hooks/           # Hooks personalizados
│   ├── useOrder      # Consome OrderContext
│   └── useLocalStorage # Persistência genérica no LocalStorage
├── layouts/         # Layouts compartilhados
│   └── MainLayout   # Header + Outlet + Footer
├── pages/           # Páginas (rotas)
│   ├── Home         # Seleção de produtos e extras
│   ├── Cliente      # Formulário de dados do cliente
│   └── Resumo       # Revisão do pedido e envio
├── services/        # Integrações externas
│   └── WhatsappService # Geração de mensagem e link wa.me
├── styles/          # Arquivos CSS globais
│   ├── reset.css    # Reset CSS
│   ├── variables.css# Variáveis CSS (cores, fontes, espaçamentos)
│   └── globals.css  # Estilos globais
├── types/           # Interfaces e tipos TypeScript
│   └── index.ts     # Product, Extra, Customer
├── utils/           # Funções auxiliares
│   └── calculateTotal.ts # calculateTotal, formatCurrency, calculateSubtotal
├── App.tsx          # Componente principal (rotas)
└── main.tsx         # Entry point
```

## Fluxo da aplicação

1. **Home** — O cliente seleciona feijoadas (La Mía, La Nuestra, La Familia) e extras (Farofa, Vinagrete, Mandioca Frita, Kale Crispy), definindo quantidades para cada item. Ao clicar em "Próximo", valida se há pelo menos um item selecionado.

2. **Cliente** — Formulário com campos obrigatórios (nome, telefone, endereço, forma de pagamento) e campo opcional (observações). Os dados são salvos automaticamente no LocalStorage e reaproveitados em pedidos futuros.

3. **Resumo** — Exibe todos os itens do pedido com quantidades, subtotais e valor total, além dos dados do cliente. O botão "Enviar Pedido" dispara o WhatsApp com a mensagem formatada.

4. **WhatsApp** — A mensagem é gerada, codificada com `encodeURIComponent` e enviada via link `wa.me` para o número do restaurante.

## Produtos

| Nome | Preço | Serve |
|------|-------|-------|
| La Mía | AR$ 18.000 | ~1 pessoa |
| La Nuestra | AR$ 31.000 | ~2 pessoas |
| La Familia | AR$ 44.000 | ~3 pessoas |

## Extras

| Extra | Preço |
|-------|-------|
| Farofa | AR$ 3.000 |
| Vinagrete | AR$ 3.000 |
| Mandioca Frita | AR$ 4.000 |
| Kale Crispy | AR$ 3.500 |

## Identidade Visual

- **Fundo:** vinho `#4B0F14` | **Destaques:** verde `#2D7D46` | **Botões/preços:** amarelo `#E3A61A`
- **Fontes:** Poppins (corpo), Bebas Neue (títulos)
- **Mobile First:** breakpoints 320px, 375px, 425px, 768px, 1024px, 1440px
- **CSS Modules:** cada componente possui seu próprio arquivo `.module.css`

## Documentação

A documentação completa do projeto está disponível na pasta `docs/`.
