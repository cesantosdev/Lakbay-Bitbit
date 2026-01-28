import './Products.css'

const products = [
  {
    id: 1,
    name: 'Saddle Bag Pro',
    description: 'Waterproof side bags with 30L capacity',
    price: '₱2,499',
    image: 'https://placehold.co/400x300/f5f5f5/333?text=Saddle+Bag',
  },
  {
    id: 2,
    name: 'Tank Bag Classic',
    description: 'Magnetic mount with clear phone pocket',
    price: '₱1,899',
    image: 'https://placehold.co/400x300/f5f5f5/333?text=Tank+Bag',
  },
  {
    id: 3,
    name: 'Tail Bag Adventure',
    description: 'Expandable 25-35L with rain cover',
    price: '₱2,199',
    image: 'https://placehold.co/400x300/f5f5f5/333?text=Tail+Bag',
  },
  {
    id: 4,
    name: 'Backpack Rider',
    description: 'Aerodynamic design with laptop sleeve',
    price: '₱1,599',
    image: 'https://placehold.co/400x300/f5f5f5/333?text=Backpack',
  },
]

function Products() {
  return (
    <section className="products" id="products">
      <div className="products-container">
        <div className="section-header">
          <h2>Our Collection</h2>
          <p>Quality bags designed for every ride</p>
        </div>
        <div className="products-grid">
          {products.map((product) => (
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
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
