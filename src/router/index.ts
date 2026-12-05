import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/todos' },
    { path: '/todos', name: 'todos', component: () => import('../views/TodoListView.vue') },
    { path: '/members', name: 'members', component: () => import('../views/MemberListView.vue') },
  ],
})
