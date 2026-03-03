<script setup lang="ts">
import { HouseHeart } from 'lucide-vue-next';
import { Card,CardContent } from '@/components/ui/card';
import { characters } from './data';
import { computed, ref } from 'vue';
import { router } from '@/router';
//código genérico para paginadores
//const listaSimpsons = ref<Character[]>(characters.slice(0,6))
const inPagina = 6
const nuncPagina= ref(1)
const totalPaginae = Math.ceil(characters.length / inPagina)
const listaProyectos = computed(() => {
  const inicio = (nuncPagina.value - 1) * inPagina
  const fin= inicio + inPagina
  return characters.slice(inicio,fin)
})
const ireAdPagina = (pagina:number) => {
  if(pagina >= 1 && pagina <= totalPaginae ){
    nuncPagina.value = pagina
  }
}
const paginaNumeri: number[] = [...Array(totalPaginae)].map((_, i)=> i + 1)
</script>


<template>

  <div class="bg-[#4874b5] h-20 flex flex-row justify-start">
         <RouterLink to="homeRoute">
            <HouseHeart
         class=" mt-2 mb-2 h-15 w-17 rounded-lg text-[#fdeeca]  hover:bg-[#fdeeca]
          hover:text-[#4874b5]  transition-colors ml-5"
         />
        </RouterLink>
  </div>

    <div class="min-h-screen min-w-screen bg-[#fdeeca]"> 
         <div class="flex flex-col items-center justify-center gap-8 w-full mx-auto"> 
      <header class="flex flex-col-reverse gap-20 justify-center items-center md:flex-row md:gap-12">
        
            <div class=" flex flex-row justify-center items-start px-6 py-10">
             
               <h1 class="text-7xl md:text-8xl tracking-tight mb-1 text-[#4874b5] font-display text-left">
                Mis proyectos                
               </h1>
            </div>
   </header>
   <div class="flex flex-col items-center justify-center gap-8 w-full max-w-350 my-8 mx-auto bg-[#fdeeca]">

    <div class="grid grid-cols-2 md:grid-cols-3 gap-8 mx-auto">

        <Card 
        class=" bg-[#4874b5] text-[#fdeeca] cursor-pointer w-55 h-60 hover:bg-[#fdeeca] hover:text-[#4874b5] hover:border-2 object-contain 
         hover:border-[#4874b5] transition-transform duration-300 ease-out hover:rotate-2 hover:-translate-y-2"
        v-for="character in listaProyectos"
        >
        <CardContent class="flex flex-col items-center gap-1 w-full px-0"
        @click="router.push(`/imagines/proyectos/${character.id}`)"
        >
          <img 
          :src="`/imagines/proyectos/${ character.imago }`" alt=""
          class="w-48 h-42 object-cover object-top mt-2 bg-[#fdeeca] rounded-t-md"
          >
          <h2 class="font-medium font-display text-lg ">{{ character.nomen }}</h2>
        </CardContent>
       </Card>
       </div>
       
       <div class="flex items-center justify-center gap-2 mt-4">
          <button
            @click="ireAdPagina(nuncPagina - 1)"
            :disabled="nuncPagina === 1"
            :class="['px-4 py-2 rounded-md font-medium transition-colors ',
              nuncPagina === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#4874b5]  text-[#fdeeca] hover:bg-[#fdeeca] hover:text-[#4874b5] hover:border-2 hover:border-[#4874b5]'
            ]"
          >
            Anterior
          </button>

          <button
            v-for="pagina in paginaNumeri"
            @click="ireAdPagina(pagina)"
            :class="['w-10 h-10 rounded-md font-medium transition-colors  ', 
            nuncPagina === pagina
            ? ' bg-[#2f496f] text-[#fdeeca]'
            : 'bg-[#4874b5]  text-[#fdeeca] hover:bg-[#fdeeca] hover:text-[#4874b5] hover:border-2 hover:border-[#4874b5] '
            ]"
          >
            {{ pagina }}
          </button>

          <button
             @click="ireAdPagina(nuncPagina + 1)"
              :disabled="nuncPagina === totalPaginae"
              :class="['px-4 py-2 rounded-md font-medium transition-colors ',
              nuncPagina === totalPaginae
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#4874b5]  text-[#fdeeca] hover:bg-[#fdeeca] hover:text-[#4874b5] hover:border-2 hover:border-[#4874b5]'
        ]"
            
          >
            Siguiente
          </button>
        </div>



   </div>
            
        </div>




      
    </div>
       
   
   


    



</template>

<style scoped>

</style>