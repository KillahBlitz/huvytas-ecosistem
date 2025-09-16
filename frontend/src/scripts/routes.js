import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/huvytas-home/huvytashome.vue'
import NortonLP from '../components/huvytas-norton/nortonlp.vue'
import TermsandConditions from '../components/terms-and-conditions/termsandconditions.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/norton', component:  NortonLP },
  { path: '/terms-and-conditions', component: TermsandConditions}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router