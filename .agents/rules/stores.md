---
description: Convenções para Pinia stores em src/stores/
globs: src/stores/**/*.ts
alwaysApply: false
---

# Regras — Pinia Stores

## Nomenclatura

- Arquivo em **camelCase**: `user.ts`, `shoppingCart.ts`.
- Função exportada com prefixo `use` + nome em PascalCase: `useUserStore`.
- O ID do store deve ser idêntico ao nome do arquivo: `defineStore('user', ...)`.

## Estrutura padrão (Setup Store)

```ts
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 1. Tipagem do estado
interface User {
  id: number
  name: string
}

export const useUserStore = defineStore('user', () => {
  // 2. State — refs
  const users = ref<User[]>([])
  const isLoading = ref(false)

  // 3. Getters — computeds
  const count = computed(() => users.value.length)

  // 4. Actions — funções async
  async function fetchUsers() {
    isLoading.value = true
    try {
      // chamada à API
    } finally {
      isLoading.value = false
    }
  }

  return { users, isLoading, count, fetchUsers }
})
```

## Regras de actions

- Actions **não** manipulam o DOM diretamente.
- Erros devem ser propagados — não engula exceções sem tratamento.
- Use `isLoading` para qualquer operação assíncrona exposta ao template.

## O que NÃO fazer

```ts
// ERRADO — Options Store (preferimos Setup Store neste projeto)
export const useUserStore = defineStore('user', {
  state: () => ({ users: [] }),
})

// ERRADO — ID diferente do nome do arquivo
export const useUserStore = defineStore('users', ...)
//                                       ^^^^^^ arquivo é user.ts
```
