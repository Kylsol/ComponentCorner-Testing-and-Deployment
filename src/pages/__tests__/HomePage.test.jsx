import { render, screen } from '@testing-library/react'
import HomePage from '../HomePage'

describe('HomePage', () => {
  test('renders without crashing', () => {
    render(<HomePage />)
  })

  test('displays hero title and main section content', () => {
    render(<HomePage />)

    expect(
      screen.getByText('Tech that just works.')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Why shop with us?')
    ).toBeInTheDocument()

    expect(
      screen.getByText(/cart that stays saved/i)
    ).toBeInTheDocument()
  })
})