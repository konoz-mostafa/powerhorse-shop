import React from 'react';
import { LayoutDashboard, Package, ClipboardList, Mail } from 'lucide-react';
import './Admin.css';

const AdminDashboard = () => {
  // بيانات وهمية سريعة لعرض الإحصائيات والإيميلات المكتوبة في ورق النوتس
  const stats = {
    totalProducts: 2,
    activeOrders: 1,
    pendingMails: 3
  };

  const recentMails = [
    { id: 1, sender: "Costumer Support", subject: "Inquiry about Sport Brake Disks", unread: true },
    { id: 2, sender: "System Alert", subject: "Stock running low on Turbo Engine Kit", unread: true },
    { id: 3, sender: "Ahmed Ali", subject: "Order #ORD-101 payment method confirmation", unread: false }
  ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1 className="page-title">
          <LayoutDashboard color="#f5b041" /> Horsepower LAB Dashboard
        </h1>
      </div>

      {/* شبكة الإحصائيات الملونة برووح البراند */}
      <div className="stats-grid">
        <div className="stat-card dark">
          <h3>Total Products</h3>
          <p className="stat-number">{stats.totalProducts}</p>
        </div>
        
        <div className="stat-card red">
          <h3>Active Orders</h3>
          <p className="stat-number">{stats.activeOrders}</p>
        </div>

        <div className="stat-card yellow">
          <h3>Pending Mails</h3>
          <p className="stat-number">{stats.pendingMails}</p>
        </div>
      </div>

      {/* قسم استعراض الرسائل والإيميلات (Mails) المستوحى من النوتس */}
      {/* <div className="dashboard-section">
        <h2 className="section-title">
          <Mail size={20} color="#dc3545" /> Recent Messages & Mails
        </h2>
        
        <div className="mini-mails-list">
          {recentMails.map(mail => (
            <div key={mail.id} className={`mini-mail-item ${mail.unread ? 'unread' : ''}`}>
              <div>
                <h4 className="mail-sender">{mail.sender}</h4>
                <p className="mail-snippet">{mail.subject}</p>
              </div>
              {mail.unread && <span className="status-badge status-cancelled">New</span>}
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
};

export default AdminDashboard;