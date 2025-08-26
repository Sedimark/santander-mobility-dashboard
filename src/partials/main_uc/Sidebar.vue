<template>
  <div class="min-w-fit">
    <!-- Sidebar backdrop (mobile only) -->
    <div class="fixed inset-0 bg-gray-900 bg-opacity-30 z-40 lg:hidden lg:z-auto transition-opacity duration-200" :class="sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'" aria-hidden="true"></div>

    <!-- Sidebar -->
    <div
      id="sidebar"
      ref="sidebar"
      class="flex lg:!flex flex-col absolute z-2000 left-0 top-0 lg:static lg:left-auto lg:top-auto lg:translate-x-0 h-[100dvh] overflow-y-scroll lg:overflow-y-auto no-scrollbar w-64 lg:w-20 lg:sidebar-expanded:!w-64 2xl:!w-64 shrink-0 bg-white dark:bg-gray-800 p-4 transition-all duration-200 ease-in-out"
      :class="[variant === 'v2' ?  'border-r border-gray-200 dark:border-gray-700/60' : 'rounded-r-2xl shadow-sm', sidebarOpen ? 'translate-x-0' : '-translate-x-64']"
    >

      <!-- Sidebar header -->
      <div class="flex justify-between mb-10 pr-3 sm:px-2">
        <!-- Close button -->
        <button
          ref="trigger"
          class="lg:hidden text-gray-500 hover:text-gray-400"
          @click.stop="$emit('close-sidebar')"
          aria-controls="sidebar"
          :aria-expanded="sidebarOpen"
        >
          <span class="sr-only">Close sidebar</span>
          <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.7 18.7l1.4-1.4L7.8 13H20v-2H7.8l4.3-4.3-1.4-1.4L4 12z" />
          </svg>
        </button>
        <!-- Logo -->
        <router-link class="sidebar-main-logo" to="/" v-slot="{isExactActive}">
          <!-- <img src="../../images/bike_logo.png" alt="Description of image" width="300" height="300" class="fill-sky-500"/> -->
          <svg class="shrink-0 fill-current p-2" :class="isExactActive ? 'text-sky-500' : 'text-gray-400 dark:text-gray-500'" xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24">
            <path d="M19.79,12.08c-.77-2.868-1.923-6.013-2.5-7.534a14.144,14.144,0,0,1,1.5-.514.931.931,0,0,1,.81.169,1.015,1.015,0,0,1,.4.81h2a3,3,0,0,0-1.181-2.395A2.913,2.913,0,0,0,18.276,2.1a21.03,21.03,0,0,0-2.687.989l-.873.393.355.89c.01.025.506,1.269,1.121,2.991L12.02,10.607,8.414,7H10V5H4V7H5.586l4.843,4.844L8.442,13.39a4.958,4.958,0,1,0,1.15,1.639L16.88,9.36c.3.919.6,1.881.866,2.819a5,5,0,1,0,2.044-.1ZM5,20a3,3,0,1,1,3-3A3,3,0,0,1,5,20Zm14,0a3,3,0,1,1,3-3A3,3,0,0,1,19,20Z"/>
          </svg>
        </router-link>
      </div>

      <!-- Links -->
      <div class="space-y-8">
        <!-- Pages group -->
        <div>
          <h3 class="text-xs uppercase text-gray-400 dark:text-gray-500 font-semibold pl-3">
            <span class="hidden lg:block lg:sidebar-expanded:hidden 2xl:hidden text-center w-6" aria-hidden="true">•••</span>
            <span class="lg:hidden lg:sidebar-expanded:block 2xl:block">Dashboards</span>
          </h3>
          <ul class="mt-3">
            <!-- Stations -->
            <router-link to="/stations" custom v-slot="{ href, navigate, isExactActive }">
              <li class="pl-4 pr-3 py-2 rounded-lg mb-0.5 last:mb-0 bg-[linear-gradient(135deg,var(--tw-gradient-stops))]" :class="isExactActive && 'from-sky-500/[0.12] dark:from-sky-500/[0.24] to-sky-500/[0.04]'">
                <a class="block text-gray-800 dark:text-gray-100 truncate transition" :class="isExactActive ? '' : 'hover:text-gray-900 dark:hover:text-white'" :href="href" @click="navigate">
                  <div class="flex items-center">
                    <svg class="shrink-0 fill-current" :class="isExactActive ? 'text-sky-500' : 'text-gray-400 dark:text-gray-500'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                    <path d="M8,19c-.553,0-1-.448-1-1V9c0-2.206,1.794-4,4-4h2.5c2.481,0,4.5,2.019,4.5,4.5s-2.019,4.5-4.5,4.5h-4.5v4c0,.552-.447,1-1,1Zm1-7h4.5c1.379,0,2.5-1.122,2.5-2.5s-1.121-2.5-2.5-2.5h-2.5c-1.103,0-2,.897-2,2v3Zm10,12H5c-2.757,0-5-2.243-5-5V5C0,2.243,2.243,0,5,0h14c2.757,0,5,2.243,5,5v14c0,2.757-2.243,5-5,5ZM5,2c-1.654,0-3,1.346-3,3v14c0,1.654,1.346,3,3,3h14c1.654,0,3-1.346,3-3V5c0-1.654-1.346-3-3-3H5Z"/>
                    </svg> 
                    <span class="text-sm font-medium ml-4 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">Stations</span>
                  </div>
                </a>
              </li>
            </router-link>
            <!-- Bicycles -->
            <router-link to="/bicycles" custom v-slot="{ href, navigate, isExactActive }">
              <li class="pl-4 pr-3 py-2 rounded-lg mb-0.5 last:mb-0 bg-[linear-gradient(135deg,var(--tw-gradient-stops))]" :class="isExactActive && 'from-sky-500/[0.12] dark:from-sky-500/[0.24] to-sky-500/[0.04]'">
                <a class="block text-gray-800 dark:text-gray-100 truncate transition" :class="isExactActive ? '' : 'hover:text-gray-900 dark:hover:text-white'" :href="href" @click="navigate">
                  <div class="flex items-center">
                    <svg class="shrink-0 fill-current" :class="isExactActive ? 'text-sky-500' : 'text-gray-400 dark:text-gray-500'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                    <path d="M19.79,12.08c-.77-2.868-1.923-6.013-2.5-7.534a14.144,14.144,0,0,1,1.5-.514.931.931,0,0,1,.81.169,1.015,1.015,0,0,1,.4.81h2a3,3,0,0,0-1.181-2.395A2.913,2.913,0,0,0,18.276,2.1a21.03,21.03,0,0,0-2.687.989l-.873.393.355.89c.01.025.506,1.269,1.121,2.991L12.02,10.607,8.414,7H10V5H4V7H5.586l4.843,4.844L8.442,13.39a4.958,4.958,0,1,0,1.15,1.639L16.88,9.36c.3.919.6,1.881.866,2.819a5,5,0,1,0,2.044-.1ZM5,20a3,3,0,1,1,3-3A3,3,0,0,1,5,20Zm14,0a3,3,0,1,1,3-3A3,3,0,0,1,19,20Z"/>
                    </svg> 
                    <span class="text-sm font-medium ml-4 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">Bicycles</span>
                  </div>
                </a>
              </li>
            </router-link>
            <!-- Routes -->
            <router-link to="/routes" custom v-slot="{ href, navigate, isExactActive }">
              <li class="pl-4 pr-3 py-2 rounded-lg mb-0.5 last:mb-0 bg-[linear-gradient(135deg,var(--tw-gradient-stops))]" :class="isExactActive && 'from-sky-500/[0.12] dark:from-sky-500/[0.24] to-sky-500/[0.04]'">
                <a class="block text-gray-800 dark:text-gray-100 truncate transition" :class="isExactActive ? '' : 'hover:text-gray-900 dark:hover:text-white'" :href="href" @click="navigate">
                  <div class="flex items-center">
                    <svg class="shrink-0 fill-current" :class="isExactActive ? 'text-sky-500' : 'text-gray-400 dark:text-gray-500'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                    <path d="m22.858,1.142c-1.089-1.09-2.663-1.429-4.136-.874L2.328,7.062C.392,7.791-.206,9.598.061,11.064c.268,1.468,1.464,2.948,3.534,2.948h6.379v6.394c0,2.069,1.48,3.266,2.947,3.532.219.04.445.061.674.061,1.309,0,2.708-.674,3.319-2.295l6.83-16.457c.544-1.442.205-3.016-.886-4.105Zm-.974,3.369l-6.83,16.457c-.346.915-1.145,1.118-1.774,1.004-.632-.115-1.307-.587-1.307-1.565v-7.394c0-.553-.447-1-1-1H3.595c-.979,0-1.451-.675-1.566-1.307-.114-.631.089-1.429,1.035-1.785L19.458,2.127c.226-.085.455-.127.68-.127.481,0,.942.191,1.307.556.535.535.695,1.278.44,1.955Z"/>
                    </svg> 
                    <span class="text-sm font-medium ml-4 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">Routes</span>
                  </div>
                </a>
              </li>
            </router-link>      
          </ul>
        </div>
      </div>
      
      <div class="sidebar-bottom">
        <a class="block" href="https://www.santander.es/">
          <img src="../../images/santander_logo.png" alt="Description of image" width="250" height="250" class="fill-sky-500" />
        </a>
        <br/>
        <a class="block" href="https://web.unican.es/">
            <img src="../../images/uc_logo.png" alt="Description of image" width="250" height="250" class="fill-sky-500" />
        </a>
        <br/>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'

