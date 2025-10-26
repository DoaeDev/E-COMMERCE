import React from 'react';
import { FaHeart, FaShoppingCart, FaUser } from 'react-icons/fa';
import './Nav.css';

const Nav = ({ cartItems, favorites, onNavigate, showCart, setShowCart, addToFavorites }) => {
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  // دالة لتبديل المفضلات
  const handleFavoriteClick = (product) => {
    addToFavorites(product); // إضافة المنتج إلى المفضلات
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 px-4 position-relative">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <h2 className="fw-bold text-dark">
          SONIPAC<span className="text-danger">.</span>
        </h2>

        <ul className="nav">
          <li className="nav-item mx-2">
            <button className="btn nav-link text-dark" onClick={() => onNavigate('home')}>Home</button>
          </li>
          <li className="nav-item mx-2">
            <button className="btn nav-link text-dark" onClick={() => onNavigate('about')}>About</button>
          </li>
          <li className="nav-item mx-2">
            <button className="btn nav-link text-dark" onClick={() => onNavigate('products')}>Products</button>
          </li>
          <li className="nav-item mx-2">
            <button className="btn nav-link text-dark" onClick={() => onNavigate('main')}>Contact</button>
          </li>
        </ul>

        <div className="d-flex gap-3 align-items-center">
          <div className="icon-container position-relative" onClick={() => handleFavoriteClick()}>
            <FaHeart className="text-dark fs-5 cursor-pointer" />
            {favorites.length > 0 && (
              <span className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">
                {favorites.length}
              </span>
            )}
          </div>
          <div className="position-relative">
            <FaShoppingCart className="text-dark fs-5 cursor-pointer" onClick={() => setShowCart(!showCart)} />
            {cartItems.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartItems.length}
              </span>
            )}
          </div>
          <FaUser className="text-dark fs-5" />
        </div>
      </div>

      {showCart && (
        <div className="cart-dropdown position-absolute bg-white p-3 rounded shadow" style={{ top: '80px', right: '20px', zIndex: 999 }}>
          <h6 className="fw-bold"> Panier</h6>
          <ul className="list-unstyled mb-2">
            {cartItems.map((item, index) => (
              <li key={index} className="border-bottom py-1">
                {item.name} - <span className="text-danger">{item.price} DH</span>
              </li>
            ))}
          </ul>
          <hr />
          <p className="fw-bold">Total: {totalPrice} DH</p>
        </div>
      )}
    </nav>
  );
};

export default Nav;
