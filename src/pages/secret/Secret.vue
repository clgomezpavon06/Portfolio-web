<script setup lang="ts">



</script>




<template>

     <section class="h-screen w-screen overflow-hidden fixed flex flex-col justify-center items-center text-center px-6 bg-[#441e89]">
    <div class="flex">
     <img src="/imagines/parte secreta/pececito.gif" alt=""
    class="h-20">
    <h1 class="text-7xl md:text-8xl tracking-tight mb-1 text-[#fdeeca] font-secret text-left">Enhorabuena,</h1>
    <img src="/imagines/parte secreta/pececito.gif" alt=""
    class="h-20">
  </div>
        
  <h2 class="text-5xl md:text-6xl tracking-tight mb-1 text-[#fdeeca] font-secret text-center">has encontrado mi archivo secreto</h2>
  <p class="text-xl md:text-3xl mt-10 max-w-250 tracking-tight mb-1 text-[#fdeeca] font-secret text-center">en esta sección no-oficial de mi página web,
             podrás cotillear mis referentes y obsesiones a lo largo de los años</p>

  <!-- botones especiales -->
  <div class="flex flex-row justify-between">
    <div class="flex flex-col">
      <RouterLink to="/musica">
         <img src="/imagines/parte secreta/disco.png" alt=""
    class="h-25 w-auto transition-transform duration-500 hover:rotate-180 mt-5"
    >
    <p class="font-archive text-[#fdeeca] text-xl">~música~</p>

      </RouterLink>
   
    </div>

    
     

    <img   class=" to-background absolute inset-0 w-full h-full object-cover opacity-50 -z-10" src="/imagines/parte secreta/fondoSecreto.jpg" alt="">
   
</div>
    </section>

</template>



<style scoped>

</style>