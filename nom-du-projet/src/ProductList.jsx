import React from 'react';

const ProductList = ({ addToCart }) => {
  const products = [
    { name: 'Chaise', price: 150 },
    { name: 'Table', price: 300 },
    { name: 'Canapé', price: 800 },
  ];

  return (
    <div>
      <h2>🛒 Nos Produits</h2>
      <div className="row">
        {products.map((product, index) => (
          <div className="col-md-4" key={index}>
            <div className="card shadow-sm mb-3">
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-danger">{product.price} DH</p>
                <button className="btn btn-outline-primary" onClick={() => addToCart(product)}>
                  Ajouter au panier
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
