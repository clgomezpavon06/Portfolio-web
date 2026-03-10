<script setup lang="ts">

import { HouseHeart } from 'lucide-vue-next';

</script>


<template>
    <header class="flex justify-between items-center bg-[#4874b5]/80 backdrop-blurborder-b-2 border-[#2f496f]  px-6 py-3 font-archive tracking-wide">
         <RouterLink to="homeRoute">
            <HouseHeart
         class=" mt-2 mb-2 md:h-15 md:w-17  h-10 w-10  text-[#fdeeca]  hover:bg-[#fdeeca]
          hover:text-[#2f496f]  transition-colors md:ml-5 "
         />
        </RouterLink>
        <p class="text-[#fdeeca]  md:text-[24px] mt-3 md:mt-5 font-archive"> ~mis proyectos~ </p>

<nav class="flex gap-4 mt-5"> 
   
            <button class="border-2 border-[#2f496f] px-4 py-1 bg-[#fdeeca] hover:-translate-y-1 transition text-[#2f496f]">
                 <RouterLink to="/misproyectos">
                    Intro
                 </RouterLink>            
            </button>
       


            <button class="border-2 border-[#2f496f] px-4 py-1 bg-[#fdeeca] hover:-translate-y-1 transition text-[#2f496f]">
                 <RouterLink to="/misproyectos/galeria" >
                    Galería
                 </RouterLink>            
            </button>
       
</nav>

  </header>
    <section class="h-screen w-screen overflow-hidden fixed flex flex-col justify-center items-center text-center px-6 bg-[#fdeeca]">
 <main>
     
  
  <RouterView />

</main>
    <img   class=" to-background absolute inset-0 w-full h-full object-cover opacity-20 -z-10" src="/imagines/fondo.jpg" alt="">

    </section>
   

 




</template>


<style scoped>

</style>