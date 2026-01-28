import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          <img src="/images/logo.png" alt="Lakbay Bitbit" />
        </a>
        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
