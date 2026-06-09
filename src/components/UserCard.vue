<script setup lang="ts">
// Exemplo de componente que segue as regras de .claude/rules/components.md

interface Props {
  userId: number
  name: string
  email: string
  isActive?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [id: number]
}>()

function handleClick() {
  emit('select', props.userId)
}
</script>

<template>
  <article
    class="user-card"
    :class="{ 'user-card--inactive': !isActive }"
    @click="handleClick"
  >
    <h2 class="user-card__name">{{ name }}</h2>
    <p class="user-card__email">{{ email }}</p>
    <span v-if="isActive" class="user-card__badge">Ativo</span>
  </article>
</template>

<style scoped>
.user-card {
  --card-bg: #ffffff;
  --text-primary: #1a1a1a;

  background: var(--card-bg);
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1rem;
  cursor: pointer;
}

.user-card--inactive {
  opacity: 0.5;
}

.user-card__name {
  color: var(--text-primary);
  margin: 0 0 0.25rem;
}

.user-card__email {
  color: #64748b;
  margin: 0;
  font-size: 0.875rem;
}

.user-card__badge {
  display: inline-block;
  margin-top: 0.5rem;
  padding: 0.125rem 0.5rem;
  background: #dcfce7;
  color: #16a34a;
  border-radius: 999px;
  font-size: 0.75rem;
}
</style>
