import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ShoppingCart } from 'lucide-react'; 
import '../pages/Customer/Customer.css';
import Logo from '../../icon.jpeg'; 

const CustomerLayout = ({ children }) => {
  const { cart } = useContext(AppContext);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="site-wrapper dark-theme">
      <nav className="customer-navbar">
        <div className="nav-logo">
         
          <Link to="/shop" className="logo-link">
           <img src={Logo} alt="Horsepower Lab Logo" className="navbar-brand-img" />
             <h1 className="navbar-brand-text">HORSEPOWER LAB</h1>
          </Link>
        </div>
        
        <div className="nav-links">
          <Link to="/shop" className="nav-item">Shop</Link>
          <Link to="/cart" className="nav-item cart-link">
            <ShoppingCart size={19} className="cart-icon" />
            <span className="cart-text">Cart</span>
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>
        </div>
      </nav>
      <main className="main-content customer-container">{children}</main>
    </div>
  );
};

export default CustomerLayout;