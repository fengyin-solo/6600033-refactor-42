import { MCStrategy, MCResult, MCScenario } from '../types'

const scenario: MCScenario = {
  id: 'pi',
  name: '圆周率π估算',
  description: '随机投点估算π值，观察收敛过程',
  params: {},
  category: '基础'
}

export const piStrategy: MCStrategy = {
  scenario,
  run(n: number): MCResult {
    const samples: number[] = []
    const convergence: number[] = []
    let inside = 0
    for (let i = 0; i < n; i++) {
      const x = Math.random() * 2 - 1, y = Math.random() * 2 - 1
      if (x * x + y * y <= 1) inside++
      samples.push(x * x + y * y <= 1 ? 1 : 0)
      convergence.push((inside / (i + 1)) * 4)
    }
    const estimate = (inside / n) * 4
    return { scenario: 'pi', iterations: n, estimate, trueValue: Math.PI, error: Math.abs(estimate - Math.PI), samples, convergence }
  }
}
