<script lang="ts" setup>
import Button from '@/components/ui/button/Button.vue';



</script>

<template>

 <section class="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-[#fdeeca]">

    <!-- Nombre -->
    <h1 class="text-8xl md:text-100xl tracking-tight mb-1 text-[#f15443] font-display">
      Claragp
    </h1>

    <!-- Subtítulo -->

    <p class="text-xl md:text-xl max-w-xl mb-12 opacity-70 text-[#f15443]">
      Bienvenid@ a mi portfolio
    </p>

     <!-- Botones -->

    <div class="flex flex-row gap-4">
    <Button 
    class="bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#f15443] hover:bg-[#fdeeca] hover:text-[#f15443]"> 
        <RouterLink to="/sobremí"> Sobre mí  </RouterLink> 
    </Button>
    <Button 
    class="bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#f15443] hover:bg-[#fdeeca] hover:text-[#f15443]"
    > 
        <RouterLink to="/misproyectos"> Mis proyectos  </RouterLink> 
    </Button>
    <Button 
    class="bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#f15443] hover:bg-[#fdeeca] hover:text-[#f15443]"
    > 
       <RouterLink to="/contacto"> Contactos  </RouterLink> 
    </Button>
    </div>
   
    </section>

</template>

<style scoped>

</style>