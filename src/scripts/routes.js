import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/huvytas-home/huvytashome.vue'
import NortonLP from '../components/huvytas-norton/nortonlp.vue'
import forULP from '../components/huvytas-forU/forUlp.vue'
import TermsandConditions from '../components/terms-and-conditions/termsandconditions.vue'

const routes = [
  { path: '/', component: Home, meta: { title: 'Home', icon: '/huvytas_logo.jpg' } },
  //{ path: '/norton', component: NortonLP, meta: { title: 'Norton', icon: '/logo-page.png' } },
  { path: '/fouryou', component: forULP, meta: { title: '4you', icon: '/Logo-4you.ico' } },
  { path: '/terms-and-conditions', component: TermsandConditions, meta: { title: 'Términos y Condiciones', icon: '/huvytas_logo.jpg' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Huvytas'
  const link = document.querySelector("link[rel~='icon']")
  if (link) {
    link.href = to.meta.icon || '/huvytas_logo.jpg'
  }
})

export default router