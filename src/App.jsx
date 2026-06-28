import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext'; 

import Login from './pages/Admin/Login'; 

// الـ Admin Components
import AdminSidebar from './components/AdminSidebar';
import AdminDashboard from './pages/Admin/AdminDashboard';
import ManageProducts from './pages/Admin/ManageProducts';
import AdminOrders from './pages/Admin/AdminOrders';

// الـ Customer Components
import CustomerLayout from './components/CustomerLayout';
import Home from './pages/Customer/Home';
import Cart from './pages/Customer/Cart';
import Checkout from './pages/Customer/Checkout';

import './pages/Admin/Admin.css'; 


const AdminMails = () => (
  <div className="orders-page">
    <h1 className="page-title">Mails & Notifications</h1>
    <div className="dashboard-section">
      <p style={{ color: 'var(--text-muted)', margin: 0 }}>
        No new messages from customer specifications yet.
      </p>
    </div>
  </div>
);


const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout">

      <AdminSidebar />
      

      <div className="admin-content">
        {children}
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider> {/* الـ Provider هنا عشان يربط الـ State بين الكاستمر والأدمن فانيلا كأنه باك إند مؤقت */}
      <div className="background-circle circle-1"></div>
      <div className="background-circle circle-2"></div>
      <div className="background-circle circle-3"></div>
      
      <Router>
        <Routes>
          
          <Route path="/" element={<Navigate to="/shop" replace />} />

          
          <Route path="/shop" element={<CustomerLayout><Home /></CustomerLayout>} />
          <Route path="/cart" element={<CustomerLayout><Cart /></CustomerLayout>} />
          <Route path="/checkout" element={<CustomerLayout><Checkout /></CustomerLayout>} />
          
         
          <Route path="/login" element={<Login />} />

         
          <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/products" element={<AdminLayout><ManageProducts /></AdminLayout>} />
          <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
          <Route path="/admin/mails" element={<AdminLayout><AdminMails /></AdminLayout>} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;