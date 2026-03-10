<script setup lang="ts">


import { proyectos } from './data';
import { computed, ref } from 'vue';
import { router } from '@/router';


//código genérico para paginadores
//const listaSimpsons = ref<Character[]>(characters.slice(0,6))
const inPagina = 2
const nuncPagina= ref(1)
const totalPaginae = Math.ceil(proyectos.length / inPagina)
const listaProyectos = computed(() => {
  const inicio = (nuncPagina.value - 1) * inPagina
  const fin= inicio + inPagina
  return proyectos.slice(inicio,fin)
})
const ireAdPagina = (pagina:number) => {
  if(pagina >= 1 && pagina <= totalPaginae ){
    nuncPagina.value = pagina
  }
}
const paginaNumeri: number[] = [...Array(totalPaginae)].map((_, i)=> i + 1)

const irProyecto = (id:number) => {
  router.push(`/misproyectos/${id}`)
}
</script>


<template>
  <div>
 <div class="grid grid-cols-1 md:grid-cols-2 gap-10 p-10">
<div
v-for="(proyecto, index) in listaProyectos"
:key="proyecto.id"
class="relative bg-[#fcf5e3] p-3 pb-8 shadow-xl w-64 transition duration-300
hover:scale-105
group
cursor-pointer border-2 border-[#4874b5]  "
:class="index % 2 === 0 ? 'rotate-[-4deg]' : 'rotate-3'"
>


<img
:src="`/imagines/proyectos/${proyecto.imago}`"
class="w-full h-48 object-cover"
/>
<p class="text-center mt-4 text-lg text-[#4874b5] font-secret">
{{ proyecto.nomen}}
</p>

<div
class="absolute inset-0 bg-black/40 opacity-0
group-hover:opacity-100
transition
flex items-center justify-center"
>

<button
@click="irProyecto(proyecto.id)"
class="bg-[#fdeeca] text-[#4874b5] px-4 py-2 font-archive
hover:scale-110 transition"
>
Ver proyecto
  </button>

  
  </div>
  </div>
  </div> 
  <div class="">
 <button
@click="ireAdPagina(nuncPagina - 1)"
:disabled="nuncPagina === 1"
class=" "
:class="['md:hidden absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center shadow-lg ml-10 rounded-full font-archive ',
              nuncPagina === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#fdeeca] border-2 border-[#4874b5] text-[#4874b5] hover:bg-[#4874b5] hover:text-[#fdeeca] '
            ]"
>
←
</button>

<button
@click="ireAdPagina(nuncPagina + 1)"
:disabled="nuncPagina === totalPaginae"
class=""
 :class="['md:hidden absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center shadow-lg  mr-10 rounded-full font-archive',
              nuncPagina === totalPaginae
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#fdeeca] border-2 border-[#4874b5] text-[#4874b5] hover:bg-[#4874b5] hover:text-[#fdeeca]'
        ]"
>
→
</button>
  </div>
 
  
  </div>

 
       <div class="hidden md:flex items-center justify-center gap-2 mt-4">
          <button
            @click="ireAdPagina(nuncPagina - 1)"
            :disabled="nuncPagina === 1"
            :class="['px-4 py-2  font-archive transition-colors ',
              nuncPagina === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : '  text-[#4874b5] hover:bg-[#fdeeca] hover:text-[#4874b5] hover:border-2 hover:border-[#4874b5]'
            ]"
          >
            Anterior
          </button>

          <button
            v-for="pagina in paginaNumeri"
            @click="ireAdPagina(pagina)"
            :class="['w-10 h-10  font-archive transition-colors  ', 
            nuncPagina === pagina
            ? ' bg-[#2f496f] text-[#fdeeca]'
            : '  text-[#4874b5] hover:bg-[#fdeeca] hover:text-[#4874b5] hover:border-2 hover:border-[#4874b5] '
            ]"
          >
            {{ pagina }}
          </button>

          <button
             @click="ireAdPagina(nuncPagina + 1)"
              :disabled="nuncPagina === totalPaginae"
              :class="['px-4 py-2  font-archive transition-colors ',
              nuncPagina === totalPaginae
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : '  text-[#4874b5] hover:bg-[#fdeeca] hover:text-[#4874b5] hover:border-2 hover:border-[#4874b5]'
        ]"
            
          >
            Siguiente
          </button>
        </div>
</template>

<style scoped>

</style>