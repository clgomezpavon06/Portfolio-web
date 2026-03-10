<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import { computed } from 'vue'

interface Props{
    photos: string[]
    basePath: string
    autoPlayDelay?: number
    loop?: boolean
    dragFree?:boolean
    variant?: 'cream' | 'red'
}

const props = withDefaults(defineProps<Props>(), {
    autoPlayDelay:2000,
    loop:true,
    dragFree: true,
    variant: 'cream'
})
const isCream = computed(() => props.variant === 'cream')
</script>

<template>
    <Carousel 
   class="w-full max-w-md md:max-w-2xl lg:max-w-4xl"
   :opts="{
    loop:props.loop,
    dragFree:props.dragFree
   }"
   :plugins="[Autoplay({
      delay: props.autoPlayDelay,
    })]"
   >
    <CarouselContent>
      <CarouselItem v-for="(photo, index) in props.photos" :key="index">
        <div class="p-5 flex flex-row justify-center items-center">
          <Card :class="[
          'border-none',
            isCream ? 'bg-[#fdeeca]' : 'bg-[#f15443]'
          ]">
            <CardContent   
            :class="[
            'flex w-100 h-100  items-center justify-center p-6',
             isCream ? 'bg-[#fdeeca]' : 'bg-[#f15443]'
            ]">

             <img :src="`${props.basePath}/${photo}.jpg`" 
             :alt="`Image ${index + 1}`"
             class=" w-full h-full object-contain"
             > 
            </CardContent>
          </Card>
        </div>
      </CarouselItem>
    </CarouselContent>
    <CarouselPrevious 
    :class="[
    'hidden md:flex justify-center items-center',
    isCream
      ? 'bg-[#fdeeca] text-[#f15443] hover:border-[3px] hover:border-[#fdeeca] hover:bg-[#f15443] hover:text-[#fdeeca]'
      : 'bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#f15443] hover:bg-[#fdeeca] hover:text-[#f15443]'
   ]"/>
    <CarouselNext  
    :class="[
    'hidden md:flex justify-center items-center',
    isCream
      ? 'bg-[#fdeeca] text-[#f15443] hover:border-[3px] hover:border-[#fdeeca] hover:bg-[#f15443] hover:text-[#fdeeca]'
      : 'bg-[#f15443] text-[#fdeeca] hover:border-[3px] hover:border-[#f15443] hover:bg-[#fdeeca] hover:text-[#f15443]'
  ]"/>
  </Carousel>

</template>



<style scoped>

</style>