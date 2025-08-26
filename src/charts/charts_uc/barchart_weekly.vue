<template>
  <div class="px-5 py-3">
    <ul ref="legend" class="flex flex-wrap gap-x-4"></ul>
  </div>
  <div class="grow">
    <canvas ref="canvas" :data="data" :width="width" :height="height"></canvas>
  </div>
</template>

<script>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useDark } from '@vueuse/core'
import { chartColors } from '../ChartjsConfig'

import {
  Chart, BarController, BarElement, LinearScale, TimeScale, Tooltip, Legend,
} from 'chart.js'

import 'chartjs-adapter-moment'
import moment from 'moment'
import 'moment/locale/en-gb'

moment.updateLocale('en-gb', {week: {dow: 1}});

// Import utilities
import { formatUsage, formatWeekdays } from '../../utils/Utils'

Chart.register(BarController, BarElement, LinearScale, TimeScale, Tooltip, Legend)

export default {
  name: 'barchart_hourly',
  props: ['data', 'data_loaded', 'width', 'height'],
  setup(props) {

    const canvas = ref(null)
    const legend = ref(null)
    let chart = null
    const darkMode = useDark()
    const { textColor, gridColor, tooltipBodyColor, tooltipBgColor, tooltipBorderColor } = chartColors
    
    onMounted(() => {
      const ctx = canvas.value
      chart = new Chart(ctx, {
        type: 'bar',
        data: props.data,
        options: {
          layout: {
            padding: {
              top: 12,
              bottom: 16,
              left: 20,
              right: 20,
            },
          },
          scales: {
            y: {
              title: {
                display: true,
                text: props.data.yTitle,
                color: useDark().value ? chartColors.dark : chartColors.light,
              },
              border: {
                display: false,
              },              
              //beginAtZero: true,
              ticks: {
                maxTicksLimit: 10,
                callback: (value) => formatUsage(value),
                color: darkMode.value ? textColor.dark : textColor.light,
              },
              grid: {
                color: darkMode.value ? gridColor.dark : gridColor.light,
              },              
            },
            x: {
              title: {
                display: true,
                text: props.data.xTitle,
                color: useDark().value ? chartColors.dark : chartColors.light,
              },
              type: props.data.xType,
              time: props.data.xTime,
              linear: {
                display: true,
              },
              border: {
                display: false,
              },
              // min: props.data.xMin,
              // max: props.data.xMax,
              grid: {
                display: false,
              },
              ticks: {
                // autoSkipPadding: 48,
                // maxRotation: 0,
                maxTicksLimit: 8,
                stepSize: 1,
                color: darkMode.value ? textColor.dark : textColor.light,
              },
            },
          },
          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              callbacks: {
                title: () => false, // Disable tooltip title
                label: (context) => ["y: " + context.parsed.y + " " + props.data.yLabel, "x: " + formatWeekdays(context.parsed.x)],
              },
              bodyColor: darkMode.value ? tooltipBodyColor.dark : tooltipBodyColor.light,
              backgroundColor: darkMode.value ? tooltipBgColor.dark : tooltipBgColor.light,
              borderColor: darkMode.value ? tooltipBorderColor.dark : tooltipBorderColor.light,
            },
          },
          interaction: {
            intersect: false,
            mode: 'nearest',
          },
          maintainAspectRatio: false,
          resizeDelay: 200,
        },
      })
    });

    onUnmounted(() =>  chart.destroy());

    watch(
      () => darkMode.value,
      () => {
        if (darkMode.value) {
          chart.options.scales.x.ticks.color = textColor.dark
          chart.options.scales.y.ticks.color = textColor.dark
          chart.options.scales.y.grid.color = gridColor.dark
          chart.options.plugins.tooltip.bodyColor = tooltipBodyColor.dark
          chart.options.plugins.tooltip.backgroundColor = tooltipBgColor.dark
          chart.options.plugins.tooltip.borderColor = tooltipBorderColor.dark
        } else {
          chart.options.scales.x.ticks.color = textColor.light
          chart.options.scales.y.ticks.color = textColor.light
          chart.options.scales.y.grid.color = gridColor.light
          chart.options.plugins.tooltip.bodyColor = tooltipBodyColor.light
          chart.options.plugins.tooltip.backgroundColor = tooltipBgColor.light
          chart.options.plugins.tooltip.borderColor = tooltipBorderColor.light
        }
        chart.update('none')
    });     

    watch(() => props.data_loaded, (_) => {
      chart.data = props.data;
      chart.update('none');
    });

    return {
      canvas,
      legend,
    }
  }
}
</script>