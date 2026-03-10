
<script setup lang="ts">
import { scrollToSection } from '@/utils/scrollToSection';
import NavigatorPrimarius from '@/components/NavigatorPrimarius.vue'
import {
  Instagram,
  Linkedin,
  Music2, // para tiktok
  Palette
} from "lucide-vue-next"
import { ref } from 'vue';
import type { DateValue } from 'reka-ui';
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'







const menuItems = [
  {
  label: 'Contacto',
  href:'#socialmedia',
  onClick: () => scrollToSection('#socialmedia')
  },
  {
  label: 'Encargos',
  href:'#orders',
  onClick: () => scrollToSection('#orders')
  }
]

const dies = ref<DateValue>() 

interface Social {
  name: string
  icon: any
  url: string
  user: string
}

const socials: Social[] = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/claragp_2812/",
    user: "@claragp_2812"
  },
  {
    name: "Behance",
    icon: Palette,
    url: "https://behance.net/tuusuario",
    user: "@claragp_2812"
  },
  {
    name: "TikTok",
    icon: Music2,
    url: "https://tiktok.com/@tuusuario",
    user: "@claragp_2812"
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/tuusuario",
    user: "@claragp_2812"
  }
]

</script>


<template>

   
<NavigatorPrimarius 
        :items="menuItems"
        home-route="/"
        />
        <section id="socialmedia">
<div class="min-h-screen w-full bg-[#fdeeca] flex justify-center items-center flex-col">
  <div class="flex flex-row gap-5">
    <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180">
 <h1 class="text-7xl md:text-8xl tracking-tight mb-1 text-[#f15443] font-display text-left">Contacto</h1>
 <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180">
  </div>
   
<div class="flex items-center">
   <div class="hidden md:block bg-[#fcf5e3] p-3 pb-8 shadow-xl w-80
            rotate-3
            hover:rotate-0
            hover:scale-105
            transition border-2 border-[#f15443] h-75">

  <img src="/imagines/yopeque.jpg" class="w-full object-cover"/>

  <p class="text-center mt-5 font-secret text-sm text-[#f15443]">
    ¿te interesa mi trabajo? ¡Contáctame!
  </p>

</div>

 
 <div class="flex flex-col justify-start md:flex-col gap-5 mt-10 ml-30">
        <div
          v-for="social in socials"
          :key="social.name"
          class="relative group flex flex-row items-center"
        >
  <component
      :is="social.icon"
      class="w-8 h-8 cursor-pointer transition duration-300 group-hover:scale-125 text-[#f15443]"
    />
<!-- tarjetita -->
    <div class="h-25 w-50 opacity-0 group-hover:opacity-100 bg-[#f15443] transition-all ml-5 rounded-md shadow-[#f15443] shadow-md
    flex flex-col justify-center items-center"> 
      
     <p class="font-archive text-[#fdeeca]">{{ social.name }} </p>
     <p class="text-[#fdeeca]">{{ social.user }}</p>
      <a
          :href="social.url"
          target="_blank"
          class="text-md text-[#fdeeca] hover:underline"
        >
          visitar perfil
        </a>
    </div>
  
  </div>
  <div class="rounded-md bg-[#f15443]">
  </div>
  </div> 

</div>
  </div>
 </section>
  <section id="orders">

     
  <div class="min-h-screen min-w-screen bg-[#fdeeca] flex justify-center items-center flex-col">
   <div class="flex flex-row gap-5">
    <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180">
     <h1 class="text-7xl md:text-8xl tracking-tight mb-8 text-[#f15443] font-display text-left">Encargos</h1>
 <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180">
  </div>
       
       
         <div class="w-full max-w-md mx-auto lg:max-w-none lg:w-1/2 ">
        <form  
 class="space-y-6 bg-[#fdeeca] border-2 border-[#f15443]  p-8 rounded-lg shadow-lg ">
          <div class="space-y-2">
                  
             <Label for="nomen" class="text-[#f15443] font-archive">Nombre</Label>
               <Input id="nomen" class="border-2 border-[#f15443] font-archive" required />


          </div>
                
          <div class="space-y-2">
              
            <Label for="cognomen" class="text-[#f15443] font-archive">
              
              Apellidos
            </Label>
               <Input id="cognomen" class="border-2 border-[#f15443] font-archive" required />

          </div>

          <div class="space-y-2">

    <Select required>
    <SelectTrigger class="border-2 bg-[#f15443] border-[#f15443] font-archive text-[#fdeeca]">
      <SelectValue class="text-[#fdeeca]" placeholder="Tipo de encargo" />
    </SelectTrigger>

          <SelectContent class="bg-white">
              <SelectItem value="rescatare">
               Ilustración
              </SelectItem>
              <SelectItem value="investigare">
                Diseño Gráfico
              </SelectItem>
              <SelectItem value="persequi">
               Desarrollo Web
              </SelectItem>
            </SelectContent>
  </Select>

          </div>

          <div class="space-y-2">

          <Label class="text-[#f15443] font-archive">Fecha de la reunión</Label>
           <Popover>
           <PopoverTrigger asChild>
            <Button variant="outline" class="border-2 bg-[#f15443] border-[#f15443] font-archive text-[#fdeeca] hover:bg-[#fdeeca] hover:text-[#f15443]">
            <span v-if="dies">
             {{ dies.day }}/{{ dies.month }}/{{ dies.year}}
            </span>

             <span v-else>
              Selecciona una fecha
            </span>
            </Button>
           </PopoverTrigger>
          <PopoverContent>
              <Calendar v-model="dies" class="border-2 bg-[#f15443] border-[#f15443] font-archive text-[#fdeeca]"/>

          </PopoverContent>
          </Popover>

          </div>

          <Button
          type="submit"
          class="bg-[#fdeeca] border-2 border-[#f15443] w-full text-[#f15443] font-archive hover:bg-[#f15443] hover:text-[#fdeeca]"
          > Enviar solicitud </Button>
            
        </form>
      </div>
    </div>
      

</section>
       



</template>

<style scoped>

</style>