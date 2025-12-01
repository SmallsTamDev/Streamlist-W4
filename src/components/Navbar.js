import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  // Function to calculate cart count
  const updateCount = () => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      const cartItems = JSON.parse(savedCart);
      const total = cartItems.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total);
    } else {
      setCartCount(0);
    }
  };

  useEffect(() => {
    // Run once immediately
    updateCount();

    // Poll localStorage every second
    const interval = setInterval(updateCount, 1000);

    // Also listen for storage events to capture cross-tab updates
    window.addEventListener('storage', updateCount);

    // Cleanup interval and listener when component unmounts
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', updateCount);
    };
  }, []);

  return (
    <nav className="navbar">
      <h2>StreamList</h2>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className="nav-button">Home</NavLink>
        </li>
        <li>
          <NavLink to="/movies" className="nav-button">Movies</NavLink>
        </li>
        <li>
          <NavLink to="/cart" className="nav-button">
            Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="nav-button">About</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;