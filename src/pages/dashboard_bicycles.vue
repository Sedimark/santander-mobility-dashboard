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
            <div class="sm:flex sm:justify-between sm:items-center mb-8">

              <!-- Left: Title -->
              <div class="mb-4 sm:mb-0">
                <h1 class="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">Bicycle dashboard</h1>
              </div>

            </div>

            <!-- Cards -->
            <div class="grid grid-cols-12 gap-6">    
              <average_trip_time/>
              <chart_mean_time_usage/>
              <chart_usage_per_hour/>
              <chart_usage_per_weekday/>
            </div>

          </div>
        </main>

    </div> 

  </div>
</template>

<script>
import { ref } from 'vue'
import Sidebar from '../partials/main_uc/Sidebar.vue'
import Header from '../partials/main_uc/Header.vue'
import average_trip_time from '../partials/dashboard_uc/average_trip_time.vue'
import chart_mean_time_usage from '../partials/dashboard_uc/chart_mean_time_usage.vue'
import chart_usage_per_hour from '../partials/dashboard_uc/chart_usage_per_hour.vue'
import chart_usage_per_weekday from '../partials/dashboard_uc/chart_usage_per_weekday.vue'

export default {
  name: 'Dashboard_Bicycles',
  components: {
    Sidebar,
    Header,
    average_trip_time,
    chart_mean_time_usage,
    chart_usage_per_hour,
    chart_usage_per_weekday,
  },
  setup() {

    const sidebarOpen = ref(false)
   
    return {
      sidebarOpen,
    }  
  }
}
</script>