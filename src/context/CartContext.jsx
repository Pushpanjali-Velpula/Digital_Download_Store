import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [purchasedBooks, setPurchasedBooks] = useState(() => {
    const saved = localStorage.getItem('purchasedBooks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('purchasedBooks', JSON.stringify(purchasedBooks));
  }, [purchasedBooks]);

  const addToCart = (book) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === book.id);
      if (exists) {
        return prev;
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  const removeFromCart = (bookId) => {
    setCart((prev) => prev.filter((item) => item.id !== bookId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const completePurchase = (books) => {
    setPurchasedBooks((prev) => {
      const newBooks = books.filter(
        (book) => !prev.find((p) => p.id === book.id)
      );
      return [...prev, ...newBooks];
    });
    clearCart();
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalPrice,
    purchasedBooks,
    completePurchase,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};