import React from 'react'

export default function Products() {
  const products = [
    {
      id: 1,
      name: 'Gold Diamond Ring',
      price: '$299.99',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
      description: 'Classic 14k gold engagement ring with elegant diamond setting'
    },
    {
      id: 2,
      name: 'Pearl Necklace',
      price: '$399.99',
      image: 'https://images.unsplash.com/photo-1515562141207-5dfd30fbc672?w=400&h=400&fit=crop',
      description: 'Sophisticated pearl pendant with 18k gold chain, perfect for any occasion'
    },
    {
      id: 3,
      name: 'Gold Bracelet',
      price: '$349.99',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
      description: 'Delicate 18k gold bracelet with timeless craftsmanship and premium finish'
    },
    {
      id: 4,
      name: 'Diamond Earrings',
      price: '$279.99',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
      description: 'Stunning diamond stud earrings in white gold, versatile and elegant'
    },
    {
      id: 5,
      name: 'Luxury Gold Watch',
      price: '$899.99',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop',
      description: 'Premium mechanical watch featuring 18k gold case and sapphire crystal'
    },
    {
      id: 6,
      name: 'Luxury Collection Set',
      price: '$1,299.99',
      image: 'https://images.unsplash.com/photo-1515562141207-5dfd30fbd672?w=400&h=400&fit=crop',
      description: 'Complete luxury jewelry set: ring, necklace, bracelet, and earrings'
    }
  ]

  return (
    <div>
      <section className="products">
        <h2>Our Luxury Collection</h2>
        <p style={{ marginBottom: '40px', fontSize: '16px', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-light)' }}>
          Discover our curated collection of premium jewelry pieces, each crafted with precision and elegance.
        </p>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <p style={{ fontSize: '13px', color: 'rgba(212, 175, 55, 0.8)', fontWeight: '400', marginTop: '10px' }}>
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
