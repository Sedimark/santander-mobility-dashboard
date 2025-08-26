<template>
  <router-view />
</template>

<script>
import './charts/ChartjsConfig';
// import {process_stations_data, processing_bikes_data} from './code/processing.js';
import {get_data_from_processing_server} from './code/processing.js';
import EventBus from './code/event_bus.js';
export default {
  name: 'App',

  async mounted() {
    console.log('App.vue mounted');
    window.onbeforeunload = () => {
      localStorage.removeItem("list_and_map_of_stations");
      localStorage.removeItem("average_trip_time");
      localStorage.removeItem("chart_mean_time_usage");
      localStorage.removeItem("chart_hourly_time_usage");
      localStorage.removeItem("chart_weekly_time_usage");
      localStorage.removeItem("routes");
      localStorage.removeItem("apploaded");
    };

    // const days = 28;
    // var date = new Date();
    // date.setDate(date.getDate() - days);
    // date = date.toISOString();

    try {
      await Promise.all([
        get_data_from_processing_server()
      ]);
        EventBus.apploaded = true; // Dashboard.vue
        localStorage.setItem("apploaded", true);
    } catch (error) {
      console.error(error);
    }
  }
};
</script>
