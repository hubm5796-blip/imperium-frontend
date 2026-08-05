'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { AdminProvider } from '@/context/AdminContext';
import { CartProvider } from '@/context/CartContext';
import CartDrawer from '@/components/store/CartDrawer';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <AdminProvider>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </AdminProvider>
    </AuthProvider>
  );
}
