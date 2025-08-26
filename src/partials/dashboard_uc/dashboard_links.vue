<template>
  <div class="flex flex-col justify-center items-center col-span-full">
        <ul class="space-y-6 w-full">
          <!-- Stations -->
          <router-link to="/stations" custom v-slot="{ href, navigate }">
            <li class="list-none w-full rounded-lg bg-[linear-gradient(135deg,var(--tw-gradient-stops))] 
                p-6 bg-white dark:bg-gray-800 transition-colors duration-150 ease-in-out py-8"
                @mouseenter="isHoveredSt = true"
                @mouseleave="isHoveredSt = false"
                @click="navigate"
                :href="href"
                :class="{ 'bg-slate-50 dark:bg-slate-800 shadow-sm cursor-pointer': isHoveredSt }">
              <a class="block text-gray-800 dark:text-gray-100 truncate transition text-center" >
                <div class="flex flex-col items-center justify-center">
                  <svg class="fill-current w-12 h-12 mb-2 transition-colors duration-150 ease-in-out" 
                      :class="isHoveredSt ? 'text-sky-500' : 'text-gray-400 dark:text-gray-500'"
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24">
                    <path d="M8,19c-.553,0-1-.448-1-1V9c0-2.206,1.794-4,4-4h2.5c2.481,0,4.5,2.019,4.5,4.5s-2.019,4.5-4.5,4.5h-4.5v4c0,.552-.447,1-1,1Zm1-7h4.5c1.379,0,2.5-1.122,2.5-2.5s-1.121-2.5-2.5-2.5h-2.5c-1.103,0-2,.897-2,2v3Zm10,12H5c-2.757,0-5-2.243-5-5V5C0,2.243,2.243,0,5,0h14c2.757,0,5,2.243,5,5v14c0,2.757-2.243,5-5,5ZM5,2c-1.654,0-3,1.346-3,3v14c0,1.654,1.346,3,3,3h14c1.654,0,3-1.346,3-3V5c0-1.654-1.346-3-3-3H5Z"/>
                  </svg> 
                  <span class="text-2xl font-medium">Stations</span>
                </div>
              </a>
            </li>
          </router-link>

          <!-- Bicycles -->
          <router-link to="/bicycles" custom v-slot="{ href, navigate }">
            <li class="list-none w-full rounded-lg bg-[linear-gradient(135deg,var(--tw-gradient-stops))] 
                p-6 bg-white dark:bg-gray-800 transition-colors duration-150 ease-in-out py-8"
                @mouseenter="isHoveredBi = true"
                @mouseleave="isHoveredBi = false"
                @click="navigate"
                :href="href"
                :class="{ 'bg-slate-50 dark:bg-slate-800 shadow-sm cursor-pointer': isHoveredBi }">
              <a class="block text-gray-800 dark:text-gray-100 truncate transition text-center" >
                <div class="flex flex-col items-center justify-center">
                  <svg class="fill-current w-12 h-12 mb-2 transition-colors duration-150 ease-in-out" 
                      :class="isHoveredBi ? 'text-sky-500' : 'text-gray-400 dark:text-gray-500'"
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24">
                    <path d="M19.79,12.08c-.77-2.868-1.923-6.013-2.5-7.534a14.144,14.144,0,0,1,1.5-.514.931.931,0,0,1,.81.169,1.015,1.015,0,0,1,.4.81h2a3,3,0,0,0-1.181-2.395A2.913,2.913,0,0,0,18.276,2.1a21.03,21.03,0,0,0-2.687.989l-.873.393.355.89c.01.025.506,1.269,1.121,2.991L12.02,10.607,8.414,7H10V5H4V7H5.586l4.843,4.844L8.442,13.39a4.958,4.958,0,1,0,1.15,1.639L16.88,9.36c.3.919.6,1.881.866,2.819a5,5,0,1,0,2.044-.1ZM5,20a3,3,0,1,1,3-3A3,3,0,0,1,5,20Zm14,0a3,3,0,1,1,3-3A3,3,0,0,1,19,20Z"/>
                  </svg> 
                  <span class="text-2xl font-medium">Bicycles</span>
                </div>
              </a>
            </li>
          </router-link>

          <!-- Routes -->
          <router-link to="/routes" custom v-slot="{ href, navigate }">
            <li class="list-none w-full rounded-lg bg-[linear-gradient(135deg,var(--tw-gradient-stops))] 
                p-6 bg-white dark:bg-gray-800 transition-colors duration-150 ease-in-out py-8"
                @mouseenter="isHoveredRo = true"
                @mouseleave="isHoveredRo = false"
                @click="navigate"
                :href="href"
                :class="{ 'bg-slate-50 dark:bg-slate-800 shadow-sm cursor-pointer': isHoveredRo }">
              <a class="block text-gray-800 dark:text-gray-100 truncate transition text-center" >
                <div class="flex flex-col items-center justify-center">
                  <svg class="fill-current w-12 h-12 mb-2 transition-colors duration-150 ease-in-out" 
                      :class="isHoveredRo ? 'text-sky-500' : 'text-gray-400 dark:text-gray-500'"
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24">
                    <path d="m22.858,1.142c-1.089-1.09-2.663-1.429-4.136-.874L2.328,7.062C.392,7.791-.206,9.598.061,11.064c.268,1.468,1.464,2.948,3.534,2.948h6.379v6.394c0,2.069,1.48,3.266,2.947,3.532.219.04.445.061.674.061,1.309,0,2.708-.674,3.319-2.295l6.83-16.457c.544-1.442.205-3.016-.886-4.105Zm-.974,3.369l-6.83,16.457c-.346.915-1.145,1.118-1.774,1.004-.632-.115-1.307-.587-1.307-1.565v-7.394c0-.553-.447-1-1-1H3.595c-.979,0-1.451-.675-1.566-1.307-.114-.631.089-1.429,1.035-1.785L19.458,2.127c.226-.085.455-.127.68-.127.481,0,.942.191,1.307.556.535.535.695,1.278.44,1.955Z"/>
                  </svg> 
                  <span class="text-2xl font-medium">Routes</span>
                </div>
              </a>
            </li>
          </router-link>

        </ul>
      </div>
</template>


<script>
export default {
  name: 'dashboard_links',
  data() {
    return {
      isHoveredSt: false,
      isHoveredBi: false,
      isHoveredRo: false,
    }
  },
  mounted() {    
    this.$router.push('/');
  }
};
</script>
