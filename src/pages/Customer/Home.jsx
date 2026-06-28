import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { ShoppingCart, Zap } from 'lucide-react';
import './Customer.css';

const Home = () => {
  const { products, addToCart } = useContext(AppContext);

  return (
    <div className="customer-container">
      
      {/* <h2 className="shop-main-title">
        <Zap className="title-icon-zap" size={28} /> 
        HORSEPOWER SHOP 
        <Zap className="title-icon-zap" size={28} />
      </h2> */}
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="card-img-wrapper">
              <img src={product.photos} alt={product.name} className="card-img" />
            </div>
            
            <div className="card-body">
              <h3 className="card-title">{product.name}</h3>
              <p className="card-details">{product.details}</p>
              
              <div className="card-footer">
                <span className="card-price">${product.price}</span>
                <button onClick={() => addToCart(product)} className="btn-add-to-cart">
                  <ShoppingCart size={16} /> 
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;