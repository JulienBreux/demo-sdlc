import { render, screen, fireEvent } from '@testing-library/svelte'
import TimeInput from './TimeInput.svelte'
import { timer } from './timer'
import { expect, test, vi } from 'vitest'

test('presets call timer.setTime', async () => {
  const spy = vi.spyOn(timer, 'setTime')
  render(TimeInput)
  
  const select = screen.getByRole('combobox')
  await fireEvent.change(select, { target: { value: '30' } })
  
  expect(spy).toHaveBeenCalledWith(30)
})

test('custom input calls timer.setTime', async () => {
  const spy = vi.spyOn(timer, 'setTime')
  render(TimeInput)
  
  const input = screen.getByPlaceholderText('Custom seconds')
  await fireEvent.input(input, { target: { value: '45' } })
  
  expect(spy).toHaveBeenCalledWith(45)
})

test('custom input validates and doesn\'t call with invalid numbers', async () => {
  const spy = vi.spyOn(timer, 'setTime')
  render(TimeInput)
  
  const input = screen.getByPlaceholderText('Custom seconds')
  await fireEvent.input(input, { target: { value: '-10' } })
  
  expect(spy).not.toHaveBeenCalledWith(-10)
})
