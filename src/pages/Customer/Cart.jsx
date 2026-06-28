import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
// ضيفنا أيقونات Plus و Minus للتحكم في الكمية
import { ShoppingBag, ArrowRight, Trash2, Plus, Minus } from 'lucide-react'; 
import './Customer.css';

const Cart = () => {
  const { cart, setCart } = useContext(AppContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // دالة لحذف منتج تماماً من السلة
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // دالة لزيادة الكمية (لو حابة تضيفيها بالمرة)
  const increaseQty = (id) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ));
  };

  // الدالة المطلوبة: لتقليل الكمية
  const decreaseQty = (id) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        // لو الكمية أكبر من 1 نقصيها
        if (item.qty > 1) {
          return { ...item, qty: item.qty - 1 };
        }
        // لو الكمية 1 والعميل نقص، يفضل نمسح المنتج أو سيبيه زي ما هو
        // هنا هنسيبه يمسح المنتج كنوع من السهولة، لو مش حابه امسحي سطر الـ removeItem واستبدليه بـ return item
        removeItem(id); 
      }
      return item;
    }).filter(Boolean)); // الفلتر هنا للتأكد من تحديث الـ state بشكل سليم
  };

  return (
    <div className="customer-container">
      <h2 className="cart-main-title">
        <ShoppingBag className="cart-title-icon" size={26} /> 
        <span>Your Shopping Cart</span>
      </h2>

      {cart.length === 0 ? (
        <div className="empty-cart-section">
          <p className="empty-cart-text">Your cart is empty. Go back to shop!</p>
          <button onClick={() => navigate('/shop')} className="btn-add-to-cart style-back-btn">
            Back to Shop
          </button>
        </div>
      ) : (
        <div className="cart-table-container">
          <table className="cart-data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id} className="cart-table-row">
                  <td className="cart-item-name">{item.name}</td>
                  
                  {/* تعديل مكان الكمية لإضافة أزرار التحكم */}
                  <td className="cart-item-qty">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button 
                        onClick={() => decreaseQty(item.id)} 
                        style={{ background: '#eee', border: 'none', padding: '5px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        title="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      
                      <span>{item.qty}</span>
                      
                      <button 
                        onClick={() => increaseQty(item.id)} 
                        style={{ background: '#eee', border: 'none', padding: '5px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        title="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </td>

                  <td className="cart-item-price">${item.price * item.qty}</td>
                  <td>
                    <button onClick={() => removeItem(item.id)} className="btn-remove-item" title="Remove product">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary-footer">
            <h3 className="cart-total-text">
              Total Amount: <span className="cart-total-price">${total}</span>
            </h3>
            
            <button onClick={() => navigate('/checkout')} className="btn-checkout-proceed">
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;