import { createRouter, createWebHistory } from 'vue-router';
import ViewLog from '../views/ViewLog.vue';
import Orders from '../views/Orders.vue';
import OrderDetail from '../views/OrderDetail.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: ViewLog
    },
    {
      path: '/orders',
      name: 'orders',
      component: Orders
    },
    {
      path: '/orders/:id',
      name: 'order-detail',
      component: OrderDetail
    }
  ]
});

router.beforeEach((to) => {
  const token = localStorage.getItem('adminToken');
  const isAdminPage = to.path.startsWith('/orders');

  if (isAdminPage && !token) {
    return { name: 'login' };
  }

  if (to.name === 'login' && token) {
    return { name: 'orders' };
  }
});

export default router;