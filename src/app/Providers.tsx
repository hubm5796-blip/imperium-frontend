'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { AdminProvider } from '@/context/AdminContext';

export function Providers({ children }: { children: ReactNode }) {
  return <AuthProvider><AdminProvider>{children}</AdminProvider></AuthProvider>;
}
