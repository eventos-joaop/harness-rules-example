---
description: Convenções para componentes Vue em src/components/
globs: src/components/**/*.vue
alwaysApply: false
---

# Regras — Componentes Vue

## Nomenclatura

- Arquivos em **PascalCase**: `UserCard.vue`, `ProductList.vue`.
- Nunca use nomes de uma única palavra (`Card.vue` → `UserCard.vue`).

## Estrutura obrigatória do SFC

```vue
<script setup lang="ts">
// 1. imports
// 2. defineProps / defineEmits
// 3. composables / refs
// 4. funções
</script>

<template>
  <!-- markup -->
</template>

<style scoped>
/* estilos */
</style>
```

A ordem é sempre: `<script>` → `<template>` → `<style>`.

## Props

Sempre tipadas via interface + `defineProps<Props>()`:

```ts
// CORRETO
interface Props {
  userId: number
  name: string
  isActive?: boolean
}
const props = defineProps<Props>()

// ERRADO — não use o formato objeto de runtime
defineProps({ userId: Number })
```

## Emits

```ts
const emit = defineEmits<{
  select: [id: number]
  close: []
}>()
```

## Estilos

- Use sempre `<style scoped>`.
- Variáveis CSS em kebab-case: `--card-bg`, `--text-primary`.
