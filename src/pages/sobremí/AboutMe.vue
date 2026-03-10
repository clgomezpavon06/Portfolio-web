<script setup lang="ts">
import CarrusImaginum from '@/components/CarrusImaginum.vue';
import NavigatorPrimarius from '@/components/NavigatorPrimarius.vue';
import { scrollToSection } from '@/utils/scrollToSection';
import { ref } from 'vue';
const photosInterests = ["megustalamusica", "megustalaescritura","megustalailustración","Programación" ]; 
const photosSkills = ["Inglés", "Alemán","Italiano" ]; 
const menuItems = [
  {
  label: 'Portada',
  href:'#',
  onClick: () => scrollToSection('#')
  },
  {
  label: 'Intereses',
  href:'#interests',
  onClick: () => scrollToSection('#interests')
  },
  {
  label: 'Idiomas',
  href:'#skills',
  onClick: () => scrollToSection('#skills')
  },
  {
  label: 'Programas',
  href:'#programms',
  onClick: () => scrollToSection('#programms')
  }
]

const programas = [
  {
    nombre: "Photoshop",
    icono: "photoshop.png",
    descripcion: "Postproducción fotográfica y digitalización de imagen"
  },
  {
    nombre: "Illustrator",
    icono: "illustrator.png",
    descripcion: "Ilustración vectorial"
  },
  {
    nombre: "InDesign",
    icono: "indesign.png",
    descripcion: "Maquetación y diseño editorial"
  },
  {
    nombre: "Blender",
    icono: "blender.png",
    descripcion: "Impresión y modelado 3D"
  },
  {
    nombre: "Procreate",
    icono: "procreate.png",
    descripcion: "Ilustración digital"
  },
  {
    nombre: "Premiere",
    icono: "premiere.png",
    descripcion: "Edición de videos"
  }
]
const programaActivo = ref<Programa | null>(null)
type Programa = {
  nombre: string
  icono: string
  descripcion: string
}

function abrirPrograma(programa:Programa) {
  programaActivo.value = programa
}

function cerrarPrograma() {
  programaActivo.value = null
}
</script>


<template>
        <NavigatorPrimarius 
        :items="menuItems"
        home-route="/"
        />
    <section>
                <!-- Imagen y texto portada -->
        <div class="min-h-screen flex flex-col-reverse gap-8 justify-center items-center md:flex-row md:gap-12  bg-[#fdeeca]  ">
         <img src="/imagines/miniyo.png" alt="imagen no disponible :("
            class="h-100 mb-20 md:h-120 lg:h-140 w-auto object-contain 
            transition-transform duration-300 ease-out
            hover:rotate-2 hover:-translate-y-2"       
        >
                <!-- Solo texto -->
            <div class="flex flex-col justify-center items-start px-6 py-10">
            <!-- título -->
                <h1 class="text-7xl md:text-8xl mt-15 tracking-tight mb-1 text-[#f15443] font-display text-left">
                    Sobre mí
                </h1>
            <!-- Subtítulo -->
                <p class="text-[20px] md:text-xl max-w-xl opacity-100 text-[#f15443] text-left font-archive">
                ¡Hola! Soy Clara Gómez-Pavón Durán, estudiante de diseño y tecnologías creativas en la Universitat
                Politécnica de València. Tengo 19 años y mucha pasión por aprender. Aquí te cuento un poco más sobre mí
                y mis intereses.
                </p>
            </div>
        </div>
    </section>

<section id="interests"
class="bg-[#f15443] flex flex-col justify-center items-center min-h-[60vh] lg:min-h-[95vh] gap-5"
>
<div class="flex flex-row gap-5">
    <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180 hidden md:block">
         <h1 class="hidden md:block md:text-8xl tracking-tight mb-1 md:text-left text-[#fdeeca] font-display"> Mis intereses </h1>

 <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180 hidden md:block">
  </div>
        <CarrusImaginum
            :photos="photosInterests"
            basePath="/imagines"
            :autoPlayDelay="2000"
            variant="cream"
        />
</section>
    
<section id="skills"
class="  bg-[#fdeeca] flex flex-col justify-center items-center min-h-[60vh] lg:min-h-[95vh] gap-5"
>
<div class="flex flex-row gap-5">
    <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180 hidden md:block">   
<h1 class="hidden md:block md:text-8xl tracking-tight mb-1 md:text-left text-[#f15443] font-display"> Idiomas </h1>
 <img src="/imagines/button.png" alt="" class=" h-15 mb-10 md:mt-5 transition-transform duration-500 hover:rotate-180 hidden md:block">
  </div>
     
        <CarrusImaginum
            :photos="photosSkills"
            basePath="/imagines"
            :autoPlayDelay="2000"
            variant="red"
        />
</section>

<section id="programms"
class="bg-[#fdeeca] flex flex-col justify-center items-center 
       min-h-[60vh] lg:min-h-[95vh] gap-10 py-20">

  <h1 class="md:text-8xl text-4xl tracking-tight text-[#f15443] font-display">
    Programas que utilizo
  </h1>

  <!-- GRID -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
    <div
      v-for="programa in programas"
      @click="abrirPrograma(programa)"
      :key="programa.nombre"
      class=" cursor-pointer flex items-center gap-6 bg-[#f15443] backdrop-blur-sm 
             p-6 rounded-2xl shadow-md 
             transition-all duration-300 
             hover:-translate-y-1 hover:shadow-xl"
    >
      <img 
        :src="`/imagines/programas/${programa.icono}`"
        class="h-16 w-16 object-contain"
      />

      <div>
        <h3 class="text-2xl font-display text-[#fdeeca] font-archive">
          {{ programa.nombre }}
        </h3>
      </div>
    </div>

  </div>
  <!-- La tarjeta se hace más grande al hacer click -->
   <!-- Transición -->
    <Transition name="fade">
  <div 
  v-if="programaActivo"
  class="fixed inset-0 bg-[#f15443]/20 backdrop-blur-sm transition
         flex items-center justify-center z-50"
  @click="cerrarPrograma"
>
  <div 
    class="bg-[#fdeeca] rounded-3xl p-10 max-w-lg w-full 
           shadow-2xl relative
           transition-all duration-300"
    @click.stop
  >
    <img 
      :src="`/imagines/programas/${programaActivo.icono}`"
      class="h-24 w-24 object-contain mb-6"
    />

    <h3 class="text-3xl font-archive text-[#f15443] mb-4">
      {{ programaActivo.nombre }}
    </h3>

    <p class="text-[#f15443] font-archive">
      {{ programaActivo.descripcion }}
    </p>

    <button 
      class="absolute top-4 right-4 text-[#f15443] text-xl"
      @click="cerrarPrograma"
    >
      ✕
    </button>
  </div>
  
</div>
</Transition>

</section>
    
</template>


<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

</style>