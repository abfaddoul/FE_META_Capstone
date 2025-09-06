import React, { useEffect, useState } from 'react'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
const phoneRegex = /^[+\d][\d\s().-]{6,}$/

export default function CustomerDetails({ initialValues, onBack, onSubmit }) {
  const [firstName, setFirstName] = useState(initialValues?.firstName || '')
  const [lastName, setLastName] = useState(initialValues?.lastName || '')
  const [contact, setContact] = useState(initialValues?.contact || '')
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})

  useEffect(() => {
    validate()
  }, [firstName, lastName, contact])

  const validate = () => {
    const e = {}
    if (!firstName.trim()) e.firstName = 'First name is required.'
    if (!lastName.trim()) e.lastName = 'Last name is required.'
    if (!contact.trim()) e.contact = 'Email or phone is required.'
    else if (!emailRegex.test(contact) && !phoneRegex.test(contact)) {
      e.contact = 'Enter a valid email or phone number.'
    }
    setErrors(e)
    return e
  }

  const hasErrors = Object.keys(errors).length > 0

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    setTouched({ firstName: true, lastName: true, contact: true })
    if (Object.keys(e2).length === 0) {
      onSubmit?.({ firstName: firstName.trim(), lastName: lastName.trim(), contact: contact.trim() })
    }
  }

  return (
    <section aria-labelledby="details-heading" className="card">
      <h2 id="details-heading">Your Details</h2>
      <form onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend className="visually-hidden">Contact information</legend>

          <div className="form-row">
            <label htmlFor="first-name">First name</label>
            <input
              id="first-name"
              name="firstName"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
              aria-invalid={touched.firstName && !!errors.firstName}
              aria-describedby={errors.firstName ? 'first-name-error' : undefined}
              required
            />
            {touched.firstName && errors.firstName && (
              <div role="alert" id="first-name-error" className="error">{errors.firstName}</div>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="last-name">Last name</label>
            <input
              id="last-name"
              name="lastName"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
              aria-invalid={touched.lastName && !!errors.lastName}
              aria-describedby={errors.lastName ? 'last-name-error' : undefined}
              required
            />
            {touched.lastName && errors.lastName && (
              <div role="alert" id="last-name-error" className="error">{errors.lastName}</div>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="contact">Email or phone</label>
            <input
              id="contact"
              name="contact"
              type="text"
              inputMode="email"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, contact: true }))}
              aria-invalid={touched.contact && !!errors.contact}
              aria-describedby={errors.contact ? 'contact-error' : undefined}
              placeholder="you@example.com or +1 555 123 4567"
              required
            />
            {touched.contact && errors.contact && (
              <div role="alert" id="contact-error" className="error">{errors.contact}</div>
            )}
          </div>
        </fieldset>

        <div className="actions">
          <button type="button" className="btn btn-secondary" onClick={onBack}>Back</button>
          <button type="submit" className="btn btn-primary" disabled={hasErrors} aria-disabled={hasErrors}>
            Submit
          </button>
        </div>
      </form>
    </section>
  )
}

