import { reactive } from 'vue';

export const EventBus = reactive({
  average_trip_time: 0,
  update_average_trip_time(time) {
    this.average_trip_time = time;
  },
});
