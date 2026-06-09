---
description: Convenções globais do projeto rules-example (Vue 3 + TypeScript + Pinia)
alwaysApply: true
---

# rules-example

Projeto Vue 3 + TypeScript + Pinia usado como demonstração de **AGENTS.md** e **rules escopadas**.

## Stack

- Vue 3 — Composition API com `<script setup lang="ts">`
- Pinia — gerenciamento de estado
- TypeScript strict mode
- Vite como bundler

## Convenções globais

- Use `const` em vez de `let` sempre que o valor não for reatribuído.
- Prefira `named exports` a `default exports` em arquivos `.ts`.
- Nunca use `any` — se o tipo for desconhecido, use `unknown` e faça narrowing.
- Mensagens de commit no formato Conventional Commits (`feat:`, `fix:`, `chore:`...).

## Estrutura de pastas

```
src/
  components/   ← componentes Vue
  stores/       ← Pinia stores
```