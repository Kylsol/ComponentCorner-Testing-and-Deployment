import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import ProductCard from '../ProductCard'

const renderWithRouter = (ui) => render(<BrowserRouter>{ui}</BrowserRouter>)

describe('ProductCard', () => {
  const product = {
    id: 1,
    name: 'USB-C Hub',
    price: 39.5,
    image: 'https://placehold.co/600x400',
    description: 'HDMI, USB, and SD card expansion for modern laptops.',
  }

  test('renders product info and Add to cart button', () => {
    renderWithRouter(<ProductCard product={product} onAddToCart={() => {}} />)

    expect(screen.getByText('USB-C Hub')).toBeInTheDocument()
    expect(screen.getByText('$39.50')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument()
  })

  test('clicking Add to cart calls onAddToCart with product', async () => {
    const user = userEvent.setup()
    const onAddToCart = vi.fn()

    renderWithRouter(<ProductCard product={product} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: /add to cart/i }))
    expect(onAddToCart).toHaveBeenCalledTimes(1)
    expect(onAddToCart).toHaveBeenCalledWith(product)
  })

  test('returns null if no product is provided', () => {
    const { container } = renderWithRouter(
      <ProductCard product={null} onAddToCart={() => {}} />
    )
    expect(container.firstChild).toBeNull()
  })
})