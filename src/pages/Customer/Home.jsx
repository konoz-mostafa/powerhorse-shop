// import React, { useContext } from 'react';
// import { AppContext } from '../../context/AppContext';
// import { ShoppingCart, Zap } from 'lucide-react';
// import './Customer.css';

// const Home = () => {
//   const { products, addToCart } = useContext(AppContext);

//   return (
//     <div className="customer-container">
//       {/* استبدال الإيموجي بأيقونة Zap الاحترافية */}
//       <h2 style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', margin: '30px 0', fontSize: '2rem', fontWeight: '900', color: 'var(--text-dark)' }}>
//         <Zap color="var(--brand-yellow)" fill="var(--brand-yellow)" size={28} /> 
//         HORSEPOWER SHOP 
//         <Zap color="var(--brand-yellow)" fill="var(--brand-yellow)" size={28} />
//       </h2>
      
//       <div className="products-grid">
//         {products.map(product => (
//           <div key={product.id} className="product-card">
//             <img src={product.photos} alt={product.name} className="card-img" />
//             <div className="card-body">
//               <h3 className="card-title">{product.name}</h3>
//               <p className="card-details">{product.details}</p>
//               <div className="card-footer">
//                 <span className="card-price">${product.price}</span>
//                 <button onClick={() => addToCart(product)} className="btn-primary" style={{ padding: '8px 14px' }}>
//                   <ShoppingCart size={16} /> Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Home;
import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { ShoppingCart, Zap } from 'lucide-react';
import './Customer.css';

const Home = () => {
  const { products, addToCart } = useContext(AppContext);

  return (
    <div className="customer-container">
      {/* عنوان المتجر الاحترافي بالتأثير الرياضي */}
      {/* <h2 className="shop-main-title">
        <Zap className="title-icon-zap" size={28} /> 
        HORSEPOWER SHOP 
        <Zap className="title-icon-zap" size={28} />
      </h2> */}
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            {/* حاوية الصورة لعمل تأثير التوهج الخلفي المودرن */}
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