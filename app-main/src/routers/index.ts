import { createRouter, createWebHistory } from 'vue-router';
const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/login.vue"),
  },
  {
    path: "/main/:pathxx(.*)*",
    name: "Main",
    meta: {
      title: '根路由',
      requiresAuth: true
    },
    component: () => import(/* webpackChunkName: "main" */ '@/views/index.vue'),
  },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('isLogin') === 'true'
  
  if (to.meta.requiresAuth && !isLogin) {
    next('/login')
  } else if (to.path === '/login' && isLogin) {
    next('/main/first')
  } else {
    next()
  }
})

export default router;
