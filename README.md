# DespensaCerta

O **DespensaCerta** é um app web para controle de despensa, validade de produtos e lista de compras automática. Ele faz parte da ideia de ecossistema **VidaCerta**, junto ao ContaCerta.

## Objetivo

Ajudar pessoas comuns a responderem perguntas simples do dia a dia:

- O que eu tenho em casa?
- O que está acabando?
- O que está vencendo?
- O que preciso comprar?

## Funcionalidades

- Cadastro de itens da despensa
- Categorias: Alimentos, Bebidas, Limpeza, Higiene, Remédios, Pet e Outros
- Controle de quantidade atual e estoque mínimo
- Data de validade
- Status automático:
  - Normal
  - Acabando
  - Vencendo
  - Vencido
- Dashboard com resumo da despensa
- Filtros por nome, categoria e status
- Lista de compras automática
- Botões para aumentar/diminuir quantidade
- Marcar item como restocado
- Dados salvos no LocalStorage
- Botão para adicionar dados de exemplo
- Leitura de validade por foto usando OCR com Tesseract.js

## Tecnologias usadas

- React
- Vite
- JavaScript
- CSS puro
- LocalStorage
- Tesseract.js

## Como rodar localmente

Instale as dependências:

```bash
npm install
```

Rode o projeto:

```bash
npm run dev
```

Abra o link informado no terminal, geralmente:

```bash
http://localhost:5173/
```

No Windows, se o PowerShell bloquear scripts, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Como funciona o OCR

No formulário de cadastro, o usuário pode escolher uma foto da validade do produto. O app usa o Tesseract.js para tentar reconhecer o texto da imagem e buscar datas em formatos como:

- 12/08/2026
- 12-08-26
- 12.08.2026
- 2026-08-12

A data encontrada é preenchida automaticamente, mas o usuário deve conferir antes de salvar.

## Observação importante

A leitura por foto pode falhar dependendo da qualidade da imagem, reflexo, embalagem amassada ou texto apagado. Por isso, o campo de validade manual continua disponível.

## Melhorias futuras

- Login de usuário
- Banco de dados com Supabase
- Sincronização entre celular e PC
- Modo PWA instalável
- Notificações de produtos vencendo
- Leitor de código de barras
- Cadastro por voz
- Compartilhamento da despensa com família
- Histórico de consumo
- Comparação de preço por mercado
