import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from './pages/Dashboard.vue'
import Dashboard_Stations from './pages/dashboard_stations.vue'
import Dashboard_Bicycles from './pages/dashboard_bicycles.vue'
import Dashboard_Routes from './pages/dashboard_routes.vue'

const routerHistory = createWebHistory()

const router = createRouter({
  history: routerHistory,
  routes: [
    {
      path: '/',
      component:
        Dashboard 
    },
    {
      path: '/stations',
      component:
        Dashboard_Stations 
    },
    {
      path: '/bicycles',
      component:
        Dashboard_Bicycles 
    },
    {
      path: '/routes',
      component:
        Dashboard_Routes 
    },
  ]
})

export default router
