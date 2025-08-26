import { ref } from 'vue'
import { tailwindConfig } from '../utils/Utils.js'

export default {
  data() {
    return {
      chartData: ref({
        // x-axis properties
        xType: 'time',
        xLabel: "hours",
        xTitle: "Hours",
        xTime: {
          parser: 'HH',
          unit: 'hour',
          displayFormats: {
            hour: 'HH[h]',
          },
        },

        // y-axis properties
        yLabel: "trips",
        yTitle: "Number of trips",

        labels: [],
        datasets: [
          // Indigo line
          {
            label: 'Hourly_usage',
            data: [],
            backgroundColor: tailwindConfig().theme.colors.sky[500],
            hoverBackgroundColor: tailwindConfig().theme.colors.sky[700],
            barPercentage: 0.8,
            categoryPercentage: 0.7,
            borderRadius: 4,

            // LINE CHART
            // borderColor: tailwindConfig().theme.colors.sky[500],
            // fill: false,
            // borderWidth: 3,
            // pointRadius: 0,
            // pointHoverRadius: 6,
            // pointBackgroundColor: tailwindConfig().theme.colors.sky[500],
            // pointHoverBackgroundColor: tailwindConfig().theme.colors.sky[500],
            // pointBorderWidth: 0,
            // pointHoverBorderWidth: 0,          
            // clip: 20,
            // tension: 0.2
          },
        ],
      }),
      data_loaded: false,
    }
  },
  mounted() {
    const data = JSON.parse(localStorage.getItem("chart_hourly_time_usage"));
    if (data) {
      this.chartData.datasets[0].data = Object.values(data);
      this.chartData.labels = Object.keys(data);
      this.data_loaded = true;
    } else {
      this.$router.push('/');
    }
  }
}