import { MCStrategy, MCResult, MCScenario } from '../types'

const scenario: MCScenario = {
  id: 'gambler',
  name: '赌徒破产',
  description: '不利赌局下资金耗尽概率估算',
  params: { p: 0.45, bankroll: 50, goal: 100 },
  category: '概率'
}

export const gamblerStrategy: MCStrategy = {
  scenario,
  run(n: number): MCResult {
    const samples: number[] = []
    const convergence: number[] = []
    const { p = 0.45, bankroll = 50, goal = 100 } = scenario.params
    let ruinCount = 0
    for (let i = 0; i < n; i++) {
      let money = bankroll
      let steps = 0
      while (money > 0 && money < goal && steps < 10000) { money += Math.random() < p ? 1 : -1; steps++ }
      if (money <= 0) ruinCount++
      samples.push(money <= 0 ? 0 : 1)
      convergence.push(ruinCount / (i + 1))
    }
    return { scenario: 'gambler', iterations: n, estimate: ruinCount / n, samples, convergence }
  }
}
