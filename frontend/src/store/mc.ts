import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { SCENARIOS, runSimulation, type MCScenario, type MCResult } from '../simulation'
import { welchTTest, type HypTestResult } from '../stats'
import { buildConvergenceData, buildHistogramData } from '../utils/chartData'

export type { MCScenario, MCResult, HypTestResult }

export { SCENARIOS }

export const useMCStore = defineStore('mc', () => {
  const currentScenario = ref<MCScenario>(SCENARIOS[0])
  const iterations = ref(1000)
  const result = ref<MCResult | null>(null)
  const testResult = ref<HypTestResult | null>(null)
  const isRunning = ref(false)

  function runSimulation_() {
    isRunning.value = true
    setTimeout(() => {
      result.value = runSimulation(currentScenario.value, iterations.value)
      isRunning.value = false
    }, 10)
  }

  function runTest(g1: number[], g2: number[]) {
    testResult.value = welchTTest(g1, g2)
  }

  function setScenario(s: MCScenario) {
    currentScenario.value = s
    result.value = null
  }

  const convergenceData = computed(() => buildConvergenceData(result.value))
  const histogramData = computed(() => buildHistogramData(result.value))

  return {
    currentScenario,
    iterations,
    result,
    testResult,
    isRunning,
    convergenceData,
    histogramData,
    runSimulation: runSimulation_,
    runTest,
    setScenario
  }
})
