<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Post } from '@/posts'

defineProps<{ post: Post }>()
</script>

<template>
  <article class="post-item">
    <div class="meta">{{ post.date }} · {{ post.tags.join(' / ') }}</div>
    <RouterLink :to="`/post/${post.slug}`" class="title">{{ post.title }}</RouterLink>
    <p class="summary">{{ post.summary }}</p>
  </article>
</template>

<style scoped>
.post-item {
  padding: 20px 0;
  border-bottom: 1px solid var(--border);
}
.meta {
  font-size: 13px;
  color: var(--faint);
}
.title {
  display: block;
  font-size: 20px;
  font-weight: 700;
  margin: 6px 0;
}
.title:hover {
  color: var(--accent);
}
.summary {
  margin: 0;
  font-size: 14px;
  color: var(--muted);
  line-height: 1.7;
}
</style>
