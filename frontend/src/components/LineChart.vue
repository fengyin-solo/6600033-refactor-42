<template>
  <BaseChart :option="chartOption" :height="height" />
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue'
import BaseChart from './BaseChart.vue'

const props = defineProps({
  data: {
    type: Array as PropType<[number, number][]>,
    required: true
  },
  height: {
    type: String,
    default: '240px'
  },
  color: {
    type: String,
    default: '#06b6d4'
  }
})

const chartOption = computed(() => ({
  backgroundColor: '#0f172a',
  grid: { top: 20, bottom: 35, left: 65, right: 20 },
  xAxis: { type: 'value', axisLabel: { color: '#94a3b8', fontSize: 10 } },
  yAxis: { type: 'value', axisLabel: { color: '#94a3b8', fontSize: 10 } },
  series: [{
    type: 'line',
    data: props.data,
    smooth: true,
    lineStyle: { color: props.color, width: 2 },
    areaStyle: { color: `${props.color}1A` },
    symbol: 'none'
  }],
  tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#475569' }
}))
</script>
