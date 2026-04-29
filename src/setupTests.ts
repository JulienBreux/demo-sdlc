import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock problematic CSS color package
vi.mock('@asamuzakjp/css-color', () => ({
  default: {}
}))
