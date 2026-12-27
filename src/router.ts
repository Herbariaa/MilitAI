import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from './views/HomeView.vue';

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'MilitAI · AI 工程工具集' } },
  {
    path: '/tools/word2md',
    name: 'word2md',
    component: () => import('./views/Word2MdView.vue'),
    meta: { title: 'Word2MD · Word 转 Markdown · MilitAI' },
  },
  {
    path: '/tools/docrag',
    name: 'docrag',
    component: () => import('./views/DocragView.vue'),
    meta: { title: '文档检索问答 · docrag · MilitAI' },
  },
  {
    path: '/tools/portfolio',
    name: 'portfolio',
    component: () => import('./views/PortfolioView.vue'),
    meta: { title: '投资组合优化 · invest-opt-engine · MilitAI' },
  },
  {
    path: '/tools/agent-guard',
    name: 'agent-guard',
    component: () => import('./views/AgentGuardView.vue'),
    meta: { title: 'Agent 护栏演练 · agent-guard · MilitAI' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('./views/AboutView.vue'),
    meta: { title: '关于 · MilitAI' },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 80 };
    }
    return { top: 0 };
  },
});

router.afterEach((to) => {
  const title = to.meta.title as string | undefined;
  if (title) document.title = title;
});

export default router;
