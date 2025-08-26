<template>
  <!-- Map Component -->
    <div class="flex flex-col col-span-full sm:col-span-full bg-white dark:bg-gray-800 shadow-sm rounded-xl">
    <mapchart_routes 
      :routes="routes" 
      :routes_loaded="routes_loaded" />
  </div>
</template>

<script>
import mapchart_routes from '../../charts/charts_uc/mapchart_routes.vue';
import misc from '../../code/map_of_routes.js';

export default {
  name: 'map_of_routes',
  components: {
    mapchart_routes,
  },
  mixins: [misc], // map_of_routes.js,
};
</script>

<style>
/* You can adjust the map container style as needed */
#map {
  width: 100%;
  height: 100%;
  border-radius: 13px;
}
</style>
