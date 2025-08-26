
export default {
  data() {
    return {
      rows: [],
      rows_loaded: false,
      // loading: true,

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
  },
  mounted() {    
    const data = JSON.parse(localStorage.getItem("list_and_map_of_stations"));
    if (data) {
      this.rows = data;
      this.rows_loaded = true;    
      // this.loading = false;  
      
    } else{
      // reload window
      this.$router.push('/');
    }
  }
};