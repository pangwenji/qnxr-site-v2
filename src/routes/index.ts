import { createRouter, createWebHashHistory } from 'vue-router'

const routes: Array<any> = [
    {
        path: '/',
        name: 'home',
        component: () => import('@/pages/home/NewHome.vue'),
    },
    {
        path: '/old',
        name: 'old-home',
        component: () => import('@/pages/home/home.vue'),
    },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

export default router
