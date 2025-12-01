// src/components/Cart.js
import React, { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage whenever component mounts
  useEffect(() => {
    refreshCart();
  }, []);

  // Helper: refresh cart from localStorage
  const refreshCart = () => {
    try {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      } else {
        setCartItems([]);
      }
    } catch (err) {
      console.error('Failed to parse cart from localStorage', err);
      setCartItems([]);
    }
  };

  // Save cart back to localStorage
  const updateCart = (newCart) => {
    setCartItems(newCart);
    try {
      localStorage.setItem("cart", JSON.stringify(newCart));
    } catch (err) {
      console.error('Failed to save cart to localStorage', err);
    }
  };

  const handleRemove = (id) => {
    const newCart = cartItems.filter(item => item.id !== id);
    updateCart(newCart);
  };

  const handleQuantityChange = (id, delta) => {
    const newCart = cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    updateCart(newCart);
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-grid">
            {cartItems.map(item => (
              <div className="cart-card" key={item.id}>
                <img
                  src={item.poster_path ? `https://image.tmdb.org/t/p/w200${item.poster_path}` : "/no-image.jpg"}
                  onError={(e) => { e.target.onerror = null; e.target.src = "/no-image.jpg"; }}
                  alt={item.title}
                  className="cart-poster"
                />
                <div className="cart-details">
                  <h4>{item.title}</h4>
                  <p>Price: ${item.price.toFixed(2)}</p>
                  <div className="quantity-controls">
                    <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                  </div>
                  <button onClick={() => handleRemove(item.id)} className="remove-btn">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;