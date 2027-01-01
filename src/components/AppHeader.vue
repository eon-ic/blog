<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ref } from 'vue'
import { Search, FileText, Tags, User } from 'lucide-vue-next'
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
  <!-- 移动端液体玻璃 Dock -->
  <nav class="dock">
    <RouterLink to="/" active-class="active"><FileText :size="20" /><span>文章</span></RouterLink>
    <RouterLink to="/tags" active-class="active"><Tags :size="20" /><span>标签</span></RouterLink>
    <RouterLink to="/resume" active-class="active"><User :size="20" /><span>简历</span></RouterLink>
    <button @click="search?.show()"><Search :size="20" /><span>搜索</span></button>
  </nav>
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
.dock {
  display: none;
}
@media (max-width: 640px) {
  .nav a,
  .search-btn {
    display: none;
  }
  .inner {
    padding-top: 14px;
    padding-bottom: 14px;
  }
  .dock {
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    bottom: calc(14px + env(safe-area-inset-bottom));
    z-index: 40;
    display: flex;
    gap: 4px;
    padding: 6px;
    border-radius: 999px;
    /* 液体玻璃：半透明 + 高模糊 + 高光描边 */
    background: color-mix(in srgb, var(--bg) 55%, transparent);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid color-mix(in srgb, var(--text) 12%, transparent);
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, #fff 45%, transparent),
      0 12px 32px rgba(0, 0, 0, 0.18);
  }
  .dock a,
  .dock button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 7px 16px;
    border: none;
    background: none;
    border-radius: 999px;
    color: var(--muted);
    font-size: 11px;
    cursor: pointer;
    transition: all 0.25s ease;
  }
  .dock a.active {
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 16%, transparent);
    box-shadow: inset 0 1px 0 color-mix(in srgb, #fff 35%, transparent);
  }
  .dock a:active,
  .dock button:active {
    transform: scale(0.92);
  }
}
</style>
