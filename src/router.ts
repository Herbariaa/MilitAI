import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from './views/HomeView.vue';

// Keep old hash links working after the move to history routing.
const legacyHash = window.location.hash;
const legacyHashMap: Record<string, string> = {
  '/': '/',
  '/about': '/about',
  '/projects': '/projects',
  '/tools/word2md': '/projects/any2md',
  '/tools/docrag': '/projects/docrag',
  '/tools/portfolio': '/projects/invest-opt-engine',
  '/tools/agent-guard': '/projects/agent-guard',
};

if (legacyHash.startsWith('#/')) {
  const [legacyPath, legacyQuery = ''] = legacyHash.slice(1).split('?');
  const target =
    legacyHashMap[legacyPath] ??
    (legacyPath.startsWith('/projects/') && legacyPath.length > '/projects/'.length ? legacyPath : null);
  if (target) {
    window.history.replaceState(null, '', `${target}${legacyQuery ? `?${legacyQuery}` : ''}${window.location.search}`);
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'MilitAI | Militate against the odds' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('./views/ProjectsView.vue'),
    meta: { title: '项目矩阵 · MilitAI | Militate against the odds' },
  },
  {
    path: '/projects/:slug',
    name: 'project',
    component: () => import('./views/ProjectDetailView.vue'),
    meta: { title: '项目 · MilitAI | Militate against the odds' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('./views/AboutView.vue'),
    meta: { title: '关于我们 · MilitAI | Militate against the odds' },
  },
  { path: '/tools/word2md', redirect: '/projects/any2md' },
  { path: '/tools/docrag', redirect: '/projects/docrag' },
  { path: '/tools/portfolio', redirect: '/projects/invest-opt-engine' },
  { path: '/tools/agent-guard', redirect: '/projects/agent-guard' },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 96 };
    }
    return { top: 0 };
  },
});

router.afterEach((to) => {
  const title = to.meta.title as string | undefined;
  if (title) document.title = title;
});

export default router;
