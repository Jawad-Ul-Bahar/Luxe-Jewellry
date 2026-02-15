import React from 'react'

export default function Cards() {
  return (
    <div>
      <section id="products" className="products">
        <h2>Featured Pieces</h2>
        <div className="product-grid">
          <div className="card">
            <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop" alt="Gold Diamond Ring" />
            <h3>Gold Diamond Ring</h3>
            <p>$299.99</p>
          </div>

          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5MI9iDzlHC4_yAimvMpd7ia8NMJImmySmDw&s" alt="Pearl Necklace" />
            <h3>Pearl Necklace</h3>
            <p>$399.99</p>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop" alt="Gold Bracelet" />
            <h3>Gold Bracelet</h3>
            <p>$349.99</p>
          </div>
        </div>
      </section>
    </div>
  )
}
