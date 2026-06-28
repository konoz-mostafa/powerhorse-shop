import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, ListOrdered, Mail } from 'lucide-react';
import '../pages/Admin/Admin.css'; // استدعاء ملف الستاين

const AdminSidebar = () => {
  return (
    <div className="admin-sidebar">
      <div className="sidebar-logo">
        <h2>HORSEPOWER LAB</h2>
        <p>ESTD 2026</p>
      </div>

      <nav className="sidebar-nav">
        <Link to="/admin/dashboard" className="sidebar-link"><LayoutDashboard size={18}/> Dashboard</Link>
        <Link to="/admin/products" className="sidebar-link"><ShoppingBag size={18}/> Products</Link>
        <Link to="/admin/orders" className="sidebar-link"><ListOrdered size={18}/> Orders</Link>
        <Link to="/admin/mails" className="sidebar-link">
          <Mail size={18}/>Notifications<span className="badge">3</span>
        </Link>
      </nav>
    </div>
  );
};

export default AdminSidebar;