<script setup lang="ts">
import { ref } from 'vue';

const ventanaAbierta = ref<'musica' | 'peliculas' | 'movies' | 'places' | null>(null)
</script>




<template>

     <section class="h-screen w-screen overflow-hidden fixed flex flex-col justify-center items-center text-center px-6 ">
      <RouterLink to="/">

    <img src="/imagines/parte secreta/casita.png" alt="" class="h-20 md:h-35 hover:-translate-y-1 hover:scale-105 transition-all">
      </RouterLink>
    <div class="flex">
     <img src="/imagines/parte secreta/pececito.gif" alt=""
    class="md:h-20 h-15 mt-10">
    <h1 class="text-6xl md:text-8xl mt-10 tracking-tight mb-1 text-[#f2739f] font-display text-left">Enhorabuena</h1>
    <img src="/imagines/parte secreta/pececito.gif" alt=""
    class="md:h-20 h-15 mt-10">
  </div>
        
  <h2 class="text-4xl md:text-6xl tracking-tight mb-1 text-[#f2739f] font-display text-center">has encontrado mi archivo secreto</h2>
  <p class="text-xl md:text-xl mt-5 max-w-250 tracking-tight mb-1 text-[#f2739f] font-archive text-center">en esta sección no-oficial de mi página web,
             podrás cotillear mis referentes y obsesiones a lo largo de los años</p>

  <!-- botones especiales -->
 <div class="flex flex-col md:flex-row md:gap-10">

  <div class="flex flex-col items-center cursor-pointer"
@click="ventanaAbierta = 'musica'">

<img src="/imagines/parte secreta/disco.png"
class="h-25 transition-transform duration-500 hover:rotate-180 mt-5">

<p class="font-archive text-[#f2739f] text-xl">music.exe</p>

</div>
 <div class="flex flex-col items-center cursor-pointer"
@click="ventanaAbierta = 'places'">

<img src="/imagines/parte secreta/seashell.png"
class="h-30 transition-transform duration-500 hover:rotate-180 ">

<p class="font-archive text-[#f2739f] text-xl">places.exe</p>

</div>
<div class="flex flex-col items-center cursor-pointer"
@click="ventanaAbierta = 'movies'">

<img src="/imagines/parte secreta/movies.jpg"
class="h-25 transition-transform duration-500 hover:rotate-180 mt-5">

<p class="font-archive text-[#f2739f] text-xl mt-1">movies.exe</p>

</div>
 </div>
   
   <div v-if="ventanaAbierta"
class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

<div class="bg-pink-100 p-6 border-2 border-[#d673f2] w-[90%] max-w-xl relative">

<button
@click="ventanaAbierta = null"
class="absolute top-2 right-3 text-xl text-[#d673f2]">
✕
</button>

<!-- CONTENIDO -->

<div v-if="ventanaAbierta === 'musica'">

  <h2 class="text-3xl mb-4 font-archive text-[#d673f2]">Mis artistas favoritos</h2>

  <div class="flex flex-row">

    <img src="/imagines/parte secreta/oliviarodrigo.gif" alt="" class="h-35 ml-10">
    <ul class="space-y-2 font-archive text-[#d673f2]">
<li>1. Olivia Rodrigo</li>
<li>2. Conan Gray</li>
<li>3. Djo</li>
<li>4. McFly</li>
<li>5. Wallows</li>
 


</ul>
 <img src="/imagines/parte secreta/wallows.gif" alt="" class="h-35 ">
  </div>




<h2 class="text-3xl mt-4 mb-4 font-archive text-[#d673f2]">Mi playlist >>></h2>

<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/playlist/69cpDdUHmZPPqbvo6Rxk2Q?utm_source=generator" width="100%" height="152" frameBorder="0"  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>

</div>
<div v-if="ventanaAbierta === 'movies'">

<h2 class="text-3xl mb-4 font-archive text-[#d673f2]">Top 3 pelis recomendadas</h2>

<ul class="font-archive text-[#d673f2] mb-10">
<li>1. Lady Bird</li>
<li>2. Sing Street</li>
<li>3. Begin Again</li>
</ul>

<iframe class="w-105 h-60 md:w-130 md:h-80"  src="https://www.youtube.com/embed/fuWTcmjnEGY?si=PdX_FXAN1aPAmgEL" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div v-if="ventanaAbierta === 'places'">

<h2 class="text-3xl mb-4 font-archive text-[#d673f2]">Mi lugar favorito del mundo</h2>
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6319.385704584895!2d-0.6990561541595717!3d37.63291208808537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd632209a2a82ef3%3A0xa0c0869def13c413!2sFaro%20Cabo%20de%20Palos!5e0!3m2!1ses!2ses!4v1773173505743!5m2!1ses!2ses" class="w-105 h-80 md:w-130 md:h-100" style="border:0;" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

</div>
</div>
</div>
    
     

    <img   class=" to-background absolute inset-0 w-full h-full object-cover opacity-50 -z-10" src="/imagines/parte secreta/fondorosaDef.jpg" alt="">
   

    </section>

</template>



<style scoped>

</style>