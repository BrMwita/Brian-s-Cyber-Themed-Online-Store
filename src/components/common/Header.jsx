import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const { getCartItemsCount } = useCart();

  return (
    <header className="cyber-header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo cyber-glow">
          <span className="logo-text">BRIAN_ART_FASHION</span>
        </Link>

        {/* Navigation */}
        <nav className="nav-menu">
          <Link to="/" className="nav-link cyber-button">Home</Link>
          <Link to="/shop" className="nav-link cyber-button">Shop</Link>
          <Link to="/cart" className="nav-link cyber-button">
            <ShoppingCart size={20} />
            Cart ({getCartItemsCount()})
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="mobile-menu cyber-button">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;