import SidebarLinkGroup from './SidebarLinkGroup.vue'

export default {
  name: 'Sidebar',
  props: [
    'sidebarOpen',
    'variant'
  ],
  components: {
    SidebarLinkGroup,
  },  
  setup(props, { emit }) {

    const trigger = ref(null)
    const sidebar = ref(null)

    const storedSidebarExpanded = localStorage.getItem('sidebar-expanded')
    const sidebarExpanded = ref(storedSidebarExpanded === null ? false : storedSidebarExpanded === 'true')

    const currentRoute = useRouter().currentRoute.value

    // close on click outside
    const clickHandler = ({ target }) => {
      if (!sidebar.value || !trigger.value) return
      if (
        !props.sidebarOpen ||
        sidebar.value.contains(target) ||
        trigger.value.contains(target)
      ) return
      emit('close-sidebar')
    }

    // close if the esc key is pressed
    const keyHandler = ({ keyCode }) => {
      if (!props.sidebarOpen || keyCode !== 27) return
      emit('close-sidebar')
    } 

    onMounted(() => {
      document.addEventListener('click', clickHandler)
      document.addEventListener('keydown', keyHandler)
    })

    onUnmounted(() => {
      document.removeEventListener('click', clickHandler)
      document.removeEventListener('keydown', keyHandler)
    })

    watch(sidebarExpanded, () => {
      localStorage.setItem('sidebar-expanded', sidebarExpanded.value)
      if (sidebarExpanded.value) {
        document.querySelector('body').classList.add('sidebar-expanded')
      } else {
        document.querySelector('body').classList.remove('sidebar-expanded')
      }
    })

    return {
      trigger,
      sidebar,
      sidebarExpanded,
      currentRoute
    }
  },
}
</script>s