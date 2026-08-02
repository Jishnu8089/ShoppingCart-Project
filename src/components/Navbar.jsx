import { NavLink } from 'react-router-dom'


function Navbar({ cartCount }) {
  return (
    <header className="site-header">
      <nav className="navbar">
        <NavLink to="/" className="brand" aria-label="Cartly home">
          NextgenMart
        </NavLink>

        <div className="nav-links">
          <NavLink to ="/">Home</NavLink>
          <NavLink to ="/products">Products</NavLink>
          <NavLink to ="/cart" className="cart-link">
            Cart <span>{cartCount}</span>
          </NavLink>
          <NavLink to="/login">Login</NavLink>
        
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

