import { MCStrategy, MCResult, MCScenario } from '../types'
import { normalRandom } from '../utils'

const scenario: MCScenario = {
  id: 'diffusion',
  name: '粒子扩散',
  description: '二维粒子随机扩散位移分析',
  params: { D: 1, dt: 0.01 },
  category: '物理'
}

export const diffusionStrategy: MCStrategy = {
  scenario,
  run(n: number): MCResult {
    const samples: number[] = []
    const convergence: number[] = []
    const { D = 1, dt = 0.01 } = scenario.params
    let x = 0, y = 0
    for (let i = 0; i < n; i++) {
      x += normalRandom() * Math.sqrt(2 * D * dt); y += normalRandom() * Math.sqrt(2 * D * dt)
      samples.push(Math.sqrt(x * x + y * y))
    }
    convergence.push(...samples.slice(0, 200))
    return { scenario: 'diffusion', iterations: n, estimate: Math.sqrt(x * x + y * y), samples, convergence }
  }
}
