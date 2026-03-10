<script setup lang="ts">
import { useRoute } from 'vue-router';
import { proyectos } from './data';
import { ref } from 'vue';

const route = useRoute()
const id = Number(route.params.id)

const proyecto = proyectos.find(p => p.id === id)!
const velocidadPorImagen = 4 // segundos por imagen

const duracion = proyecto.images.length * velocidadPorImagen
const mostrarInfo = ref(false)

const paused = ref(false)

const toggleScroll = () => {
  paused.value = !paused.value
}
</script>

<template>
 
<div class="min-h-screen  flex flex-col md:flex-row">

<!-- imágenes -->
<div class="w-full md:w-1/2 overflow-hidden flex items-center justify-center md:block">
<div
class="scroll-track flex md:flex-col"
@click="toggleScroll"
:style="{ animationPlayState: paused ? 'paused' : 'running' ,
  animationDuration: duracion + 's'}"
>

<img
v-for="(img,index) in [...proyecto.images, ...proyecto.images]"
:key="index"
:src="img"
class="mt-10 w-72 md:w-full object-cover mr-6 md:mr-0 md:mb-6 shadow-xl  p-2"
/>

</div>

</div>


<!-- DERECHA texto -->
<div class="hidden md:flex w-full md:w-1/2  flex-col justify-center px-8 md:px-20 py-10">

<h1 class="text-4xl font-bold mb-6 text-left font-archive  text-[#2f496f] ">
{{ proyecto.nomen }}
</h1>

<p class="text-[#2f496f] text-left font-archive text-lg">
{{ proyecto.descriptione }}
</p>

</div>

<div class="flex justify-center items-center">
<button 
class="md:hidden fixed mt-50 font-archive bg-[#2f496f] text-[#fdeeca] px-4 py-2 rounded-lg shadow-lg"
@click="mostrarInfo = true"
>
¿Te interesa este proyecto?<br>
Pulsa aquí para más información
</button>

</div>

</div>

<div 
v-if="mostrarInfo"
class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
@click="mostrarInfo=false"
>

<div 
class="bg-[#fdeeca] max-w-sm p-6 rounded-xl shadow-xl text-left"
@click.stop
>

<h2 class="text-2xl font-bold mb-4 text-[#2f496f] font-archive">
{{ proyecto.nomen }}
</h2>

<p class="text-[#2f496f] font-archive">
{{ proyecto.descriptione }}
</p>

<button 
class="mt-4 bg-[#2f496f] text-[#fdeeca] px-3 py-1 rounded"
@click="mostrarInfo=false"
>
Cerrar
</button>

</div>

</div>

</template>

<style scoped>

.scroll-track{
display:flex;
animation: scrollHorizontal 25s linear infinite;
cursor:pointer;
}

@keyframes scrollHorizontal{

0%{
transform:translateX(0);
}

100%{
transform:translateX(-50%);
}

}

@media (min-width:768px){

.scroll-track{
flex-direction:column;
animation: scrollVertical 30s linear infinite;
}

@keyframes scrollVertical{

0%{
transform:translateY(0);
}

100%{
transform:translateY(-50%);
}

}

}
</style>
