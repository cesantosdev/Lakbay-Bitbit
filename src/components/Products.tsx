import { useState } from 'react'
import './Products.css'

const products = [
  {
    id: 1,
    name: 'Immortal Beltbag V1',
    category: 'beltbag',
    description: '6 pockets, fits up to 55" waist, heavy duty strap, high-grade buckle',
    price: '₱899',
    image: '/images/products/beltbag/2.png',
  },
  {
    id: 2,
    name: 'Immortal Beltbag V2',
    category: 'beltbag',
    description: '4 pockets, key holder, military grade strap, premium 1½" buckle',
    price: '₱849',
    image: '/images/products/beltbag/3.png',
  },
  {
    id: 3,
    name: 'Immortal Beltbag V3',
    category: 'beltbag',
    description: '5 pockets, 3 key holders, lock-in pocket for strap, durable fabric',
    price: '₱899',
    image: '/images/products/beltbag/4.png',
  },
  {
    id: 4,
    name: 'Immortal Beltbag V4',
    category: 'beltbag',
    description: '13 pockets, Cordura & Ballistic Nylon, convertible & versatile design',
    price: '₱1,299',
    image: '/images/products/beltbag/5.png',
  },
  {
    id: 5,
    name: 'Immortal Legbag V1',
    category: 'legbag',
    description: '3 main pockets, card pocket, 2 zipper keys, FREE string bag included',
    price: '₱999',
    image: '/images/products/legbag/2.png',
  },
  {
    id: 6,
    name: 'Immortal Legbag V2',
    category: 'legbag',
    description: 'Strong ballistic fabric, waterproof leather backing, free string bag',
    price: '₱1,099',
    image: '/images/products/legbag/3.png',
  },
  {
    id: 7,
    name: 'Immortal Legbag V3',
    category: 'legbag',
    description: 'Rapid draw access, 5 pockets, quick-release buckle, heavy-duty zippers',
    price: '₱1,199',
    image: '/images/products/legbag/4.png',
  },
  {
    id: 8,
    name: 'Immortal Legbag V4',
    category: 'legbag',
    description: 'Detachable leg strap, multiple carrying options, dual reflective straps',
    price: '₱1,099',
    image: '/images/products/legbag/5.png',
  },
  {
    id: 9,
    name: 'Capsule Bag',
    category: 'capsule',
    description: 'Versatile motorcycle bag, secure fit, weatherproof design',
    price: '₱1,499',
    image: '/images/products/capsule/100.png',
  },
]

const categories = ['all', 'beltbag', 'legbag', 'capsule']

function Products() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section className="products" id="products">
      <div className="products-container">
        <div className="section-header">
          <h2>Our Collection</h2>
          <p>Quality bags designed for every ride</p>
        </div>

        <div className="products-filter">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category === 'all' ? 'All' : category === 'beltbag' ? 'Beltbags' : category === 'legbag' ? 'Legbags' : 'Capsule'}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span className="product-price">{product.price}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No products found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Products
