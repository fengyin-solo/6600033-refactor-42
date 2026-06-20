import { MCStrategy, MCResult, MCScenario } from '../types'
import { normalRandom } from '../utils'

const scenario: MCScenario = {
  id: 'brownian',
  name: '布朗运动模拟',
  description: '粒子热运动随机路径模拟',
  params: { dt: 0.01 },
  category: '物理'
}

export const brownianStrategy: MCStrategy = {
  scenario,
  run(n: number): MCResult {
    const samples: number[] = []
    const convergence: number[] = []
    let pos = 0
    const dt = scenario.params.dt || 0.01
    for (let i = 0; i < n; i++) { pos += normalRandom() * Math.sqrt(dt); samples.push(pos) }
    convergence.push(...samples.slice(0, 200))
    return { scenario: 'brownian', iterations: n, estimate: pos, samples, convergence }
  }
}
