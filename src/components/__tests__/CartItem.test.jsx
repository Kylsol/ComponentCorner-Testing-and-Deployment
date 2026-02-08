import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CartItem from '../CartItem'

describe('CartItem', () => {
  const item = {
    id: 1,
    name: 'USB-C Hub',
    price: 39.5,
  }

  test('renders item name and price', () => {
    render(<CartItem item={item} onRemove={() => {}} />)

    expect(screen.getByText('USB-C Hub')).toBeInTheDocument()
    expect(screen.getByText('$39.50')).toBeInTheDocument()
  })

  test('clicking Remove calls onRemove', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()

    render(<CartItem item={item} onRemove={onRemove} />)

    await user.click(screen.getByRole('button', { name: /remove/i }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })
})