import MarkdownIt from 'markdown-it'

export interface Post {
  slug: string
  title: string
  date: string
  tags: string[]
  summary: string
  content: string // Markdown 渲染后的 HTML
}

const md = new MarkdownIt({ html: true, linkify: true })

// 自动加载 posts/ 下所有 .md，文件名就是 slug
const modules = import.meta.glob('./*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parse(raw: string, slug: string): Post {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const meta: Record<string, string> = {}
  let body = raw
  if (match) {
    for (const line of match[1]!.split('\n')) {
      const i = line.indexOf(':')
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
    }
    body = match[2] ?? raw
  }
  return {
    slug,
    title: meta.title ?? slug,
    date: meta.date ?? '',
    tags: (meta.tags ?? '').replace(/^\[|\]$/g, '').split(',').map((t) => t.trim()).filter(Boolean),
    summary: meta.summary ?? '',
    content: md.render(body),
  }
}

export const posts: Post[] = Object.entries(modules)
  .map(([path, raw]) => parse(raw, path.replace('./', '').replace('.md', '')))
  .sort((a, b) => b.date.localeCompare(a.date))

export const allTags = [...new Set(posts.flatMap((p) => p.tags))]
