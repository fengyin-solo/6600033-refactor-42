import { MCStrategy, MCResult, MCScenario } from '../types'

const scenario: MCScenario = {
  id: 'random_walk',
  name: '随机游走',
  description: '一维离散随机游走轨迹模拟',
  params: {},
  category: '基础'
}

export const randomWalkStrategy: MCStrategy = {
  scenario,
  run(n: number): MCResult {
    const samples: number[] = []
    const convergence: number[] = []
    let pos = 0
    for (let i = 0; i < n; i++) { pos += Math.random() > 0.5 ? 1 : -1; samples.push(pos) }
    convergence.push(...samples.slice(0, 200))
    return { scenario: 'random_walk', iterations: n, estimate: pos, samples, convergence }
  }
}
