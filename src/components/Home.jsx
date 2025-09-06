import React from 'react'

export default function Home({ onStart }) {
  return (
    <section aria-labelledby="home-heading" className="home">
      <div className="hero">
        <h2 id="home-heading">Welcome to Little Lemon</h2>
        <p>Fresh, vibrant Mediterranean flavors in the heart of your city.</p>
        <button className="btn btn-primary" onClick={onStart} aria-label="Reserve a Table">
          Reserve a Table
        </button>
      </div>
    </section>
  )
}

