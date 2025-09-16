
import { createApp } from 'vue'
import App from './App.vue'
import router from './scripts/routes'
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';

// Cambiar el título de la página según la ruta
router.afterEach((to) => {
	const defaultTitle = 'Huvytas';
	document.title = to.meta.title || defaultTitle;
});

createApp(App).use(router).mount('#app')
