<script lang="ts" setup>
import Button from '@/components/ui/button/Button.vue';

 

</script>

<template>
    

 <section class="h-screen w-screen overflow-hidden fixed flex flex-col justify-center items-center text-center px-6 bg-[#fdeeca]">
    
 <div class="flex flex-row gap-15 justify-start mb-50 font-archive">
    <img src="/imagines/button.png" alt=""
    class="hidden md:block h-15 pb-5"
    >
    <Button 
    class="bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#f15443] hover:bg-[#fdeeca] hover:text-[#f15443]"> 
        <RouterLink to="/sobremí"> Sobre mí  </RouterLink> 
    </Button>
    <img src="/imagines/button.png" alt=""
    class="h-15 pb-5 hidden md:block"
    >
    <Button 
    class="bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#4874b5] hover:bg-[#fdeeca] hover:text-[#4874b5]"
    > 
        <RouterLink to="/misproyectos"> Mis proyectos  </RouterLink> 
    </Button>
    <img src="/imagines/button.png" alt=""
    class="h-15 pb-5 hidden md:block"
    >
    <Button 
    class="bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#f15443] hover:bg-[#fdeeca] hover:text-[#f15443]"
    > 
       <RouterLink to="/contacto"> Contacto </RouterLink> 
    </Button>
    <img src="/imagines/button.png" alt=""
    class="h-15 pb-5 hidden md:block"
    >
    </div>

<div class="flex">
 <img src="/imagines/estrellitadcha.png" alt=""
 class="h-30 object-contain  transition-transform duration-300 ease-out
 hover:rotate-2 hover:-translate-y-2"
 >

  <h1 class="text-8xl md:text-[150px] tracking-tight mb-1 text-[#f15443] font-display">
      Claragp
    </h1>
 <img src="/imagines/estrellitaizda.png" alt=""
 class="h-30 object-contain transition-transform duration-300 ease-out
 hover:rotate-2 hover:-translate-y-2 hidden md:block"
 >
</div>
   
  

    <!-- Subtítulo -->

    <p class="text-xl ml-25 md:ml-0 md:mb-0 md:text-xl max-w-xl font-archive mb-1 opacity-70 text-[#f15443]">
      Bienvenid@ a mi portfolio
    </p>

     <!-- Botones -->


   
<RouterLink to="/secreta">
  <img src="/imagines/guiño.png" alt=""
  class="h-40 object-contain transition-transform duration-300 ease-out
 hover:rotate-2 hover:-translate-y-2 pt-5"

  >
    
</RouterLink>

    <img   class=" to-background absolute inset-0 w-full h-full object-cover opacity-20 -z-10" src="/imagines/fondo.jpg" alt="">
   

    </section>

</template>

<style scoped>

</style>