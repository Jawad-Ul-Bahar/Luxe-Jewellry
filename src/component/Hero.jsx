import React from 'react'

export default function Hero({ onShopNow }) {
  const handleShopNow = () => {
    if (onShopNow) {
      onShopNow()
    }
  }

  return (
    <section className="hero">
      <h2>Exquisite Jewelry Crafted for You ✨</h2>
      <p>Luxury jewelry pieces for every occasion. Timeless elegance in every detail.</p>
      <button onClick={handleShopNow}>Explore Collection</button>
    </section>
  )
}
