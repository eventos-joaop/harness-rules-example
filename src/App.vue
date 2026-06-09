<script setup lang="ts">
import { onMounted } from 'vue'
import { useUserStore } from './stores/user'
import UserCard from './components/UserCard.vue'

const userStore = useUserStore()

onMounted(() => {
  userStore.users = [
    { id: 1, name: 'Ana Silva', email: 'ana@example.com', isActive: true },
    { id: 2, name: 'Bruno Costa', email: 'bruno@example.com', isActive: false },
    { id: 3, name: 'Carla Mendes', email: 'carla@example.com', isActive: true },
  ]
})

function handleSelect(id: number) {
  userStore.select(id)
}
</script>

<template>
  <main style="max-width: 480px; margin: 2rem auto; padding: 0 1rem; font-family: sans-serif">
    <h1>Rules Example</h1>
    <p v-if="userStore.selectedId">Selecionado: ID {{ userStore.selectedId }}</p>
    <div style="display: flex; flex-direction: column; gap: 1rem">
      <UserCard
        v-for="user in userStore.users"
        :key="user.id"
        :userId="user.id"
        :name="user.name"
        :email="user.email"
        :isActive="user.isActive"
        @select="handleSelect"
      />
    </div>
  </main>
</template>
