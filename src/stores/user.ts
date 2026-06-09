// Exemplo de store que segue as regras de .claude/rules/stores.md

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

interface User {
  id: number
  name: string
  email: string
  isActive: boolean
}

export const useUserStore = defineStore('user', () => {
  // State
  const users = ref<User[]>([])
  const isLoading = ref(false)
  const selectedId = ref<number | null>(null)

  // Getters
  const count = computed(() => users.value.length)
  const activeUsers = computed(() => users.value.filter(u => u.isActive))
  const selected = computed(() => users.value.find(u => u.id === selectedId.value) ?? null)

  // Actions
  async function fetchUsers() {
    isLoading.value = true
    try {
      const res = await fetch('/api/users')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      users.value = (await res.json()) as User[]
    } finally {
      isLoading.value = false
    }
  }

  function select(id: number) {
    selectedId.value = id
  }

  return { users, isLoading, selectedId, count, activeUsers, selected, fetchUsers, select }
})
