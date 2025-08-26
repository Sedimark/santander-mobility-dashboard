<template>
  <div class="flex h-screen overflow-hidden">

    <!-- Sidebar -->
    <Sidebar :sidebarOpen="sidebarOpen" @close-sidebar="sidebarOpen = false" />

    <!-- Content area -->
    <div class="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
      
      <!-- Site header -->
      <Header :sidebarOpen="sidebarOpen" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <main class="grow">
        <div class="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

          <!-- Dashboard actions -->
          <div class="sm:flex sm:justify-between sm:items-center mb-8 padding-fix-routes">

            <!-- Left: Title -->
            <div class="mb-4 sm:mb-0 absolute">
              <!-- <h1 class="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">Route dashboard</h1> -->
              <h1 class="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">
                <span>Route dashboard&nbsp;</span>
                <span class="info-icon" id="info-icon-routes">i</span>
                <span class="tooltip-text" id="tooltip-routes">A heatmap illustrating the most prevalent routes within the city</span>
              </h1>
            </div>

          </div>

          <!-- Cards -->
          <div class="grid grid-cols-12 gap-6">
          <map_of_routes />

          </div>

        </div>
      </main>

      <!-- <Banner /> -->

    </div> 

  </div>
</template>

<script>
import { ref } from 'vue'
import Sidebar from '../partials/main_uc/Sidebar.vue'
import Header from '../partials/main_uc/Header.vue'
import map_of_routes from '../partials/dashboard_uc/map_of_routes.vue';

export default {
  name: 'Dashboard_Routes',
  components: {
    Sidebar,
    Header,
    map_of_routes
  },
  setup() {

    const sidebarOpen = ref(false)

    return {
      sidebarOpen,
    }  
  }
}
</script>