import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/components/SobreMi.vue'),
    meta: { title: 'Sobre Mí' }
  },
  {
    path: '/proyectos',
    name: 'Proyectos',
    component: () => import('@/components/Proyectos.vue'),
    meta: { title: 'Proyectos' }
  },
  {
    path: '/habilidades',
    name: 'Habilidades',
    component: () => import('@/components/Habilidades.vue'),
    meta: { title: 'Habilidades' }
  },
  {
    path: '/experiencia',
    name: 'Experiencia',
    component: () => import('@/components/Experiencia.vue'),
    meta: { title: 'Experiencia' }
  },
  {
    path: '/contacto',
    name: 'Contacto',
    component: () => import('@/components/Contacto.vue'),
    meta: { title: 'Contacto' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || 'Portfolio'} - José Manuel`
  next()
})

export default router

