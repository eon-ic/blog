<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { posts } from '@/posts'
import { projects } from '@/projects'

// 同一个详情页组件，靠路由 meta.kind 区分文章 / 项目
const route = useRoute()
const isProject = computed(() => route.meta.kind === 'project')

const post = computed(() => {
  if (isProject.value) {
    const p = projects.find((x) => x.slug === route.params.slug)
    return p && { title: p.name, meta: `${p.date} · ${p.tech}`, content: p.desc }
  }
  const p = posts.find((x) => x.slug === route.params.slug)
  return p && { title: p.title, meta: `${p.date} · ${p.tags.join(' / ')}`, content: p.content }
})

const back = computed(() =>
  isProject.value
    ? { to: '/resume', label: '← 返回简历' }
    : { to: '/', label: '← 返回文章列表' },
)
</script>

<template>
  <article v-if="post" class="post">
    <div class="meta">{{ post.meta }}</div>
    <h1>{{ post.title }}</h1>
    <!-- content 是自己 Markdown 渲染出的 HTML，可信 -->
    <div class="content" v-html="post.content" />
    <RouterLink :to="back.to" class="back">{{ back.label }}</RouterLink>
  </article>
  <p v-else class="not-found">内容不存在，<RouterLink to="/">回首页</RouterLink></p>
</template>

<style scoped>
.post {
  padding-top: 40px;
}
.meta {
  font-size: 13px;
  color: var(--faint);
}
h1 {
  font-size: 30px;
  font-weight: 800;
  line-height: 1.3;
  margin: 10px 0 24px;
}
.content {
  font-size: 16px;
  line-height: 1.8;
}
.content :deep(h2) {
  font-size: 22px;
  margin: 32px 0 12px;
}
.content :deep(code) {
  font-family: 'JetBrains Mono', monospace;
  background: var(--accent-soft);
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 14px;
}
.content :deep(pre) {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 16px;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.6;
}
.content :deep(pre code) {
  background: none;
  padding: 0;
}
.content :deep(blockquote) {
  border-left: 3px solid var(--accent);
  margin: 16px 0;
  padding: 4px 16px;
  color: var(--muted);
}
.content :deep(img) {
  max-width: 100%;
  border-radius: 10px;
}

.content :deep(h2) {
  border-left: 4px solid var(--accent);
  padding-left: 12px;
}
.content :deep(h3) {
  font-size: 18px;
  margin: 24px 0 10px;
}
.content :deep(p) {
  margin: 14px 0;
}
.content :deep(a) {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: var(--accent-soft);
}
.content :deep(a:hover) {
  text-decoration-color: var(--accent);
}
.content :deep(strong) {
  color: var(--text);
  font-weight: 700;
}
.content :deep(ul),
.content :deep(ol) {
  padding-left: 24px;
  margin: 14px 0;
}
.content :deep(li) {
  margin: 6px 0;
}
.content :deep(li::marker) {
  color: var(--accent);
}
.content :deep(blockquote) {
  background: var(--accent-soft);
  border-radius: 0 10px 10px 0;
  padding: 10px 16px;
}
.content :deep(blockquote p) {
  margin: 4px 0;
}
.content :deep(hr) {
  border: none;
  border-top: 1px solid var(--border);
  margin: 32px 0;
}
.content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0;
  font-size: 14px;
}
.content :deep(th),
.content :deep(td) {
  border: 1px solid var(--border);
  padding: 8px 12px;
  text-align: left;
}
.content :deep(th) {
  background: var(--surface);
  font-weight: 600;
}
.content :deep(tr:nth-child(even) td) {
  background: var(--surface);
}
.back {
  display: inline-block;
  margin-top: 40px;
  color: var(--muted);
  font-size: 14px;
}
.back:hover {
  color: var(--accent);
}
.not-found {
  padding-top: 40px;
  color: var(--muted);
}
</style>
