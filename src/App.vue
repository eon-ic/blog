<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useThemeStore } from '@/stores/theme'

// 初始化主题（读 localStorage / 系统偏好并同步到 html）
useThemeStore()
</script>

<template>
  <AppHeader />
  <main class="container">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped>
main {
  min-height: 60vh;
}
</style>
