import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <h3>Lakbay Bitbit</h3>
            <p>Premium motorcycle bags for every adventure.</p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Shop</h4>
              <a href="#products">All Products</a>
              <a href="#products">Saddle Bags</a>
              <a href="#products">Tank Bags</a>
              <a href="#products">Backpacks</a>
            </div>
            <div className="footer-column">
              <h4>Contact</h4>
              <a href="mailto:hello@lakbaybitbit.com">hello@lakbaybitbit.com</a>
              <a href="tel:+639123456789">+63 912 345 6789</a>
              <p>Manila, Philippines</p>
            </div>
            <div className="footer-column">
              <h4>Follow Us</h4>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Lakbay Bitbit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
