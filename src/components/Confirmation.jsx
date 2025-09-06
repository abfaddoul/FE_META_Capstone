import React from 'react'

export default function Confirmation({ reservation, customer, onNew }) {
  return (
    <section aria-labelledby="confirm-heading" className="card">
      <h2 id="confirm-heading">Reservation Confirmed</h2>
      <p>Thank you, {customer.firstName}!</p>
      <div className="summary" aria-label="Booking summary">
        <div className="summary-item">
          <span className="label">Name:</span>
          <span className="value">{customer.firstName} {customer.lastName}</span>
        </div>
        <div className="summary-item">
          <span className="label">Contact:</span>
          <span className="value">{customer.contact}</span>
        </div>
        <div className="summary-item">
          <span className="label">Date:</span>
          <span className="value">{reservation.date}</span>
        </div>
        <div className="summary-item">
          <span className="label">Time:</span>
          <span className="value">{reservation.time}</span>
        </div>
        <div className="summary-item">
          <span className="label">Diners:</span>
          <span className="value">{reservation.diners}</span>
        </div>
      </div>
      <div className="actions">
        <button className="btn btn-primary" onClick={onNew}>Make Another Reservation</button>
      </div>
    </section>
  )
}

