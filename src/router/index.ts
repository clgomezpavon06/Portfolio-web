import Contact from "@/pages/contacto/Contact.vue";
import Home from "@/pages/home/Home.vue";
import Projects from "@/pages/misproyectos/Projects.vue";
import AboutMe from "@/pages/sobremí/AboutMe.vue";
import { createRouter, createWebHashHistory } from "vue-router";



export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    },
     {
      path: '/sobremí',
      name: 'sobremí',
      component: AboutMe
    },
    {
      path: '/misproyectos',
      name: 'misproyectos',
      component: Projects
    },
    {
      path: '/contacto',
      name: 'contacto',
      component: Contact
    }
  ]
})