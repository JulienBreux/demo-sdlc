import { get } from 'svelte/store'
import { timer } from './timer'
import { expect, test, beforeEach, vi } from 'vitest'

beforeEach(() => {
  timer.reset()
})

test('initial state is idle and 0', () => {
  const state = get(timer)
  expect(state.status).toBe('idle')
  expect(state.remainingTime).toBe(0)
  expect(state.duration).toBe(0)
})

test('setTime updates duration and remainingTime', () => {
  timer.setTime(30)
  const state = get(timer)
  expect(state.duration).toBe(30)
  expect(state.remainingTime).toBe(30)
})

test('start begins countdown', () => {
  vi.useFakeTimers()
  timer.setTime(5)
  timer.start()
  
  expect(get(timer).status).toBe('running')
  
  vi.advanceTimersByTime(1000)
  expect(get(timer).remainingTime).toBe(4)
  
  vi.advanceTimersByTime(4000)
  expect(get(timer).remainingTime).toBe(0)
  expect(get(timer).status).toBe('finished')
  
  vi.useRealTimers()
})

test('stop pauses countdown', () => {
  vi.useFakeTimers()
  timer.setTime(10)
  timer.start()
  vi.advanceTimersByTime(2000)
  
  timer.stop()
  expect(get(timer).status).toBe('stopped')
  expect(get(timer).remainingTime).toBe(8)
  
  vi.advanceTimersByTime(2000)
  expect(get(timer).remainingTime).toBe(8) // Should not change
  
  vi.useRealTimers()
})

test('reset clears everything', () => {
  timer.setTime(60)
  timer.start()
  timer.reset()
  
  const state = get(timer)
  expect(state.status).toBe('idle')
  expect(state.remainingTime).toBe(0)
  expect(state.duration).toBe(0)
})
