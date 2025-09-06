# Little Lemon — Reservations (Front-End)

A simple, modern React front-end capstone for a restaurant called Little Lemon. It features a multi-step reservation flow with accessible, responsive design and basic unit tests.

## Features

- Clean homepage with a “Reserve a Table” CTA
- Step 1: Reservation details (date, time, diners 1–10)
- Step 2: Customer details (first, last, email or phone)
- Confirmation screen with booking summary
- Semantic HTML, ARIA attributes, keyboard-friendly
- Client-side validation and clear inline error messages
- Responsive design with modern, minimal styling
- Unit tests using Vitest + React Testing Library

## Tech

- React 18, Vite, Vitest, React Testing Library

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the app in development:

   ```bash
   npm run dev
   ```

3. Run tests:

   ```bash
   npm test
   ```

4. Build for production:

   ```bash
   npm run build
   npm run preview
   ```

## Project Structure

```
.
├─ src/
│  ├─ components/
│  │  ├─ Home.jsx
│  │  ├─ ReservationForm.jsx
│  │  ├─ CustomerDetails.jsx
│  │  ├─ Confirmation.jsx
│  │  └─ __tests__/
│  │     ├─ ReservationForm.test.jsx
│  │     └─ CustomerDetails.test.jsx
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ styles.css
├─ index.html
├─ vite.config.js
├─ vitest.setup.js
└─ package.json
```

## Accessibility Notes

- Forms use `<label>` with `htmlFor`, `aria-invalid`, and `aria-describedby`
- Error messages announced via `role="alert"`
- Logical headings and landmarks (`header`, `main`, `footer`)
- Visible focus states and a skip link

## Git & GitHub

Initialize repo, commit, and push:

```bash
git init
git add -A
git commit -m "feat: initial Little Lemon front-end with forms and tests"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

## Notes

- This project is front-end only. No backend or data persistence is included.

