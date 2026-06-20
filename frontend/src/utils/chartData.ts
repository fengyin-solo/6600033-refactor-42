import type { MCResult } from '../simulation'

export function buildConvergenceData(result: MCResult | null): [number, number][] {
  if (!result) return []
  return result.convergence.slice(0, 200).map((v, i): [number, number] => [i, Math.round(v * 100000) / 100000])
}

export interface HistogramData {
  xAxis: number[]
  data: number[]
}

export function buildHistogramData(result: MCResult | null, bins: number = 20, maxSamples: number = 1000): HistogramData {
  if (!result) return { xAxis: [], data: [] }
  const s = result.samples.slice(0, maxSamples)
  const mn = Math.min(...s), mx = Math.max(...s)
  const bs = (mx - mn) / bins || 1
  const counts = new Array(bins).fill(0)
  s.forEach(v => { counts[Math.min(bins - 1, Math.floor((v - mn) / bs))]++ })
  return {
    xAxis: Array.from({ length: bins }, (_, i) => Math.round((mn + i * bs) * 100) / 100),
    data: counts
  }
}
