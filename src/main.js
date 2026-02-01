
import { createApp } from 'vue'
import App from './App.vue'
import router from './scripts/routes'
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';


router.afterEach((to) => {
  const defaultTitle = 'Huvytas';
  document.title = to.meta.title || defaultTitle;

  document.body.classList.remove('norton', 'fouryou');

  if (to.path.includes('norton')) {
    document.body.classList.add('norton');
  } else if (to.path.includes('fouryou')) {
    document.body.classList.add('fouryou');
  }
});



createApp(App).use(router).mount('#app')
