import { render, screen, fireEvent } from '@testing-library/svelte'
import TimerControls from './TimerControls.svelte'
import { timer } from './timer'
import { expect, test, vi } from 'vitest'

test('shows Start when idle', () => {
  timer.reset()
  render(TimerControls)
  expect(screen.getByText('Start')).toBeDefined()
})

test('shows Stop when running', () => {
  timer.setTime(10)
  timer.start()
  render(TimerControls)
  expect(screen.getByText('Stop')).toBeDefined()
})

test('calls timer.start when Start clicked', async () => {
  const spy = vi.spyOn(timer, 'start')
  timer.reset()
  timer.setTime(10)
  render(TimerControls)
  
  await fireEvent.click(screen.getByText('Start'))
  expect(spy).toHaveBeenCalled()
})

test('calls timer.stop when Stop clicked', async () => {
  const spy = vi.spyOn(timer, 'stop')
  timer.setTime(10)
  timer.start()
  render(TimerControls)
  
  await fireEvent.click(screen.getByText('Stop'))
  expect(spy).toHaveBeenCalled()
})

test('calls timer.reset when Reset clicked', async () => {
  const spy = vi.spyOn(timer, 'reset')
  render(TimerControls)
  
  await fireEvent.click(screen.getByText('Reset'))
  expect(spy).toHaveBeenCalled()
})
