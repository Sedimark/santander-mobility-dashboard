<template>
  <!-- <loading v-if="loading" /> -->
  <div  class="col-span-full lg:col-span-4 bg-white dark:bg-gray-800 shadow-sm rounded-xl">
    <header class="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60 padding-fix-stations">
      <h2 class="font-semibold text-gray-800 dark:text-gray-100 absolute">
        <span>Bicycle stations</span>
        <span class="info-icon">i</span>
        <span class="tooltip-text" id="tooltip-mtu">A list of bicycle stations showing the average daily rentals and average wait time for bike availability</span>
      </h2>
    </header>

    <div class="p-3">
      <!-- Table -->
      <div class="overflow-x-auto">
        <div class="table-container">
          <!-- Table header -->
          <table class="table-auto w-full dark:text-gray-300" style="table-layout: fixed;">
            <thead class="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700 dark:bg-opacity-50 rounded-sm">
              <tr>
                <th class="p-2 cursor-pointer" @click="sortTable('name')">
                  <div class="font-semibold text-left">
                    Name
                    <span v-if="currentSort === 'name'">
                      {{ currentSortDir === 'asc' ? '▲' : '▼' }}
                    </span>
                  </div>
                </th>
                <th class="p-2 cursor-pointer" @click="sortTable('bicycles')">
                  <div class="font-semibold text-center">
                    Bike turnover
                    <span v-if="currentSort === 'bicycles'">
                      {{ currentSortDir === 'asc' ? '▲' : '▼' }}
                    </span>
                  </div>
                </th>
                <th class="p-2 cursor-pointer" @click="sortTable('waiting')">
                  <div class="font-semibold text-center">
                    Average wait
                    <span v-if="currentSort === 'waiting'">
                      {{ currentSortDir === 'asc' ? '▲' : '▼' }}
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
          </table>
          <!-- Table body -->
          <div class="scrollable-table max-h-[65vh] overflow-y-auto mt-[-1px]">
            <table class="table-auto w-full dark:text-gray-300" style="table-layout: fixed;">
              <tbody class="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
                <tr v-for="(row, index) in sortedRows" 
                :key="row.name" 
                @click="selectRowFromList(row)" 
                :class="{'bg-gray-200 dark:bg-gray-600': selectedRow === row}" 
                :ref="'row-' + index">
                  <td class="p-2 cursor-pointer">
                    <div class="text-left">
                      <div class="text-gray-800 dark:text-gray-100">{{ row.name }}</div>
                    </div>
                  </td>
                  <td class="p-2 cursor-pointer">
                    <div class="text-center">
                      <div class="text-gray-800 dark:text-gray-100">{{ row.bicycles }}</div>
                    </div>
                  </td>
                  <td class="p-2 cursor-pointer">
                    <div class="text-center">
                      <div class="text-gray-800 dark:text-gray-100">{{ row.waiting }}</div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Map Component -->
  <!-- <div :class="{'opacity-100': !loading, 'opacity-0': loading}" class="flex flex-col col-span-full sm:col-span-8 bg-white dark:bg-gray-800 shadow-sm rounded-xl"> -->
  <div class="flex flex-col col-span-full lg:col-span-8 bg-white dark:bg-gray-800 shadow-sm rounded-xl">
    <mapchart_stations 
      :markers="rows" 
      :markers_loaded="rows_loaded" 
      :selectedLocation="selectedLocation" 
      :selectedName="selectedName" 
      :marker_trigger="marker_trigger" 
      @marker-clicked="selectRowByName" 
      @map-reset="clearSelection"/>
  </div>
</template>

<script>
import mapchart_stations from '../../charts/charts_uc/mapchart_stations.vue';
import misc from '../../code/list_and_map_of_stations.js';
// import loading from '../dashboard_uc/loading.vue';

export default {
  name: 'list_and_map_of_stations',
  components: {
    mapchart_stations,
    // loading
  },
  mixins: [misc], // list_and_map_of_stations.js,
};
</script>
