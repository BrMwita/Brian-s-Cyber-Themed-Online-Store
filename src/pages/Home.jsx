
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page cyber-grid">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title cyber-glow">
            WELCOME TO <span className="neon-text">BRIAN'S CYBER STORE</span>
          </h1>
          <p className="hero-subtitle">
            Discover unique paintings, art, and fashionable clothing at affordable prices. 
            Worldwide shipping available.
          </p>
          <Link to="/shop" className="cta-button cyber-button">
            EXPLORE COLLECTION <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card cyber-border">
            <Truck size={40} className="feature-icon" />
            <h3>Worldwide Shipping</h3>
            <p>We ship your orders anywhere in the world</p>
          </div>
          
          <div className="feature-card cyber-border">
            <Shield size={40} className="feature-icon" />
            <h3>Secure Payment</h3>
            <p>Your payments are safe and secure</p>
          </div>
          
          <div className="feature-card cyber-border">
            <Star size={40} className="feature-icon" />
            <h3>Quality Products</h3>
            <p>Premium paintings and clothing</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
