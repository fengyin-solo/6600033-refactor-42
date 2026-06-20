import { MCStrategy, MCScenario, MCResult } from './types'
import { piStrategy } from './strategies/pi'
import { brownianStrategy } from './strategies/brownian'
import { optionStrategy } from './strategies/option'
import { randomWalkStrategy } from './strategies/randomWalk'
import { diffusionStrategy } from './strategies/diffusion'
import { gamblerStrategy } from './strategies/gambler'

const strategies: Record<string, MCStrategy> = {
  pi: piStrategy,
  brownian: brownianStrategy,
  option: optionStrategy,
  random_walk: randomWalkStrategy,
  diffusion: diffusionStrategy,
  gambler: gamblerStrategy
}

export const SCENARIOS: MCScenario[] = Object.values(strategies).map(s => s.scenario)

export function getStrategy(id: string): MCStrategy | undefined {
  return strategies[id]
}

export function registerStrategy(strategy: MCStrategy) {
  strategies[strategy.scenario.id] = strategy
}

export function runSimulation(scenario: MCScenario, iterations: number): MCResult {
  const strategy = getStrategy(scenario.id)
  if (!strategy) {
    throw new Error(`Unknown scenario: ${scenario.id}`)
  }
  return strategy.run(iterations)
}
