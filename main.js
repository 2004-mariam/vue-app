import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/HomePage.vue';
import Products from '../views/ProductsList.vue';
import About from '../views/AboutUS.vue';
import Cart from '../views/CartSummry.vue';
import Contact from '../views/ContactForm.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/products', name: 'Products', component: Products },
  { path: '/about', name: 'About', component: About },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/contact', name: 'Contact', component: Contact },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;