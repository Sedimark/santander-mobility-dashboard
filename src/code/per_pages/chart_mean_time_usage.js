import { ref } from 'vue'
import { EventBus } from './eventBus.js'
import { tailwindConfig, setTemporalDate, formatTime } from '../../utils/Utils.js'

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
      loading: true,
    } 
  },
  methods: {  
    async getBicycleUsage() {
      
      // review: create env variables
      const myHeaders = new Headers();
      myHeaders.append("Link", "<https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld>;rel=\"http://www.w3.org/ns/json-ld#context\";type=\"application/ld+json\"");
      myHeaders.append("Accept", "application/ld+json");
    
      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      };
    
      let days = 30;
      let date = setTemporalDate(days);
    
      try{
        var response = await fetch("/contextbroker/temporal/entities/?type=Vehicle&timerel=after&timeAt="+date+"&attrs=serviceStatus&limit=500&lastN=5000", requestOptions);
        var result = await response.json();
        
        let total_trips = 0;
        var total_time = 0;
        var time_list = result.map(bike => {
          bike.serviceStatus.reverse();

          let bike_time = 0;
          let last_timestamp = null;
          let onRoute = false;
          
          bike.serviceStatus.forEach(status => {
            if (status.value == "onRoute" && !onRoute) {
              onRoute = true;
              last_timestamp = new Date(status.observedAt);
            }
            else if (status.value == "parked" && onRoute) {
              onRoute = false;
              bike_time += new Date(status.observedAt) - last_timestamp;
              total_trips++;
            }
            else if (status.value != "onRoute" && status.value != "parked") {
              onRoute = false;
            }
          });
          
          total_time += bike_time;
          bike_time /= days;

          return {
            bike: bike.id,
            time_seconds: bike_time/1000,
            time_string: formatTime(bike_time, false)
          };
        });

        var formatted_data = this.formatBicycleUsage(time_list);

        this.chartData.datasets[0].data = Object.values(formatted_data);
        this.chartData.labels = Object.keys(formatted_data);
        this.data_loaded = true;
        this.loading = false;  

        total_time /= (total_trips);
        total_time = formatTime(total_time, true);
        
        EventBus.update_average_trip_time(total_time); // Exporting to average_trip_time.vue

        // Save state in local storage
        localStorage.setItem("chart_mean_time_usage", JSON.stringify(this.chartData));
        localStorage.setItem("average_trip_time", JSON.stringify(total_time));
    
      } catch (error) {	
        console.error(error);
      }
    },
    formatBicycleUsage(data) {
      var time_dict = {};
      var max_minutes = 120;
      for (let i = 0; i <= max_minutes; i+=5) {
        time_dict[i] = 0;
      }
    
      data.forEach(bike => {
        let time = Math.min(Math.round(bike.time_seconds / (60 * 5)) * 5, max_minutes); 
        time_dict[time]++;
      });
      
      return time_dict;
    }
  },
  mounted() {
    window.onbeforeunload = () => {
      localStorage.clear();
    };

    const chartData = JSON.parse(localStorage.getItem("chart_mean_time_usage"));
    if (chartData) {
      this.chartData = chartData;
      this.data_loaded = true;
      this.loading = false;

      EventBus.update_average_trip_time(JSON.parse(localStorage.getItem("average_trip_time")));
      
    } else{
      this.getBicycleUsage();
    }
    
  }
}