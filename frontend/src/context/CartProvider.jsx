import React, { createContext, useState, useEffect } from 'react';
import cartService from '../services/Cartservice';
import { useAuth } from './AuthContext';

export const cartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const auth = useAuth();
  const isAuthenticated = auth?.isAuthenticated || false;

  const fetchCart = async () => {
    if (!isAuthenticated) {
      setCartItems([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const response = await cartService.getCart();
      const items = response.cartItems?.$values || [];
      const mappedItems = items.map(item => ({
        id: item.bookId,
        title: item.book.title,
        price: item.book.price,
        quantity: item.quantity,
        category: item.book.categoryName,
        author: item.book.authorName
      }));
      setCartItems(mappedItems);
      setError(null);
    } catch (error) {
      setError('Failed to fetch cart items');
      console.error('Error fetching cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (item) => {
    try {
      await cartService.addToCart(item.id, item.quantity);
      await fetchCart();
    } catch (error) {
      throw error;
    }
  };

  const updateCartItem = async (item, quantity) => {
    try {
      await cartService.updateCartItem(item.id, quantity);
      await fetchCart();
    } catch (error) {
      throw error;
    }
  };

  const removeFromCart = async (item) => {
    try {
      await cartService.removeFromCart(item.id);
      await fetchCart();
    } catch (error) {
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart();
      setCartItems([]); 
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated]);

  return (
    <cartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      updateCartItem, 
      removeFromCart, 
      clearCart, 
      getCartTotal
    }}>
      {children}
    </cartContext.Provider>
  );
}