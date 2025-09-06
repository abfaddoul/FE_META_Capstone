import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CustomerDetails from '../CustomerDetails'

describe('CustomerDetails', () => {
  it('requires first, last, and valid contact', async () => {
    const user = userEvent.setup()
    render(<CustomerDetails initialValues={{}} onSubmit={() => {}} onBack={() => {}} />)

    await user.click(screen.getByRole('button', { name: /submit/i }))
    expect(await screen.findByText(/first name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/last name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/email or phone is required/i)).toBeInTheDocument()
  })

  it('accepts a valid email and submits', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<CustomerDetails initialValues={{}} onSubmit={onSubmit} onBack={() => {}} />)

    await user.type(screen.getByLabelText(/first name/i), 'Alex')
    await user.type(screen.getByLabelText(/last name/i), 'Doe')
    await user.type(screen.getByLabelText(/email or phone/i), 'alex@example.com')

    await user.click(screen.getByRole('button', { name: /submit/i }))
    expect(onSubmit).toHaveBeenCalledWith({ firstName: 'Alex', lastName: 'Doe', contact: 'alex@example.com' })
  })
})

