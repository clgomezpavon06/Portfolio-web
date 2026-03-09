
<script setup lang="ts">
import{
 NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { Toggle } from '@/components/ui/toggle'
import { HouseHeart,Menu } from 'lucide-vue-next';
import { onMounted, onUnmounted, ref } from 'vue';
import { navigationMenuTriggerStyle } from '@/components/ui/navigation-menu';

interface menuItems {
    label: string,
    href: string,
    onClick?: () => void
}

interface Props {
    items:menuItems[],
    homeRoute: string
}

withDefaults(defineProps<Props>(),{
   homeRoute: '/' 
})

const videreMenu = ref<boolean>(true)

    const handleResize = () => {
  if(window.innerWidth >= 640){
  
  }else{
    videreMenu.value = true
  }
}
  onMounted(()=>{
    handleResize()
    window.addEventListener('resize', handleResize)
  })

  onUnmounted(() => {
    window.removeEventListener('resize',handleResize)
  })


</script>



<template>
    <div>
         <Toggle
  class="fixed top-2 right-4 bg-slate-500"
  @click="videreMenu = !videreMenu"
  >
    <Menu />
  </Toggle>

  <nav v-if="videreMenu"
  class="fixed top-0 left-0 w-full z-50 bg-[#f15443] h-17  border-b-2 border-[#fdeeca] flex flex-row sm:flex-row justify-between px-3"
  >
      <RouterLink :to="homeRoute">
          <HouseHeart
                  class=" md:mt-1 mb-2 md:h-15 md:w-15 h-10 w-10 mt-4  rounded-lg text-[#fdeeca]  hover:bg-[#fdeeca] hover:text-[#f15443]  transition-colors "
                   />
      </RouterLink>

       <NavigationMenu>

        <NavigationMenuList  class="flex flex-row sm:flex-row">
          <NavigationMenuItem v-for="item in items" :key="item.label">
            <a 
            :href="item.href"
             @click.prevent="item.onClick ? item.onClick() : null"> 
            <NavigationMenuLink :class="[navigationMenuTriggerStyle(), 
            'bg-[#fdeeca] text-[#f15443] md:text-[15px] hover:bg-[#f15443] hover:text-[#fdeeca]  hover:border-2 hover:border-[#fdeeca] transition-transform font-archive duration-300 ease-out hover:rotate-2 hover:-translate-y-2 w-23 h-5 md:h-10 md:w-35 md:-md text-[12px]']">
              {{ item.label }}
            </NavigationMenuLink>   
            </a>
           </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
  </nav>
    </div>
</template>


<style scoped>

.extra-nav {
  background-color: rgb(255, 255, 255);
  opacity: 0.7;
  box-shadow: rgba(0, 0, 0, 0.7);
  position: fixed;
  top: 0;
  width: 11rem;
  border-radius: 0 0 1rem 0;
  z-index: 1;
}

@media (min-width: 640px){
  .extra-nav {
    width: 100%;
    border-radius: 0;
    opacity: 1;
    left: 0;
  }
}
</style>