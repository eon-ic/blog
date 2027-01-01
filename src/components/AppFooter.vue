<script setup lang="ts">
import { Rss } from 'lucide-vue-next'
import GithubIcon from './GithubIcon.vue'
</script>

<template>
  <footer class="footer">
    <div class="container inner">
      <span>© 2027 Eon · 文章 CC BY-NC-SA 4.0</span>
      <span class="links">
        <a href="https://github.com/eon-ic" target="_blank" rel="noopener"><GithubIcon :size="16" /></a>
        <a href="/rss.xml"><Rss :size="16" /></a>
      </span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  margin-top: 48px;
}
.inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 18px;
  padding-bottom: 18px;
  font-size: 13px;
  color: var(--faint);
}
.links {
  display: flex;
  gap: 16px;
}
.links a:hover {
  color: var(--accent);
}
</style>
