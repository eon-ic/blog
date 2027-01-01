<script setup lang="ts">
import { computed, ref } from 'vue'
import PostItem from '@/components/PostItem.vue'
import { allTags, posts } from '@/posts'

const activeTag = ref('全部')
const filtered = computed(() =>
  activeTag.value === '全部' ? posts : posts.filter((p) => p.tags.includes(activeTag.value)),
)
</script>

<template>
  <section class="hero">
    <div class="section-title">HELLO, I'M EON</div>
    <h1>写代码，折腾 Arch，<br />记录一点一点的进步。</h1>
    <p class="intro">前端开发 / Linux / 工具折腾。这里是我的个人博客，文章不定期更新。</p>
  </section>

  <div class="tags">
    <button
      v-for="tag in ['全部', ...allTags]"
      :key="tag"
      :class="{ active: activeTag === tag }"
      @click="activeTag = tag"
    >
      {{ tag }}
    </button>
  </div>

  <PostItem v-for="post in filtered" :key="post.slug" :post="post" />
</template>

<style scoped>
.hero {
  padding: 40px 0 8px;
}
.hero h1 {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.25;
  margin: 10px 0;
}
.intro {
  font-size: 15px;
  color: var(--muted);
  line-height: 1.7;
  margin: 0;
}
.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 24px 0 4px;
}
.tags button {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  border-radius: 999px;
  padding: 4px 14px;
  font-size: 13px;
  cursor: pointer;
}
.tags button.active {
  background: var(--text);
  color: var(--bg);
  border-color: var(--text);
}
</style>
