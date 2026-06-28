// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AppContext } from '../context/AppContext';
// import { ShoppingCart, ShoppingBag } from 'lucide-react'; // استدعاء الأيقونات
// import '../pages/Customer/Customer.css';

// const CustomerLayout = ({ children }) => {
//   const { cart } = useContext(AppContext);
//   const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

//   return (
//     <div>
//       <nav className="customer-navbar">
//         <div className="nav-logo">
//           <Link to="/shop" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
//             {/* إضافة أيقونة الـ Bag جنب اللوجو كشكل جمالي */}
//             <ShoppingBag color="var(--brand-yellow)" size={24} />
//             <h1>HORSEPOWER LAB</h1>
//           </Link>
//         </div>
//         <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
//           <Link to="/shop">Shop</Link>
//           <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
//             {/* إضافة أيقونة السلة الاحترافية */}
//             <ShoppingCart size={18} />
//             <span>Cart</span>
//             {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
//           </Link>
//         </div>
//       </nav>
//       <div>{children}</div>
//     </div>
//   );
// };

// export default CustomerLayout;
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ShoppingCart } from 'lucide-react'; // استدعاء أيقونة السلة
import '../pages/Customer/Customer.css';
import Logo from '../../icon.jpeg'; // استدعاء صورة اللوجو

const CustomerLayout = ({ children }) => {
  const { cart } = useContext(AppContext);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="site-wrapper dark-theme">
      <nav className="customer-navbar">
        <div className="nav-logo">
         
          <Link to="/shop" className="logo-link">
            {/* استبدل "logo.jpeg" بمسار اللوجو الصحيح عندك في المشروع */}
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