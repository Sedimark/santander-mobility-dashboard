<template>
  <!-- <loading v-if="loading" /> -->
  <div class="flex flex-col col-span-full sm:col-span-full bg-white dark:bg-gray-800 shadow-sm rounded-xl">
    <header class="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60 flex items-center padding-fix-mtu">
      <h2 class="font-semibold text-gray-800 dark:text-gray-100 absolute">
        <span>Daily usage</span>
        <span class="info-icon">i</span>
        <span class="tooltip-text" id="tooltip-mtu">The average duration, in minutes, that bicycles are in use over the course of a day</span>
      </h2>
    </header>
    <!-- Chart built with Chart.js 3 -->
    <!-- Change the height attribute to adjust the chart height -->
    <!-- <linechart_usage :data="chartData" :data_loaded="data_loaded" width="595" height="248" /> -->
    <barchart_usage :data="chartData" :data_loaded="data_loaded" width="595" height="248" />
  </div>  
</template>

<script>

//import linechart_usage from '../../charts/charts_uc/linechart_usage.vue'
import barchart_usage from '../../charts/charts_uc/barchart_usage.vue'
// import misc from '../../code/chart_mean_time_usage.js';
import misc from '../../code/bar_mean_time_usage.js';
import loading from '../dashboard_uc/loading.vue';

export default {
  name: 'chart_mean_time_usage',
  components: {
    //linechart_usage,
    barchart_usage,
    loading
  },
  mixins: [misc], // chart_mean_time_usage.js
}
</script>