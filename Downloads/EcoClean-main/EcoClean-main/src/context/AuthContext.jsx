import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { getUserData } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // For demo/testing purposes, auto-login with mock data
  useEffect(() => {
    // Demo mode - auto set user for testing
    const demoUser = {
      uid: 'demo-user-123',
      email: 'demo@cleanloop.ai',
      displayName: 'Sneha',
    };
    
    const demoUserData = {
      role: 'citizen',
      displayName: 'Sneha',
      email: 'demo@cleanloop.ai',
      greenPoints: 2450,
      badges: ['First Report', 'Ten Reports', 'Clean Hero'],
      complaintsCount: 47,
      createdAt: new Date(),
    };

    setUser(demoUser);
    setUserData(demoUserData);
    setLoading(false);

    // Try to connect to Firebase if credentials exist
    let unsubscribe = () => {};
    try {
      unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        try {
          if (firebaseUser) {
            setUser(firebaseUser);
            const data = await getUserData(firebaseUser.uid);
            setUserData(data);
          }
        } catch (err) {
          console.warn('Firebase unavailable, using demo mode:', err.message);
        }
      });
    } catch (err) {
      console.warn('Firebase auth unavailable, using demo mode:', err.message);
    }

    return unsubscribe;
  }, []);

  const value = {
    user: user || { uid: 'demo', email: 'demo@cleanloop.ai', displayName: 'Sneha' },
    userData: userData || { role: 'citizen' },
    loading,
    error,
    isAuthenticated: true, // Always true for demo
    isOfficer: userData?.role === 'officer' || false,
    isCitizen: userData?.role === 'citizen' || true,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
