import React, { useState } from 'react';
import Nav from './Nav';
import Home from './Home';
import Main from './Main';
import About from './About';
import Products from './Products';
import Footer from "./Footer";

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const addToFavorites = (product) => {
    if (!favorites.some((fav) => fav.id === product.id)) {
      setFavorites([...favorites, product]);
    }
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCurrentPage('products');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onCategoryClick={handleCategoryClick} />;
      case 'main':
        return <Main addToCart={addToCart} goToPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'products':
        return <Products addToCart={addToCart} addToFavorites={addToFavorites} category={selectedCategory} />;
      default:
        return <Home onCategoryClick={handleCategoryClick} />;
    }
  };

  return (
    <>
      <Nav
        cartItems={cartItems}
        favorites={favorites}
        onNavigate={setCurrentPage}
        showCart={showCart}
        setShowCart={setShowCart}
        addToFavorites={addToFavorites}
      />
      {renderPage()}
      <Footer />
    </>
  );
};

export default App;
