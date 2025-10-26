import React from 'react';
import './Home.css'; // Import the CSS file for styling
import { FaTools, FaTruck, FaThumbsUp, FaShieldAlt } from 'react-icons/fa';

const categories = [
  { name: 'Parquet Stratifié', image: '/d2.png', type: 'stratifie' },
  { name: 'Parquet Contrecollé', image: '/d9.webp', type: 'contrecollé' },
  { name: 'Parquet Vinyle', image: '/d8.avif', type: 'exterieur' },
  { name: 'Parquet Bois Massif', image: '/d6.jpg', type: 'massif' },
];

const Home = ({ onCategoryClick }) => {
  return (
    <section className="home-section p-5">
      {/* Video as background without controls */}
      <div className="video-background">
        <video
          autoPlay
          loop
          muted
          className="video-background-element"
        >
          <source 
            src="/doae1.mp4" 
            type="video/mp4" 
            alt="Video Background" 
          />
        </video>
      </div>

      <div>
        {/* Content */}
        <div className="container">
          <h2 className="text-white">PREMIER DISTRIBUTEUR AU MAROC.</h2>
          <div className="row">
            {categories.map((category) => (
              <div key={category.type} className="col-md-6 mb-4">
                <div
                  className="card h-100 shadow-sm"
                  onClick={() => onCategoryClick(category.type)}
                  style={{ cursor: 'pointer' }}
                >
                  <img
                    src={category.image}
                    className="card-img-top"
                    alt={category.name}
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title text-uppercase fw-bold">{category.name}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ✅ قسم الخدمات مع الأيقونات */}
        
          

           {/* ✅ قسم الخدمات العصري */}
<div className="services-section mt-5 p-4 text-center">
  <h3 className="section-title mb-5">Nos Services</h3>

  <div className="row">
    <div className="col-md-3 mb-4">
      <div className="service-box">
        <FaTools className="service-icon" />
        <h5>Installation Pro</h5>
        <p>Pose experte et rapide de vos parquets.</p>
      </div>
    </div>

    <div className="col-md-3 mb-4">
      <div className="service-box">
        <FaTruck className="service-icon" />
        <h5>Livraison Rapide</h5>
        <p>Partout au Maroc, sécurité garantie.</p>
      </div>
    </div>

    <div className="col-md-3 mb-4">
      <div className="service-box">
        <FaThumbsUp className="service-icon" />
        <h5>Qualité Supérieure</h5>
        <p>Produits testés et certifiés.</p>
      </div>
    </div>

    <div className="col-md-3 mb-4">
      <div className="service-box">
        <FaShieldAlt className="service-icon" />
        <h5>Support 7j/7</h5>
        <p>Service client toujours dispo pour vous.</p>
      </div>
    </div>
  </div>
</div>


          
          </div>
        </div>
     
    </section>
  );
};

export default Home;
