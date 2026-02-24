const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'index', component: () => import('pages/IndexPage.vue') },
      { path: 'team', name: 'team', component: () => import('pages/Team.vue') },
      { path: 'store', name: 'store', component: () => import('pages/Store.vue') },
      { path: 'store/:id', name: 'checkout', component: () => import('pages/Checkout.vue') },
      { path: 'shaping_room', name: 'shaping_room', component: () => import('pages/ShapingRoom.vue') },
      // { path: '', component: () => import('pages/Construcao.vue') }
    ]
  },
  {
    path: '/admin',
    component: () => import('layouts/AdminLayout.vue'),
    children: [
      { path: '', name:'auth', component: () => import('pages/admin/auth.vue') },
      { path: '/index', name:'admin', component: () => import('pages/admin/Admin.vue') },
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
