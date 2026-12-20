import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup())

// jsdom не умеет прокручивать окно, а ScrollRestoration вызывает scrollTo
window.scrollTo = () => {}
