import { render, screen, fireEvent } from '@testing-library/svelte'
import Counter from './Counter.svelte'
import { expect, test } from 'vitest'

test('counter increments when clicked', async () => {
  render(Counter)
  const button = screen.getByRole('button')
  expect(button).toHaveTextContent('count is 0')
  
  await fireEvent.click(button)
  expect(button).toHaveTextContent('count is 1')
})
