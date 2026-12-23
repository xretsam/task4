import { expect, test } from 'vitest'
import { determineOutcome } from '../src/game/rules'

test('the first move beats the last two moves in a five-move game', () => {
  const results = [0, 1, 2, 3, 4].map(computer => determineOutcome(0, computer, 5))

  expect(results).toEqual(['draw', 'lose', 'lose', 'win', 'win'])
})
