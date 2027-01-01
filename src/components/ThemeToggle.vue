<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
</script>

<template>
  <button class="toggle" @click="themeStore.toggle()" aria-label="切换主题">
    <Moon v-if="themeStore.theme === 'light'" :size="18" />
    <Sun v-else :size="18" />
  </button>
</template>

<style scoped>
.toggle {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  display: flex;
  padding: 4px;
}
.toggle:hover {
  color: var(--accent);
}
</style>
