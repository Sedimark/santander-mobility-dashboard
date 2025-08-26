import { ref } from 'vue'
import { tailwindConfig} from '../utils/Utils.js'

export default {
  data() {
    return {
      chartData: ref({
        // x-axis properties
        xType: 'linear',
        xLabel: "minutes",
        xTitle: "Minutes",
        
        // y-axis properties 
        // review: do we like occurrences?
        yLabel: "occurrences",
        yTitle: "Number of occurrences",

        labels: [],
        datasets: [
          // Indigo line
          {
            label: 'Time_usage',
            data:  [],
            borderColor: tailwindConfig().theme.colors.sky[500],
            fill: false,
            borderWidth: 3,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointBackgroundColor: tailwindConfig().theme.colors.sky[500],
            pointHoverBackgroundColor: tailwindConfig().theme.colors.sky[500],
            pointBorderWidth: 0,
            pointHoverBorderWidth: 0,          
            clip: 20,
            tension: 0.4,
          },
        ],
      }),
      data_loaded: false,
      // loading: true,
    } 
  },
  mounted() {
    const data = JSON.parse(localStorage.getItem("chart_mean_time_usage"));
    if (data) {
      this.chartData.datasets[0].data = Object.values(data);
      this.chartData.labels = Object.keys(data);
      this.data_loaded = true;
      // this.loading = false;
      
    } else{
      this.$router.push('/');
    }
    
  }
}