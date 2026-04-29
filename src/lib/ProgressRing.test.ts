import { render } from '@testing-library/svelte'
import ProgressRing from './ProgressRing.svelte'
import { expect, test } from 'vitest'

test('calculates stroke dashoffset correctly', () => {
  const { container } = render(ProgressRing, { remainingTime: 50, duration: 100, size: 200, stroke: 10 })
  const circle = container.querySelector('circle:nth-child(2)') as SVGCircleElement
  
  // Circumference is 2 * PI * radius
  // radius = (size - stroke) / 2 = (200 - 10) / 2 = 95
  // circumference = 2 * PI * 95 = 596.90...
  // offset for 50% = circumference * (1 - 0.5) = 298.45...
  
  const strokeDasharray = circle.getAttribute('stroke-dasharray')
  const strokeDashoffset = circle.getAttribute('stroke-dashoffset')
  
  expect(parseFloat(strokeDasharray!)).toBeCloseTo(596.9, 1)
  expect(parseFloat(strokeDashoffset!)).toBeCloseTo(298.45, 1)
})

test('shows 0 offset when full', () => {
  const { container } = render(ProgressRing, { remainingTime: 100, duration: 100, size: 200, stroke: 10 })
  const circle = container.querySelector('circle:nth-child(2)') as SVGCircleElement
  expect(parseFloat(circle.getAttribute('stroke-dashoffset')!)).toBe(0)
})

test('shows full offset when empty', () => {
  const { container } = render(ProgressRing, { remainingTime: 0, duration: 100, size: 200, stroke: 10 })
  const circle = container.querySelector('circle:nth-child(2)') as SVGCircleElement
  const strokeDasharray = circle.getAttribute('stroke-dasharray')
  const strokeDashoffset = circle.getAttribute('stroke-dashoffset')
  expect(strokeDashoffset).toBe(strokeDasharray)
})
