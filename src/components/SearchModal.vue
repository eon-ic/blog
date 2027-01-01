<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { posts } from '@/posts'

const open = ref(false)
const query = ref('')
const active = ref(0)
const input = ref<HTMLInputElement>()
const router = useRouter()

// 正文是 HTML，剥成纯文本再搜
const index = posts.map((p) => ({
  ...p,
  text: p.content.replace(/<[^>]+>/g, ''),
}))

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return index
  return index.filter((p) =>
    [p.title, p.summary, p.tags.join(' '), p.text].join(' ').toLowerCase().includes(q),
  )
})

watch(results, () => (active.value = 0))

async function show() {
  open.value = true
  query.value = ''
  await nextTick()
  input.value?.focus()
}

function go(slug: string) {
  open.value = false
  router.push(`/post/${slug}`)
}

function onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value ? (open.value = false) : show()
  } else if (!open.value) return
  else if (e.key === 'Escape') open.value = false
  else if (e.key === 'ArrowDown') {
    e.preventDefault()
    active.value = Math.min(active.value + 1, results.value.length - 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    active.value = Math.max(active.value - 1, 0)
  } else if (e.key === 'Enter' && results.value[active.value]) {
    go(results.value[active.value].slug)
  }
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))

defineExpose({ show })
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="overlay" @click.self="open = false">
      <div class="modal">
        <div class="input-row">
          <Search :size="18" />
          <input ref="input" v-model="query" placeholder="搜索文章标题、标签、正文…" />
          <kbd>ESC</kbd>
        </div>
        <div class="list">
          <button
            v-for="(p, i) in results"
            :key="p.slug"
            class="item"
            :class="{ active: i === active }"
            @mouseenter="active = i"
            @click="go(p.slug)"
          >
            <span class="item-title">{{ p.title }}</span>
            <span class="item-meta">{{ p.date }} · {{ p.tags.join(' / ') }}</span>
          </button>
          <p v-if="!results.length" class="empty">没有找到「{{ query }}」</p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 12vh 16px 16px;
  z-index: 50;
}
.modal {
  width: 100%;
  max-width: 560px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.25);
}
.input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
  color: var(--muted);
}
.input-row input {
  flex: 1;
  border: none;
  outline: none;
  background: none;
  color: var(--text);
  font-size: 16px;
}
.input-row kbd {
  font-size: 11px;
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 2px 6px;
  color: var(--faint);
}
.list {
  max-height: 50vh;
  overflow-y: auto;
  padding: 8px;
}
.item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-radius: 8px;
  padding: 10px 12px;
  cursor: pointer;
  color: var(--text);
}
.item.active {
  background: var(--accent-soft);
}
.item-title {
  font-size: 15px;
  font-weight: 600;
}
.item-meta {
  font-size: 12px;
  color: var(--muted);
}
.empty {
  text-align: center;
  color: var(--muted);
  padding: 24px 0;
  margin: 0;
}
</style>
