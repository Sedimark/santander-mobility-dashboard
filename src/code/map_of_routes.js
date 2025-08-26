
export default {
  data() {
    return {
      routes: [],
      routes_loaded: false,
    };
  },
  mounted() {    
    const data = JSON.parse(localStorage.getItem("routes"));
    if (data) {
      this.routes = data;
      this.routes_loaded = true;
      
    } else{
      // reload window
      this.$router.push('/');
    }
  }
};