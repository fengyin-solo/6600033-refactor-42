<template>
  <div ref="chartRef" class="w-full rounded" :style="{ height: height, background: backgroundColor }"></div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount, PropType } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  option: {
    type: Object as PropType<echarts.EChartsCoreOption>,
    required: true
  },
  height: {
    type: String,
    default: '240px'
  },
  backgroundColor: {
    type: String,
    default: '#0f172a'
  },
  theme: {
    type: String,
    default: 'dark'
  }
})

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

function init() {
  if (chartRef.value) {
    chart = echarts.init(chartRef.value, props.theme)
    chart.setOption(props.option)
  }
}

function handleResize() {
  chart?.resize()
}

watch(() => props.option, (newOpt) => {
  chart?.setOption(newOpt, true)
}, { deep: true })

onMounted(() => {
  init()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  chart?.dispose()
  chart = null
})
</script>
