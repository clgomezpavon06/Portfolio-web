<script setup lang="ts">
import CarrusImaginum from '@/components/CarrusImaginum.vue';
import NavigatorPrimarius from '@/components/NavigatorPrimarius.vue';
import { scrollToSection } from '@/utils/scrollToSection';
const photosInterests = ["megustalamusica", "megustalaescritura","megustalailustración" ]; 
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
  label: 'Habilidades',
  href:'#skills',
  onClick: () => scrollToSection('#skills')
  }
 
]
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
            class="h-100 md:h-120 lg:h-140 w-auto object-contain 
            transition-transform duration-300 ease-out
            hover:rotate-2 hover:-translate-y-2"       
        >
                <!-- Solo texto -->
            <div class="flex flex-col justify-center items-start px-6 py-10">
            <!-- título -->
                <h1 class="text-7xl md:text-8xl tracking-tight mb-1 text-[#f15443] font-display text-left">
                    Sobre mí
                </h1>
            <!-- Subtítulo -->
                <p class="text-xl md:text-xl max-w-xl opacity-100 text-[#f15443] text-left">
                ¡Hola! Soy Clara Gómez-Pavón Durán, estudiante de diseño y tecnologías creativas en la Universitat
                Politécnica de València. Tengo 19 años y mucha pasión por aprender. Aquí te cuento un poco más sobre mí
                y mis intereses.
                </p>
            </div>
        </div>
    </section>

<section id="interests"
class="  bg-[#f15443] flex flex-col justify-center items-center min-h-[60vh] lg:min-h-[95vh] gap-5"
>
     <h1 class="hidden md:block md:text-8xl tracking-tight mb-1 md:text-left text-[#fdeeca] font-display"> Mis intereses </h1>
        <CarrusImaginum
            :photos="photosInterests"
            basePath="/imagines"
            :autoPlayDelay="2000"
        />
</section>
    
<section id="skills"
>
    <h1 class="min-h-screen">Mis Habilidades</h1>

</section>
    
    
</template>


<style scoped>

</style>