
<script setup lang="ts">
import { scrollToSection } from '@/utils/scrollToSection';
import NavigatorPrimarius from '@/components/NavigatorPrimarius.vue'
import {
  Instagram,
  Linkedin,
  Music2, // para tiktok
  Palette, // behance
  PenLine, // substack
} from "lucide-vue-next"
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import { ref } from 'vue';



const menuItems = [
  {
  label: 'Redes sociales',
  href:'#socialmedia',
  onClick: () => scrollToSection('#socialmedia')
  },
  {
  label: 'Encargos',
  href:'#orders',
  onClick: () => scrollToSection('#orders')
  }
]



interface Social {
  name: string
  icon: any
  url: string
  x: number
  y: number
  frase: string
}

const socials: Social[] = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/tuusuario",
    x: 20,
    y: 40,
    frase: "@claragp_2812"
  },
  {
    name: "Behance",
    icon: Palette,
    url: "https://behance.net/tuusuario",
    x: 60,
    y: 20,
    frase: "Clara Gómez-Pavón"
  },
  {
    name: "TikTok",
    icon: Music2,
    url: "https://tiktok.com/@tuusuario",
    x: 75,
    y: 65,
    frase: "Movimiento e intuición."
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/tuusuario",
    x: 40,
    y: 80,
    frase: "Clara Gómez-Pavón"
  }
]

</script>


<template>
<NavigatorPrimarius 
        :items="menuItems"
        home-route="/"
        />
 <section id="socialmedia">
  <div class="min-h-screen min-w-screen bg-[#fdeeca] flex justify-center items-center flex-col">
        <h1 class="text-7xl md:text-8xl tracking-tight mb-1 text-[#f15443] font-display text-left">Contacto</h1>
        <!-- <div class="flex"> -->
     <!-- <Card class="rounded-full bg-[#f15443] w-20 h-10 hover:w-40 transition-all mt-7"
     v-for="Social in socials">
    <CardContent>
    <img class="text-2xl font-display text-[#fdeeca]">
          {{ Social.icon}}
        </img>
    </CardContent>
    </Card> -->

   <!-- </div> -->
    
    </div>


 </section>

  <section id="orders">
  <div class="min-h-screen min-w-screen bg-[#fdeeca] flex justify-center items-center">
        <h1 class="text-7xl md:text-8xl tracking-tight mb-1 text-[#f15443] font-display text-left">Encargos</h1>
    </div>

    

 </section>
  
</template>

<style scoped>

</style>