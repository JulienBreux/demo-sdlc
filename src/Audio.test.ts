import { render } from '@testing-library/svelte'
import App from './App.svelte'
import { timer } from './lib/timer'
import { playBeep } from './lib/audio'
import { expect, test, vi } from 'vitest'
import { tick } from 'svelte'

vi.mock('./lib/audio', () => ({
  playBeep: vi.fn()
}))

test('plays beep when timer finishes', async () => {
  vi.useFakeTimers()
  timer.reset()
  timer.setTime(1)
  render(App)
  
  timer.start()
  vi.advanceTimersByTime(1500)
  
  // Wait for Svelte effects to run
  await tick()
  
  expect(playBeep).toHaveBeenCalled()
  vi.useRealTimers()
})
