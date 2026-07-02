import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/employees',
  },
  {
    path: '/employees',
    name: 'employees',
    component: () => import('@/views/EmployeeView.vue'),
    meta: { title: 'Employee Management' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Page Not Found' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

/**
 * Global title guard — keeps the browser tab title in sync with the active
 * route, a small but expected polish detail for an enterprise product.
 */
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} · EMS` : 'Employee Management System'
  next()
})

export default router
