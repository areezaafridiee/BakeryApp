import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // CONCEPT: Load user from AsyncStorage when app starts
  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        console.log('Error loading user from storage:', error);
      }
    };
    loadUser();
  }, []);

  // CONCEPT: Save user to AsyncStorage whenever it changes
  useEffect(() => {
    const saveUser = async () => {
      try {
        if (user) {
          await AsyncStorage.setItem('user', JSON.stringify(user));
        } else {
          await AsyncStorage.removeItem('user');
        }
      } catch (error) {
        console.log('Error saving user to storage:', error);
      }
    };
    saveUser();
  }, [user]);

  const addToCart = () => {
    setCartCount(prevCount => prevCount + 1);
  };

  const resetCart = () => {
    setCartCount(0);
  };

  return (
    <UserContext.Provider value={{ 
      user, 
      setUser, 
      cartCount, 
      addToCart, 
      resetCart 
    }}>
      {children}
    </UserContext.Provider>
  );
}