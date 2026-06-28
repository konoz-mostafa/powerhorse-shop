import React, { createContext, useState } from 'react';
import { initialProducts, initialOrders } from '../data/adminMockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [cart, setCart] = useState([]);

  // إضافة منتج للسلة
  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // إتمام الطلب (Checkout)
  const placeOrder = (customerData) => {
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-4)}`,
      customerName: customerData.name,
      phone: customerData.phone,
      address: `${customerData.city}, Apt ${customerData.apartment}, Suite ${customerData.suite}, Gov: ${customerData.governorate}`,
      total: cart.reduce((sum, item) => sum + (item.price * item.qty), 0),
      status: 'Pending',
      items: cart
    };
    setOrders([newOrder, ...orders]);
    setCart([]); // تصفير السلة بعد الشراء
  };

  return (
    <AppContext.Provider value={{ products, cart, orders, addToCart, placeOrder, setCart }}>
      {children}
    </AppContext.Provider>
  );
};