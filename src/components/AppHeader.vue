<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ref } from 'vue'
import { Search } from 'lucide-vue-next'
import ThemeToggle from './ThemeToggle.vue'
import SearchModal from './SearchModal.vue'

const search = ref<InstanceType<typeof SearchModal>>()
</script>

<template>
  <header class="header">
    <div class="container inner">
      <RouterLink to="/" class="logo">Eon<span class="dot">.</span>log</RouterLink>
      <nav class="nav">
        <RouterLink to="/" active-class="active">文章</RouterLink>
        <RouterLink to="/tags" active-class="active">标签</RouterLink>
        <RouterLink to="/resume" active-class="active">简历</RouterLink>
        <button class="search-btn" @click="search?.show()">
          <Search :size="14" /> 搜索 <kbd>⌘K</kbd>
        </button>
        <ThemeToggle />
      </nav>
    </div>
  </header>
  <SearchModal ref="search" />
</template>

<style scoped>
.header {
  border-bottom: 1px solid var(--border);
}
.inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 18px;
  padding-bottom: 18px;
}
.logo {
  font-size: 20px;
  font-weight: 700;
}
.dot {
  color: var(--accent);
}
.nav {
  display: flex;
  gap: 20px;
  align-items: center;
  font-size: 14px;
  color: var(--muted);
}
.nav a:hover {
  color: var(--text);
}
.search-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 5px 10px;
  color: var(--muted);
  font-size: 13px;
  cursor: pointer;
}
.search-btn:hover {
  color: var(--text);
}
.search-btn kbd {
  font-size: 11px;
  color: var(--faint);
}
.nav a.active {
  color: var(--text);
  font-weight: 600;
  border-bottom: 2px solid var(--accent);
  padding-bottom: 2px;
}
</style>
