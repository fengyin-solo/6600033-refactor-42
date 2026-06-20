import { MCStrategy, MCResult, MCScenario } from '../types'
import { normalRandom } from '../utils'

const scenario: MCScenario = {
  id: 'option',
  name: '欧式期权定价',
  description: 'Black-Scholes期权价格蒙特卡洛估算',
  params: { S0: 100, K: 105, r: 0.05, sigma: 0.2, T: 1 },
  category: '金融'
}

export const optionStrategy: MCStrategy = {
  scenario,
  run(n: number): MCResult {
    const samples: number[] = []
    const convergence: number[] = []
    const { S0 = 100, K = 105, r = 0.05, sigma = 0.2, T = 1 } = scenario.params
    let payoffSum = 0
    for (let i = 0; i < n; i++) {
      const ST = S0 * Math.exp((r - 0.5 * sigma * sigma) * T + sigma * Math.sqrt(T) * normalRandom())
      const p = Math.max(ST - K, 0); payoffSum += p; samples.push(p)
      if ((i + 1) % 50 === 0) convergence.push((payoffSum / (i + 1)) * Math.exp(-r * T))
    }
    return { scenario: 'option', iterations: n, estimate: (payoffSum / n) * Math.exp(-r * T), samples, convergence }
  }
}
