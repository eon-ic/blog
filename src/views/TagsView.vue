<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { allTags, posts } from '@/posts'

const count = (tag: string) => posts.filter((p) => p.tags.includes(tag)).length
</script>

<template>
  <section class="tags-page">
    <h1>标签</h1>
    <div class="tag-list">
      <RouterLink v-for="tag in allTags" :key="tag" to="/" class="tag">
        {{ tag }} <span class="count">{{ count(tag) }}</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.tags-page {
  padding-top: 40px;
}
h1 {
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 24px;
}
.tag-list {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.tag {
  border: 1px solid var(--border);
  background: var(--surface);
  border-radius: 999px;
  padding: 6px 16px;
  font-size: 14px;
}
.tag:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.count {
  color: var(--faint);
  font-size: 12px;
  margin-left: 4px;
}
</style>
