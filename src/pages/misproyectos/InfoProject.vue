<script setup lang="ts">
import { useRoute } from 'vue-router';
import { proyectos } from './data';
import { ref } from 'vue';

const route = useRoute()
const id = Number(route.params.id)

const proyecto = proyectos.find(p => p.id === id)
const velocidadPorImagen = 4 // segundos por imagen

const duracion = proyecto.images.length * velocidadPorImagen

const paused = ref(false)

const toggleScroll = () => {
  paused.value = !paused.value
}
</script>

<template>
 
<div class="min-h-screen  flex flex-col md:flex-row">

<!-- IZQUIERDA imágenes -->
<div class="w-full md:w-1/2  overflow-hidden">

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
class="w-72 md:w-full object-cover mr-6 md:mr-0 md:mb-6 shadow-xl bg-white p-2"
/>

</div>

</div>


<!-- DERECHA texto -->
<div class="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 py-10">

<h1 class="text-4xl font-bold mb-6 text-left font-archive  text-[#2f496f] ">
{{ proyecto.nomen }}
</h1>

<p class="text-[#2f496f] text-left font-archive text-lg">
{{ proyecto.descriptione }}
</p>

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
