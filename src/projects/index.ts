import MarkdownIt from 'markdown-it'

export interface Project {
  slug: string
  name: string
  date: string
  tech: string
  order: number
  summary: string // 简历页显示的简介
  desc: string // 详情页正文，Markdown 渲染后的 HTML
}

const md = new MarkdownIt({ html: true, linkify: true })

const modules = import.meta.glob('./*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parse(raw: string, slug: string): Project {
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
    name: meta.name ?? '',
    date: meta.date ?? '',
    tech: meta.tech ?? '',
    order: Number(meta.order ?? 99),
    summary: meta.summary ?? '',
    desc: md.render(body.trim()),
  }
}

export const projects: Project[] = Object.entries(modules)
  .map(([path, raw]) => parse(raw, path.replace('./', '').replace('.md', '')))
  .sort((a, b) => a.order - b.order)
