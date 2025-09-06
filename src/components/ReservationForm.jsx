import React, { useEffect, useMemo, useState } from 'react'

function generateTimeSlots(start = 17, end = 22, intervalMin = 30) {
  const times = []
  for (let h = start; h <= end; h++) {
    for (let m = 0; m < 60; m += intervalMin) {
      if (h === end && m > 0) break
      const hh = String(h).padStart(2, '0')
      const mm = String(m).padStart(2, '0')
      times.push(`${hh}:${mm}`)
    }
  }
  return times
}

const todayStr = () => new Date().toISOString().split('T')[0]

export default function ReservationForm({ initialValues, onNext, onCancel }) {
  const [date, setDate] = useState(initialValues?.date || '')
  const [time, setTime] = useState(initialValues?.time || '')
  const [diners, setDiners] = useState(initialValues?.diners || 2)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})

  const timeOptions = useMemo(() => generateTimeSlots(17, 22, 30), [])

  useEffect(() => {
    validate()
  }, [date, time, diners])

  const validate = () => {
    const e = {}
    if (!date) e.date = 'Please choose a date.'
    else if (date < todayStr()) e.date = 'Date cannot be in the past.'

    if (!time) e.time = 'Please choose a time.'

    const n = Number(diners)
    if (!n || n < 1 || n > 10) e.diners = 'Number of diners must be 1 to 10.'
    setErrors(e)
    return e
  }

  const hasErrors = Object.keys(errors).length > 0

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    setTouched({ date: true, time: true, diners: true })
    if (Object.keys(e2).length === 0) {
      onNext?.({ date, time, diners: Number(diners) })
    }
  }

  return (
    <section aria-labelledby="reserve-heading" className="card">
      <h2 id="reserve-heading">Reserve a Table</h2>
      <form onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend className="visually-hidden">Reservation details</legend>

          <div className="form-row">
            <label htmlFor="res-date">Date</label>
            <input
              id="res-date"
              name="date"
              type="date"
              min={todayStr()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, date: true }))}
              aria-invalid={touched.date && !!errors.date}
              aria-describedby={errors.date ? 'date-error' : undefined}
              required
            />
            {touched.date && errors.date && (
              <div role="alert" id="date-error" className="error">{errors.date}</div>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="res-time">Time</label>
            <select
              id="res-time"
              name="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, time: true }))}
              aria-invalid={touched.time && !!errors.time}
              aria-describedby={errors.time ? 'time-error' : undefined}
              required
            >
              <option value="">Select time</option>
              {timeOptions.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {touched.time && errors.time && (
              <div role="alert" id="time-error" className="error">{errors.time}</div>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="res-diners">Number of diners</label>
            <input
              id="res-diners"
              name="diners"
              type="number"
              inputMode="numeric"
              min={1}
              max={10}
              value={diners}
              onChange={(e) => setDiners(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, diners: true }))}
              aria-invalid={touched.diners && !!errors.diners}
              aria-describedby={errors.diners ? 'diners-error' : undefined}
              required
            />
            {touched.diners && errors.diners && (
              <div role="alert" id="diners-error" className="error">{errors.diners}</div>
            )}
          </div>
        </fieldset>

        <div className="actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={hasErrors} aria-disabled={hasErrors}>
            Next
          </button>
        </div>
      </form>
    </section>
  )
}

