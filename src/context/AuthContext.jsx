'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('https://api.imperiummc.net/api/auth/me', {
        credentials: 'include'
      });
      if (!response.ok) {
        setAuthError(true);
        setUser(null);
      } else {
        const data = await response.json();
        const userData = data.user || data;
        const playerData = data.player || {};
        setUser({ ...userData, ...playerData });
        setAuthError(false);
      }
    } catch (error) {
      setAuthError(true);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch('https://api.imperiummc.net/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } finally {
      setUser(null);
      setAuthError(true);
      router.push('/');
    }
  };

  const refreshUser = () => {
    setLoading(true);
    fetchUser();
  };

  return (
    <AuthContext.Provider value={{ user, loading, authError, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
