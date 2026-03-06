import Contact from "@/pages/contacto/Contact.vue";
import Home from "@/pages/home/Home.vue";
import Projects from "@/pages/misproyectos/Projects.vue";
import AboutMe from "@/pages/sobremí/AboutMe.vue";
import Secret from "@/pages/secret/Secret.vue";
import Music from "@/pages/secret/Music.vue";
import Cine from "@/pages/secret/Cine.vue";

import { createRouter, createWebHashHistory } from "vue-router";
import Template from "@/pages/misproyectos/Template.vue";
import Introduction from "@/pages/misproyectos/Introduction.vue";
import InfoProject from "@/pages/misproyectos/InfoProject.vue";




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
      component: Template,
        children: [
    { path: '', 
      component: Introduction },
    { path: 'galeria', 
      component: Projects },
       {
      path: ':id',
      name: 'infoPoject',
      component: InfoProject
    }
    
  ]
},
    {
      path: '/contacto',
      name: 'contacto',
      component: Contact
    },
    {
      path: '/secreta',
      name: 'secreta',
      component: Secret,
    },
        {
          path: '/musica',
          name: 'musica',
          component: Music
        },
        {
          path: '/tv',
          name: 'tv',
          component: Cine 
        }
      ]
    }
)