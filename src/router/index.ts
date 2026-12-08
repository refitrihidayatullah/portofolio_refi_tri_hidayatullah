import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children:[
        { path: '', component: () => import('@/views/AboutView.vue'),meta: { title: 'About' } },
        { path: 'project', component: () => import('@/views/ProjectView.vue'),meta: { title: 'Project' } },
        { path: 'project/:slug', component: () => import('@/views/ProjectDetailView.vue'), meta: { title: 'Project' } },
        { path: 'resume', component: () => import('@/views/ResumeView.vue'),meta: { title: 'Resume' } },
        { path: 'contact', component: () => import('@/views/ContactView.vue'),meta: { title: 'Contact' } },
      ],
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
  ],
})

export default router
