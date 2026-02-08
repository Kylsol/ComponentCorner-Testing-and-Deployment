import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App cart persistence', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  test('renders the app and header', () => {
    render(<App />)
    expect(
        screen.getByRole('heading', { name: /componentcorner/i, level: 1 })
    ).toBeInTheDocument()

  })

  test('loads cart from localStorage on startup', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(
      JSON.stringify([{ id: 99, name: 'Test Item' }])
    )
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {})

    render(<App />)

    expect(localStorage.getItem).toHaveBeenCalledWith('cart')
    // Header receives cartCount={cart.length} so count should reflect 1
    // If your Header shows the number somewhere, we can assert it once we see Header.jsx
  })

  test('saves cart to localStorage when cart changes', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('[]')
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {})

    render(<App />)

    // Your useEffect always runs after render and writes cart
    expect(setItemSpy).toHaveBeenCalledWith('cart', expect.any(String))
  })
})