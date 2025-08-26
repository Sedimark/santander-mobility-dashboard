<template>
  <div id="map" style="height: 700px;">
    <button @click="resetMap" class="restart-button"style="position: absolute; top: 84px; left: 10px; z-index: 1000;">&#10227</button>
  </div>
</template>

<script>
import { onMounted, onUnmounted, shallowRef, watch } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default {
  name: 'mapchart_stations',
  props: {
    markers: {
      type: Array,
      required: true
    },
    markers_loaded: {
      type: Boolean,
      default: false
    },
    selectedLocation: {
      type: Array, 
      default: () => null
    },
    marker_trigger: {
      type: Boolean,
      default: false
    },
    initialView: {
      type: Array,
      default: () => [43.4568373, -3.8311537]
    }
  },
  setup(props, {emit}) {
    const map = shallowRef(null); // Shallow references because of Vue3 problem with leaflet markers
    const markerLayer = shallowRef(null); // Reference to the marker layer
    let leafletMarker_list = [];
    let selectedMarker = null;

    const defaultMarkerIcon = L.icon({ // 376 x 589 
      iconUrl: 'src/images/default_marker.png',
      iconSize: [26, 40],
      iconAnchor: [13, 40],
      popupAnchor: [0, -37]
    });
    const selectedMarkerIcon = L.icon({
      iconUrl: 'src/images/selected_marker.png',
      iconSize: [26, 40],
      iconAnchor: [13, 40],
      popupAnchor: [0, -37]
    });

    const getPopupContent = (name) => {
      return `
        <div class="custom-popup">
          <h2>${name}</h2>
        </div>
      `;
    };

    onMounted(() => {
      map.value = L.map('map').setView(props.initialView, 13);
      L.tileLayer('https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map.value);

      markerLayer.value = L.layerGroup().addTo(map.value);

      // Listen for zoom events and close any open popups
      map.value.on('zoomstart', () => {
        if (selectedMarker){
            selectedMarker.closePopup();
          }
      });
      map.value.on('zoomend', () => {
        if (selectedMarker && !selectedMarker.isPopupOpen()) {
          selectedMarker.openPopup();
        }
      });

      if (props.markers_loaded) {
        initMarkerLayer();
      }

    });

    onUnmounted(() => {
      if (map.value) {
        map.value.remove();
      }
    });

    watch(() => props.markers_loaded, (newVal) => {
      if (newVal) {
        initMarkerLayer();
      }
    });
    
    watch(() => props.marker_trigger, (_) => {
      leafletMarker_list.forEach(marker => {
        if (marker.getLatLng().lat === props.selectedLocation[0] && marker.getLatLng().lng === props.selectedLocation[1]) {
          if (marker == selectedMarker){
            selectedMarker.closePopup();
            selectedMarker.setIcon(defaultMarkerIcon);
            map.value.setView(props.initialView, 13);
            selectedMarker = null;
          } else {
            marker.openPopup();
            marker.setIcon(selectedMarkerIcon);
            map.value.setView(props.selectedLocation, 14);
            selectedMarker = marker;
          }
        }
        else{
          marker.setIcon(defaultMarkerIcon);
        }
      });
    });   

    function initMarkerLayer() {
      if (!map.value) return;

      selectedMarker = null;
      leafletMarker_list = [];
      markerLayer.value.clearLayers();

      props.markers.forEach(marker => {
        let leafletMarker = L.marker(marker.location, {icon: defaultMarkerIcon}).addTo(markerLayer.value);
        leafletMarker.bindPopup(getPopupContent(marker.name))
        leafletMarker.on('mouseover', () => {
          if (leafletMarker !== selectedMarker) {
            if (selectedMarker) {
              selectedMarker.closePopup();
              selectedMarker.setIcon(defaultMarkerIcon);
            }
            leafletMarker.openPopup();
            leafletMarker.setIcon(selectedMarkerIcon);
          }
        });

        leafletMarker.on('mouseout', () => {
          if (leafletMarker !== selectedMarker) {
            leafletMarker.closePopup();
            leafletMarker.setIcon(defaultMarkerIcon);
            if (selectedMarker) {
              selectedMarker.openPopup();
              selectedMarker.setIcon(selectedMarkerIcon);
            }
          }
        });

        leafletMarker.on('click', () => {       
          if (leafletMarker == selectedMarker){
            selectedMarker.closePopup();
            selectedMarker.setIcon(defaultMarkerIcon);
            map.value.setView(props.initialView, 13);
            selectedMarker = null;
          } else {
            selectedMarker = leafletMarker;
            selectedMarker.openPopup();
            selectedMarker.setIcon(selectedMarkerIcon);
            if (map.value) {
              map.value.setView(marker.location, map.value.getZoom() < 14 ? 14 : map.value.getZoom());
            }
          }
          emit('marker-clicked', marker.name);
        });

        leafletMarker_list.push(leafletMarker);
      });
      
    }

    function resetMap() {      
      map.value.setView(props.initialView, 13);

      initMarkerLayer();
      emit('map-reset');
    }
    return {
      map,
      resetMap
    };
  }
};
</script>
