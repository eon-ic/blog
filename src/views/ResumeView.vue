<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Download, Mail } from 'lucide-vue-next'
import GithubIcon from '@/components/GithubIcon.vue'

const mainSkills = ['Rust', 'Python']
const skills = ['Arch Linux', 'Vue 3', 'TypeScript', 'C++', 'Java', 'Git']

import { projects } from '@/projects'

function printResume() {
  window.print()
}
</script>

<template>
  <section class="resume">
    <div class="profile">
      <div class="avatar">🍊</div>
      <div>
        <h1>Eon</h1>
        <p class="role">前端开发 · 在校学生 · Arch Linux 用户</p>
        <div class="actions">
          <a class="chip" href="https://github.com/eon-ic" target="_blank" rel="noopener">
            <GithubIcon :size="14" /> eon-ic
          </a>
          <a class="chip" href="mailto:eon-dev@qq.com"><Mail :size="14" /> 邮箱</a>
          <button class="chip primary" @click="printResume">
            <Download :size="14" /> 下载 PDF 简历
          </button>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">技能</div>
      <div class="skills">
        <span v-for="s in mainSkills" :key="s" class="skill main">{{ s }}</span>
        <span v-for="s in skills" :key="s" class="skill">{{ s }}</span>
      </div>
    </div>

    <div class="section">
      <div class="section-title">项目经历</div>
      <div v-for="p in projects" :key="p.name" class="project">
        <div class="project-head">
          <RouterLink :to="`/project/${p.slug}`" class="project-name">{{ p.name }} →</RouterLink>
          <span class="project-date">{{ p.date }}</span>
        </div>
        <p class="project-desc">{{ p.summary }}</p>
        <div class="project-tech">{{ p.tech }}</div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">教育背景</div>
      <p class="edu">河南工业职业技术大学 · 电子商务专业 <span class="edu-date">2026 — 2029</span></p>
    </div>
  </section>
</template>

<style scoped>
.resume {
  padding-top: 36px;
}
.profile {
  display: flex;
  gap: 20px;
  align-items: center;
}
.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--accent-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  flex: none;
}
h1 {
  font-size: 28px;
  font-weight: 800;
  margin: 0;
}
.role {
  font-size: 15px;
  color: var(--muted);
  margin: 4px 0 0;
}
.actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  flex-wrap: wrap;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  border-radius: 999px;
  padding: 4px 14px;
  font-size: 13px;
  cursor: pointer;
}
.chip.primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  font-weight: 600;
}
.section {
  margin-top: 32px;
}
.skills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
}
.skill {
  border: 1px solid var(--border);
  background: var(--surface);
  border-radius: 8px;
  padding: 5px 14px;
  font-size: 14px;
}
.skill.main {
  background: var(--text);
  color: var(--bg);
  border-color: var(--text);
}
.project {
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
}
.project-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.project-name {
  font-size: 17px;
  font-weight: 700;
}
.project-date {
  font-size: 13px;
  color: var(--faint);
}
.project-desc {
  font-size: 14px;
  color: var(--muted);
  line-height: 1.7;
  margin: 5px 0 0;
}
.project-tech {
  font-size: 13px;
  color: var(--accent);
  margin-top: 6px;
}
.edu {
  font-size: 15px;
  margin: 14px 0 0;
}
.edu-date {
  color: var(--faint);
  font-size: 13px;
  margin-left: 8px;
}

@media print {
  .actions {
    display: none;
  }
}
</style>
