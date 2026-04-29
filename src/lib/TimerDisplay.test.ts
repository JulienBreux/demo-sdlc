import { render, screen } from '@testing-library/svelte'
import TimerDisplay from './TimerDisplay.svelte'
import { expect, test } from 'vitest'

test('displays time in MM:SS format', () => {
  render(TimerDisplay, { seconds: 65 })
  expect(screen.getByText('01:05')).toBeDefined()
})

test('displays 00:00 for 0 seconds', () => {
  render(TimerDisplay, { seconds: 0 })
  expect(screen.getByText('00:00')).toBeDefined()
})

test('displays large minutes correctly', () => {
  render(TimerDisplay, { seconds: 3600 })
  expect(screen.getByText('60:00')).toBeDefined()
})
