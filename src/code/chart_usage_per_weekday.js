import { ref } from 'vue'
import { tailwindConfig } from '../utils/Utils.js'

export default {
  data() {
    return {
      chartData : ref({
        // x-axis properties
        xType: 'time',
        xTitle: "Weekday",
        xTime: {
          parser: 'dddd',
          unit: 'day',
          displayFormats: {
            day: 'ddd',
          },
        },

        // y-axis properties
        yLabel: "trips",
        yTitle: "Number of trips",

        labels: [],
        datasets: [
          // Indigo line
          {
            label: 'Weekly_usage',
            data: [],
            backgroundColor: tailwindConfig().theme.colors.sky[500],
            hoverBackgroundColor: tailwindConfig().theme.colors.sky[700],
            barPercentage: 0.8,
            categoryPercentage: 0.7,
            borderRadius: 4,
          },
        ],
      }),
      data_loaded: false,
    }
  },
  mounted() {
    const data = JSON.parse(localStorage.getItem("chart_weekly_time_usage"));
    if (data) {
      this.chartData.datasets[0].data = Object.values(data);
      this.chartData.labels = Object.keys(data);
      this.data_loaded = true;
    } else {
      this.$router.push('/');
    }
  }
}