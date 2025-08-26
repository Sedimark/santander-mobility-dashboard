import { formatTime, setTemporalDate } from '../../utils/Utils.js';

export default {
  data() {
    return {
      rows: [],
      rows_loaded: false,
      loading: true,

      currentSort: 'name',
      currentSortDir: 'asc',
      
      selectedRow: null,
      selectedLocation: null,
      selectedName: '',
      marker_trigger: false
    };
  },
  computed: {
    sortedRows() {
      return this.rows.sort((a, b) => {
        let modifier = this.currentSortDir === 'asc' ? 1 : -1;
        if (a[this.currentSort] < b[this.currentSort]) return -1 * modifier;
        if (a[this.currentSort] > b[this.currentSort]) return 1 * modifier;
        return 0;
      });
    }
  },
  methods: {
    // APPEARANCE AND BEHAVIOR
    sortTable(column) {
      if (this.currentSort === column) {
        this.currentSortDir = this.currentSortDir === 'asc' ? 'desc' : 'asc';
      } else {
        this.currentSort = column;
        this.currentSortDir = 'asc';
      }
    },
    selectRowFromList(row) {
      if (this.selectedRow === row) {
        this.selectedRow = null;
        this.marker_trigger = !this.marker_trigger;
      } else {
        this.selectedRow = row;
        this.selectedLocation = row.location;
        this.selectedName = row.name;
        this.marker_trigger = !this.marker_trigger;
      }
    },
    selectRowFromMarker(row) {
      this.selectedRow = row;
      this.selectedLocation = row.location;
      this.selectedName = row.name;
    },
    selectRowByName(name) {
      if (this.selectedName === name) {
        this.clearSelection();
      } else {
        let selectedRow = this.rows.find(row => row.name === name);
        let selectedRowIndex = this.rows.indexOf(selectedRow);
        if (selectedRowIndex !== -1) {
          this.selectedRow = this.sortedRows[selectedRowIndex];
        }
        if (selectedRow) {
          this.selectRowFromMarker(selectedRow);
          this.scrollToRow(selectedRowIndex);
        }
      }
    },
    scrollToRow(index) {
      this.$nextTick(() => {
        const rowRef = this.$refs['row-' + index];

        if (rowRef && rowRef[0]) {
          rowRef[0].scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }
      })
    },
    clearSelection() {
      this.selectedRow = null;
      this.selectedLocation = null;
      this.selectedName = '';
    },
    // DATA
    async processStations() {     
      try{
        let usage_list = await this.getStationsUsage();
        let names_list = await this.getStationsNames();
        
        // Store stations name in dictionary with station id as key
        this.rows = names_list.map(station => ({
          name: station.stationName,
          location: station.location.coordinates,
          bicycles: usage_list.find(usage => usage.station == station.id).bicycles,
          waiting: usage_list.find(usage => usage.station == station.id).waiting
        }));
        this.rows_loaded = true;    
        this.loading = false;  

        localStorage.setItem("list_and_map_of_stations", JSON.stringify(this.rows));
    
      } catch (error) {	
        console.error(error);
      }
    },
    async getStationsNames() {
      const myHeaders = new Headers();
      myHeaders.append("Link", "<https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld>;rel=\"http://www.w3.org/ns/json-ld#context\";type=\"application/ld+json\"");
      myHeaders.append("Accept", "application/ld+json");
      
      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow",
        // mode: 'cors'
      };
      
      try{
        var response = await fetch("/contextbroker/entities/?type=BikeHireDockingStation&attrs=stationName,location&options=keyValues&limit=500", requestOptions);
        var result = await response.json();
        
        return result;
        
      } catch (error) {	
        console.error(error);
      }
    },
    async getStationsUsage() {

      let days = 30;
      let date = setTemporalDate(days);
    
      const myHeaders = new Headers();
      myHeaders.append("Link", "<https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld>;rel=\"http://www.w3.org/ns/json-ld#context\";type=\"application/ld+json\"");
      myHeaders.append("Accept", "application/ld+json");
      
      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow",
        // mode: 'cors'
      };
      
      try{
        var response = await fetch("/contextbroker/temporal/entities/?type=BikeHireDockingStation&timerel=after&timeAt="+date+"&attrs=availableBikeNumber&limit=500&lastN=5000", requestOptions);
        var result = await response.json();
    
        let data_list = result.map(station => {
          station.availableBikeNumber.reverse();         
    
          let bicycles = 0;
          let previous_number = station.availableBikeNumber[0].value;
          
          let waiting = 0;
          let previous_date = null;
          if (previous_number == 0) {
            previous_date = new Date(station.availableBikeNumber[0].observedAt);
          }
          
          station.availableBikeNumber.slice(1).forEach(availableBikeNumber => {
            bicycles += Math.abs(previous_number - availableBikeNumber.value);
            previous_number = availableBikeNumber.value;
    
            if (availableBikeNumber.value == 0 && !previous_date) {
              previous_date = new Date(availableBikeNumber.observedAt);
            }
            if (availableBikeNumber.value > 0 && previous_date) {
              waiting += Math.abs(previous_date - new Date(availableBikeNumber.observedAt));
              previous_date = null;
            }
          });
          
          return {
            station: station.id,
            bicycles: Math.ceil(bicycles/days),
            waiting: formatTime(waiting/days, false)
          };
        });

        return data_list;
    
      } catch (error) {	
        console.error(error);
      }
    }
  },
  mounted() {    
    window.onbeforeunload = () => {
      localStorage.clear();
    };

    const rows_data = JSON.parse(localStorage.getItem("list_and_map_of_stations"));
    if (rows_data) {
      this.rows = rows_data;
      this.rows_loaded = true;    
      this.loading = false;  
      
    } else{
      this.processStations();
    }
  }
};