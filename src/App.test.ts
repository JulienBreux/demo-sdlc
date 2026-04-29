import { render, screen } from '@testing-library/svelte'
import App from './App.svelte'
import { expect, test } from 'vitest'

test('renders all core components', () => {
  render(App)
  expect(screen.getByText('Timer')).toBeDefined()
  expect(screen.getByRole('combobox')).toBeDefined()
  expect(screen.getByPlaceholderText('Custom seconds')).toBeDefined()
  expect(screen.getByText('Start')).toBeDefined()
  expect(screen.getByText('Reset')).toBeDefined()
})

test('timer display is present', () => {
  render(App)
  expect(screen.getByText('00:00')).toBeDefined()
})
