import React, { useState } from 'react';
import { initialProducts } from '../../data/adminMockData';
import { Plus, Trash2, Package } from 'lucide-react';
import './Admin.css';

const ManageProducts = () => {
  const [products, setProducts] = useState(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', quantity: '', details: '', photos: '' });

  const handleAddProduct = (e) => {
    e.preventDefault();
    const newProduct = { ...formData, id: Date.now() };
    setProducts([...products, newProduct]);
    setShowForm(false);
    setFormData({ name: '', price: '', quantity: '', details: '', photos: '' });
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">
          <Package color="#f5b041" /> Products Management
        </h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <Plus size={18} /> Add New Product
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddProduct} className="admin-form">
          <input type="text" placeholder="Product Name" className="form-input" required onChange={(e) => setFormData({...formData, name: e.target.value})} />
          <input type="number" placeholder="Price" className="form-input" required onChange={(e) => setFormData({...formData, price: e.target.value})} />
          <input type="number" placeholder="Quantity" className="form-input" required onChange={(e) => setFormData({...formData, quantity: e.target.value})} />
          <input type="text" placeholder="Image URL" className="form-input" onChange={(e) => setFormData({...formData, photos: e.target.value})} />
          <textarea placeholder="Details" className="form-textarea" onChange={(e) => setFormData({...formData, details: e.target.value})}></textarea>
          <button type="submit" className="form-submit-btn">Save Product</button>
        </form>
      )}

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td><img src={product.photos} alt={product.name} className="product-img" /></td>
                <td style={{ fontWeight: 600 }}>{product.name}</td>
                <td style={{ color: 'green', fontWeight: 'bold' }}>${product.price}</td>
                <td>{product.quantity}</td>
                <td>
                  <button onClick={() => setProducts(products.filter(p => p.id !== product.id))} style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer' }}>
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;