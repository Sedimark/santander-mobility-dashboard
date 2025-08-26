<template>
  <div id="map" style="height: 700px;"></div>
</template>

<script>
import { onMounted, onUnmounted, ref, watch} from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';

export default {
  name: 'mapchart_routes',
  props: {
    routes: {
      type: Array,
      required: true
    },
    routes_loaded: {
      type: Boolean,
      default: false
    },
    initialView: {
      type: Array,
      default: () => [43.4568373, -3.8311537]
    }
  },
  setup(props, {emit}) {
    const map = ref(null);
    const heatmapLayer = ref(null); // Reference to the markers layer

    onMounted(() => {
      map.value = L.map('map').setView(props.initialView, 13);
      map.value.setMaxZoom(16);
      L.tileLayer('https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map.value);

      heatmapLayer.value = L.layerGroup().addTo(map.value);
      // initHeatmapLayer();

    });

    onUnmounted(() => map.value.remove());

    watch(() => props.routes_loaded, (_) => {
      initHeatmapLayer();
    });
    
    async function initHeatmapLayer() {

      heatmapLayer.value.clearLayers();

      const heatmapData = props.routes;
      // // Create a new ImageBitmap from the canvas with willReadFrequently
      // const canvas = document.createElement('canvas');
      // const ctx = canvas.getContext('2d');

      // // Set the canvas dimensions based on your requirements
      // canvas.width = map.value.getSize().x; 
      // canvas.height = map.value.getSize().y;

      // // Draw the heatmap layer on the canvas
      // const heat = L.heatLayer(heatmapData, { radius: 25, blur: 15, maxZoom: 17 });
      // heat.addTo(heatmapLayer.value);

      // // Draw the heatmap layer to the canvas
      // heat.on('add', () => {
      //   ctx.drawImage(heat._canvas, 0, 0);
      // });

      // // Use createImageBitmap with willReadFrequently
      // const imageBitmap = await createImageBitmap(canvas, { willReadFrequently: true });

      // // Now you can use imageBitmap for reading pixel data
      // const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      // console.log(imageData.data); // Access pixel data as needed

      const heat = L.heatLayer(heatmapData, { radius: 25, blur: 15, maxZoom: 17}).addTo(map.value);
    }

    return {
      map
    };
  }
};
</script>
