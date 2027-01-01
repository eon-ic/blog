import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    {
      path: '/post/:slug',
      name: 'post',
      component: () => import('@/views/PostView.vue'),
      meta: { kind: 'post' },
    },
    {
      path: '/project/:slug',
      name: 'project',
      component: () => import('@/views/PostView.vue'),
      meta: { kind: 'project' },
    },
    { path: '/tags', name: 'tags', component: () => import('@/views/TagsView.vue') },
    { path: '/resume', name: 'resume', component: () => import('@/views/ResumeView.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
