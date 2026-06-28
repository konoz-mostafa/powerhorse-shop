// import React, { useContext, useState } from 'react';
// import { AppContext } from '../../context/AppContext';
// import { useNavigate } from 'react-router-dom';
// import { Banknote, Flame, User, ArrowLeft } from 'lucide-react';
// import './Customer.css';

// const Checkout = () => {
//   const { cart, placeOrder } = useContext(AppContext);
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: '', phone: '', mail: '', city: '', apartment: '', suite: '', governorate: ''
//   });

//   const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (cart.length === 0) {
//       alert("Your cart is empty! Redirecting to shop...");
//       navigate('/shop');
//       return;
//     }

//     placeOrder(formData);
//     alert("Order Completed Successfully! ");
//     navigate('/shop');
//   };

//   return (
//     <div className="customer-container" style={{ maxWidth: '600px' }}> {/* خليناها ملمومة وشيك في نص الشاشة */}
//       <button onClick={() => navigate('/cart')} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px', cursor: 'pointer' }}>
//         <ArrowLeft size={16} /> Back to Cart
//       </button>

//       <form onSubmit={handleSubmit} className="checkout-form" style={{ borderTop: '4px solid var(--brand-yellow)' }}>
//         <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '0 0 20px 0', fontSize: '1.5rem' }}>
//           <User color="var(--brand-yellow)" /> Shipping & Payment Details
//         </h2>
        
//         <div className="form-summary-box" style={{ background: 'var(--bg-light)', padding: '15px', borderRadius: '8px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
//           <span>Order Total ({cart.length} items):</span>
//           <strong style={{ color: 'var(--brand-red)' }}>${total}</strong>
//         </div>

//         <input type="text" placeholder="Full Name" className="form-input" required onChange={e => setFormData({ ...formData, name: e.target.value })} />
//         <input type="text" placeholder="Phone Number" className="form-input" required onChange={e => setFormData({ ...formData, phone: e.target.value })} />
//         <input type="email" placeholder="Mail Address" className="form-input" required onChange={e => setFormData({ ...formData, mail: e.target.value })} />
//         <input type="text" placeholder="Address" className="form-input" required onChange={e => setFormData({ ...formData, address: e.target.value })} />

//         <div className="form-row">
//           <input type="text" placeholder="City" className="form-input" required onChange={e => setFormData({ ...formData, city: e.target.value })} />
//           <input type="text" placeholder="Governorate" className="form-input" required onChange={e => setFormData({ ...formData, governorate: e.target.value })} />
//         </div>
//         <div className="form-row">
//           <input type="text" placeholder="Apartment No." className="form-input" required onChange={e => setFormData({ ...formData, apartment: e.target.value })} />
//           <input type="text" placeholder="Suite / Building" className="form-input" required onChange={e => setFormData({ ...formData, suite: e.target.value })} />
//         </div>

//         <div className="payment-box" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
//           <Banknote size={18} /> Payment Method: COD (Cash on Delivery)
//         </div>

//         <button type="submit" className="form-submit-btn" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', background: 'var(--brand-red)', marginTop: '10px' }}>
//            Place Order
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Checkout;
import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Banknote, User, ArrowLeft, CheckCircle } from 'lucide-react';
import './Customer.css';

const Checkout = () => {
  const { cart, placeOrder } = useContext(AppContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', phone: '', mail: '', city: '', apartment: '', suite: '', governorate: '', address: ''
  });

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty! Redirecting to shop...");
      navigate('/shop');
      return;
    }

    placeOrder(formData);
    alert("Order Completed Successfully! 🏎️💨");
    navigate('/shop');
  };

  return (
    <div className="customer-container checkout-page-wrapper">
      <button onClick={() => navigate('/cart')} className="btn-back-to-cart">
        <ArrowLeft size={16} /> <span>Back to Cart</span>
      </button>

      <form onSubmit={handleSubmit} className="checkout-form-dark">
        <h2 className="checkout-title">
          <User className="checkout-title-icon" size={24} /> 
          <span>Shipping & Payment Details</span>
        </h2>
        
        <div className="form-summary-box-dark">
          <span className="summary-label">Order Total ({cart.length} items):</span>
          <strong className="summary-price">${total}</strong>
        </div>

        <div className="inputs-group">
          <input type="text" placeholder="Full Name" className="form-input-dark" required onChange={e => setFormData({ ...formData, name: e.target.value })} />
          <input type="text" placeholder="Phone Number" className="form-input-dark" required onChange={e => setFormData({ ...formData, phone: e.target.value })} />
          <input type="email" placeholder="Mail Address" className="form-input-dark" required onChange={e => setFormData({ ...formData, mail: e.target.value })} />
          <input type="text" placeholder="Address" className="form-input-dark" required onChange={e => setFormData({ ...formData, address: e.target.value })} />

          <div className="form-row">
            <input type="text" placeholder="City" className="form-input-dark" required onChange={e => setFormData({ ...formData, city: e.target.value })} />
            <input type="text" placeholder="Governorate" className="form-input-dark" required onChange={e => setFormData({ ...formData, governorate: e.target.value })} />
          </div>
          
          <div className="form-row">
            <input type="text" placeholder="Apartment No." className="form-input-dark" required onChange={e => setFormData({ ...formData, apartment: e.target.value })} />
            <input type="text" placeholder="Suite / Building" className="form-input-dark" required onChange={e => setFormData({ ...formData, suite: e.target.value })} />
          </div>
        </div>

        <div className="payment-box-neon">
          <div className="payment-info">
            <Banknote size={20} /> 
            <span>Payment Method: Cash on Delivery</span>
          </div>
          <CheckCircle size={18} className="success-check" />
        </div>

        <button type="submit" className="form-submit-btn-dark">
           Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;