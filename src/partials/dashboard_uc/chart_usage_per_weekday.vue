<template>
  <div class="flex flex-col col-span-full sm:col-span-12 bg-white dark:bg-gray-800 shadow-sm rounded-xl">
    <header class="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60 flex items-center padding-fix-mtu">
      <h2 class="font-semibold text-gray-800 dark:text-gray-100 absolute">
        <span>Weekly distribution</span>
        <span class="info-icon">i</span>
        <span class="tooltip-text" id="tooltip-mtu">The daily distribution of bicycle usage throughout the week</span>
      </h2>
    </header>
    <!-- Chart built with Chart.js 3 -->
    <!-- Change the height attribute to adjust the chart height -->
    <!-- <linechart_usage :data="chartData" width="595" height="248" /> -->
    <barchart_weekly :data="chartData" :data_loaded="data_loaded" width="595" height="248" />
  </div>  
</template>

<script>
//import linechart_usage from '../../charts/charts_uc/linechart_usage.vue'
import barchart_weekly from '../../charts/charts_uc/barchart_weekly.vue'
import misc from '../../code/chart_usage_per_weekday.js';
import loading from '../dashboard_uc/loading.vue';

export default {
  name: 'chart_usage_per_weekday',
  components: {
//    linechart_usage,
    barchart_weekly,
    loading
  },
  mixins: [misc] // chart_usage_per_weekday.js
} 
</script>