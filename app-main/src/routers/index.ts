import { createRouter, createWebHistory } from 'vue-router';
const routes = [
  {
    path: '/',
    redirect: '/main/first',
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/login.vue"),
  },
  {
    path: "/main/:pathxx(.*)*", //通配所有路由
    name: "Main",
    meta: {
      title: '根路由',
    },
    component: () => import(/* webpackChunkName: "main" */ '@/views/index.vue'),
  },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
