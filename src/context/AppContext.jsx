import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState({}); // { [productId]: quantity }
  const [profile, setProfile] = useState({
    name: 'John Doe',
    phone: '+1 813-617-3606',
    address: ''
  });

  const addToCart = (productId) => {
    setCart((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }));
  };

  const removeFromCart = (productId) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[productId] > 1) {
        updated[productId] -= 1;
      } else {
        delete updated[productId];
      }
      return updated;
    });
  };

  const saveAddress = (newAddress) => {
    setProfile((prev) => ({ ...prev, address: newAddress }));
  };

  const getTotalCount = () => Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        getTotalCount,
        profile,
        saveAddress
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);