import React, { useState } from 'react';
import './Products.css';

const products = [
  { id: 1, image: '/a1.jpg', name: 'Parquet stratifié 8MM Kefalonia Pine', price: 550 },
  { id: 2, image: '/a2.jpg', name: 'Parquet stratifié 8MM Jison Cordoba', price: 480 },
  { id: 3, image: '/a3.jpg', name: 'Parquet stratifié 8MM Oak Carmen', price: 300 },
  { id: 4, image: '/a4.jpg', name: 'Parquet stratifié 8MM Oak Rhodes', price: 400 },
  { id: 5, image: '/mj3548_ch_ne_des_bois_marron_1.jpg', name: 'Parquet stratifié 10MM Oak HARLECH', price: 349 },
  { id: 6, image: '/téléchargement.jfif', name: 'Parquet stratifié 10MM Oak Hybridge', price: 430 },
  { id: 7, image: '/sol-stratifie-parquet-chene-makro-brun-flottant.jpg', name: 'Parquet stratifié 10MM Oak Adriatic', price: 210 },
  { id: 8, image: '/media.webp', name: 'Parquet stratifié 10MM Oak Fresco', price: 420 },
];

const parquetOptions = {
  '7mm': {
    title: 'Parquet stratifié 7MM',
    description: 'Voici une sélection de parquets 7MM avec qualité supérieure...',
    image: '/p1.jpg',
  },
  '8mm': {
    title: 'Parquet stratifié 8MM',
    description: 'Voici une sélection de parquets 8MM pour une bonne résistance...',
    image: '/p2.jpg',
  },
  '10mm': {
    title: 'Parquet stratifié 10MM',
    description: 'Parquet 10MM idéal pour un usage fréquent avec design moderne...',
    image: '/p3.webp',
  },
  '12mm': {
    title: 'Parquet stratifié 12MM',
    description: 'Le plus épais pour une durabilité extrême et un aspect luxueux...',
    image: '/p6.jpg',
  },
};

const products1 = [
  { id: 1, image: '/bois-composite.jpg', name: 'Bois composite', price: 350 },
  { id: 2, image: '/Balcon_04.jpg', name: 'COMPOSITE COFFEE', price: 480 },
  { id: 3, image: '/y1.jpg', name: 'COMPOSITE TECK', price: 300 },
  { id: 4, image: '/teck-bord-de-piscine-mobile.jpg', name: 'TECK', price: 400 },
  { id: 5, image: '/y6.webp', name: 'TECK', price: 349 },
  { id: 6, image: '/images (1).jfif', name: 'IPE 21 MM', price: 430 },
  { id: 7, image: '/y3.jpg', name: 'COMPOSITE TECK', price: 210 },
  { id: 8, image: '/y.webp', name: 'TECK', price: 420 },
];

const parquetOptions1 = {
  'balcon': {
    title: 'parquet balcon',
    description: 'Voici une sélection de parquet balcon avec qualité supérieure...',
    image: '/bois-exotique-teck-brut-21mm.jpg',
  },
  'terrasse': {
    title: 'parquet terrasse',
    description: 'Voici une sélection de parquet terrasse pour une bonne résistance...',
    image: '/images.jfif',
  },
  'piscine': {
    title: 'terrasse teck piscine',
    description: 'Parquet 10MM idéal pour un usage fréquent avec design moderne...',
    image: '/p11.jpg',
  },
  'teck gris': {
    title: 'terrasse teck gris',
    description: 'Le plus épais pour une durabilité extrême et un aspect luxueux...',
    image: '/terrasse-clipsable-teck-realisation-2.jpeg',
  },
};

const Products = ({ addToCart, addToFavorites }) => {
  const [selectedParquet, setSelectedParquet] = useState(null);
  const [selectedParquet1, setSelectedParquet1] = useState(null);

  return (
    <div className="container mt-5" color="#030c1a">
      {/* 🎥 Video + Image */}
      <div className="video-image-wrapper my-4">
        <video className="video-bg" autoPlay muted loop>
          <source src="/doae1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <img src="doae.jpg" alt="Parquet Stratifié" className="foreground-image" />
      </div>

      {/* 🪵 Parquet intérieur */}
      <h3 className="mt-5">PARQUET STRATIFIÉ</h3>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {Object.keys(parquetOptions).map((key) => (
          <button
            key={key}
            className="btn btn-outline-dark"
            onClick={() => setSelectedParquet(key)}
          >
            Parquet stratifié {key.toUpperCase()}
          </button>
        ))}
      </div>

      {selectedParquet && (
        <div className="mt-4 p-3 border rounded bg-light">
          <h5>{parquetOptions[selectedParquet].title}</h5>
          <p>{parquetOptions[selectedParquet].description}</p>
          <img
            src={parquetOptions[selectedParquet].image}
            className="card-img-top"
            style={{ height: '300px' }}
          />
          <button className="btn btn-secondary mt-2" onClick={() => setSelectedParquet(null)}>
            Retour
          </button>
        </div>
      )}

      <div className="row mt-5">
        {products.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="product-card h-100">
              <div className="card-body text-center">
                <img
                  src={product.image}
                  className="card-img-top"
                  style={{ height: '300px', objectFit: 'cover' }}
                />
                <h5 className="product-title">{product.name}</h5>
                <p className="product-price">{product.price} DH</p>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn-custom-primary" onClick={() => addToCart(product)}>
                    Ajouter
                  </button>
                 
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🌳 Parquet extérieur */}
      <h3 className="mt-5">PARQUET EXTÉRIEUR</h3>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {Object.keys(parquetOptions1).map((key) => (
          <button
            key={key}
            className="btn btn-outline-dark"
            onClick={() => setSelectedParquet1(key)}
          >
            Parquet stratifié {key.toUpperCase()}
          </button>
        ))}
      </div>

      {selectedParquet1 && (
        <div className="mt-4 p-3 border rounded bg-light">
          <h5>{parquetOptions1[selectedParquet1].title}</h5>
          <p>{parquetOptions1[selectedParquet1].description}</p>
          <img
            src={parquetOptions1[selectedParquet1].image}
            className="card-img-top"
            style={{ height: '300px' }}
          />
          <button className="btn btn-secondary mt-2" onClick={() => setSelectedParquet1(null)}>
            Retour
          </button>
        </div>
      )}

      <div className="row mt-5">
        {products1.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="product-card h-100">
              <div className="card-body text-center">
                <img
                  src={product.image}
                  className="card-img-top"
                  style={{ height: '300px', objectFit: 'cover' }}
                />
                <h5 className="product-title">{product.name}</h5>
                <p className="product-price">{product.price} DH</p>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn-custom-primary" onClick={() => addToCart(product)}>
                     Ajouter
                  </button>
                 
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
