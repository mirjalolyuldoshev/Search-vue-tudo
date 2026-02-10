import { createRouter, createWebHistory } from 'vue-router'
import Note from '@/components/Note.vue'
import Empty from '@/components/Empty.vue'

const routes = [
  {
    path: '/note',
    name: 'Note',
    component: Note
  },
  {
    path: '/empty',
    name: 'Empty',
    component: Empty
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
