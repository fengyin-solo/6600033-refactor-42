<template>
  <BaseChart :option="chartOption" :height="height" />
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue'
import BaseChart from './BaseChart.vue'

const props = defineProps({
  xAxis: {
    type: Array as PropType<number[]>,
    required: true
  },
  data: {
    type: Array as PropType<number[]>,
    required: true
  },
  height: {
    type: String,
    default: '220px'
  },
  color: {
    type: String,
    default: '#8b5cf6'
  }
})

const chartOption = computed(() => ({
  backgroundColor: '#0f172a',
  grid: { top: 15, bottom: 40, left: 55, right: 15 },
  xAxis: { type: 'category', data: props.xAxis, axisLabel: { color: '#94a3b8', fontSize: 9, rotate: 30 } },
  yAxis: { type: 'value', axisLabel: { color: '#94a3b8', fontSize: 10 } },
  series: [{ type: 'bar', data: props.data, itemStyle: { color: props.color } }],
  tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#475569' }
}))
</script>
