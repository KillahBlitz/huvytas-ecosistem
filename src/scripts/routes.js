import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/huvytas-home/huvytashome.vue'
import NortonLP from '../components/huvytas-norton/nortonlp.vue'
import TermsandConditions from '../components/terms-and-conditions/termsandconditions.vue'

const routes = [
  { path: '/', component: Home, meta: { title: 'Home' } },
  { path: '/norton', component: NortonLP, meta: { title: 'Norton' } },
  { path: '/terms-and-conditions', component: TermsandConditions, meta: { title: 'Términos y Condiciones' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router