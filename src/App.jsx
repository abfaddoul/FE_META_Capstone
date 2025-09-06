import React, { useState } from 'react'
import Home from './components/Home.jsx'
import ReservationForm from './components/ReservationForm.jsx'
import CustomerDetails from './components/CustomerDetails.jsx'
import Confirmation from './components/Confirmation.jsx'

export default function App() {
  const [step, setStep] = useState('home')
  const [reservation, setReservation] = useState({ date: '', time: '', diners: 2 })
  const [customer, setCustomer] = useState({ firstName: '', lastName: '', contact: '' })

  const startReservation = () => setStep('reservation')

  const handleReservationNext = (values) => {
    setReservation(values)
    setStep('details')
  }

  const handleDetailsSubmit = (values) => {
    setCustomer(values)
    setStep('confirmation')
  }

  const resetFlow = () => {
    setStep('home')
    setReservation({ date: '', time: '', diners: 2 })
    setCustomer({ firstName: '', lastName: '', contact: '' })
  }

  return (
    <div>
      <header className="site-header" role="banner">
        <div className="container">
          <h1 className="brand">Little Lemon</h1>
          <nav aria-label="Primary" className="primary-nav">
            <a href="#main" className="visually-hidden-focusable">Skip to content</a>
          </nav>
        </div>
      </header>

      <main id="main" className="container" role="main">
        {step === 'home' && <Home onStart={startReservation} />}
        {step === 'reservation' && (
          <ReservationForm initialValues={reservation} onNext={handleReservationNext} onCancel={resetFlow} />
        )}
        {step === 'details' && (
          <CustomerDetails initialValues={customer} onBack={() => setStep('reservation')} onSubmit={handleDetailsSubmit} />
        )}
        {step === 'confirmation' && (
          <Confirmation reservation={reservation} customer={customer} onNew={resetFlow} />
        )}
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <small>© {new Date().getFullYear()} Little Lemon</small>
        </div>
      </footer>
    </div>
  )
}

