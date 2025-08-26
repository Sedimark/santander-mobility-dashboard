<template>
  <div class="flex flex-col justify-start items-start col-span-full bg-white dark:bg-gray-800 shadow-sm rounded-xl p-4">
    <div class="relative w-full flex flex-col">
      <div class="text-lg font-semibold text-gray-800 dark:text-gray-100 absolute items-center mb-1">
        <span>Average trip time</span>
        <span class="info-icon ml-2">i</span>
        <span class="tooltip-text" id="tooltip-att">The average time that elapses between the pickup of a bicycle at a station and its return</span>
      </div>
      <div class="text-5xl font-bold text-gray-800 dark:text-gray-100 mt-6 mb-2 mx-auto text-center">
        {{ average_trip_time }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'average_trip_time',
  data() {
    return {
      average_trip_time: 0,
    };
  },
  mounted() {    
    const data = JSON.parse(localStorage.getItem("average_trip_time"));
    if (data) {
      this.average_trip_time = data;
    } else{
      // reload window
      this.$router.push('/');
    }
  }
};
</script>
