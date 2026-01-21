import { createRouter, createWebHashHistory } from 'vue-router';

const routes: Array<any> = [
    {
        path: '/',
        name: 'home',
        component: () => import('../pages/home/home.vue')
    },
    {
        path: '/company',
        name: 'company',
        component: () => import('../pages/company/company.vue')
    },
    {
        path: '/consumer-goods',
        name: 'consumer-goods',
        component: () => import('../pages/consumer-goods/consumer-goods.vue')
    },
    {
        path: '/electronic-cigarette',
        name: 'electronic-cigarette',
        component: () => import('../pages/electronic-cigarette/electronic-cigarette.vue')
    },
    {
        path: '/foreign-enterprise',
        name: 'foreign-enterprise',
        component: () => import('../pages/foreign-enterprise/foreign-enterprise.vue')
    },
    {
        path: '/Intelligent-manufacturing',
        name: 'Intelligent-manufacturing',
        component: () => import('../pages/Intelligent-manufacturing/Intelligent-manufacturing.vue')
    },
    {
        path: '/Internet-company',
        name: 'Internet-company',
        component: () => import('../pages/Internet-company/Internet-company.vue')
    },
    {
        path: '/blockchain',
        name: 'blockchain',
        component: () => import('../pages/blockchain/blockchain.vue')
    },
    {
        path: '/Interview-guidance',
        name: 'Interview-guidance',
        component: () => import('../pages/Interview-guidance/Interview-guidance.vue')
    },
    {
        path: '/remote-office',
        name: 'remote-office',
        component: () => import('../pages/remote-office/remote-office.vue')
    },
    {
        path: '/semiconductor',
        name: 'semiconductor',
        component: () => import('../pages/semiconductor/semiconductor.vue')
    },
    {
        path: '/urgent-positions',
        name: 'urgent-positions',
        component: () => import('../pages/urgent-positions/urgent-positions.vue')
    },

]
const router = createRouter({
    history: createWebHashHistory(),
    routes
})
export default router;