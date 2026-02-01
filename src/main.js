
import { createApp } from 'vue'
import App from './App.vue'
import router from './scripts/routes'
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';


router.afterEach((to) => {
  const defaultTitle = 'Huvytas';
  document.title = to.meta.title || defaultTitle;


  document.body.classList.remove('norton', 'forU');

  if (to.path.includes('norton')) {
    document.body.classList.add('norton');
    setFavicon('/public/logo-page.png');
  } else if (to.path.includes('forU')) {
    document.body.classList.add('forU');
    setFavicon('/public/Logo-4you.ico');
  } else {
    setFavicon('/public/huvytas_logo.jpg'); 
  }
});


function setFavicon(path) {
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = path;
}


createApp(App).use(router).mount('#app')
