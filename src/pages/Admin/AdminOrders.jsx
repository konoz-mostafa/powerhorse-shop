import React, { useState } from 'react';
import { initialOrders } from '../../data/adminMockData';
import { ClipboardList, XCircle, Eye } from 'lucide-react';
import './Admin.css'; // استدعاء ملف الستايل الفانيلا

const AdminOrders = () => {
  const [orders, setOrders] = useState(initialOrders);

  const cancelOrder = (id) => {
    if(window.confirm("Are you sure you want to cancel this order?")) {
      setOrders(orders.map(o => o.id === id ? {...o, status: "Cancelled"} : o));
    }
  };

  return (
    <div className="orders-page">
      <h1 className="page-title">
        <ClipboardList color="#dc3545" /> Customer Orders
      </h1>

      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            
            {/* البيانات على اليسار */}
            <div className="order-info-block">
              <p className="order-id">
                Order ID: <span className="order-id-num">{order.id}</span>
              </p>
              <h3 className="customer-name">{order.customerName}</h3>
              <p className="order-details-text">📍 {order.address} | 📞 {order.phone}</p>
              <p className="order-total">Total: ${order.total}</p>
            </div>
            
            {/* الأكُشنز والـ Badges على اليمين */}
            <div className="order-status-block">
              <span className={`status-badge ${order.status === 'Cancelled' ? 'status-cancelled' : 'status-pending'}`}>
                {order.status}
              </span>
              
              <div className="action-buttons">
                <button className="btn-secondary">
                  <Eye size={14} /> Details
                </button>
                
                {order.status !== 'Cancelled' && (
                  <button onClick={() => cancelOrder(order.id)} className="btn-danger-outline">
                    <XCircle size={14} /> Cancel
                  </button>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;