import { HypTestResult } from './types'

export function welchTTest(g1: number[], g2: number[], alpha: number = 0.05): HypTestResult {
  const n1 = g1.length, n2 = g2.length
  const m1 = g1.reduce((a, b) => a + b, 0) / n1
  const m2 = g2.reduce((a, b) => a + b, 0) / n2
  const v1 = g1.reduce((s, x) => s + (x - m1) ** 2, 0) / (n1 - 1)
  const v2 = g2.reduce((s, x) => s + (x - m2) ** 2, 0) / (n2 - 1)
  const se = Math.sqrt(v1 / n1 + v2 / n2)
  const t = (m1 - m2) / se
  const df = Math.round((v1 / n1 + v2 / n2) ** 2 / ((v1 / n1) ** 2 / (n1 - 1) + (v2 / n2) ** 2 / (n2 - 1)))
  const pValue = 2 * (1 - Math.min(0.9999, Math.abs(t) / (Math.abs(t) + Math.sqrt(df))))
  return {
    testType: 'Welch T检验',
    statistic: Math.round(t * 1000) / 1000,
    pValue: Math.round(pValue * 10000) / 10000,
    significant: pValue < alpha,
    alpha,
    df
  }
}
