import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ReservationForm from '../ReservationForm'

function todayStr() {
  return new Date().toISOString().split('T')[0]
}

describe('ReservationForm', () => {
  it('requires all fields and enables Next when valid', async () => {
    const user = userEvent.setup()
    const onNext = vi.fn()
    render(<ReservationForm initialValues={{ date: '', time: '', diners: 2 }} onNext={onNext} />)

    const nextBtn = screen.getByRole('button', { name: /next/i })
    expect(nextBtn).toBeDisabled()

    await user.type(screen.getByLabelText(/date/i), todayStr())
    await user.selectOptions(screen.getByLabelText(/time/i), '17:00')
    const diners = screen.getByLabelText(/number of diners/i)
    await user.clear(diners)
    await user.type(diners, '3')

    expect(nextBtn).toBeEnabled()

    await user.click(nextBtn)
    expect(onNext).toHaveBeenCalledWith({ date: todayStr(), time: '17:00', diners: 3 })
  })

  it('shows errors for invalid inputs', async () => {
    const user = userEvent.setup()
    render(<ReservationForm initialValues={{ date: '', time: '', diners: 0 }} onNext={() => {}} />)

    await user.click(screen.getByRole('button', { name: /next/i }))
    expect(await screen.findByText(/please choose a date/i)).toBeInTheDocument()
    expect(screen.getByText(/please choose a time/i)).toBeInTheDocument()
    expect(screen.getByText(/must be 1 to 10/i)).toBeInTheDocument()
  })
})

