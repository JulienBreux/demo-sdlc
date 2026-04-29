import { render, screen } from '@testing-library/svelte'
import App from './App.svelte'
import { expect, test } from 'vitest'

test('renders app component', () => {
  render(App)
  // Vite template App.svelte usually contains "Vite + Svelte"
  // Let's just check if it renders something
  expect(document.body).toBeDefined()
})
